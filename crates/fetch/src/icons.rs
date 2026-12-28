//! Looking up a site's icon.

use reqwest::header::{ACCEPT, CONTENT_TYPE};
use reqwest::Client;

use crate::http::FetchConfig;

const ACCEPT_HTML: &str = "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8";
const ACCEPT_IMAGE: &str =
    "image/avif,image/webp,image/png,image/svg+xml,image/x-icon,image/*;q=0.8,*/*;q=0.5";

async fn get(
    client: &Client,
    cfg: &FetchConfig,
    url: &str,
    accept: &str,
    max_bytes: usize,
) -> Option<(Vec<u8>, String, Option<String>)> {
    let mut resp = client
        .get(url)
        .header(ACCEPT, accept)
        .timeout(cfg.timeout)
        .send()
        .await
        .ok()
        .filter(|r| r.status().is_success())?;
    let final_url = resp.url().to_string();
    let content_type = resp
        .headers()
        .get(CONTENT_TYPE)
        .and_then(|v| v.to_str().ok())
        .map(str::to_string);
    if resp.content_length().is_some_and(|n| n as usize > max_bytes) {
        return None;
    }
    let mut bytes = Vec::new();
    while let Some(chunk) = resp.chunk().await.ok()? {
        bytes.extend_from_slice(&chunk);
        if bytes.len() > max_bytes {
            return None;
        }
    }
    Some((bytes, final_url, content_type))
}

fn usable(bytes: Vec<u8>) -> Option<Vec<u8>> {
    (bytes.len() <= zrss_core::icons::MAX_ICON_BYTES
        && zrss_core::icons::sniff(&bytes).is_some())
    .then_some(bytes)
}

/// The icon for the site at `site` (its home page, or failing that the feed
/// address): the icons its home page names, then `/favicon.ico`.
pub async fn find_icon(client: &Client, cfg: &FetchConfig, site: &str) -> Option<Vec<u8>> {
    let root = url::Url::parse(site.trim()).ok()?.join("/").ok()?;
    let max_page = (cfg.max_body_bytes as usize).min(2 * 1024 * 1024);
    let max_icon = zrss_core::icons::MAX_ICON_BYTES;
    if let Some((page, landed, ct)) = get(client, cfg, root.as_str(), ACCEPT_HTML, max_page).await {
        let html = zrss_article::decode_html(&page, ct.as_deref());
        for icon in zrss_article::icon_links(&html, &landed)
            .into_iter()
            .take(3)
        {
            if let Some((b, _, _)) = get(client, cfg, &icon, ACCEPT_IMAGE, max_icon).await {
                if let Some(ok) = usable(b) {
                    return Some(ok);
                }
            }
        }
    }
    let fallback = root.join("/favicon.ico").ok()?;
    get(client, cfg, fallback.as_str(), ACCEPT_IMAGE, max_icon)
        .await
        .and_then(|(b, _, _)| usable(b))
}
