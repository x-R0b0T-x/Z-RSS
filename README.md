<p align="center">
  <img src="crates/app/icons/128x128.png" width="96" height="96" alt="Logo Z-RSS" />
</p>

<h1 align="center">Z-RSS v1.0</h1>

<p align="center">
  Lecteur de flux RSS et Atom <strong>portable</strong>, léger et entièrement en <strong>français</strong> pour <strong>Windows et Linux</strong>.<br/>
  Fork de <a href="https://github.com/masterrite/SnapRSS"><strong>SnapRSS</strong></a>.
</p>

## Remerciements

Un grand merci à **[@masterrite](https://github.com/masterrite)** pour avoir créé **[SnapRSS](https://github.com/masterrite/SnapRSS)**, pour son excellente idée de réécrire l'esprit de QuiteRSS en Rust/Tauri, et pour m'avoir autorisé à réaliser ce fork.

## Ce qui change et a été ajouté par rapport à SnapRSS

- **Interface entièrement en français et rebranding en Z-RSS v1.0** :
  - Traduction complète de l'interface HTML/JavaScript, des menus, paramètres, raccourcis, dialogues, infobulles, notifications et erreurs backend Rust.
  - Nouvelles icônes Z-RSS multi-résolutions (`icon.ico`, PNG, logo de la page *À propos*) et renommage des crates (`zrss-core`, `zrss-fetch`, `zrss-article`, `zrss-app`).
  - Dates et nombres formatés en `fr-FR`, tailles affichées en `o / Ko / Mo / Go`.
  - Suppression du système de mise à jour tiers (`tauri-plugin-updater` retiré).
- **Thème unique Sombre & Compact, vue Classique uniquement** :
  - L'application démarre directement en **Sombre**, densité **Compact** et disposition **Classique**, sans sélecteurs superflus.
- **Mode portable propre (Windows & Linux)** :
  - **Windows** : exécutable compilé en mode release GUI (`WINDOWS_GUI`, sans fenêtre DOS).
  - **Linux** : paquet **`.AppImage` portable** (sans installation) et paquet **`.deb`** (Debian, Ubuntu, Linux Mint, Pop!_OS).
  - Synchronisation automatique de `Z-RSS.opml` à côté de `Z-RSS.exe` (Windows) ou à côté du fichier `.AppImage` (Linux, via `APPIMAGE`) : importé automatiquement si la base est vide, puis sauvegardé automatiquement à chaque modification des flux/dossiers et à la fermeture.
  - La base de cache SQLite reste dans :
    - Windows : `%APPDATA%\com.zrss.app\zrss.db`
    - Linux : `~/.local/share/com.zrss.app/zrss.db`
- **Navigation clavier complète** :
  - `↑` / `↓` pour parcourir les dossiers, les flux RSS, les catégories et la liste d'articles (`Shift+↑` / `Shift+↓` étend la sélection).
  - `→` pour ouvrir un dossier (ou entrer dans son premier enfant, ou passer directement à la liste d'articles depuis un flux).
  - `←` pour refermer un dossier (ou remonter au dossier parent, ou revenir de la liste d'articles vers l'arbre des flux).
  - `Début` / `Fin` pour sauter au premier / dernier élément.
- **Ouverture des liens en arrière-plan** :
  - Cliquer sur **Ouvrir dans le navigateur** (ou `B`, `Entrée`, double-clic, lien dans un article) ouvre la page dans votre navigateur par défaut **en arrière-plan** pour rester sur Z-RSS.
  - *Note Linux* : la reprise de focus fonctionne sous X11 ; sous **Wayland**, le système bloque par sécurité le vol/retour de focus entre fenêtres.
- **Favicons rapides et fiables** :
  - Déduplication par domaine (`scheme://host[:port]`) pour ne pas interroger 150 fois un même site (ex. GitHub).
  - Copie locale instantanée des favicons déjà connues entre flux du même domaine.
  - Téléchargement parallèle par lots dès le démarrage avec en-têtes `Accept` adaptés aux pages HTML et aux images.
- **Sauvegarde OPML automatique tous les 3 jours** :
  - Création en arrière-plan d'une sauvegarde datée `Z-RSS-YYYY-MM-DD.opml` dans le dossier `backups/` de l'application (`%APPDATA%\com.zrss.app\backups\` sous Windows, `~/.local/share/com.zrss.app/backups/` sous Linux) toutes les 72 h, avec rotation automatique sur les **10** dernières sauvegardes.
  - Date de la dernière sauvegarde affichée dans **Paramètres → Stockage et nettoyage**.
- **Nettoyage automatique & optimisation mémoire** :
  - Rétention par défaut fixée à **14 jours** pour les articles lus (les articles **non lus**, **favoris** et **étiquetés** restent protégés).
  - Purge définitive automatique des anciens articles lus > 14 jours (stub d'identité conservé pour éviter leur réapparition), `wal_checkpoint(TRUNCATE)`, `PRAGMA optimize`, `PRAGMA shrink_memory` et `VACUUM` lorsque des lignes sont purgées.
  - Cache mémoire SQLite limité (`PRAGMA cache_size = -8000`, `PRAGMA temp_store = MEMORY`).

## Raccourcis clavier

| Touche | Action |
|---|---|
| `↑` / `↓` | Se déplacer dans les dossiers, les flux et les articles |
| `←` / `→` | Ouvrir/refermer un dossier ou passer entre flux et articles |
| `Début` / `Fin` | Premier / dernier élément |
| `J` / `K` | Article suivant / précédent |
| `Shift+J` / `Shift+K` | Étendre la sélection vers le bas / le haut |
| `S` | Ajouter ou retirer des favoris |
| `M` | Marquer comme lu / non lu |
| `Shift+M` | Tout marquer comme lu |
| `L` | Étiquettes |
| `B` ou `Entrée` | Ouvrir dans le navigateur (en arrière-plan) |
| `Suppr` | Supprimer les articles sélectionnés, ou le flux sélectionné si l'arbre a le focus |
| `Ctrl+Z` | Annuler la dernière suppression, restauration ou action « tout marquer comme lu » |
| `Ctrl+A` / `Échap` | Tout sélectionner / effacer la sélection |
| `/` | Rechercher |
| `F5` | Actualiser tous les flux |
| `Ctrl+N` | Ajouter un flux |
| `Ctrl+,` | Paramètres |
| `Ctrl+Q` | Quitter |

## Téléchargement et utilisation

### Windows (portable)
1. Téléchargez `Z-RSS.exe` depuis la page [Releases](https://github.com/x-R0b0T-x/Z-RSS/releases).
2. Placez `Z-RSS.exe` dans le dossier de votre choix et lancez-le (sans installation).
3. Votre fichier `Z-RSS.opml` est automatiquement créé/chargé et maintenu à jour dans ce même dossier.

### Linux (portable — AppImage)
1. Téléchargez `Z-RSS-1.0-linux-x86_64.AppImage` depuis la page [Releases](https://github.com/x-R0b0T-x/Z-RSS/releases).
2. Rendez-le exécutable et lancez-le :
   ```bash
   chmod +x Z-RSS-1.0-linux-x86_64.AppImage
   ./Z-RSS-1.0-linux-x86_64.AppImage
   ```
3. `Z-RSS.opml` est automatiquement créé/chargé et sauvegardé à côté du fichier `.AppImage`.

### Linux (Debian / Ubuntu / Linux Mint)
```bash
sudo apt install ./Z-RSS-1.0-linux-x86_64.deb
```
*(Les sauvegardes automatiques OPML restent stockées dans `~/.local/share/com.zrss.app/backups/`.)*

> **Zone de notification (tray)** : prise en charge nativement sur KDE, XFCE, Cinnamon, etc. ; sur GNOME, installez l'extension *AppIndicator*.

> **Import depuis QuiteRSS ou un autre lecteur** : utilisez le bouton **Importer** pour charger un fichier OPML ou une base QuiteRSS (`feeds.db`).

## Compilation depuis les sources

### Windows
Prérequis : Rust, les outils de build MSVC et WebView2.

```powershell
cargo test --workspace
cargo build --release -p zrss-app
```

### Linux (Ubuntu / Debian)
```bash
sudo apt-get install -y libwebkit2gtk-4.1-dev libappindicator3-dev \
  libayatana-appindicator3-dev librsvg2-dev patchelf libssl-dev libgtk-3-dev
cargo test --workspace
cd crates/app
npx @tauri-apps/cli@2 build --bundles deb,appimage
```

## Structure du projet

```text
crates/core/      base de données, import/export OPML, rétention, filtres
crates/fetch/     téléchargement des flux, favicons, planification, ingestion
crates/article/   extraction et nettoyage du contenu des articles
crates/app/       application Tauri, interface ui/ et tests ui-test/
```

## Licence

Apache-2.0. Voir [`LICENSE`](LICENSE) et [`NOTICE`](NOTICE).
Basé sur [SnapRSS](https://github.com/masterrite/SnapRSS) de [@masterrite](https://github.com/masterrite).
