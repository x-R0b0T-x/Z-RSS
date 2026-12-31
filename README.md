<p align="center">
  <img src="crates/app/icons/128x128.png" width="96" height="96" alt="Z-RSS Logo" />
</p>

<h1 align="center">Z-RSS v1.2</h1>

<img width="1317" height="691" alt="01-main" src="https://github.com/user-attachments/assets/afdd9e5a-de29-4e35-a0fe-adda35e18793" />

<p align="center">
  A lightweight, <strong>portable</strong> RSS & Atom reader for <strong>Windows and Linux</strong>.<br/>
  English by default with built-in <strong>French</strong> language support (Settings → General).<br/>
  Fork of <a href="https://github.com/masterrite/SnapRSS"><strong>SnapRSS</strong></a>.
</p>

## Thanks

A huge thank you to **[@masterrite](https://github.com/masterrite)** for creating **[SnapRSS](https://github.com/masterrite/SnapRSS)**, for the great idea of rebuilding the QuiteRSS spirit in Rust/Tauri, and for allowing this fork.

## What's new in v1.2

- **Nord Slate visual redesign** :
  - New **Nord Slate** dark theme (`#151922` → `#202634` layered slate surfaces with crisp `#38BDF8` cyan accents), styled scrollbars, active unread pill badges, and cyan selection indicator bar.
  - **Nord Glacier Cyan low-poly logo** : recolored geometric RSS emblem across all app icons (`16px`–`512px`), `icon.ico`, window title bar, taskbar, system tray, and About dialog.
  - **Modern Sans typography** (`Segoe UI` / `Inter` / `system-ui`) for both article headlines and body text.
  - **Airy compact density** (`28px` article rows, `26px` feed rows, balanced toolbars) keeping the **classic per-panel toolbars** so **Open in browser (`B`)** and **Add folder** remain always visible.
  - **Custom Slate & Cyan Tab folder icons** (`16×16px`) in the feed tree (distinct closed and open states) and matching **Add folder** toolbar icon.
- **Improved short-article extraction** :
  - Strips `<nav>` menus, page-level `<header>`/`<footer>`/`<aside>`, sidebars, and comment sections outside `<article>` before Readability runs, fixing sites like `audioz.download` where short articles previously pulled in the site logo and navigation menu above the cover image.
  - Automatic one-time cache refresh (`repair.article_extract_v11_nav`) so affected cached articles re-extract cleanly.

## What's new in v1.1

- **Internationalization (EN / FR)** :
  - Entire application is now in **English by default**, including menus, settings, dialogs, shortcuts, tray menu, tooltips, notifications, and backend errors.
  - Built-in **Language selector** in **Settings → General** to switch live between **English** and **Français** (updates UI, dates, numbers, units, shortcut key labels, tray menu, and tooltip without restarting).
- **Fixed article cover image extraction** :
  - Fixed Drupal pages (e.g. `flact.net`) where `field-label-hidden` caused Readability to mistakenly discard the main album cover at the top of the article.
  - Stripped sibling Drupal Views "related / more from artist" blocks outside `<article>` so unrelated thumbnails no longer pile up at the bottom.
  - Added an `og:image` / `twitter:image` fallback lead image when Readability extracts an article with no images at all.
  - One-time automatic cache refresh (`repair.article_extract_v11`) so previously opened articles re-extract cleanly.

## Features (from v1.0)

- **Single Dark & Compact theme, Classic view** :
  - Launches directly in **Dark**, **Compact** density, and **Classic** layout with no unnecessary theme/layout clutter.
  - Third-party updater removed (`tauri-plugin-updater` stripped).
- **Clean portable mode (Windows & Linux)** :
  - **Windows**: compiled as a GUI release binary (`WINDOWS_GUI`, no DOS console window).
  - **Linux**: portable **`.AppImage`** (no install needed) and **`.deb`** package (Debian, Ubuntu, Linux Mint, Pop!_OS).
  - Automatic sync of `Z-RSS.opml` beside `Z-RSS.exe` (Windows) or beside the `.AppImage` (Linux, via `APPIMAGE`): auto-imported on empty database, then kept in sync on feed/folder changes and on exit.
  - SQLite cache stays in `%APPDATA%\com.zrss.app\zrss.db` (Windows) or `~/.local/share/com.zrss.app/zrss.db` (Linux).
- **Full keyboard navigation** :
  - `↑` / `↓` through folders, feeds, categories, and articles (`Shift+↑` / `Shift+↓` extends selection).
  - `→` opens a folder (or enters its first child, or moves into the article list).
  - `←` closes a folder (or moves up to its parent, or returns from the article list to the tree).
  - `Home` / `End` jump to first / last item.
- **Background browser opening** :
  - **Open in browser** (`B`, `Enter`, double-click, article links) opens pages in the default browser **in the background** so you stay on Z-RSS.
  - *Linux note*: focus restoration works on X11; Wayland blocks cross-window focus stealing by design.
- **Fast, reliable favicons** :
  - Host-deduplicated fetching (`scheme://host[:port]`) with local reuse across feeds from the same domain.
  - Parallel batch fetching at startup with proper HTML/image `Accept` headers.
- **Automatic OPML backups every 3 days** :
  - Dated backups `Z-RSS-YYYY-MM-DD.opml` saved to `<app_data_dir>/backups/` every 72 hours, keeping the **10** newest copies.
  - Last backup timestamp shown in **Settings → Storage & cleanup**.
- **Automatic cleanup & memory optimization** :
  - Default **14-day** retention for read articles (**unread**, **starred**, and **labeled** items are protected).
  - Permanent purge of expired read articles (keeps identity stubs to avoid re-downloading), `wal_checkpoint(TRUNCATE)`, `PRAGMA optimize`, `PRAGMA shrink_memory`, and `VACUUM` when rows are purged.
  - Bounded SQLite memory cache (`PRAGMA cache_size = -8000`, `PRAGMA temp_store = MEMORY`).

## Keyboard shortcuts

| Key | Action |
|---|---|
| `↑` / `↓` | Move through folders, feeds, and articles |
| `←` / `→` | Open/close folder or move between feeds and articles |
| `Home` / `End` | First / last item |
| `J` / `K` | Next / previous article |
| `Shift+J` / `Shift+K` | Extend selection down / up |
| `S` | Star / unstar |
| `M` | Mark read / unread |
| `Shift+M` | Mark all read |
| `L` | Labels |
| `B` or `Enter` | Open in browser (in background) |
| `Del` | Delete selected articles, or selected feed when tree has focus |
| `Ctrl+Z` | Undo last delete, restore, or mark-all-read |
| `Ctrl+A` / `Esc` | Select all / clear selection |
| `/` | Search |
| `F5` | Update all feeds |
| `Ctrl+N` | Add feed |
| `Ctrl+,` | Settings |
| `Ctrl+Q` | Quit |

## Download & usage

### Windows (portable)
1. Download `Z-RSS.exe` from the [Releases](https://github.com/x-R0b0T-x/Z-RSS/releases) page.
2. Put `Z-RSS.exe` in any folder and launch it (no installation).
3. `Z-RSS.opml` is automatically loaded/created and kept updated in that same folder.

### Linux (portable — AppImage)
1. Download `Z-RSS-1.2-linux-x86_64.AppImage` from the [Releases](https://github.com/x-R0b0T-x/Z-RSS/releases) page.
2. Make it executable and run it:
   ```bash
   chmod +x Z-RSS-1.2-linux-x86_64.AppImage
   ./Z-RSS-1.2-linux-x86_64.AppImage
   ```
3. `Z-RSS.opml` is automatically loaded/created and saved beside the `.AppImage`.

### Linux (Debian / Ubuntu / Linux Mint)
```bash
sudo apt install ./Z-RSS-1.2-linux-x86_64.deb
```
*(Automatic OPML backups are stored in `~/.local/share/com.zrss.app/backups/`.)*

> **System tray**: supported natively on KDE, XFCE, Cinnamon, etc.; on GNOME, install the *AppIndicator* extension.

> **French interface**: open **Settings → General → Language** and choose **Français**.

> **Importing from QuiteRSS or another reader**: click **Import** to load an OPML file or a QuiteRSS database (`feeds.db`).

## Building from source

### Windows
Prerequisites: Rust, MSVC build tools, and WebView2.

```powershell
cargo test --workspace
cargo build --release -p zrss-app
```

### Linux (Ubuntu / Debian)
```bash
sudo apt-get install -y libwebkit2gtk-4.1-dev \
  libayatana-appindicator3-dev librsvg2-dev patchelf libssl-dev libgtk-3-dev
cargo test --workspace
cd crates/app
npx @tauri-apps/cli@2 build --bundles deb,appimage
```

## Project layout

```text
crates/core/      database, OPML/QuiteRSS import & export, retention, filters
crates/fetch/     feed fetching, favicons, scheduling, ingestion
crates/article/   article extraction and HTML sanitization
crates/app/       Tauri application, ui/ frontend, and ui-test/
```

## License

Apache-2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).
Based on [SnapRSS](https://github.com/masterrite/SnapRSS) by [@masterrite](https://github.com/masterrite).
