//! Site icons for the feed list.

use std::collections::HashMap;
use std::sync::atomic::{AtomicBool, Ordering};

use tauri::{AppHandle, Emitter, Manager, State};

use crate::commands::{AppState, Res};
use zrss_core::DbError;

/// Only one lookup runs at a time; a slow one is not joined by the next tick's.
static RUNNING: AtomicBool = AtomicBool::new(false);

/// Every feed's icon, as a `data:` URL, by feed id.
#[tauri::command]
pub async fn feed_icons(state: State<'_, AppState>) -> Res<HashMap<i64, String>> {
    let db = state.db.lock().await;
    Ok(db.feed_icons()?.into_iter().collect())
}

/// Look up icons for feeds that have none, deduplicated by origin, in the
/// background. The database lock is held only to read the list and to
/// store what came back, never across the network.
pub fn refresh_in_background(app: &AppHandle, limit: usize) {
    if RUNNING.swap(true, Ordering::AcqRel) {
        return;
    }
    let app = app.clone();
    tauri::async_runtime::spawn(async move {
        let _ = refresh(&app, None, limit).await;
        RUNNING.store(false, Ordering::Release);
    });
}

/// Look up the icon of one feed now: the one just added.
#[tauri::command]
pub async fn refresh_feed_icon(app: AppHandle, id: i64) -> Res<bool> {
    Ok(refresh(&app, Some(id), 1).await?)
}

fn origin_key(site: &str) -> String {
    if let Ok(u) = url::Url::parse(site.trim()) {
        if let Some(host) = u.host_str() {
            let scheme = u.scheme().to_ascii_lowercase();
            let host = host.to_ascii_lowercase();
            return match u.port() {
                Some(p) => format!("{scheme}://{host}:{p}"),
                None => format!("{scheme}://{host}"),
            };
        }
    }
    site.trim().to_string()
}

async fn refresh(app: &AppHandle, only: Option<i64>, limit: usize) -> Result<bool, DbError> {
    let state = app.state::<AppState>();
    let mut copied_any = false;
    let todo: Vec<(i64, String)> = {
        let db = state.db.lock().await;
        if only.is_none() {
            copied_any = db.copy_icons_by_host().unwrap_or(0) > 0;
        }
        match only {
            Some(id) => db
                .conn()
                .query_row(
                    "SELECT id, COALESCE(NULLIF(html_url, ''), xml_url) FROM feeds
                     WHERE id = ?1 AND kind = 1 AND (image IS NULL OR length(image) = 0)",
                    [id],
                    |r| Ok((r.get(0)?, r.get(1)?)),
                )
                .map(|row| vec![row])
                .unwrap_or_default(),
            None => db.feeds_needing_icons(limit)?,
        }
    };
    if copied_any {
        let _ = app.emit("icons-updated", ());
    }
    if todo.is_empty() {
        return Ok(copied_any);
    }

    // Group feeds by origin so a host like github.com is fetched only once.
    let mut order: Vec<String> = Vec::new();
    let mut groups: HashMap<String, Vec<(i64, String)>> = HashMap::new();
    for (id, site) in todo {
        let key = origin_key(&site);
        if !groups.contains_key(&key) {
            order.push(key.clone());
        }
        groups.entry(key).or_default().push((id, site));
    }

    let mut any_found = copied_any;
    for chunk in order.chunks(8) {
        let mut set = tokio::task::JoinSet::new();
        for key in chunk {
            let Some(entries) = groups.get(key) else {
                continue;
            };
            let Some((_, first_site)) = entries.first() else {
                continue;
            };
            let site = first_site.clone();
            let key = key.clone();
            let client = state.http.clone();
            let cfg = state.fetch_cfg.clone();
            set.spawn(async move {
                let icon = zrss_fetch::icons::find_icon(&client, &cfg, &site).await;
                (key, icon)
            });
        }
        let mut batch = Vec::new();
        while let Some(Ok(r)) = set.join_next().await {
            batch.push(r);
        }
        let batch_any = batch.iter().any(|(_, b)| b.is_some());
        {
            let db = state.db.lock().await;
            for (key, bytes) in &batch {
                if let Some(entries) = groups.get(key) {
                    for (id, site) in entries {
                        db.store_icon(*id, site, bytes.as_deref())?;
                    }
                }
            }
        }
        if batch_any {
            any_found = true;
            let _ = app.emit("icons-updated", ());
        }
    }
    Ok(any_found)
}
