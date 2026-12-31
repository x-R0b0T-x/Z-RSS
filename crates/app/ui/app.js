if (!window.__TAURI__) {
  const boot = document.createElement("div");
  boot.textContent =
    "Tauri bridge is missing. Set app.withGlobalTauri: true in tauri.conf.json.";
  // Set from script: a style attribute here would be dropped by the CSP, and
  // this message has to be legible precisely when things are broken.
  boot.style.cssText = "padding:60px;font:14px system-ui;color:#B33A35";
  document.body.innerHTML = "";
  document.body.append(boot);
  throw new Error("window.__TAURI__ is undefined");
}

const { invoke } = window.__TAURI__.core;
const { listen }  = window.__TAURI__.event;
const openUrl = (url) => invoke("open_url_background", { url });
const dialog      = window.__TAURI__.dialog;
const { getCurrentWindow } = window.__TAURI__.window;

// ------------------------------------------------------------------ i18n
const I18N = {
  en: {
    errorPrefix: "Error: ",
    selectedCount: (n) => `${n} selected`,
    cancel: "Cancel",
    save: "Save",
    create: "Create",
    close: "Close",
    ok: "OK",
    delete: "Delete",
    restore: "Restore",
    rename: "Rename",
    add: "Add",
    addAnyway: "Add anyway",
    edit: "Edit",
    reset: "Reset",
    more: "More",
    copied: "Copied",
    copyFailed: (e) => `Could not copy: ${e}`,
    // Time
    today: "Today",
    yesterday: "Yesterday",
    thisWeek: "This week",
    older: "Older",
    noAuthor: "No author",
    minRead: (n) => `${n} min read`,
    // Tree & categories
    noFeedsYet: "No feeds yet.",
    categories: "Categories",
    expandCategories: "Expand categories",
    collapseCategories: "Collapse categories",
    unread: "Unread",
    allArticles: "All articles",
    starred: "Starred",
    trash: "Trash",
    labelsUpper: "LABELS",
    expand: "Expand",
    collapse: "Collapse",
    lastUpdateFailed: "Last update failed",
    // Commands / toolbars
    cmdAppMenu: "Menu",
    cmdUpdate: "Update all",
    cmdAddFeed: "Add feed",
    cmdAddFolder: "Add folder",
    cmdRefreshOne: "Update this feed",
    cmdFeedProps: "Feed properties",
    cmdRemoveFeed: "Delete feed",
    cmdStar: "Star",
    cmdUnstar: "Unstar",
    cmdToggleRead: "Mark read/unread",
    cmdLabels: "Labels",
    cmdDelete: "Delete",
    cmdMarkAllRead: "Mark all read",
    markAllFeedsRead: "Mark all feeds as read",
    cmdPrev: "Previous",
    cmdNext: "Next",
    cmdOpenExt: "Open in browser",
    cmdImport: "Import",
    cmdExport: "Export",
    cmdSettings: "Settings",
    tipImport: "Import an OPML file or QuiteRSS database",
    tipExport: "Export to OPML",
    shortUpdate: "Update",
    shortProps: "Properties",
    shortRead: "Read",
    dragToResize: "Drag to resize",
    searchArticles: "Search articles",
    searchPlaceholder: "Search",
    colTitle: "TITLE",
    colDate: "DATE",
    tbMain: "main",
    tbFeeds: "feeds",
    tbNews: "articles",
    tbReading: "reading",
    tbBarHeader: (name) => `${name.toUpperCase()} TOOLBAR`,
    // Empty / loading
    selectArticle: "Select an article.",
    selectFeed: "Select a feed.",
    noResults: "No results.",
    nothingHere: "Nothing here.",
    loading: "Loading…",
    loadingMore: "Loading more…",
    couldNotLoadArticle: "Could not load this article.",
    summaryOnlyChip: "summary only",
    fetchingFullArticle: "fetching full article…",
    // Row labels
    addStarAria: "Add to starred",
    removeStarAria: "Remove from starred",
    markAsRead: "Mark as read",
    markAsUnread: "Mark as unread",
    // Text sizes
    textSizeToast: (p) => `Text size ${p}%`,
    uiTextSizeToast: (p) => `Interface text ${p}%`,
    // Status & updates
    statusCounts: (u, total) => `${u} unread · ${total} article${total === 1 ? "" : "s"}`,
    updating: "Updating…",
    updatingProgress: (d, tot, title) => `Updating ${d}/${tot}${title ? " · " + title : ""}`,
    nothingToUpdate: "Nothing to update right now",
    updateSummary: (n, nm, f) => `${n} new · ${nm} unchanged${f ? ` · ${f} failed` : ""}`,
    newBadge: (n) => `${n} new`,
    // Feeds & folders
    feedUrlPlaceholder: "Site or feed address, e.g. example.com",
    lookingForFeed: "Looking for feed…",
    couldNotCheckFeed: (url) => `Could not check ${url}. Add it anyway?`,
    noFeedFound: "No feed found at that address",
    alreadySubscribed: "Already subscribed to this feed",
    siteHasMultipleFeeds: "This site offers multiple feeds",
    subscribed: "subscribed",
    feedNeedsSignIn: "This feed needs a user name and password",
    addedFetching: "Added, fetching…",
    addedFirstFetchFailed: "Added, but the first fetch failed",
    addedArticles: (n) => `Added, ${n} article${n === 1 ? "" : "s"}`,
    newFolder: "New folder",
    folderName: "Folder name",
    renameFolder: "Rename folder",
    namePlaceholder: "Name",
    selectFeedFirst: "Select a feed first",
    updateFailed: "Update failed",
    noChanges: "No changes",
    confirmDeleteFolder: (name) => `Delete folder "${name}", all feeds inside it, and their articles?`,
    confirmDeleteFeed: (name) => `Delete "${name}" and its articles?`,
    // Bulk actions & undo
    undoRestore: (n) => `restore ${n}`,
    undoDelete: (n) => `delete ${n}`,
    undoDeleteOne: "delete",
    undoRestoreOne: "restore",
    undoMarkRead: (n) => `mark ${n} read`,
    restoredMany: (n) => `Restored ${n} articles`,
    deletedMany: (n) => `Deleted ${n} articles`,
    restoredOne: "Restored",
    deletedOne: "Deleted",
    noUnread: "No unread articles",
    noUnreadHere: "No unread articles here",
    markedReadAll: (n) => `Marked ${n} article${n === 1 ? "" : "s"} read across all feeds`,
    markedRead: (n) => `Marked ${n} article${n === 1 ? "" : "s"} read`,
    nothingToUndo: "Nothing to undo",
    undone: (l) => `Undone: ${l}`,
    // Import / Export / Backup
    importTitle: "Import",
    filterSubscriptions: "Subscriptions",
    filterQuiteRss: "QuiteRSS database",
    filterAllFiles: "All files",
    couldNotOpenFilePicker: (e) => `Could not open file picker: ${e}`,
    couldNotOpenSaveDialog: (e) => `Could not open save dialog: ${e}`,
    importing: "Importing…",
    importedSummary: (bits) => `Imported: ${bits.join(", ")}`,
    nothingNewToImport: "Nothing new to import",
    importFeeds: (n) => `${n} feed${n === 1 ? "" : "s"}`,
    importFolders: (n) => `${n} folder${n === 1 ? "" : "s"}`,
    importNews: (n) => `${n} article${n === 1 ? "" : "s"}`,
    importDupes: (n) => `${n} already subscribed`,
    exportTitle: "Export OPML",
    exportedFeeds: (n) => `Exported ${n} feed${n === 1 ? "" : "s"}`,
    backupTitle: "Back up",
    filterSqlite: "SQLite database",
    backedUp: (sz) => `Backed up (${sz})`,
    cleanedToTrash: (n) => `Moved ${n} article${n === 1 ? "" : "s"} to trash`,
    nothingToClean: "Nothing to clean",
    trashAlreadyEmpty: "Trash is already empty",
    confirmEmptyTrash: (n) => `Permanently delete ${n} article${n === 1 ? "" : "s"}?`,
    purgedArticles: (n) => `Deleted ${n} article${n === 1 ? "" : "s"}`,
    // Context menus
    ctxEditLabel: "Edit label…",
    ctxDeleteLabel: "Delete label…",
    ctxManageLabels: "Manage labels…",
    ctxEmptyTrash: "Empty trash…",
    ctxUpdateFolder: "Update this folder",
    ctxUpdateFeed: "Update this feed",
    ctxMarkFolderRead: "Mark folder as read",
    ctxMarkFeedRead: "Mark feed as read",
    ctxReadFull: "Reading: full article",
    ctxReadSummary: "Reading: summary only",
    ctxFullArticleToast: "Full article",
    ctxSummaryOnlyToast: "Summary only",
    ctxCopyFeedUrl: "Copy feed address",
    ctxFeedUrlCopied: "Feed address copied",
    ctxOpenSite: "Open site in browser",
    ctxNewFolderInside: "New folder inside",
    ctxProperties: "Properties…",
    ctxRename: "Rename…",
    ctxDeleteFolderAndFeeds: "Delete folder and feeds",
    ctxUnsubscribe: "Unsubscribe",
    ctxAddStar: "Add star",
    ctxRemoveStar: "Remove star",
    ctxSelectAll: "Select all",
    ctxClearSelection: "Clear selection",
    ctxSelectedHeader: (n) => `${n} articles selected`,
    ctxCopyLink: "Copy link",
    ctxLinkCopied: "Link copied",
    ctxCopyTitle: "Copy title",
    ctxTitleCopied: "Title copied",
    ctxMarkAboveRead: "Mark above as read",
    ctxOpenLinkBrowser: "Open link in browser",
    ctxCopyLinkUrl: "Copy link address",
    ctxCopyImageUrl: "Copy image address",
    ctxImageUrlCopied: "Image address copied",
    ctxCopySelection: "Copy selection",
    ctxOpenArticleBrowser: "Open article in browser",
    ctxCopyArticleLink: "Copy article link",
    ctxAddFeedEllipsis: "Add feed…",
    ctxNewFolderEllipsis: "New folder…",
    ctxSettingsEllipsis: "Settings…",
    // App menu
    menuAdd: "Add",
    menuFeed: "Feed…",
    menuFolder: "Folder…",
    menuImport: "Import…",
    menuExport: "Export OPML…",
    menuBackup: "Create backup…",
    menuView: "View",
    menuUiTextSize: "Interface text size",
    menuArticleTextSize: "Article text size",
    menuBigger: "Larger",
    menuSmaller: "Smaller",
    menuSortBy: "Sort by",
    sortDate: "Date",
    sortTitle: "Title",
    sortAuthor: "Author",
    sortFeed: "Feed",
    sortAsc: "Ascending",
    sortDesc: "Descending",
    menuToolbars: "Toolbars",
    menuCustomize: "Customize…",
    menuCategoriesPane: "Categories pane",
    menuFeeds: "Feeds",
    menuFeedProps: "Feed properties…",
    menuArticles: "Articles",
    menuMarkSelRead: "Mark selection read",
    menuStarSel: "Star selection",
    menuDeleteSel: "Delete selection",
    menuUndo: "Undo",
    menuTools: "Tools",
    menuFilters: "Filters…",
    menuLabels: "Labels…",
    menuCleanNow: "Clean up now",
    menuHelp: "Help",
    menuShortcuts: "Keyboard shortcuts",
    menuAbout: "About",
    menuHideToTray: "Hide to tray",
    menuQuit: "Quit",
    // Settings
    settingsTitle: "Settings",
    navGeneral: "General",
    navAppearance: "Appearance",
    navToolbars: "Toolbars",
    navReading: "Reading",
    navLabels: "Labels",
    navFilters: "Filters",
    navCleanup: "Storage & cleanup",
    navShortcuts: "Shortcuts",
    navAbout: "About",
    grpLanguage: "LANGUAGE",
    interfaceLanguage: "Interface language",
    grpUpdates: "UPDATES",
    checkFeedsEvery: "Check feeds every",
    minutes: "minutes",
    updateOnStartup: "Update on startup",
    grpStartup: "STARTUP",
    launchAtLogin: "Launch Z-RSS at login",
    startMinimized: "Start minimized",
    closeToTray: "Closing the window hides it to the tray",
    minimizeToTray: "Minimizing the window hides it to the tray",
    showUnreadBadge: "Show unread count on tray icon",
    grpSubscriptions: "SUBSCRIPTIONS",
    importLabel: "Import an OPML file or QuiteRSS database",
    importBtn: "Import…",
    exportLabel: "Export to OPML",
    exportBtn: "Export…",
    grpDisplay: "DISPLAY",
    grpInterface: "INTERFACE",
    textSize: "Text size",
    uiSizeNote: "Feeds, article list, toolbars, menus and dialogs. Saved on this computer.",
    grpReadingPane: "READING PANE",
    articleTextSize: "Article text size",
    articleSizeNote: "Saved on this computer. Ctrl + wheel over an article also works.",
    styleIcons: "Icons",
    styleIconText: "Icons and text",
    styleText: "Text only",
    showThisToolbar: "Show this toolbar",
    buttonsLabel: "Buttons",
    separatorItem: "— separator —",
    moveUp: "Move up",
    moveDown: "Move down",
    remove: "Remove",
    menuMustStay: "Menu must remain reachable",
    chooseButton: "Choose a button…",
    toolbarNote: "Saved on this computer. Any button can be placed on any toolbar.",
    noLabelsYet: "No labels yet.",
    newLabelEllipsis: "New label…",
    articleCount: (n) => `${n} article${n === 1 ? "" : "s"}`,
    filtersOrderNote: "Applied to incoming articles in this order.",
    filterModeEvery: "every article",
    filterModeAll: "all conditions",
    filterModeAny: "any condition",
    invalidRegex: "invalid regular expression",
    conditionCount: (n) => `${n} condition${n === 1 ? "" : "s"}`,
    noFiltersYet: "No filters yet.",
    newFilterEllipsis: "New filter…",
    runOnExisting: "Run on existing…",
    grpFeedsPane: "FEEDS PANE",
    folderDblClick: "Double-clicking a folder",
    folderDblRename: "Renames it",
    folderDblToggle: "Opens or closes it",
    defaultSummaryOnly: "Show summary only for new feeds",
    markReadOnOpen: "Mark read when opened",
    enterOpensBrowser: "Enter opens in browser",
    feedOverrideNote: "Each feed can override these in its properties.",
    grpRetention: "DEFAULT RETENTION RULES",
    retentionNote: "Used by feeds without their own rules. Runs hourly with automatic permanent purge of read articles older than 14 days and SQLite memory optimization.",
    deleteWhenRead: "Delete once read",
    deleteOlderThan: "Delete older than",
    neverPlaceholder: "never",
    daysEmptyNever: "days — empty for never",
    keepAtMost: "Keep at most",
    allPlaceholder: "all",
    perFeedEmptyAll: "per feed — empty for all",
    grpNeverDelete: "NEVER DELETE",
    neverDeleteUnread: "Unread articles",
    neverDeleteStarred: "Starred articles",
    neverDeleteLabeled: "Labeled articles",
    grpDatabase: "DATABASE",
    statFileSize: "File size",
    statFeeds: "Feeds",
    statArticles: "Articles",
    statArticlesVal: (a, u, s) => `${a} (${u} unread, ${s} starred)`,
    statInTrash: "In trash",
    statCached: "Cached full articles",
    statOldest: "Oldest article",
    statLastBackup: "Last auto OPML backup (every 3 days)",
    backupPending: "pending",
    actCleanNow: "Clean up now",
    actCleanBtn: "Clean up",
    actClearCache: "Clear cached article text",
    actClearCacheBtn: "Clear cache",
    actEmptyTrash: "Empty trash",
    permanentNote: "— permanent",
    actEmptyBtn: "Empty",
    actCompact: "Compact database",
    compactSlowNote: "— slow on a large file",
    actCompactBtn: "Compact",
    actBackup: "Back up",
    actBackupBtn: "Back up…",
    grpFixedShortcuts: "FIXED",
    scEnter: "Open in browser",
    scEsc: "Clear selection",
    scCtrlClick: "Add or remove item",
    scShiftClick: "Select a range",
    scArrowsUD: "Move through folders, feeds and articles",
    scArrowsLR: "Open/close folder or move to articles",
    scHint: "Click a shortcut, then press the new key. Backspace clears it, Escape cancels. Saved on this computer.",
    resetAll: "Reset all",
    noneKey: "none",
    pressAKey: "Press a key…",
    revertTo: (k) => `Revert to ${k}`,
    reservedKey: (k) => `${k} is reserved for standard keyboard navigation`,
    movedKeyFrom: (k, act) => `${k} moved from "${act}"`,
    aboutVersion: (v) => `Version ${v}`,
    aboutLicensePrefix: "Apache-2.0 license. Fork of ",
    settingsSaved: "Settings saved",
    autostartRefused: "The system refused to change the startup entry",
    confirmSaveAndClean: "Save the new rules and clean up with them?",
    saveAndClean: "Save and clean up",
    cacheCleared: (n) => `${n} cached article${n === 1 ? "" : "s"} cleared`,
    cacheAlreadyEmpty: "Cache is already empty",
    compacting: "Compacting…",
    reclaimedBytes: (b) => `Reclaimed ${b}`,
    nothingToReclaim: "Nothing to reclaim",
    // Labels dialog
    labelDialogAria: "Label",
    editLabelTitle: "Edit label",
    newLabelTitle: "New label",
    labelNamePlaceholder: "Label name",
    confirmDeleteLabel: (n) => `Delete label "${n}"?`,
    confirmDeleteLabelAnon: "Delete this label?",
    // Filters dialog
    filterDialogAria: "Filter",
    editFilterTitle: "Edit filter",
    newFilterTitle: "New filter",
    filterNamePlaceholder: "Filter name",
    grpConditions: "CONDITIONS",
    matchAll: "All of these conditions",
    matchAny: "Any of these conditions",
    matchEvery: "Every article",
    inScope: "in",
    allFeedsScope: "all feeds",
    customFeedsScope: (n) => (n ? `${n} feeds` : "no feeds") + " (as set)",
    textPlaceholder: "text",
    addCondition: "Add condition",
    grpThen: "THEN",
    noLabelsOpt: "no labels yet",
    soundFilePlaceholder: "audio file",
    chooseSoundFile: "Choose an audio file",
    playSoundTip: "Play",
    soundDialogTitle: "Sound to play",
    filterSounds: "Sounds",
    chooseSoundFirst: "Choose an audio file first",
    addAction: "Add action",
    filterNeedsLabel: "This filter adds a label, but no labels exist yet",
    filterNeedsSound: "Choose the audio file to play",
    confirmDeleteFilter: "Delete this filter?",
    confirmRunFilters: "Run all enabled filters on existing articles?",
    runBtn: "Run",
    filtersMatched: (m, c, r, s, d) => `${m} of ${c} matched · ${r} read, ${s} starred, ${d} deleted`,
    filtersNoMatch: (c) => `No matches in ${c}`,
    // Filter vocabulary
    op_contains: "contains",
    op_not_contains: "does not contain",
    op_is: "is",
    op_is_not: "is not",
    op_begins_with: "begins with",
    op_ends_with: "ends with",
    op_regex: "matches regex",
    field_title: "Title",
    field_description: "Content",
    field_author: "Author",
    field_category: "Category",
    field_status: "Status",
    field_link: "Link",
    field_news: "Title or content",
    act_mark_read: "Mark as read",
    act_add_star: "Add star",
    act_delete: "Delete",
    act_add_label: "Add label",
    act_play_sound: "Play sound",
    act_notify: "Show notification",
    status_new: "New",
    status_read: "Read",
    status_starred: "Starred",
    unit_seconds: "seconds",
    unit_minutes: "minutes",
    unit_hours: "hours",
    unit_days: "days",
    // Feed properties
    feedPropsTitle: "Feed properties",
    grpFeed: "FEED",
    fieldAddress: "Address",
    fieldStatus: "Status",
    statusOk: "OK",
    updatedAt: (d) => `updated ${d}`,
    grpSignIn: "SIGN IN",
    signInNote: "For feeds requiring a user name and password. Shared across feeds on the same site.",
    fieldUsername: "User name",
    fieldPassword: "Password",
    passwordSavedPlaceholder: "Saved; type to replace",
    grpReading: "READING",
    showFeedSummaryOnly: "Show only the feed summary",
    loadImages: "Load images",
    keepOffline: "Keep an offline copy",
    rtlText: "Right-to-left text",
    grpUpdatesFeed: "UPDATES",
    neverUpdateFeed: "Never update this feed",
    useCustomInterval: "Use custom interval",
    removeDuplicates: "Remove duplicates",
    grpRetentionFeed: "RETENTION",
    retentionFeedNote: "Off means use the defaults from Settings.",
    articlesUnit: "articles",
    daysUnit: "days",
    applyToAllFeeds: "Apply to all feeds",
    savedToast: "Saved",
    confirmApplyAll: "Apply these settings to all feeds?",
    applyToAllBtn: "Apply to all",
    appliedToOthers: (n) => `Applied to ${n} other feed${n === 1 ? "" : "s"}`,
    // Shortcut groups & actions
    kgReading: "READING",
    kgSize: "SIZE",
    kgMarking: "MARKING",
    kgSelection: "SELECTION",
    kgOther: "OTHER",
    ka_next: "Next article",
    ka_prev: "Previous article",
    ka_extendNext: "Extend selection down",
    ka_extendPrev: "Extend selection up",
    ka_openBrowser: "Open in browser",
    ka_star: "Star or unstar",
    ka_toggleRead: "Mark read/unread",
    ka_markAllRead: "Mark all read",
    ka_labels: "Labels",
    ka_delete: "Delete",
    ka_selectAll: "Select all",
    ka_undo: "Undo last delete",
    ka_search: "Search",
    ka_update: "Update all",
    ka_addFeed: "Add feed",
    ka_settings: "Settings",
    ka_textBigger: "Larger article text",
    ka_textSmaller: "Smaller article text",
    ka_textReset: "Normal article text size",
    ka_uiBigger: "Larger interface text",
    ka_uiSmaller: "Smaller interface text",
    ka_uiReset: "Normal interface text size",
    ka_quit: "Quit",
    delKeyName: "Del",
    bytesUnits: ["B", "KB", "MB", "GB"],
    removeLabelChip: "Clear labels",
    noLabelsInMenu: "No labels yet",
  },
  fr: {
    errorPrefix: "Erreur : ",
    selectedCount: (n) => `${n} sélectionnés`,
    cancel: "Annuler",
    save: "Enregistrer",
    create: "Créer",
    close: "Fermer",
    ok: "OK",
    delete: "Supprimer",
    restore: "Restaurer",
    rename: "Renommer",
    add: "Ajouter",
    addAnyway: "Ajouter quand même",
    edit: "Modifier",
    reset: "Réinitialiser",
    more: "Plus",
    copied: "Copié",
    copyFailed: (e) => `Impossible de copier : ${e}`,
    // Time
    today: "Aujourd'hui",
    yesterday: "Hier",
    thisWeek: "Cette semaine",
    older: "Plus ancien",
    noAuthor: "Sans auteur",
    minRead: (n) => `${n} min de lecture`,
    // Tree & categories
    noFeedsYet: "Aucun flux pour l'instant.",
    categories: "Catégories",
    expandCategories: "Déplier les catégories",
    collapseCategories: "Replier les catégories",
    unread: "Non lus",
    allArticles: "Tous les articles",
    starred: "Favoris",
    trash: "Corbeille",
    labelsUpper: "ÉTIQUETTES",
    expand: "Déplier",
    collapse: "Replier",
    lastUpdateFailed: "Échec de la dernière actualisation",
    // Commands / toolbars
    cmdAppMenu: "Menu",
    cmdUpdate: "Tout actualiser",
    cmdAddFeed: "Ajouter un flux",
    cmdAddFolder: "Ajouter un dossier",
    cmdRefreshOne: "Actualiser ce flux",
    cmdFeedProps: "Propriétés du flux",
    cmdRemoveFeed: "Supprimer le flux",
    cmdStar: "Favori",
    cmdUnstar: "Retirer des favoris",
    cmdToggleRead: "Marquer lu/non lu",
    cmdLabels: "Étiquettes",
    cmdDelete: "Supprimer",
    cmdMarkAllRead: "Tout marquer comme lu",
    markAllFeedsRead: "Marquer tous les flux comme lus",
    cmdPrev: "Précédent",
    cmdNext: "Suivant",
    cmdOpenExt: "Ouvrir dans le navigateur",
    cmdImport: "Importer",
    cmdExport: "Exporter",
    cmdSettings: "Paramètres",
    tipImport: "Importer un fichier OPML ou une base QuiteRSS",
    tipExport: "Exporter en OPML",
    shortUpdate: "Actualiser",
    shortProps: "Propriétés",
    shortRead: "Lu",
    dragToResize: "Glisser pour redimensionner",
    searchArticles: "Rechercher des articles",
    searchPlaceholder: "Rechercher",
    colTitle: "TITRE",
    colDate: "DATE",
    tbMain: "principale",
    tbFeeds: "flux",
    tbNews: "articles",
    tbReading: "lecture",
    tbBarHeader: (name) => `BARRE ${name.toUpperCase()}`,
    // Empty / loading
    selectArticle: "Sélectionnez un article.",
    selectFeed: "Sélectionnez un flux.",
    noResults: "Aucun résultat.",
    nothingHere: "Rien ici.",
    loading: "Chargement…",
    loadingMore: "Chargement de la suite…",
    couldNotLoadArticle: "Impossible de charger cet article.",
    summaryOnlyChip: "résumé uniquement",
    fetchingFullArticle: "récupération de l'article complet…",
    // Row labels
    addStarAria: "Ajouter aux favoris",
    removeStarAria: "Retirer des favoris",
    markAsRead: "Marquer comme lu",
    markAsUnread: "Marquer comme non lu",
    // Text sizes
    textSizeToast: (p) => `Taille du texte ${p} %`,
    uiTextSizeToast: (p) => `Texte de l'interface ${p} %`,
    // Status & updates
    statusCounts: (u, total) => `${u} non lu${u > 1 ? "s" : ""} · ${total} article${total > 1 ? "s" : ""}`,
    updating: "Actualisation…",
    updatingProgress: (d, tot, title) => `Actualisation ${d}/${tot}${title ? " · " + title : ""}`,
    nothingToUpdate: "Rien à actualiser pour le moment",
    updateSummary: (n, nm, f) => `${n} nouveau${n > 1 ? "x" : ""} · ${nm} inchangé${nm > 1 ? "s" : ""}${f ? ` · ${f} échec${f > 1 ? "s" : ""}` : ""}`,
    newBadge: (n) => `${n} nouveau${n > 1 ? "x" : ""}`,
    // Feeds & folders
    feedUrlPlaceholder: "Adresse du site ou du flux, ex. example.com",
    lookingForFeed: "Recherche du flux…",
    couldNotCheckFeed: (url) => `Impossible de vérifier ${url}. L'ajouter quand même ?`,
    noFeedFound: "Aucun flux trouvé à cette adresse",
    alreadySubscribed: "Vous êtes déjà abonné à ce flux",
    siteHasMultipleFeeds: "Ce site propose plusieurs flux",
    subscribed: "abonné",
    feedNeedsSignIn: "Ce flux nécessite un nom d'utilisateur et un mot de passe",
    addedFetching: "Ajouté, récupération…",
    addedFirstFetchFailed: "Ajouté, mais la première récupération a échoué",
    addedArticles: (n) => `Ajouté, ${n} article${n > 1 ? "s" : ""}`,
    newFolder: "Nouveau dossier",
    folderName: "Nom du dossier",
    renameFolder: "Renommer le dossier",
    namePlaceholder: "Nom",
    selectFeedFirst: "Sélectionnez d'abord un flux",
    updateFailed: "Échec de l'actualisation",
    noChanges: "Aucun changement",
    confirmDeleteFolder: (name) => `Supprimer le dossier « ${name} », tous les flux qu'il contient et leurs articles ?`,
    confirmDeleteFeed: (name) => `Supprimer « ${name} » et ses articles ?`,
    // Bulk actions & undo
    undoRestore: (n) => `restaurer ${n}`,
    undoDelete: (n) => `supprimer ${n}`,
    undoDeleteOne: "supprimer",
    undoRestoreOne: "restaurer",
    undoMarkRead: (n) => `marquer ${n} lu${n > 1 ? "s" : ""}`,
    restoredMany: (n) => `Restaurés : ${n} articles`,
    deletedMany: (n) => `Supprimés : ${n} articles`,
    restoredOne: "Restauré",
    deletedOne: "Supprimé",
    noUnread: "Aucun article non lu",
    noUnreadHere: "Aucun article non lu ici",
    markedReadAll: (n) => `${n} article${n > 1 ? "s" : ""} marqué${n > 1 ? "s" : ""} comme lu${n > 1 ? "s" : ""} dans tous les flux`,
    markedRead: (n) => `${n} article${n > 1 ? "s" : ""} marqué${n > 1 ? "s" : ""} comme lu${n > 1 ? "s" : ""}`,
    nothingToUndo: "Rien à annuler",
    undone: (l) => `Annulé : ${l}`,
    // Import / Export / Backup
    importTitle: "Importer",
    filterSubscriptions: "Abonnements",
    filterQuiteRss: "Base de données QuiteRSS",
    filterAllFiles: "Tous les fichiers",
    couldNotOpenFilePicker: (e) => `Impossible d'ouvrir le sélecteur de fichiers : ${e}`,
    couldNotOpenSaveDialog: (e) => `Impossible d'ouvrir la boîte d'enregistrement : ${e}`,
    importing: "Importation…",
    importedSummary: (bits) => `Importé : ${bits.join(", ")}`,
    nothingNewToImport: "Rien de nouveau à importer",
    importFeeds: (n) => `${n} flux`,
    importFolders: (n) => `${n} dossier${n === 1 ? "" : "s"}`,
    importNews: (n) => `${n} article${n === 1 ? "" : "s"}`,
    importDupes: (n) => `${n} déjà abonné${n === 1 ? "" : "s"}`,
    exportTitle: "Exporter en OPML",
    exportedFeeds: (n) => `${n} flux exporté${n === 1 ? "" : "s"}`,
    backupTitle: "Sauvegarder",
    filterSqlite: "Base de données SQLite",
    backedUp: (sz) => `Sauvegardé (${sz})`,
    cleanedToTrash: (n) => `${n} article${n === 1 ? "" : "s"} déplacé${n === 1 ? "" : "s"} dans la corbeille`,
    nothingToClean: "Rien à nettoyer",
    trashAlreadyEmpty: "La corbeille est déjà vide",
    confirmEmptyTrash: (n) => `Supprimer définitivement ${n} article${n === 1 ? "" : "s"} ?`,
    purgedArticles: (n) => `${n} article${n === 1 ? "" : "s"} supprimé${n === 1 ? "" : "s"}`,
    // Context menus
    ctxEditLabel: "Modifier l'étiquette…",
    ctxDeleteLabel: "Supprimer l'étiquette…",
    ctxManageLabels: "Gérer les étiquettes…",
    ctxEmptyTrash: "Vider la corbeille…",
    ctxUpdateFolder: "Actualiser ce dossier",
    ctxUpdateFeed: "Actualiser ce flux",
    ctxMarkFolderRead: "Marquer le dossier comme lu",
    ctxMarkFeedRead: "Marquer le flux comme lu",
    ctxReadFull: "Lecture : article complet",
    ctxReadSummary: "Lecture : résumé uniquement",
    ctxFullArticleToast: "Article complet",
    ctxSummaryOnlyToast: "Résumé uniquement",
    ctxCopyFeedUrl: "Copier l'adresse du flux",
    ctxFeedUrlCopied: "Adresse du flux copiée",
    ctxOpenSite: "Ouvrir le site dans le navigateur",
    ctxNewFolderInside: "Nouveau dossier à l'intérieur",
    ctxProperties: "Propriétés…",
    ctxRename: "Renommer…",
    ctxDeleteFolderAndFeeds: "Supprimer le dossier et ses flux",
    ctxUnsubscribe: "Se désabonner",
    ctxAddStar: "Ajouter aux favoris",
    ctxRemoveStar: "Retirer des favoris",
    ctxSelectAll: "Tout sélectionner",
    ctxClearSelection: "Effacer la sélection",
    ctxSelectedHeader: (n) => `${n} articles sélectionnés`,
    ctxCopyLink: "Copier le lien",
    ctxLinkCopied: "Lien copié",
    ctxCopyTitle: "Copier le titre",
    ctxTitleCopied: "Titre copié",
    ctxMarkAboveRead: "Marquer au-dessus comme lu",
    ctxOpenLinkBrowser: "Ouvrir le lien dans le navigateur",
    ctxCopyLinkUrl: "Copier l'adresse du lien",
    ctxCopyImageUrl: "Copier l'adresse de l'image",
    ctxImageUrlCopied: "Adresse de l'image copiée",
    ctxCopySelection: "Copier la sélection",
    ctxOpenArticleBrowser: "Ouvrir l'article dans le navigateur",
    ctxCopyArticleLink: "Copier le lien de l'article",
    ctxAddFeedEllipsis: "Ajouter un flux…",
    ctxNewFolderEllipsis: "Nouveau dossier…",
    ctxSettingsEllipsis: "Paramètres…",
    // App menu
    menuAdd: "Ajouter",
    menuFeed: "Flux…",
    menuFolder: "Dossier…",
    menuImport: "Importer…",
    menuExport: "Exporter OPML…",
    menuBackup: "Créer une sauvegarde…",
    menuView: "Affichage",
    menuUiTextSize: "Taille du texte de l'interface",
    menuArticleTextSize: "Taille du texte des articles",
    menuBigger: "Plus grand",
    menuSmaller: "Plus petit",
    menuSortBy: "Trier par",
    sortDate: "Date",
    sortTitle: "Titre",
    sortAuthor: "Auteur",
    sortFeed: "Flux",
    sortAsc: "Croissant",
    sortDesc: "Décroissant",
    menuToolbars: "Barres d'outils",
    menuCustomize: "Personnaliser…",
    menuCategoriesPane: "Panneau des catégories",
    menuFeeds: "Flux",
    menuFeedProps: "Propriétés du flux…",
    menuArticles: "Articles",
    menuMarkSelRead: "Marquer la sélection comme lue",
    menuStarSel: "Mettre la sélection en favoris",
    menuDeleteSel: "Supprimer la sélection",
    menuUndo: "Annuler",
    menuTools: "Outils",
    menuFilters: "Filtres…",
    menuLabels: "Étiquettes…",
    menuCleanNow: "Nettoyer maintenant",
    menuHelp: "Aide",
    menuShortcuts: "Raccourcis clavier",
    menuAbout: "À propos",
    menuHideToTray: "Masquer dans la zone de notification",
    menuQuit: "Quitter",
    // Settings
    settingsTitle: "Paramètres",
    navGeneral: "Général",
    navAppearance: "Apparence",
    navToolbars: "Barres d'outils",
    navReading: "Lecture",
    navLabels: "Étiquettes",
    navFilters: "Filtres",
    navCleanup: "Stockage et nettoyage",
    navShortcuts: "Raccourcis",
    navAbout: "À propos",
    grpLanguage: "LANGUE",
    interfaceLanguage: "Langue de l'interface",
    grpUpdates: "ACTUALISATION",
    checkFeedsEvery: "Vérifier les flux toutes les",
    minutes: "minutes",
    updateOnStartup: "Actualiser au démarrage",
    grpStartup: "DÉMARRAGE",
    launchAtLogin: "Lancer Z-RSS à l'ouverture de session",
    startMinimized: "Démarrer réduit",
    closeToTray: "Fermer la fenêtre la masque dans la zone de notification",
    minimizeToTray: "Réduire la fenêtre la masque dans la zone de notification",
    showUnreadBadge: "Afficher le nombre de non lus sur l'icône de notification",
    grpSubscriptions: "ABONNEMENTS",
    importLabel: "Importer un fichier OPML ou une base QuiteRSS",
    importBtn: "Importer…",
    exportLabel: "Exporter en OPML",
    exportBtn: "Exporter…",
    grpDisplay: "AFFICHAGE",
    grpInterface: "INTERFACE",
    textSize: "Taille du texte",
    uiSizeNote: "Flux, liste des articles, barres d'outils, menus et boîtes de dialogue. Enregistré sur cet ordinateur.",
    grpReadingPane: "VOLET DE LECTURE",
    articleTextSize: "Taille du texte des articles",
    articleSizeNote: "Enregistré sur cet ordinateur. Ctrl + molette au-dessus d'un article fonctionne aussi.",
    styleIcons: "Icônes",
    styleIconText: "Icônes et texte",
    styleText: "Texte uniquement",
    showThisToolbar: "Afficher cette barre d'outils",
    buttonsLabel: "Boutons",
    separatorItem: "— séparateur —",
    moveUp: "Monter",
    moveDown: "Descendre",
    remove: "Retirer",
    menuMustStay: "Le menu doit rester accessible",
    chooseButton: "Choisir un bouton…",
    toolbarNote: "Enregistré sur cet ordinateur. Chaque bouton peut être placé sur n'importe quelle barre.",
    noLabelsYet: "Aucune étiquette pour l'instant.",
    newLabelEllipsis: "Nouvelle étiquette…",
    articleCount: (n) => `${n} article${n === 1 ? "" : "s"}`,
    filtersOrderNote: "Appliqués aux nouveaux articles dans cet ordre.",
    filterModeEvery: "chaque article",
    filterModeAll: "toutes les conditions",
    filterModeAny: "n'importe quelle condition",
    invalidRegex: "expression régulière invalide",
    conditionCount: (n) => `${n} condition${n === 1 ? "" : "s"}`,
    noFiltersYet: "Aucun filtre pour l'instant.",
    newFilterEllipsis: "Nouveau filtre…",
    runOnExisting: "Exécuter sur l'existant…",
    grpFeedsPane: "PANNEAU DES FLUX",
    folderDblClick: "Un double-clic sur un dossier",
    folderDblRename: "Le renomme",
    folderDblToggle: "L'ouvre ou le ferme",
    defaultSummaryOnly: "Afficher uniquement le résumé pour les nouveaux flux",
    markReadOnOpen: "Marquer comme lu à l'ouverture",
    enterOpensBrowser: "Entrée ouvre dans le navigateur",
    feedOverrideNote: "Chaque flux peut remplacer ces réglages dans ses propriétés.",
    grpRetention: "RÈGLES DE RÉTENTION PAR DÉFAUT",
    retentionNote: "Utilisées par les flux sans règles propres. Exécutées toutes les heures avec effacement définitif des articles lus au-delà de 14 jours et optimisation mémoire/SQLite automatique.",
    deleteWhenRead: "Supprimer une fois lu",
    deleteOlderThan: "Supprimer au-delà de",
    neverPlaceholder: "jamais",
    daysEmptyNever: "jours — vide pour jamais",
    keepAtMost: "Conserver au maximum",
    allPlaceholder: "tous",
    perFeedEmptyAll: "par flux — vide pour tous",
    grpNeverDelete: "NE JAMAIS SUPPRIMER",
    neverDeleteUnread: "Articles non lus",
    neverDeleteStarred: "Articles favoris",
    neverDeleteLabeled: "Articles étiquetés",
    grpDatabase: "BASE DE DONNÉES",
    statFileSize: "Taille du fichier",
    statFeeds: "Flux",
    statArticles: "Articles",
    statArticlesVal: (a, u, s) => `${a} (${u} non lus, ${s} favoris)`,
    statInTrash: "Dans la corbeille",
    statCached: "Articles mis en cache",
    statOldest: "Article le plus ancien",
    statLastBackup: "Dernière sauvegarde OPML auto (tous les 3 jours)",
    backupPending: "en attente",
    actCleanNow: "Nettoyer maintenant",
    actCleanBtn: "Nettoyer",
    actClearCache: "Supprimer le texte mis en cache",
    actClearCacheBtn: "Vider le cache",
    actEmptyTrash: "Vider la corbeille",
    permanentNote: "— définitif",
    actEmptyBtn: "Vider",
    actCompact: "Compacter la base",
    compactSlowNote: "— lent sur un gros fichier",
    actCompactBtn: "Compacter",
    actBackup: "Sauvegarder",
    actBackupBtn: "Sauvegarder…",
    grpFixedShortcuts: "FIXES",
    scEnter: "Ouvrir dans le navigateur",
    scEsc: "Effacer la sélection",
    scCtrlClick: "Ajouter ou retirer un élément",
    scShiftClick: "Sélectionner une plage",
    scArrowsUD: "Se déplacer dans les dossiers, flux et articles",
    scArrowsLR: "Ouvrir/fermer un dossier ou passer aux articles",
    scHint: "Cliquez sur un raccourci, puis appuyez sur la nouvelle touche. Retour arrière le supprime, Échap annule. Enregistré sur cet ordinateur.",
    resetAll: "Tout réinitialiser",
    noneKey: "aucun",
    pressAKey: "Appuyez sur une touche…",
    revertTo: (k) => `Revenir à ${k}`,
    reservedKey: (k) => `${k} est réservé au fonctionnement habituel du clavier`,
    movedKeyFrom: (k, act) => `${k} déplacé depuis « ${act} »`,
    aboutVersion: (v) => `Version ${v}`,
    aboutLicensePrefix: "Licence Apache-2.0. Fork de ",
    settingsSaved: "Paramètres enregistrés",
    autostartRefused: "Le système a refusé de modifier l'entrée de démarrage",
    confirmSaveAndClean: "Enregistrer les nouvelles règles et nettoyer avec ?",
    saveAndClean: "Enregistrer et nettoyer",
    cacheCleared: (n) => `${n} article${n === 1 ? "" : "s"} supprimé${n === 1 ? "" : "s"} du cache`,
    cacheAlreadyEmpty: "Cache déjà vide",
    compacting: "Compactage…",
    reclaimedBytes: (b) => `${b} récupérés`,
    nothingToReclaim: "Rien à récupérer",
    // Labels dialog
    labelDialogAria: "Étiquette",
    editLabelTitle: "Modifier l'étiquette",
    newLabelTitle: "Nouvelle étiquette",
    labelNamePlaceholder: "Nom de l'étiquette",
    confirmDeleteLabel: (n) => `Supprimer l'étiquette « ${n} » ?`,
    confirmDeleteLabelAnon: "Supprimer cette étiquette ?",
    // Filters dialog
    filterDialogAria: "Filtre",
    editFilterTitle: "Modifier le filtre",
    newFilterTitle: "Nouveau filtre",
    filterNamePlaceholder: "Nom du filtre",
    grpConditions: "CONDITIONS",
    matchAll: "Toutes ces conditions",
    matchAny: "Au moins une de ces conditions",
    matchEvery: "Tous les articles",
    inScope: "dans",
    allFeedsScope: "tous les flux",
    customFeedsScope: (n) => (n ? `${n} flux` : "aucun flux") + " (tel que défini)",
    textPlaceholder: "texte",
    addCondition: "Ajouter une condition",
    grpThen: "ALORS",
    noLabelsOpt: "aucune étiquette pour l'instant",
    soundFilePlaceholder: "fichier audio",
    chooseSoundFile: "Choisir un fichier audio",
    playSoundTip: "Écouter",
    soundDialogTitle: "Son à jouer",
    filterSounds: "Sons",
    chooseSoundFirst: "Choisissez d'abord un fichier audio",
    addAction: "Ajouter une action",
    filterNeedsLabel: "Ce filtre ajoute une étiquette, mais aucune étiquette n'existe encore",
    filterNeedsSound: "Choisissez le fichier audio à jouer",
    confirmDeleteFilter: "Supprimer ce filtre ?",
    confirmRunFilters: "Exécuter tous les filtres actifs sur les articles existants ?",
    runBtn: "Exécuter",
    filtersMatched: (m, c, r, s, d) => `${m} sur ${c} correspond${m > 1 ? "ent" : ""} · ${r} lu${r > 1 ? "s" : ""}, ${s} favori${s > 1 ? "s" : ""}, ${d} supprimé${d > 1 ? "s" : ""}`,
    filtersNoMatch: (c) => `Aucune correspondance sur ${c}`,
    // Filter vocabulary
    op_contains: "contient",
    op_not_contains: "ne contient pas",
    op_is: "est",
    op_is_not: "n'est pas",
    op_begins_with: "commence par",
    op_ends_with: "se termine par",
    op_regex: "correspond à la regex",
    field_title: "Titre",
    field_description: "Contenu",
    field_author: "Auteur",
    field_category: "Catégorie",
    field_status: "Statut",
    field_link: "Lien",
    field_news: "Titre ou contenu",
    act_mark_read: "Marquer comme lu",
    act_add_star: "Ajouter aux favoris",
    act_delete: "Supprimer",
    act_add_label: "Ajouter une étiquette",
    act_play_sound: "Jouer un son",
    act_notify: "Afficher une notification",
    status_new: "Nouveau",
    status_read: "Lu",
    status_starred: "Favori",
    unit_seconds: "secondes",
    unit_minutes: "minutes",
    unit_hours: "heures",
    unit_days: "jours",
    // Feed properties
    feedPropsTitle: "Propriétés du flux",
    grpFeed: "FLUX",
    fieldAddress: "Adresse",
    fieldStatus: "Statut",
    statusOk: "Fonctionnel",
    updatedAt: (d) => `actualisé le ${d}`,
    grpSignIn: "CONNEXION",
    signInNote: "Pour les flux nécessitant un nom d'utilisateur et un mot de passe. Partagé par tous les flux d'un même site.",
    fieldUsername: "Nom d'utilisateur",
    fieldPassword: "Mot de passe",
    passwordSavedPlaceholder: "Enregistré ; saisir pour modifier",
    grpReading: "LECTURE",
    showFeedSummaryOnly: "Afficher uniquement le résumé du flux",
    loadImages: "Charger les images",
    keepOffline: "Conserver une copie hors ligne",
    rtlText: "Texte de droite à gauche",
    grpUpdatesFeed: "ACTUALISATION",
    neverUpdateFeed: "Ne jamais actualiser ce flux",
    useCustomInterval: "Utiliser un intervalle personnalisé",
    removeDuplicates: "Supprimer les doublons",
    grpRetentionFeed: "RÉTENTION",
    retentionFeedNote: "Désactivé signifie utiliser les valeurs par défaut des paramètres.",
    articlesUnit: "articles",
    daysUnit: "jours",
    applyToAllFeeds: "Appliquer à tous les flux",
    savedToast: "Enregistré",
    confirmApplyAll: "Appliquer ces paramètres à tous les flux ?",
    applyToAllBtn: "Appliquer à tous",
    appliedToOthers: (n) => `Appliqué à ${n} autre${n === 1 ? "" : "s"} flux`,
    // Shortcut groups & actions
    kgReading: "LECTURE",
    kgSize: "TAILLE",
    kgMarking: "MARQUAGE",
    kgSelection: "SÉLECTION",
    kgOther: "AUTRES",
    ka_next: "Article suivant",
    ka_prev: "Article précédent",
    ka_extendNext: "Étendre la sélection vers le bas",
    ka_extendPrev: "Étendre la sélection vers le haut",
    ka_openBrowser: "Ouvrir dans le navigateur",
    ka_star: "Ajouter ou retirer des favoris",
    ka_toggleRead: "Marquer comme lu/non lu",
    ka_markAllRead: "Tout marquer comme lu",
    ka_labels: "Étiquettes",
    ka_delete: "Supprimer",
    ka_selectAll: "Tout sélectionner",
    ka_undo: "Annuler la dernière suppression",
    ka_search: "Rechercher",
    ka_update: "Tout actualiser",
    ka_addFeed: "Ajouter un flux",
    ka_settings: "Paramètres",
    ka_textBigger: "Agrandir le texte des articles",
    ka_textSmaller: "Réduire le texte des articles",
    ka_textReset: "Taille normale du texte des articles",
    ka_uiBigger: "Agrandir le texte de l'interface",
    ka_uiSmaller: "Réduire le texte de l'interface",
    ka_uiReset: "Taille normale du texte de l'interface",
    ka_quit: "Quitter",
    delKeyName: "Suppr",
    bytesUnits: ["o", "Ko", "Mo", "Go"],
    removeLabelChip: "Retirer les étiquettes",
    noLabelsInMenu: "Aucune étiquette pour l'instant",
  },
};

let currentLang = (() => {
  try { return localStorage.getItem("ui.lang") === "fr" ? "fr" : "en"; } catch { return "en"; }
})();
function t(key, ...args) {
  const val = I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
  return typeof val === "function" ? val(...args) : val;
}
function loc() { return currentLang === "fr" ? "fr-FR" : "en-US"; }

function applyLanguage(lang) {
  currentLang = lang === "fr" ? "fr" : "en";
  document.documentElement.lang = currentLang;
  try { localStorage.setItem("ui.lang", currentLang); } catch {}
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (k) el.textContent = t(k);
  });
  document.querySelectorAll("[data-tipkey]").forEach((el) => {
    el.dataset.tip = t(el.dataset.tipkey);
  });
  const feedMarkAll = document.querySelector('#feedsbar [data-cmd="markall"]');
  if (feedMarkAll) {
    feedMarkAll.dataset.tip = t("markAllFeedsRead");
    feedMarkAll.title = t("markAllFeedsRead");
    const lbl = feedMarkAll.querySelector(".tlabel");
    if (lbl) lbl.textContent = t("markAllFeedsRead");
  }
  const q = $("#q");
  if (q) q.placeholder = t("searchPlaceholder");
  const ch = $("#cats-head");
  if (ch) ch.title = ch.getAttribute("aria-expanded") === "true" ? t("categories") : t("expandCategories");
  const colT = document.querySelector('#listhead [data-sort="title"]');
  const colD = document.querySelector('#listhead [data-sort="date"]');
  if (colT) colT.dataset.label = t("colTitle");
  if (colD) colD.dataset.label = t("colDate");
  paintSortHead();
  if (!state.selected) {
    const empty = $("#article > .empty");
    if (empty) empty.textContent = t("selectArticle");
  }
  document.querySelectorAll(".tb-more").forEach((b) => b.setAttribute("aria-label", t("more")));
  setStarButton($("#btn-star2"), !!state.current?.starred);
  refreshKeyTips();
  fitToolbars();
}

// A silent exception in here looks exactly like "the buttons do nothing", so
// surface anything that escapes.
window.addEventListener("error", (e) =>
  toast(t("errorPrefix") + (e.error?.message || e.message)));
window.addEventListener("unhandledrejection", (e) =>
  toast(t("errorPrefix") + (e.reason?.message || e.reason)));

const $ = (s) => document.querySelector(s);

/// Filled in from the app itself at start-up, so the About page cannot drift
/// from tauri.conf.json.
let APP_VERSION = "1.2.0";
const displayVersion = () => (APP_VERSION || "1.2.0").replace(/^(\d+\.\d+)\.0$/, "$1");
window.__TAURI__.app?.getVersion?.()
  .then((v) => { if (v) APP_VERSION = v; })
  .catch(() => {});

/// Set while the Shortcuts page is waiting for a key, so the key is
/// recorded instead of acted on.
let keyCapture = null;

const state = {
  /// null until the user picks a feed, folder or category: the list starts
  /// empty rather than guessing what to show.
  scope: null,
  scopeName: "",
  items: [],
  /// Which article the reading pane is showing.
  selected: null,
  /// The ArticleView for `selected`, kept so the toolbar still knows the
  /// starred state after the row drops out of the list.
  current: null,
  /// Which articles toolbar actions apply to. Usually mirrors `selected`,
  /// but ctrl- and shift-click let it hold many.
  sel: new Set(),
  /// Where a shift-click range starts from.
  anchor: null,
  tree: [],
  labels: [],
  query: "",
  /// More rows exist past the ones loaded; scrolling near the end fetches
  /// the next page.
  more: false,
  loadingMore: false,
  /// Site icons by feed id, as data: URLs. Feeds without one show a letter.
  icons: {},
  /// `date`, `title`, `author` or `feed`; a leading `-` means descending.
  sort: (() => { try { return localStorage.getItem("sort") || "-date"; } catch { return "-date"; } })(),
  /// scope|query|sort of the rows in `items`, so a reload of the same list
  /// keeps as many rows as were loaded instead of snapping back to one page.
  listKey: "",
};

/// The focused article's list row, or null. It can legitimately be missing:
/// open an article in Unread, it is marked read, and the next list reload
/// drops it. Everything that reaches for it has to cope with that — not
/// coping is what threw "cannot read properties of undefined".
function focusedItem() {
  return itemById(state.selected) || null;
}

/// The loaded article with this id. Indexed once per list rather than
/// searched each time: redrawing a 5,000-article selection searched the
/// whole list once per row. The list is only ever replaced, never edited in
/// place, so a new array means a new index.
let idIndex = null, idIndexOf = null;
function itemById(id) {
  if (idIndexOf !== state.items) {
    idIndex = new Map(state.items.map((i) => [i.id, i]));
    idIndexOf = state.items;
  }
  return idIndex.get(id);
}

/// What a toolbar action should act on: the selection if there is one, else
/// whatever the reading pane is showing.
function targetIds() {
  if (state.sel.size) return [...state.sel];
  return state.selected ? [state.selected] : [];
}

/// Rows for ids that are still in the list. Ids that are not (already
/// deleted, filtered out) are simply absent rather than undefined.
function itemsFor(ids) {
  const want = new Set(ids);
  return state.items.filter((i) => want.has(i.id));
}

function setSelection(ids, { anchor } = {}) {
  state.sel = new Set(ids);
  if (anchor !== undefined) state.anchor = anchor;
  renderSelection();
}

/// The selection as the rows on screen show it. Only rows whose state
/// changed are touched: going over every row on each keypress got slow with
/// thousands of rows loaded.
let shownSel = new Set();
function renderSelection() {
  if ($("#list")) {
    for (const id of shownSel) if (!state.sel.has(id)) { const n = rowNode(id); if (n) n.dataset.sel = "false"; }
    for (const id of state.sel) if (!shownSel.has(id)) { const n = rowNode(id); if (n) n.dataset.sel = "true"; }
    shownSel = new Set(state.sel);
  }
  const badge = $("#selcount");
  if (badge) {
    badge.textContent = state.sel.size > 1 ? t("selectedCount", state.sel.size) : "";
    badge.classList.toggle("show", state.sel.size > 1);
  }
}

/// WebView2 does not implement window.prompt at all, and confirm is
/// unreliable across Tauri's platforms. Both are replaced with an in-app
/// modal that behaves the same everywhere.
/// True while any dialog is up. A second one is refused rather than stacked:
/// otherwise a button clicked again while its dialog is still open spawns
/// another, and another, each darkening the backdrop further.
function modalOpen() {
  return !!document.querySelector(".modal-back");
}

function ask({ title, placeholder = "", value = "", confirmLabel = t("ok"), danger = false }) {
  if (modalOpen()) return Promise.resolve(null);
  return new Promise((resolve) => {
    const back = document.createElement("div");
    back.className = "modal-back";
    // Escaped: titles carry feed and label names, which can contain quotes.
    back.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="modal-title">${esc(title)}</div>
        ${placeholder !== null
          ? `<input class="modal-input" placeholder="${esc(placeholder)}" value="${esc(value)}" spellcheck="false" autocomplete="off">`
          : ""}
        <div class="modal-row">
          <button class="pill" data-cancel>${esc(t("cancel"))}</button>
          <button class="primary${danger ? " danger" : ""}" data-ok>${confirmLabel}</button>
        </div>
      </div>`;
    document.body.append(back);

    const input = back.querySelector(".modal-input");
    const done = (v) => { back.remove(); document.removeEventListener("keydown", key, true); resolve(v); };
    const key = (e) => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(null); }
      if (e.key === "Enter") {
        // Enter on Cancel is a press of Cancel, which the button does itself.
        // Taking every Enter as OK meant tabbing to Cancel and pressing Enter
        // removed the feed anyway.
        const f = document.activeElement;
        if (f && back.contains(f) && f !== input && !f.matches("[data-ok]")) return;
        e.preventDefault(); e.stopPropagation(); done(input ? input.value.trim() : true);
      }
    };

    back.querySelector("[data-cancel]").onclick = () => done(null);
    back.querySelector("[data-ok]").onclick = () => done(input ? input.value.trim() : true);
    back.onclick = (e) => { if (e.target === back) done(null); };
    document.addEventListener("keydown", key, true);
    if (input) { input.focus(); input.select(); } else back.querySelector("[data-ok]").focus();
  });
}

/// A list of choices in a modal; resolves to the chosen value, or null.
function choose({ title, options }) {
  if (modalOpen()) return Promise.resolve(null);
  return new Promise((resolve) => {
    const back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="modal-title">${esc(title)}</div>
        <div class="choices">
          ${options.map((o, i) => `
            <button class="choice" data-choice="${i}"${o.disabled ? " disabled" : ""}>
              <span class="c1">${esc(o.label)}${o.note ? ` <span class="faint">· ${esc(o.note)}</span>` : ""}</span>
              ${o.sub ? `<span class="c2">${esc(o.sub)}</span>` : ""}
            </button>`).join("")}
        </div>
        <div class="modal-row"><button class="pill" data-cancel>${esc(t("cancel"))}</button></div>
      </div>`;
    document.body.append(back);
    const done = (v) => { back.remove(); document.removeEventListener("keydown", key, true); resolve(v); };
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(null); } };
    back.querySelectorAll("[data-choice]").forEach((b) => {
      b.onclick = () => done(options[+b.dataset.choice].value);
    });
    back.querySelector("[data-cancel]").onclick = () => done(null);
    back.onclick = (e) => { if (e.target === back) done(null); };
    document.addEventListener("keydown", key, true);
    back.querySelector("[data-choice]:not([disabled])")?.focus();
  });
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._h);
  el._h = setTimeout(() => el.classList.remove("show"), 2200);
}
/// Apply the colours carried on `data-bg` / `data-fg`.
///
/// Tauri rewrites the configured CSP and puts a nonce on `style-src`. Under
/// CSP Level 3 a nonce makes `'unsafe-inline'` inert for *style attributes as
/// well as style elements*, so every colour this app wrote into a style
/// attribute inside innerHTML was silently dropped — which is why feed
/// avatars, label swatches and label chips all rendered with no colour.
///
/// CSP does not govern the CSSOM, so setting the property from script works
/// everywhere. Anything whose colour is computed at runtime goes through here;
/// anything with a fixed colour belongs in the stylesheet.
function paint(root) {
  (root || document).querySelectorAll("[data-bg]").forEach((el) => {
    el.style.background = el.dataset.bg;
    if (el.dataset.fg) el.style.color = el.dataset.fg;
  });
}

/// `<option>`s for `values`, with `selected` chosen. `label` and `value`
/// say how to show and identify each one.
function optionsHtml(values, selected, label = (x) => x, value = (x) => x) {
  return values.map((x) => {
    const v = value(x);
    return `<option value="${esc(v)}"${String(v) === String(selected) ? " selected" : ""}>${esc(label(x))}</option>`;
  }).join("");
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function tint(str) {
  let h = 0;
  for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) % 360;
  // Commas, not spaces. The space-separated form is CSS Color 4, and the
  // WebKitGTK builds on older distributions drop the declaration outright —
  // which is why every feed's avatar was a bare letter on no background.
  return `hsl(${h}, 32%, 34%)`;
}
function when(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const days = daysAgo(d);
  if (days <= 0) return d.toLocaleTimeString(loc(), { hour: "2-digit", minute: "2-digit" });
  if (days < 7) return d.toLocaleDateString(loc(), { weekday: "short" }) + " " +
                       d.toLocaleTimeString(loc(), { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString(loc(), { day: "numeric", month: "short" });
}
/// Calendar days between `d` and today: 0 today, 1 yesterday. Counting
/// 24-hour periods back from midnight made yesterday 0, so yesterday's
/// articles were grouped under Today and shown with no day.
function daysAgo(d) {
  const a = new Date(d); a.setHours(0, 0, 0, 0);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((today - a) / 86400000);
}
function dayKey(iso) {
  const d = new Date(iso); if (isNaN(d)) return t("older");
  const days = daysAgo(d);
  if (days <= 0) return t("today");
  if (days === 1) return t("yesterday");
  if (days < 7) return t("thisWeek");
  return t("older");
}

const CLOSE_ICON = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const STAR_SHAPE = "M8 2.3l1.75 3.66 3.95.55-2.87 2.78.7 3.99L8 11.4l-3.53 1.88.7-3.99L2.3 6.51l3.95-.55z";
const STAR_OUTLINE = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="${STAR_SHAPE}" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
/// The toolbar star has to change shape as well as colour: a stroke-only
/// glyph in a warm colour still reads as "not starred".
function setStarButton(el, on) {
  if (!el) return;
  el.classList.toggle("on", !!on);
  // Only the icon changes: replacing the whole button dropped its text label,
  // and the tooltip named S even when the shortcut had been changed.
  const tpl = document.createElement("template");
  tpl.innerHTML = on ? STAR_SOLID : STAR_OUTLINE;
  const icon = tpl.content.firstElementChild;
  icon.setAttribute("aria-hidden", "true");
  const old = el.querySelector("svg");
  if (old) {
    icon.setAttribute("width", old.getAttribute("width"));
    icon.setAttribute("height", old.getAttribute("height"));
    old.replaceWith(icon);
  } else el.prepend(icon);
  el.setAttribute("aria-pressed", String(!!on));
  // What refreshKeyTips reads, so a later shortcut change keeps "Unstar".
  el.dataset.keyaction = "star";
  el.dataset.tip = on ? t("cmdUnstar") : t("cmdStar");
  const k = keyHint("star");
  el.title = k ? `${el.dataset.tip} (${k})` : el.dataset.tip;
}

/// A filled blue disc for unread, a hollow ring for read. Rendering both as
/// the same element keeps the click target in one place.
const DOT = '<i></i>';

const STAR_SOLID   = `<svg width="14" height="14" viewBox="0 0 16 16"><path d="${STAR_SHAPE}" fill="currentColor"/></svg>`;

// ------------------------------------------------------------------ feed tree
async function loadTree() {
  const focusedScope = document.activeElement?.closest?.("#tree .node, #catlist .node")?.dataset.scope || null;
  const [tree, c, labelRows] = await Promise.all([
    invoke("feed_tree"),
    invoke("counts"),
    invoke("labels").catch(() => []),
  ]);
  state.tree = tree;
  state.labels = labelRows;

  // --- feeds ---------------------------------------------------------------
  const el = $("#tree");
  el.innerHTML = "";
  if (tree.length) {
    const walk = (nodes, depth) => {
      for (const n of nodes) {
        el.append(row({
          scope: (n.is_folder ? "folder:" : "feed:") + n.id,
          label: n.title, count: n.unread, depth, node: n,
        }));
        if (n.children.length && n.expanded !== false) walk(n.children, depth + 1);
      }
    };
    walk(tree, 0);
  } else {
    el.insertAdjacentHTML("beforeend",
      `<div class="empty nofeeds">${esc(t("noFeedsYet"))}</div>`);
  }

  // --- categories, below the feeds ----------------------------------------
  const cats = $("#catlist");
  cats.innerHTML = "";
  // The tone is a class rather than a colour, because a colour would have to
  // ride in on a style attribute and those do not survive the CSP.
  const smart = [
    ["unread", t("unread"), c.unread, ICON_DOT, "unread"],
    ["all", t("allArticles"), c.total, ICON_INBOX, "dim"],
    ["starred", t("starred"), c.starred, ICON_STAR, "star"],
    ["deleted", t("trash"), null, ICON_TRASH, "dim"],
  ];
  for (const [scope, label, n, icon, tone] of smart)
    cats.append(row({ scope, label, count: n, depth: 0, icon, tone }));

  if (labelRows.length) {
    cats.insertAdjacentHTML("beforeend", `<div class="caption labcap">${esc(t("labelsUpper"))}</div>`);
    for (const l of labelRows) {
      const r = row({
        scope: "label:" + l.id, label: l.name, count: l.count, depth: 0,
        swatch: l.color_bg || "var(--ink-4)",
      });
      r.dataset.labelId = String(l.id);
      r.ondblclick = (e) => { e.preventDefault(); editLabelById(l.id); };
      cats.append(r);
    }
  }
  if (focusedScope) {
    const keep = document.querySelector(`#tree .node[data-scope="${focusedScope}"], #catlist .node[data-scope="${focusedScope}"]`);
    keep?.focus({ preventScroll: true });
  }
}

const ICON_INBOX = '<path d="M2 9.5h3l1 1.8h4l1-1.8h3M2.6 9.2l1.8-5.1a1 1 0 0 1 .95-.7h5.3a1 1 0 0 1 .95.7l1.8 5.1v2.9a1 1 0 0 1-1 1H3.6a1 1 0 0 1-1-1z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>';
const ICON_DOT = '<circle cx="8" cy="8" r="3.4" fill="currentColor"/>';
const ICON_STAR = `<path d="${STAR_SHAPE}" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>`;
const ICON_TRASH = '<path d="M2.6 4.4h10.8M4 4.4l.7 8.1a1 1 0 0 0 1 .9h4.6a1 1 0 0 0 1-.9l.7-8.1M6 4.4V3a.9.9 0 0 1 .9-.9h2.2a.9.9 0 0 1 .9.9v1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>';
const FOLDER_CLOSED_ICON = '<svg class="folder-ico" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M2.5 5.8A1.8 1.8 0 0 1 4.3 4h3.6l1.5 1.8h6.3a1.8 1.8 0 0 1 1.8 1.8v6.9a1.8 1.8 0 0 1-1.8 1.8H4.3a1.8 1.8 0 0 1-1.8-1.8V5.8Z" fill="#253247" stroke="#475569" stroke-width="1.25" stroke-linejoin="round"/><path d="M4.2 4h3.6l1.5 1.8h6.3" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/></svg>';
const FOLDER_OPEN_ICON = '<svg class="folder-ico" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M2.5 6A1.7 1.7 0 0 1 4.2 4.3h3.4l1.4 1.7h6.2a1.7 1.7 0 0 1 1.7 1.7V9H3.7l-1.2 6.2V6Z" fill="#1E293B" stroke="#38BDF8" stroke-width="1.25" stroke-linejoin="round"/><path d="M2.6 15.8L4.2 9.4h13.5l-1.6 6.4a1.2 1.2 0 0 1-1.15.9H3.75a1.1 1.1 0 0 1-1.15-.9Z" fill="#2B3B54" stroke="#7DD3FC" stroke-width="1.3" stroke-linejoin="round"/></svg>';

/// A feed's site icon, or a coloured letter when it has none.
function feedIcon(feedId, title, cls) {
  const src = state.icons[feedId];
  if (src) return `<img class="favicon img ${cls}" src="${esc(src)}" alt="" draggable="false">`;
  return `<span class="favicon ${cls}" data-bg="${esc(tint(title))}">${esc((title || "?").trim()[0] || "?").toUpperCase()}</span>`;
}

// ------------------------------------------------------------ text size
// The reading pane's text size, per machine. Applied with CSS zoom on the
// article column, as a browser's zoom would, so images and the column
// width grow with the text.
const TEXT_STEPS = [0.8, 0.9, 1, 1.1, 1.2, 1.35, 1.5, 1.75, 2];
function textScale() {
  let v = 1;
  try { v = Number(localStorage.getItem("textScale")) || 1; } catch {}
  return TEXT_STEPS.includes(v) ? v : 1;
}
function setTextScale(v, { quiet = false } = {}) {
  document.documentElement.style.setProperty("--text-scale", String(v));
  try { localStorage.setItem("textScale", String(v)); } catch {}
  if (!quiet) toast(t("textSizeToast", Math.round(v * 100)));
  const out = document.querySelector("[data-textsize]");
  if (out) out.textContent = `${Math.round(v * 100)}%`;
}
function textBigger() {
  const i = TEXT_STEPS.indexOf(textScale());
  setTextScale(TEXT_STEPS[Math.min(TEXT_STEPS.length - 1, i + 1)]);
}
function textSmaller() {
  const i = TEXT_STEPS.indexOf(textScale());
  setTextScale(TEXT_STEPS[Math.max(0, i - 1)]);
}
function textReset() { setTextScale(1); }

// ------------------------------------------------------- interface size
// Text everywhere outside the article, per machine. The stylesheet
// multiplies every such font size, and the height of every box that holds a
// line of text, by --fs; panel widths and icons stay as they are, so the
// window keeps its layout and the toolbars move what no longer fits into
// their » menu (fitToolbars).
const UI_STEPS = [0.9, 1, 1.1, 1.2, 1.35, 1.5];
function uiFont() {
  let v = 1;
  try { v = Number(localStorage.getItem("uiFont")) || 1; } catch {}
  return UI_STEPS.includes(v) ? v : 1;
}
function setUiFont(v, { quiet = false } = {}) {
  document.documentElement.style.setProperty("--fs", String(v));
  try { localStorage.setItem("uiFont", String(v)); } catch {}
  if (!quiet) toast(t("uiTextSizeToast", Math.round(v * 100)));
  const out = document.querySelector("[data-uifont]");
  if (out) out.textContent = `${Math.round(v * 100)}%`;
  fitToolbars();
}
function uiBigger() {
  const i = UI_STEPS.indexOf(uiFont());
  setUiFont(UI_STEPS[Math.min(UI_STEPS.length - 1, i + 1)]);
}
function uiSmaller() {
  const i = UI_STEPS.indexOf(uiFont());
  setUiFont(UI_STEPS[Math.max(0, i - 1)]);
}
function uiReset() { setUiFont(1); }

/// Icons arrive as data: URLs, which can be tens of KB each. Written into
/// every row they made the list's HTML megabytes long, rebuilt on each
/// click; turned into short blob: URLs once, each row carries a reference.
async function loadIcons() {
  let raw = {};
  try { raw = await invoke("feed_icons") || {}; } catch {}
  const old = state.icons;
  const next = {};
  const kept = new Set();
  for (const [id, url] of Object.entries(raw)) {
    // An icon that has not changed keeps its address, so the rows showing it
    // are left alone when a batch of new icons arrives.
    if (iconData[id] === url && old[id]) { next[id] = old[id]; kept.add(old[id]); }
    else next[id] = blobUrl(url) || url;
  }
  iconData = raw;
  state.icons = next;
  for (const u of Object.values(old)) if (u.startsWith("blob:") && !kept.has(u)) URL.revokeObjectURL(u);
}
let iconData = {};
function blobUrl(dataUrl) {
  try {
    if (typeof URL.createObjectURL !== "function") return null;
    const m = dataUrl.match(/^data:([^;,]+);base64,(.*)$/);
    if (!m) return null;
    const bin = atob(m[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes], { type: m[1] }));
  } catch { return null; }
}

function row(opts) {
  const { scope, label, count, depth, node } = opts;
  // A div, not a button. Chromium refuses to start a drag from a form control,
  // so tree rows built as <button> were undraggable in WebView2 however the
  // draggable attribute was set. role and tabindex keep it a button to
  // assistive tech and to the keyboard.
  const b = document.createElement("div");
  b.className = "node";
  b.setAttribute("role", "button");
  b.tabIndex = 0;
  b.style.paddingLeft = 8 + depth * 15 + "px";
  b.setAttribute("aria-current", state.scope === scope ? "true" : "false");
  b.dataset.scope = scope;
  b.dataset.label = label;
  if (node) b.dataset.id = node.id;

  let icon;
  if (node) {
    icon = node.is_folder
      ? `<span class="twisty toggle" data-toggle="${node.id}" role="button"
              aria-label="${node.expanded === false ? esc(t("expand")) : esc(t("collapse"))}" aria-expanded="${node.expanded !== false}">
           <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M4 6.5L8 10.5l4-4" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${node.expanded === false ? FOLDER_CLOSED_ICON : FOLDER_OPEN_ICON}`
      : feedIcon(node.id, label, "");
  } else if (opts.swatch) {
    icon = `<span class="twisty dotwrap"><span class="swatch-dot" data-bg="${esc(opts.swatch)}"></span></span>`;
  } else if (opts.icon) {
    icon = `<svg class="caticon" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" data-tone="${esc(opts.tone || "")}">${opts.icon}</svg>`;
  } else {
    icon = '<span class="twisty"></span>';
  }

  const tail = node?.broken
    ? `<span class="warnicon" title="${esc(t("lastUpdateFailed"))}"><svg width="12" height="12" viewBox="0 0 16 16" fill="none">
         <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.3"/>
         <path d="M8 5.2v3.6M8 11.1v.1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>`
    : `<span class="count">${count ? count : ""}</span>`;

  b.innerHTML = `${icon}<span class="label">${esc(label)}</span>${tail}`;
  paint(b);
  b.onclick = (e) => {
    // The chevron folds the folder; the rest of the row opens it.
    if (e.target.closest("[data-toggle]")) {
      e.stopPropagation();
      return toggleFolder(node);
    }
    b.focus({ preventScroll: true });
    selectScope(scope, label);
  };
  b.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); return; }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      navigateTree(b.closest("#tree, #catlist"), b, e.key, node);
    }
  };
  // Only real feeds and folders move. The smart categories and labels below
  // them are views, not places, so they are not drop targets either.
  if (node) makeDraggable(b, node);
  return b;
}

/// Navigation clavier dans l'arbre des flux et la liste des catégories.
function navigateTree(container, currentEl, key, node) {
  if (!container) return;
  const nodes = [...container.querySelectorAll(".node")];
  const idx = nodes.indexOf(currentEl);
  const focusAndSelect = (el) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView?.({ block: "nearest" });
    selectScope(el.dataset.scope, el.dataset.label);
  };
  if (key === "ArrowDown") {
    if (idx + 1 < nodes.length) focusAndSelect(nodes[idx + 1]);
  } else if (key === "ArrowUp") {
    if (idx > 0) focusAndSelect(nodes[idx - 1]);
  } else if (key === "Home") {
    if (nodes.length) focusAndSelect(nodes[0]);
  } else if (key === "End") {
    if (nodes.length) focusAndSelect(nodes[nodes.length - 1]);
  } else if (key === "ArrowRight") {
    if (container.id === "tree" && node?.is_folder && node.expanded === false) {
      toggleFolder(node, true);
    } else if (container.id === "tree" && node?.is_folder && node.children?.length > 0 && idx + 1 < nodes.length) {
      focusAndSelect(nodes[idx + 1]);
    } else if (state.items.length > 0) {
      $("#list")?.focus({ preventScroll: true });
      if (!state.selected || !itemById(state.selected)) step(1);
    }
  } else if (key === "ArrowLeft" && container.id === "tree" && node) {
    if (node.is_folder && node.expanded !== false) {
      toggleFolder(node, false);
    } else if (node.parent_id != null) {
      focusAndSelect(container.querySelector(`.node[data-id="${node.parent_id}"]`));
    }
  }
}

/// Fold or unfold a folder. Persisted on the feed row, so it survives a
/// restart and a QuiteRSS import keeps what was collapsed there.
async function toggleFolder(node, to) {
  const next = to ?? node.expanded === false;
  node.expanded = next;
  try { await invoke("set_expanded", { id: node.id, expanded: next }); }
  catch (e) { toast(String(e)); }
  await loadTree();
  // Keep keyboard focus on the folder that was toggled.
  document.querySelector(`#tree .node[data-id="${node.id}"]`)?.focus();
}

// --------------------------------------------------------- drag and drop
//
// Three drops are possible on one row: above it, below it, or into it when it
// is a folder. The row is split into thirds vertically, which is the same
// gesture every file tree uses, and each gets its own indicator because a
// single highlight would leave the user guessing which one they are about to
// get.

let dragId = null;
let springTimer = null;
let springId = null;

function makeDraggable(el, node) {
  el.draggable = true;
  el.dataset.folder = String(node.is_folder);

  // Double-click opens the feed's properties. On a folder it renames it or
  // folds it, as Settings → Reading says.
  el.ondblclick = (e) => {
    e.preventDefault();
    // Two quick clicks on the chevron are two toggles, not a rename.
    if (e.target.closest?.("[data-toggle]")) return;
    if (node.is_folder && (appSettings || SETTING_DEFAULTS)["feeds.folder_dblclick"] === "toggle") {
      toggleFolder(node);
    } else if (node.is_folder) {
      ask({ title: t("renameFolder"), placeholder: t("namePlaceholder"), value: node.title })
        .then((name) => { if (name) invoke("rename_node", { id: node.id, name }).then(() => renamed(node.id, name)); });
    } else {
      openFeedSettings(node.id);
    }
  };

  el.ondragstart = (e) => {
    dragId = node.id;
    el.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    // Firefox refuses to start a drag without data on the transfer.
    e.dataTransfer.setData("text/plain", String(node.id));
  };
  el.ondragend = () => {
    clearTimeout(springTimer); springId = null;
    dragId = null;
    el.classList.remove("dragging");
    clearDropMarks();
  };

  el.ondragover = (e) => {
    if (dragId === null || dragId === node.id) return;
    // preventDefault is what marks this element as a drop target. Without it
    // on *every* dragover the browser refuses the drop.
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    clearDropMarks();
    const zone = dropZone(e, el, node.is_folder);
    el.classList.add("drop-" + zone);
    // Over a different row now: a folder about to spring open no longer is.
    if (springId !== null && springId !== node.id) {
      clearTimeout(springTimer); springId = null;
    }
    // Hovering over a collapsed folder opens it after a moment, so something
    // can be dropped beside one of its feeds rather than only at the end.
    if (node.is_folder && node.expanded === false && zone === "into") {
      if (springId !== node.id) {
        clearTimeout(springTimer);
        springId = node.id;
        springTimer = setTimeout(() => toggleFolder(node, true), 700);
      }
    } else if (springId === node.id) {
      clearTimeout(springTimer); springId = null;
    }
  };
  el.ondragenter = (e) => {
    if (dragId === null) return;
    e.preventDefault();
  };
  // dragleave also fires when the pointer crosses into a child element, so
  // only clear when it has really left the row.
  el.ondragleave = (e) => {
    if (el.contains(e.relatedTarget)) return;
    el.classList.remove("drop-before", "drop-after", "drop-into");
    if (springId === node.id) { clearTimeout(springTimer); springId = null; }
  };

  el.ondrop = async (e) => {
    if (dragId === null || dragId === node.id) return;
    e.preventDefault();
    e.stopPropagation();
    const zone = dropZone(e, el, node.is_folder);
    const id = dragId;
    dragId = null;
    clearDropMarks();
    try {
      await invoke("move_node", { id, target: node.id, whereTo: zone });
      await loadTree();
    } catch (err) {
      // The backend refuses a folder dropped inside itself, among other
      // things. Say so rather than leaving the tree looking unchanged for no
      // apparent reason.
      toast(String(err));
    }
  };
}

/// Where in the row the pointer is. A feed has no inside, so its row splits in
/// half; a folder reserves its middle for "drop inside".
///
/// The middle band is wide on purpose. Rows are 27px, and 20px in compact, so
/// thirds gave "inside" a 7px target — small enough that dropping into a
/// folder mostly missed. Dropping *beside* a folder is the rarer intent, so
/// the edges get 6px each and the folder keeps the rest.
function dropZone(e, el, isFolder) {
  const r = el.getBoundingClientRect();
  const y = e.clientY - r.top;
  if (!isFolder) return y < r.height / 2 ? "before" : "after";
  const edge = Math.min(6, r.height / 3);
  if (y < edge) return "before";
  if (y > r.height - edge) return "after";
  return "into";
}

function clearDropMarks() {
  document.querySelectorAll(".drop-before, .drop-after, .drop-into")
    .forEach((n) => n.classList.remove("drop-before", "drop-after", "drop-into"));
  $("#tree")?.classList.remove("drop-root");
}

/// Empty space below the tree is the root: dropping there takes a feed out of
/// whatever folder it was in, which is otherwise surprisingly hard to do.
function wireTreeRootDrop() {
  const tree = $("#tree");
  if (!tree) return;
  tree.ondragover = (e) => {
    if (dragId === null || e.target.closest(".node")) return;
    e.preventDefault();
    clearDropMarks();
    tree.classList.add("drop-root");
  };
  tree.ondragleave = () => tree.classList.remove("drop-root");
  tree.ondrop = async (e) => {
    if (dragId === null || e.target.closest(".node")) return;
    e.preventDefault();
    const id = dragId;
    dragId = null;
    clearDropMarks();
    try {
      await invoke("move_node", { id, target: null, whereTo: "into" });
      await loadTree();
    } catch (err) { toast(String(err)); }
  };
}

async function selectScope(scope, label) {
  // Another feed opens at its top. Kept scrolled, it opened mid-list and could
  // ask for its second page straight away.
  if (scope !== state.scope) $("#list").scrollTop = 0;
  state.scope = scope;
  state.scopeName = label;
  // A selection from the previous view means nothing here.
  state.sel = new Set();
  state.anchor = null;
  document.querySelectorAll(".node").forEach((n) =>
    n.setAttribute("aria-current", n.dataset.scope === scope ? "true" : "false"));
  $("#scopename").textContent = label;
  await loadList();
}

/// Back to "nothing selected": empty list, empty reading pane.
async function clearScope() {
  state.scope = null;
  state.scopeName = "";
  state.selected = null;
  state.current = null;
  document.querySelectorAll(".node").forEach((n) => n.setAttribute("aria-current", "false"));
  $("#scopename").textContent = "";
  $("#article").innerHTML = `<div class="empty">${esc(t("selectArticle"))}</div>`;
  await loadList();
}

// ------------------------------------------------------------------ list pane
let loadListTicket = 0;
const PAGE = 500;
/// The most rows a reload asks for, the backend's own limit.
const MAX_ROWS = 20000;

/// What the list shows: the chosen scope, or everything when there is none
/// but the search box has something in it.
function listScope() {
  return state.scope || (state.query.trim() ? "all" : null);
}

/// Which list the scope, search and sort describe; state.listKey is the one
/// on screen.
function listKeyNow() {
  return `${listScope()}|${state.query.trim()}|${state.sort}`;
}

function fetchList(scope, offset, limit) {
  return invoke("news_list", {
    scope,
    limit,
    offset,
    excerpts: false,
    query: state.query.trim() || null,
    sort: state.sort,
  });
}

async function loadList() {
  const scope = listScope();
  if (!scope) {
    state.items = [];
    state.sel = new Set();
    state.anchor = null;
    state.more = false;
    state.listKey = "";
    renderList();
    return;
  }
  // Two quick clicks in the tree can answer out of order. Only the reply to
  // the latest request is used, or the list showed the previous feed under
  // the new one's name, and bulk actions went to the wrong articles.
  const ticket = ++loadListTicket;
  const key = listKeyNow();
  // Reloading the same list (after an update, a delete, marking read) keeps
  // every row that was loaded, so the list does not jump back to one page.
  const limit = key === state.listKey ? Math.min(MAX_ROWS, Math.max(PAGE, state.items.length)) : PAGE;
  const items = await fetchList(scope, 0, limit);
  if (ticket !== loadListTicket || scope !== listScope()) return;
  // The same list again (after an update, a delete, marking read) keeps the
  // rows already on screen and changes only what differs. Drawing every row
  // again froze the window for a second or more with thousands loaded.
  const reuse = key === state.listKey && items.length > 0 && !!$("#list .item")
    && drawnLayout === document.documentElement.dataset.layout;
  const before = reuse ? new Map(state.items.map((i) => [i.id, JSON.stringify(i)])) : null;
  state.items = items;
  state.more = items.length === limit;
  state.listKey = key;
  // A reload can drop rows: read articles leave the Unread scope, deleted ones
  // leave every scope. Stale ids in the selection would make bulk actions
  // operate on things the user can no longer see.
  const live = new Set(state.items.map((i) => i.id));
  state.sel = new Set([...state.sel].filter((id) => live.has(id)));
  if (state.anchor !== null && !live.has(state.anchor)) state.anchor = null;
  if (reuse) reconcileList(before);
  else renderList();
}

/// Bring the rows on screen in line with state.items, given what each row
/// showed before (`before`: id → the article as it was drawn). Rows that are
/// unchanged and still in the list stay where they are; only new, changed or
/// removed ones, and the headings around them, touch the page.
function reconcileList(before) {
  const el = $("#list");
  const paper = document.documentElement.dataset.layout === "newspaper";
  const groupOf = listGrouper();
  rowNode(-1); // make sure the id → row index is built
  const heads = new Map([...el.querySelectorAll(":scope > .group")].map((g) => [g.textContent, g]));

  // What the list should hold, in order, reusing every row and heading that
  // can be reused.
  const want = [];
  const keep = new Set();
  const fresh = [];
  let group = null;
  for (const i of state.items) {
    if (groupOf) {
      const g = groupOf(i);
      if (g !== group) {
        group = g;
        const label = g.toUpperCase();
        let h = heads.get(label);
        if (!h) {
          h = document.createElement("div");
          h.className = "group";
          h.textContent = label;
        }
        heads.delete(label);
        want.push(h);
        keep.add(h);
      }
    }
    let n = rowNodes.get(i.id);
    if (!n || before.get(i.id) !== JSON.stringify(i)) {
      const tpl = document.createElement("template");
      tpl.innerHTML = rowHtml(i, paper);
      n = tpl.content.firstElementChild;
      fresh.push(n);
    }
    want.push(n);
    keep.add(n);
  }
  let marker = el.querySelector(":scope > .more");
  if (state.more) {
    if (!marker) {
      marker = document.createElement("div");
      marker.className = "more";
      marker.textContent = t("loadingMore");
    }
    want.push(marker);
    keep.add(marker);
  }

  // Take out what is gone first, so that what stays does not have to move.
  for (const c of [...el.children]) if (!keep.has(c)) c.remove();
  let at = el.firstElementChild;
  for (const n of want) {
    if (n === at) at = at.nextElementSibling;
    else el.insertBefore(n, at);
  }

  for (const n of fresh) paint(n);
  rowNodes = new Map();
  for (const n of want) if (n.classList.contains("item")) rowNodes.set(Number(n.dataset.id), n);
  // An open card that was kept still holds its article; filling it again
  // would reload every picture in it.
  if (paper && state.current && fresh.includes(rowNodes.get(state.current.id))) fillOpenCard(el);
  renderSelection();
}

/// The next page, when the list is scrolled near its end. The request
/// overlaps the rows already loaded, because articles marked read in Unread
/// have left the scope on the server; duplicates are dropped here.
///
/// No cap on the total: a single request is capped, pages are not, and a stop
/// at 20000 left "Loading more…" showing with older articles out of reach.
async function loadMore() {
  const scope = listScope();
  if (!scope || !state.more || state.loadingMore) return;
  // Only the list on screen pages. Between a feed click or a search and its
  // reply, the rows here belong to the previous list, and their count taken
  // as an offset into the new one skipped rows or mixed the two.
  const key = listKeyNow();
  if (key !== state.listKey) return;
  state.loadingMore = true;
  const ticket = loadListTicket;
  // Where the next page starts on the server: the loaded rows still in the
  // scope. Articles read in Unread (or unstarred in Starred) have left it
  // there but not here, and counting them skipped as many unread articles.
  const still = scope === "unread" ? state.items.filter((i) => !i.read).length
    : scope === "starred" ? state.items.filter((i) => i.starred).length
    : state.items.length;
  const overlap = Math.min(50, still);
  try {
    const page = await fetchList(scope, still - overlap, PAGE + overlap);
    if (ticket !== loadListTicket || key !== state.listKey || key !== listKeyNow()) return;
    const have = new Set(state.items.map((i) => i.id));
    const added = page.filter((i) => !have.has(i.id));
    state.items = state.items.concat(added);
    state.more = page.length === PAGE + overlap;
    appendRows(added);
  } finally {
    state.loadingMore = false;
  }
}

function setSort(sort) {
  state.sort = sort;
  try { localStorage.setItem("sort", sort); } catch {}
  paintSortHead();
  $("#list").scrollTop = 0;
  loadList();
}

/// A click on a column heading sorts by it; a second click reverses.
/// Dates start newest first, text starts A to Z.
function toggleSort(key) {
  const cur = state.sort.replace(/^-/, "");
  if (cur === key) setSort(state.sort.startsWith("-") ? key : `-${key}`);
  else setSort(key === "date" ? "-date" : key);
}

function paintSortHead() {
  const key = state.sort.replace(/^-/, "");
  const arrow = state.sort.startsWith("-") ? " ▼" : " ▲";
  document.querySelectorAll("#listhead [data-sort]").forEach((b) => {
    const on = b.dataset.sort === key;
    b.setAttribute("aria-sort", on ? (state.sort.startsWith("-") ? "descending" : "ascending") : "none");
    b.textContent = b.dataset.label + (on ? arrow : "");
  });
}

/// The chips a row shows for its labels. In compact density there is no room
/// for words, so they collapse to coloured squares that still carry the name
/// as a tooltip.
function labelChips(ids) {
  if (!ids?.length || !state.labels.length) return "";
  const dense = document.documentElement.dataset.density === "compact";
  const chips = ids
    .map((id) => state.labels.find((l) => l.id === id))
    .filter(Boolean)
    .map((l) => {
      const bg = l.color_bg || "var(--ink-4)";
      const fg = l.color_text || "#fff";
      return dense
        ? `<span class="lchip dotonly" data-bg="${esc(bg)}" title="${esc(l.name)}"></span>`
        : `<span class="lchip" data-bg="${esc(bg)}" data-fg="${esc(fg)}">${esc(l.name)}</span>`;
    })
    .join("");
  return chips ? `<span class="lchips">${chips}</span>` : "";
}

function marksHtml(i) {
  return `<div class="marks">
    <button class="star${i.starred ? " on" : ""}" data-star="${i.id}"
            aria-label="${esc(i.starred ? t("removeStarAria") : t("addStarAria"))}">${i.starred ? STAR_SOLID : STAR_OUTLINE}</button>
    <button class="dot" data-dot="${i.id}" aria-pressed="${!i.read}"
            aria-label="${esc(i.read ? t("markAsUnread") : t("markAsRead"))}"
            title="${esc(i.read ? t("markAsUnread") : t("markAsRead"))}">${DOT}</button>
  </div>`;
}

function metaHtml(i) {
  return `<div class="m">
    ${feedIcon(i.feed_id, i.feed_title, "tiny feed")}
    <span class="feed">${esc(i.feed_title)}</span>
    <span class="feed faint">·</span>
    <span>${when(i.published)}</span>
    ${labelChips(i.labels)}
  </div>`;
}

/// What a row is grouped under, for the headings between rows. They follow
/// the sort: days for date, the feed or author for those, none for title,
/// where they would be one per row.
function listGrouper() {
  const sortKey = state.sort.replace(/^-/, "");
  return sortKey === "date" ? (i) => dayKey(i.published)
    : sortKey === "feed" ? (i) => i.feed_title || "?"
    : sortKey === "author" ? (i) => i.author || t("noAuthor")
    : null;
}

function rowHtml(i, paper) {
  if (paper) {
    // The focused card carries the whole article; the rest show an excerpt.
    // state.current is filled in by openArticle, so a card is "loading"
    // between the click and the fetch returning.
    const open = state.selected === i.id;
    const body = open
      ? (state.current
          ? `<div class="full"><div class="prose" data-prose="${i.id}"></div></div>`
          : `<div class="ex">${esc(state.failed === i.id ? t("couldNotLoadArticle") : t("loading"))}</div>`)
      : (i.excerpt ? `<div class="ex">${esc(i.excerpt)}</div>` : "");
    return `<div class="item${i.read ? " read" : ""}" data-id="${i.id}"
                  aria-selected="${open}" data-sel="${state.sel.has(i.id)}">
      <div class="head">
        ${marksHtml(i)}
        <div class="body">
          <div class="t">${esc(i.title)}</div>
          ${metaHtml(i)}
        </div>
      </div>
      ${body}
      ${open ? `<div class="cardbar">
        <button class="pill" data-open="${i.id}"${i.link ? "" : " disabled"}>${esc(t("cmdOpenExt"))}</button>
        <button class="pill" data-collapse="${i.id}">${esc(t("collapse"))}</button>
      </div>` : ""}
    </div>`;
  }
  return `<div class="item${i.read ? " read" : ""}" data-id="${i.id}"
                aria-selected="${state.selected === i.id}"
                data-sel="${state.sel.has(i.id)}">
    ${marksHtml(i)}
    <div class="body">
      <div class="t">${esc(i.title)}</div>
      ${metaHtml(i)}
    </div>
  </div>`;
}

/// Rows and their headings, continuing from the heading `group`.
function rowsHtml(items, group) {
  const paper = document.documentElement.dataset.layout === "newspaper";
  const groupOf = listGrouper();
  let html = "";
  for (const i of items) {
    if (groupOf) {
      const g = groupOf(i);
      if (g !== group) { group = g; html += `<div class="group">${esc(g.toUpperCase())}</div>`; }
    }
    html += rowHtml(i, paper);
  }
  return html;
}

/// The row element for each article id on screen. Built once per full draw
/// and kept up to date by the partial ones, so finding a row does not mean
/// searching every row, which made select-all quadratic.
let rowNodes = null;
/// The layout the rows on screen were drawn for: cards and plain rows are
/// different markup, so a reload after switching must draw them all again.
let drawnLayout = null;
function rowNode(id) {
  if (!rowNodes) {
    rowNodes = new Map();
    $("#list").querySelectorAll(".item").forEach((n) => rowNodes.set(Number(n.dataset.id), n));
  }
  return rowNodes.get(id);
}

/// The open card in the newspaper layout holds the article itself.
function fillOpenCard(el) {
  if (document.documentElement.dataset.layout !== "newspaper" || !state.current) return;
  const host = el.querySelector(`[data-prose="${state.current.id}"]`);
  if (!host) return;
  // Sanitised server-side by ammonia, same as the reading pane.
  host.innerHTML = state.current.html;
  host.querySelectorAll("a[href]").forEach((link) => {
    link.onclick = (e) => { e.preventDefault(); openUrl(link.href); };
  });
}

/// Draw the whole list. Only for a different list (another feed, a reload,
/// a new sort or layout): a change to a few rows goes through redrawRows, and
/// a new page through appendRows. Rebuilding every loaded row on each J or K
/// got slower the further down the list had been scrolled.
function renderList() {
  const el = $("#list");
  const q = state.query.trim().toLowerCase();
  const items = visibleItems();
  rowNodes = null;
  shownSel = new Set(state.sel);
  drawnLayout = document.documentElement.dataset.layout;

  if (!items.length) {
    el.innerHTML = `<div class="empty">${esc(
      !listScope() ? t("selectFeed") : q ? t("noResults") : t("nothingHere"))}</div>`;
    renderSelection();
    return;
  }

  let html = rowsHtml(items, null);
  if (state.more) html += `<div class="more">${esc(t("loadingMore"))}</div>`;
  el.innerHTML = html;
  paint(el);
  fillOpenCard(el);
  renderSelection();
}

/// Draw these articles' rows again, leaving the rest of the list alone. For
/// changes that cannot move a row or its heading: read, starred, opened,
/// labelled.
function redrawRows(ids) {
  const el = $("#list");
  const paper = document.documentElement.dataset.layout === "newspaper";
  for (const id of new Set(ids)) {
    if (id === null || id === undefined) continue;
    const node = rowNode(id);
    const item = itemById(id);
    if (!node || !item) continue;
    const tpl = document.createElement("template");
    tpl.innerHTML = rowHtml(item, paper);
    const fresh = tpl.content.firstElementChild;
    paint(tpl.content);
    node.replaceWith(fresh);
    rowNodes.set(id, fresh);
    if (paper && state.current?.id === id) fillOpenCard(el);
  }
}

/// Add a page of articles below the ones already drawn.
function appendRows(added) {
  const el = $("#list");
  if (!el.querySelector(".item")) { renderList(); return; }
  el.querySelector(".more")?.remove();
  if (added.length) {
    const before = state.items[state.items.length - added.length - 1];
    const groupOf = listGrouper();
    const tpl = document.createElement("template");
    tpl.innerHTML = rowsHtml(added, before && groupOf ? groupOf(before) : null);
    paint(tpl.content);
    if (rowNodes) tpl.content.querySelectorAll(".item").forEach((n) => rowNodes.set(Number(n.dataset.id), n));
    el.append(tpl.content);
  }
  if (state.more) el.insertAdjacentHTML("beforeend", `<div class="more">${esc(t("loadingMore"))}</div>`);
}

/// Put each row's feed icon in line with state.icons, touching nothing else.
/// Icons are looked up in the background, a few a minute, and redrawing the
/// whole list for each batch froze the window with thousands of rows loaded.
function refreshRowIcons() {
  for (const i of state.items) {
    const icon = rowNode(i.id)?.querySelector(".m .favicon");
    if (!icon) continue;
    const want = state.icons[i.feed_id] || null;
    if ((icon.tagName === "IMG" ? icon.getAttribute("src") : null) === want) continue;
    const tpl = document.createElement("template");
    tpl.innerHTML = feedIcon(i.feed_id, i.feed_title, "tiny feed");
    paint(tpl.content);
    icon.replaceWith(tpl.content);
  }
}

function collapseCard() {
  const was = state.selected;
  state.selected = null;
  state.current = null;
  redrawRows([was]);
}

/// Clicks anywhere in the list, bound once. Handlers set on each row were
/// set again on every row whenever the list was drawn.
function onListClick(e) {
  const el = $("#list");
  const open = e.target.closest("[data-open]");
  if (open) {
    e.stopPropagation();
    const a = itemById(Number(open.dataset.open));
    if (a?.link) openUrl(a.link);
    return;
  }
  if (e.target.closest("[data-collapse]")) {
    e.stopPropagation();
    collapseCard();
    return;
  }
  const star = e.target.closest("[data-star]");
  if (star) {
    e.stopPropagation();
    toggleRowStar(Number(star.dataset.star));
    return;
  }
  const dot = e.target.closest("[data-dot]");
  if (dot) {
    e.stopPropagation();
    toggleRowRead(Number(dot.dataset.dot));
    return;
  }
  const n = e.target.closest(".item");
  if (!n || !el.contains(n)) return;
  const paper = document.documentElement.dataset.layout === "newspaper";
  // In newspaper the article itself is inside the card, so a click on the
  // text, a link or the card's own buttons is not a click on the card.
  if (e.target.closest(".full, .cardbar")) return;
    const id = Number(n.dataset.id);

    if (e.shiftKey && state.anchor !== null) {
      // Range from the anchor to here, in the order the list is showing.
      const visible = visibleItems().map((i) => i.id);
      const a = visible.indexOf(state.anchor);
      const b = visible.indexOf(id);
      if (a >= 0 && b >= 0) {
        const [lo, hi] = a < b ? [a, b] : [b, a];
        setSelection(visible.slice(lo, hi + 1));
        // Shift-click extends the selection without moving the anchor, so a
        // second shift-click re-ranges from the same start.
        openArticle(id, { keepSelection: true });
        return;
      }
    }

    if (e.ctrlKey || e.metaKey) {
      // Toggle one row without disturbing the reading pane.
      const next = new Set(state.sel);
      next.has(id) ? next.delete(id) : next.add(id);
      setSelection(next, { anchor: id });
      return;
    }

    // A plain click on the open card's headline closes it again. Not the
    // second click of a double-click: that one opens the article in the
    // browser, and closing the card underneath it would be a surprise.
    if (paper && state.selected === id && e.detail <= 1) {
      collapseCard();
      return;
    }

    setSelection([id], { anchor: id });
    el.focus({ preventScroll: true });
    openArticle(id, { keepSelection: true });
}

async function toggleRowStar(id) {
  const it = itemById(id);
  if (!it) return;
  it.starred = !it.starred;
  await invoke("set_starred", { ids: [it.id], starred: it.starred });
  if (state.selected === it.id) setStarButton($("#btn-star2"), it.starred);
  redrawRows([it.id]);
  loadTree();
}

async function toggleRowRead(id) {
  const it = itemById(id);
  if (!it) return;
  it.read = !it.read;
  await invoke("set_read", { ids: [it.id], read: it.read });
  redrawRows([it.id]);
  loadTree();
  refreshStatus();
}

$("#list").onclick = onListClick;
$("#list").ondblclick = (e) => {
  const n = e.target.closest(".item");
  if (!n) return;
  const a = itemById(Number(n.dataset.id));
  if (a?.link) openUrl(a.link);
};
$("#list").onkeydown = (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    e.stopPropagation();
    if (e.shiftKey) extendSelection(1); else step(1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    e.stopPropagation();
    if (e.shiftKey) extendSelection(-1); else step(-1);
  } else if (e.key === "Home") {
    const first = visibleItems()[0];
    if (first) {
      e.preventDefault();
      e.stopPropagation();
      openArticle(first.id);
      rowNode(first.id)?.scrollIntoView?.({ block: "nearest" });
    }
  } else if (e.key === "End") {
    const items = visibleItems();
    const last = items[items.length - 1];
    if (last) {
      e.preventDefault();
      e.stopPropagation();
      openArticle(last.id);
      rowNode(last.id)?.scrollIntoView?.({ block: "nearest" });
    }
  } else if (e.key === "ArrowLeft") {
    const cur = document.querySelector('#tree .node[aria-current="true"], #catlist .node[aria-current="true"]');
    if (cur) {
      e.preventDefault();
      e.stopPropagation();
      cur.focus({ preventScroll: true });
      cur.scrollIntoView?.({ block: "nearest" });
    }
  }
};

// --------------------------------------------------------------- reading pane
async function openArticle(id, { keepSelection = false } = {}) {
  const was = state.selected;
  state.selected = id;
  state.current = null;
  state.failed = null;
  // Arriving by keyboard or by "next article" collapses the selection to the
  // one being read; a click has already set it.
  if (!keepSelection) { state.sel = new Set([id]); state.anchor = id; }
  redrawRows([was, id]);
  renderSelection();
  $("#article").innerHTML = `<div class="empty">${esc(t("loading"))}</div>`;

  let a;
  try {
    a = await invoke("article", { id });
  } catch (e) {
    if (state.selected !== id) return;
    $("#article").innerHTML = `<div class="empty">${esc(t("couldNotLoadArticle"))}<br><small>${esc(e)}</small></div>`;
    // In newspaper the reading pane is hidden; the card says it instead of
    // "Loading…" for ever.
    state.failed = id;
    if (document.documentElement.dataset.layout === "newspaper") redrawRows([id]);
    return;
  }
  state.failed = null;
  // Another article was opened while this one loaded. Drawing this one now
  // put the wrong article under the new selection.
  if (state.selected !== id) return;

  $("#article").innerHTML = `
   <div class="col">
    <div class="kicker">
      <span class="src">${esc(a.feed_title)}</span>
      <span class="faint">·</span>
      <span class="when">${a.published ? new Date(a.published).toLocaleString(loc()) : ""}</span>
      ${a.from_feed ? `<span class="chip summarychip">${esc(t("summaryOnlyChip"))}</span>` : ""}
    </div>
    <h1 class="headline">${esc(a.title)}</h1>
    <div class="byline">${a.byline ? esc(a.byline) + " · " : ""}${esc(t("minRead", a.read_minutes))}</div>
    <div class="prose"></div>
   </div>`;

  // a.html is sanitised server-side by ammonia against an allowlist.
  $("#article .prose").innerHTML = a.html;

  // Links inside an article go to the real browser, never the webview.
  $("#article").querySelectorAll("a[href]").forEach((link) => {
    link.onclick = (e) => { e.preventDefault(); openUrl(link.href); };
  });

  $("#article").scrollTop = 0;
  // A summary shown while the full article is still being fetched says so,
  // rather than looking like that is all there is.
  if (a.pending) {
    $("#article .kicker")?.insertAdjacentHTML("beforeend",
      `<span class="chip pendingchip">${esc(t("fetchingFullArticle"))}</span>`);
  }
  $("#openext").disabled = !a.link;
  $("#openext").dataset.href = a.link || "";
  state.current = a;
  setStarButton($("#btn-star2"), a.starred);
  // In newspaper the article is drawn inside its card, which only exists once
  // state.current is filled in.
  if (document.documentElement.dataset.layout === "newspaper") {
    redrawRows([id]);
    // Not every engine has scrollIntoView, and a missing scroll is a cosmetic
    // loss rather than a reason to throw out of the click handler.
    const card = rowNode(id);
    card?.scrollIntoView?.({ block: "nearest" });
  }

  const it = itemById(id);
  if (it && !it.read && settingOn("reading.mark_read_on_open")) {
    it.read = true;
    await invoke("set_read", { ids: [id], read: true });
    redrawRows([id]);
    loadTree();
    refreshStatus();
  }
}

/// The rows the list is showing. Select-all and next/previous work on these.
function visibleItems() {
  // The search runs in the database now, so everything loaded matches.
  return state.items;
}

function selectAllVisible() {
  setSelection(visibleItems().map((i) => i.id));
}

async function step(delta) {
  let items = visibleItems();
  if (!items.length) return;
  const idx = items.findIndex((i) => i.id === state.selected);
  // The focused article can be gone from the list entirely; start from the
  // end we are heading towards rather than off by one.
  let next = idx < 0
    ? items[delta > 0 ? 0 : items.length - 1]
    : items[idx + delta];
  // The last loaded row is not the last article: fetch the next page and go on.
  if (!next && idx >= 0 && state.more) {
    const from = state.selected;
    await loadMore();
    if (state.selected !== from) return;
    items = visibleItems();
    next = items[items.findIndex((i) => i.id === from) + delta];
  }
  if (!next) return;
  // J and K are about articles now. Focus left on a clicked feed made the
  // next Delete remove that feed.
  if (document.activeElement?.closest?.("#tree")) $("#list").focus({ preventScroll: true });
  openArticle(next.id);
  // openArticle has drawn the row by now. Not every engine has scrollIntoView.
  rowNode(next.id)?.scrollIntoView?.({ block: "nearest" });
}

// -------------------------------------------------------------------- actions

/// Spinner on the button, a progress bar under the toolbar, and the name of
/// the feed being fetched in the status line. Without this an update looks
/// like nothing happening followed by a number.
function setUpdating(on, p) {
  const b = $("#btn-update");
  b.classList.toggle("busy", on);
  b.querySelector("svg").classList.toggle("spin", on);
  b.disabled = on;

  const bar = $("#progress");
  bar.classList.toggle("show", on);
  if (p && p.total) {
    bar.style.setProperty("--pct", Math.round((p.done / p.total) * 100) + "%");
  }

  const msg = $("#st-msg");
  if (!on) {
    msg.textContent = "";
    return;
  }
  const text = p && p.total
    ? t("updatingProgress", p.done, p.total, p.title || "")
    : t("updating");
  msg.innerHTML = '<span class="dotpulse"></span>';
  msg.append(text);
}

let manualUpdate = false;
$("#btn-update").onclick = async () => {
  if (manualUpdate) return;
  manualUpdate = true;
  setUpdating(true, { done: 0, total: 1, title: "" });
  try {
    const r = await invoke("update_all");
    toast(r.attempted === 0
      ? t("nothingToUpdate")
      : t("updateSummary", r.new_articles, r.not_modified, r.failed));
    await loadTree();
    await loadList();
    await refreshStatus();
  } catch (e) {
    toast(String(e));
  } finally {
    manualUpdate = false;
    setUpdating(false);
  }
};

const addFeed = async () => {
  const address = await ask({ title: t("cmdAddFeed"), placeholder: t("feedUrlPlaceholder"),
                              confirmLabel: t("add") });
  if (!address) return;
  // A site's address works as well as its feed's: the page is asked which
  // feeds it has.
  toast(t("lookingForFeed"));
  let found;
  try { found = await invoke("discover_feed", { address }); }
  catch (e) {
    // The address could not be checked: it asks for a password, the server
    // is down, or it turns the checker away. It can still be added as it
    // is; a feed that needs signing in then opens its properties for that.
    const typed = address.includes("://") ? address.trim() : `https://${address.trim()}`;
    const needsSignIn = String(e).includes("http 401");
    if (!needsSignIn) {
      const go = await ask({ title: t("couldNotCheckFeed", typed), placeholder: null,
                             confirmLabel: t("addAnyway") });
      if (!go) return;
    }
    found = [{ url: typed, title: null, subscribed: false, signIn: needsSignIn }];
  }
  if (!found.length) return toast(t("noFeedFound"));
  if (!found.some((f) => !f.subscribed)) return toast(t("alreadySubscribed"));
  let url = found.find((f) => !f.subscribed).url;
  if (found.length > 1) {
    url = await choose({
      title: t("siteHasMultipleFeeds"),
      options: found.map((f) => ({
        label: f.title || f.url, sub: f.title ? f.url : "", value: f.url,
        disabled: f.subscribed, note: f.subscribed ? t("subscribed") : "",
      })),
    });
    if (!url) return;
  }
  try {
    const id = await invoke("add_feed", { url, parentId: null });
    await loadTree();
    if (found.find((f) => f.url === url)?.signIn) {
      toast(t("feedNeedsSignIn"));
      return openFeedSettings(id);
    }
    toast(t("addedFetching"));
    const r = await invoke("update_feed_now", { id });
    await loadTree();
    await loadList();
    // The icon, now that the first fetch has told us where the site is.
    invoke("refresh_feed_icon", { id })
      .then(async (found) => { if (found) { await loadIcons(); await loadTree(); refreshRowIcons(); } })
      .catch(() => {});
    toast(r.failed ? t("addedFirstFetchFailed") : t("addedArticles", r.new_articles));
  } catch (e) { toast(String(e)); }
};
$("#btn-addfeed").onclick = addFeed;
$("#btn-addfeed2").onclick = addFeed;

$("#btn-addfolder").onclick = async () => {
  const name = await ask({ title: t("newFolder"), placeholder: t("folderName") });
  if (!name) return;
  await invoke("add_folder", { name, parentId: null });
  loadTree();
};

$("#btn-refreshone").onclick = async () => {
  const cur = document.querySelector('.node[aria-current="true"]');
  if (!cur?.dataset.id) return toast(t("selectFeedFirst"));
  const r = await invoke("update_feed_now", { id: Number(cur.dataset.id) });
  toast(r.failed ? t("updateFailed") : r.not_modified ? t("noChanges") : t("newBadge", r.new_articles));
  loadTree(); loadList();
};

$("#btn-removefeed").onclick = () => removeNode(document.querySelector('.node[aria-current="true"]'));

/// After a rename: redraw the tree, and the list's header when the renamed
/// node is the one being shown.
async function renamed(id, name) {
  const cur = document.querySelector('.node[aria-current="true"]');
  if (cur && Number(cur.dataset.id) === id) {
    state.scopeName = name;
    $("#scopename").textContent = name;
  }
  await loadTree();
}

async function removeNode(cur) {
  if (!cur?.dataset.id) return toast(t("selectFeedFirst"));
  const folder = cur.dataset.scope?.startsWith("folder:");
  const ok = await ask({
    title: folder
      ? t("confirmDeleteFolder", cur.dataset.label)
      : t("confirmDeleteFeed", cur.dataset.label),
    placeholder: null,
    confirmLabel: t("delete"),
    danger: true,
  });
  if (!ok) return;
  await invoke("remove_feed", { id: Number(cur.dataset.id) });
  await clearScope();
  loadTree();
};

// Bulk actions use the "if any are off, turn them all on" rule, which is what
// every mail client does and is the only reading that stays predictable when
// a mixed set is selected.
const toggleStar = async ({ onlyShown = false } = {}) => {
  const ids = onlyShown ? (state.selected ? [state.selected] : []) : targetIds();
  if (!ids.length) return;
  const rows = itemsFor(ids);
  // The focused article may no longer be in the list, in which case the
  // reading pane's own copy is the only state we have.
  const known = rows.length ? rows : (state.current ? [state.current] : []);
  if (!known.length) return;

  const starred = !known.every((i) => i.starred);
  await invoke("set_starred", { ids, starred });
  rows.forEach((i) => { i.starred = starred; });
  if (state.current && ids.includes(state.current.id)) state.current.starred = starred;
  if (ids.includes(state.selected)) setStarButton($("#btn-star2"), starred);
  redrawRows(ids); loadTree();
};
$("#btn-star").onclick = () => toggleStar();
// The reading pane's star is about the article on screen, whatever else is
// selected in the list.
$("#btn-star2").onclick = () => toggleStar({ onlyShown: true });

$("#btn-toggleread").onclick = async () => {
  const ids = targetIds();
  if (!ids.length) return;
  const rows = itemsFor(ids);
  // Nothing in the list to read state from: assume the focused article was
  // marked read on open and flip it back.
  const read = rows.length ? !rows.every((i) => i.read) : false;
  await invoke("set_read", { ids, read });
  rows.forEach((i) => { i.read = read; });
  redrawRows(ids); loadTree(); refreshStatus();
};

$("#btn-delete").onclick = () => deleteArticles(targetIds());

async function deleteArticles(ids) {
  if (!ids.length) return;
  const restoring = state.scope === "deleted";
  await invoke("set_deleted", { ids, deleted: !restoring });
  pushUndo(
    restoring ? t("undoRestore", ids.length) : t("undoDelete", ids.length),
    () => invoke("set_deleted", { ids, deleted: restoring }),
  );
  if (ids.includes(state.selected)) {
    state.selected = null;
    state.current = null;
    $("#article").innerHTML = `<div class="empty">${esc(t("selectArticle"))}</div>`;
  }
  setSelection([]);
  toast(ids.length > 1
    ? (restoring ? t("restoredMany", ids.length) : t("deletedMany", ids.length))
    : (restoring ? t("restoredOne") : t("deletedOne")));
  await loadList(); await loadTree(); await refreshStatus();
}

$("#btn-listmarkall").onclick = async () => {
  // On the feeds toolbar the button is about the feeds: every one of them.
  // Above the article list, and from the keyboard, it is about that list.
  // It is one button copied onto each bar, so it used to mark only the
  // selected feed wherever it was pressed.
  const everything = !!toolbarAnchor?.closest?.("#feedsbar");
  if (!everything && !state.scope) return toast(t("selectFeedFirst"));
  // The backend returns every id it marked, including ones beyond the 500
  // the list loads, so undo puts all of them back.
  const wasUnread = await invoke("mark_scope_read", { scope: everything ? "all" : state.scope });
  const unread = wasUnread.length;
  if (!unread) return toast(everything ? t("noUnread") : t("noUnreadHere"));
  pushUndo(t("undoMarkRead", unread),
           () => invoke("set_read", { ids: wasUnread, read: false }));
  await loadList(); await loadTree(); await refreshStatus();
  toast(everything ? t("markedReadAll", unread) : t("markedRead", unread));
};

$("#btn-prev").onclick = () => step(-1);
$("#btn-next").onclick = () => step(1);
$("#openext").onclick = () => { const h = $("#openext").dataset.href; if (h) openUrl(h); };

$("#btn-import").onclick = async () => {
  let picked;
  try {
    picked = await dialog.open({
      title: t("importTitle"),
      multiple: false,
      directory: false,
      filters: [
        { name: t("filterSubscriptions"), extensions: ["opml", "xml", "db", "sqlite", "sqlite3"] },
        { name: "OPML", extensions: ["opml", "xml"] },
        { name: t("filterQuiteRss"), extensions: ["db", "sqlite", "sqlite3"] },
        { name: t("filterAllFiles"), extensions: ["*"] },
      ],
    });
  } catch (e) {
    return toast(t("couldNotOpenFilePicker", e));
  }
  if (!picked) return;
  // The plugin returns a string, an array, or an object depending on version.
  const path = Array.isArray(picked) ? picked[0] : (picked.path ?? picked);

  try {
    toast(t("importing"));
    const r = await invoke("import_file", { path });
    const bits = [];
    if (r.feeds) bits.push(t("importFeeds", r.feeds));
    if (r.folders) bits.push(t("importFolders", r.folders));
    if (r.news) bits.push(t("importNews", r.news));
    if (r.duplicates) bits.push(t("importDupes", r.duplicates));
    toast(bits.length ? t("importedSummary", bits) : t("nothingNewToImport"));
    if (r.skipped.length) console.warn("import skipped:", r.skipped);
    await loadTree();
    await loadList();
    await refreshStatus();
  } catch (e) { toast(String(e)); }
};

$("#btn-export").onclick = async () => {
  let path;
  try {
    path = await dialog.save({
      title: t("exportTitle"),
      defaultPath: "Z-RSS.opml",
      filters: [{ name: "OPML", extensions: ["opml"] }],
    });
  } catch (e) {
    return toast(t("couldNotOpenSaveDialog", e));
  }
  if (!path) return;
  try {
    const n = await invoke("export_opml", { path });
    toast(t("exportedFeeds", n));
  } catch (e) { toast(String(e)); }
};

// ------------------------------------------------------------------- undo
//
// Only reversible things go on the stack. Deleting an article is a soft delete
// and comes straight back; unsubscribing a feed is a cascade and cannot be
// undone, so it asks first instead of pretending Ctrl+Z will save you.

const undoStack = [];

function pushUndo(label, run) {
  undoStack.push({ label, run });
  if (undoStack.length > 30) undoStack.shift();
}

async function undo() {
  const u = undoStack.pop();
  if (!u) return toast(t("nothingToUndo"));
  try {
    await u.run();
    toast(t("undone", u.label));
    await loadList(); await loadTree(); await refreshStatus();
  } catch (e) {
    toast(String(e));
  }
}

// ---------------------------------------------------------------- context menu
//
// The webview's own menu is Back / Forward / Reload / Inspect Element, which is
// meaningless in an app with no navigation. It is suppressed everywhere except
// text fields, where the native cut/copy/paste is genuinely wanted.

/// Open menus, outermost first. A submenu pushes onto the stack and is popped
/// when the pointer moves back to a shallower level.
let ctxStack = [];

function closeCtx(depth = 0) {
  while (ctxStack.length > depth) ctxStack.pop().remove();
}

/// items: [{ label, run, disabled, danger, checked, items }] or the string "-".
/// An entry with its own `items` opens a submenu on hover.
function showCtx(x, y, items, heading, depth = 0) {
  closeCtx(depth);
  const el = document.createElement("div");
  el.className = "ctx";
  el.setAttribute("role", "menu");
  el.dataset.depth = String(depth);

  if (heading) {
    const h = document.createElement("div");
    h.className = "ctx-head";
    h.textContent = heading;
    el.append(h);
  }

  for (const it of items) {
    if (it === "-") {
      const sep = document.createElement("div");
      sep.className = "ctx-sep";
      el.append(sep);
      continue;
    }
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "menuitem");
    if (it.danger) b.classList.add("danger");
    if (it.disabled) b.disabled = true;

    const sub = typeof it.items === "function" ? null : it.items;
    const hasSub = !!(it.items);
    b.innerHTML =
      `<span class="tick">${it.checked
        ? '<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M3 8.4l3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : ""}</span><span class="ctx-label">${esc(it.label)}</span>` +
      (it.hint ? `<span class="ctx-hint">${esc(it.hint)}</span>` : "") +
      (hasSub
        ? '<svg class="ctx-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M6.5 4L10.5 8l-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : "");

    if (hasSub) {
      const open = () => {
        if (b.disabled) return;
        const r = b.getBoundingClientRect();
        const list = typeof it.items === "function" ? it.items() : sub;
        showCtx(r.right - 4, r.top - 5, list, null, depth + 1);
      };
      b.onmouseenter = open;
      b.onclick = open;
      b.onfocus = open;
    } else {
      // Anything shallower than this item is stale once the pointer is here.
      b.onmouseenter = () => closeCtx(depth + 1);
      b.onclick = () => { closeCtx(); it.run?.(); };
    }
    el.append(b);
  }

  document.body.append(el);

  const r = el.getBoundingClientRect();
  let left = x;
  // A submenu that will not fit flips to the left of its parent.
  if (left + r.width > window.innerWidth - 8)
    left = depth > 0 ? Math.max(8, x - r.width - 20) : window.innerWidth - r.width - 8;
  el.style.left = Math.max(8, left) + "px";
  el.style.top = Math.max(8, Math.min(y, window.innerHeight - r.height - 8)) + "px";
  ctxStack.push(el);
  return el;
}

addEventListener("click", (e) => { if (!e.target.closest(".ctx")) closeCtx(); }, true);
addEventListener("keydown", (e) => { if (e.key === "Escape") closeCtx(); }, true);
// Wrapped: passed directly, the Event arrived as closeCtx's `depth` argument
// and nothing closed.
addEventListener("scroll", () => closeCtx(), true);
addEventListener("resize", () => closeCtx());
addEventListener("blur", () => closeCtx());

async function copyText(text, what = t("copied")) {
  if (!text) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error("no clipboard api");
    }
    toast(what);
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      if (!ok) throw new Error("copy failed");
      toast(what);
    } catch (e) {
      toast(t("copyFailed", e));
    }
  }
}

document.addEventListener("contextmenu", async (e) => {
  // Leave text fields alone so the native menu keeps working there.
  if (e.target.closest("input, textarea, [contenteditable]")) return;
  e.preventDefault();

  const { clientX: x, clientY: y } = e;

  // ---- feed tree ----------------------------------------------------------
  const node = e.target.closest(".node");
  if (node) {
    const scope = node.dataset.scope;
    const id = node.dataset.id ? Number(node.dataset.id) : null;
    const label = node.dataset.label;
    selectScope(scope, label);

    if (scope.startsWith("label:")) {
      const lid = Number(scope.slice(6));
      return showCtx(x, y, [
        { label: t("cmdMarkAllRead"), run: async () => {
            await invoke("mark_scope_read", { scope });
            await loadList(); await loadTree(); await refreshStatus();
          } },
        "-",
        { label: t("ctxEditLabel"), run: () => editLabelById(lid) },
        { label: t("ctxDeleteLabel"), danger: true, run: () => deleteLabelById(lid) },
        "-",
        { label: t("ctxManageLabels"), run: () => openSettings("labels") },
      ], label);
    }

    if (id === null) {
      // A smart folder: Unread, All, Starred, Deleted. Emptying belongs on the
      // Deleted folder itself, not only in Tools and Settings.
      if (scope === "deleted") {
        return showCtx(x, y, [
          { label: t("ctxEmptyTrash"), danger: true, run: () => emptyTrash() },
        ], label);
      }
      return showCtx(x, y, [
        { label: t("cmdMarkAllRead"), run: async () => {
            await invoke("mark_scope_read", { scope });
            await loadList(); await loadTree(); await refreshStatus();
          } },
      ], label);
    }

    const isFolder = scope.startsWith("folder:");
    const feed = findNode(state.tree, id);
    const items = [];

    {
      items.push({ label: isFolder ? t("ctxUpdateFolder") : t("ctxUpdateFeed"), run: async () => {
        const r = await invoke("update_feed_now", { id });
        toast(r.failed ? t("updateFailed") : r.not_modified ? t("noChanges") : t("newBadge", r.new_articles));
        await loadTree(); await loadList();
      }});
    }
    items.push({ label: isFolder ? t("ctxMarkFolderRead") : t("ctxMarkFeedRead"), run: async () => {
      await invoke("mark_scope_read", { scope });
      await loadList(); await loadTree(); await refreshStatus();
    }});
    items.push("-");

    if (!isFolder) {
      const descOnly = feed?.reading_mode === 1;
      items.push({ label: t("ctxReadFull"), checked: !descOnly, run: async () => {
        await invoke("set_reading_mode", { id, descriptionOnly: false });
        await loadTree(); toast(t("ctxFullArticleToast"));
      }});
      items.push({ label: t("ctxReadSummary"), checked: descOnly, run: async () => {
        await invoke("set_reading_mode", { id, descriptionOnly: true });
        await loadTree(); toast(t("ctxSummaryOnlyToast"));
      }});
      items.push("-");
      items.push({ label: t("ctxCopyFeedUrl"), run: () => copyText(feed?.xml_url, t("ctxFeedUrlCopied")) });
      items.push({ label: t("ctxOpenSite"), disabled: !feed?.html_url,
                   run: () => openUrl(feed.html_url) });
      items.push("-");
    } else {
      items.push({ label: t("ctxNewFolderInside"), run: async () => {
        const name = await ask({ title: t("newFolder"), placeholder: t("folderName") });
        if (name) { await invoke("add_folder", { name, parentId: id }); loadTree(); }
      }});
    }

    if (!isFolder) {
      items.push({ label: t("ctxProperties"), run: () => openFeedSettings(id) });
    }
    items.push({ label: t("ctxRename"), run: async () => {
      const name = await ask({ title: t("rename"), placeholder: t("namePlaceholder"), value: label });
      if (name) { await invoke("rename_node", { id, name }); renamed(id, name); }
    }});
    items.push({ label: isFolder ? t("ctxDeleteFolderAndFeeds") : t("ctxUnsubscribe"), danger: true,
      run: async () => {
        const ok = await ask({
          title: t("confirmDeleteFeed", label),
          placeholder: null, confirmLabel: t("delete"), danger: true,
        });
        if (!ok) return;
        await invoke("remove_feed", { id });
        await clearScope();
        await loadTree(); await refreshStatus();
      }});

    return showCtx(x, y, items, label);
  }

  // ---- article list -------------------------------------------------------
  const item = e.target.closest(".item");
  if (item) {
    const id = Number(item.dataset.id);
    const art = itemById(id);
    if (!art) return;

    // Right-clicking inside a multi-selection acts on all of it; right-clicking
    // outside one collapses to the row under the cursor, as every file manager
    // does.
    if (!state.sel.has(id)) {
      setSelection([id], { anchor: id });
      if (state.selected !== id) openArticle(id, { keepSelection: true });
    }
    const ids = targetIds();
    const many = ids.length > 1;
    const rows = itemsFor(ids);
    const allStarred = rows.length > 0 && rows.every((i) => i.starred);
    const allRead = rows.length > 0 && rows.every((i) => i.read);

    if (many) {
      return showCtx(x, y, [
        { label: allStarred ? t("ctxRemoveStar") : t("ctxAddStar"), run: async () => {
            await invoke("set_starred", { ids, starred: !allStarred });
            rows.forEach((i) => { i.starred = !allStarred; });
            redrawRows(ids); loadTree();
          }},
        { label: allRead ? t("markAsUnread") : t("markAsRead"), run: async () => {
            await invoke("set_read", { ids, read: !allRead });
            rows.forEach((i) => { i.read = !allRead; });
            redrawRows(ids); loadTree(); refreshStatus();
          }},
        { label: t("cmdLabels"), items: () => labelMenuItems() },
        "-",
        { label: t("ctxSelectAll"), run: selectAllVisible },
        { label: t("ctxClearSelection"), run: () => setSelection(state.selected ? [state.selected] : []) },
        "-",
        { label: state.scope === "deleted" ? t("restore") : t("delete"),
          danger: state.scope !== "deleted",
          run: () => $("#btn-delete").click() },
      ], t("ctxSelectedHeader", ids.length));
    }

    return showCtx(x, y, [
      { label: t("cmdOpenExt"), disabled: !art.link, run: () => openUrl(art.link) },
      { label: t("ctxCopyLink"), disabled: !art.link, run: () => copyText(art.link, t("ctxLinkCopied")) },
      { label: t("ctxCopyTitle"), run: () => copyText(art.title, t("ctxTitleCopied")) },
      "-",
      { label: art.starred ? t("cmdUnstar") : t("cmdStar"), checked: art.starred, run: async () => {
          art.starred = !art.starred;
          await invoke("set_starred", { ids: [id], starred: art.starred });
          if (state.selected === id) setStarButton($("#btn-star2"), art.starred);
          redrawRows([id]); loadTree();
        }},
      { label: art.read ? t("markAsUnread") : t("markAsRead"), run: async () => {
          art.read = !art.read;
          await invoke("set_read", { ids: [id], read: art.read });
          redrawRows([id]); loadTree(); refreshStatus();
        }},
      { label: t("cmdLabels"), items: () => labelMenuItems() },
      "-",
      { label: t("ctxSelectAll"), run: selectAllVisible },
      "-",
      { label: t("ctxMarkAboveRead"), run: async () => {
          const shown = visibleItems();
          const idx = shown.findIndex((i) => i.id === id);
          const ids = shown.slice(0, idx + 1).filter((i) => !i.read).map((i) => i.id);
          if (!ids.length) return;
          await invoke("set_read", { ids, read: true });
          await loadList(); await loadTree(); await refreshStatus();
        }},
      "-",
      { label: state.scope === "deleted" ? t("restore") : t("delete"), danger: state.scope !== "deleted",
        run: async () => {
          const del = state.scope !== "deleted";
          await invoke("set_deleted", { ids: [id], deleted: del });
          pushUndo(del ? t("undoDeleteOne") : t("undoRestoreOne"),
                   () => invoke("set_deleted", { ids: [id], deleted: !del }));
          if (state.selected === id) {
            state.selected = null;
            $("#article").innerHTML = `<div class="empty">${esc(t("selectArticle"))}</div>`;
          }
          await loadList(); await loadTree(); await refreshStatus();
        }},
    ], art.title);
  }

  // ---- reading pane -------------------------------------------------------
  if (e.target.closest("#readpane")) {
    const sel = String(window.getSelection() || "").trim();
    const link = e.target.closest("a[href]")?.href;
    const img = e.target.closest("img")?.src;
    const art = itemById(state.selected);

    return showCtx(x, y, [
      ...(link ? [
        { label: t("ctxOpenLinkBrowser"), run: () => openUrl(link) },
        { label: t("ctxCopyLinkUrl"), run: () => copyText(link, t("ctxLinkCopied")) },
        "-",
      ] : []),
      ...(img ? [{ label: t("ctxCopyImageUrl"), run: () => copyText(img, t("ctxImageUrlCopied")) }, "-"] : []),
      { label: t("ctxCopySelection"), disabled: !sel, run: () => copyText(sel, t("copied")) },
      "-",
      { label: t("ctxOpenArticleBrowser"), disabled: !art?.link, run: () => openUrl(art.link) },
      { label: t("ctxCopyArticleLink"), disabled: !art?.link, run: () => copyText(art.link, t("ctxLinkCopied")) },
    ], art?.title);
  }

  // ---- anywhere else ------------------------------------------------------
  // Also the way back in when every toolbar has been customised away, so it
  // carries the whole app menu rather than a handful of shortcuts.
  showCtx(x, y, [
    { label: t("cmdUpdate"), run: () => $("#btn-update").click() },
    { label: t("ctxAddFeedEllipsis"), run: addFeed },
    { label: t("ctxNewFolderEllipsis"), run: () => $("#btn-addfolder").click() },
    "-",
    { label: t("ctxSettingsEllipsis"), hint: keyHint("settings"), run: () => openSettings() },
    { label: t("cmdAppMenu"), items: () => appMenu() },
  ]);
});

/// Depth-first lookup in the tree the backend returned.
function findNode(nodes, id) {
  for (const n of nodes) {
    if (n.id === id) return n;
    const hit = findNode(n.children || [], id);
    if (hit) return hit;
  }
  return null;
}

// ------------------------------------------------------------------ app menu
//
// The program-wide menu, in the top left. Grouped the way QuiteRSS groups it,
// because that is what anyone arriving from QuiteRSS will look for.

function appMenu() {
  const bars = toolbarConfig();

  return [
    { label: t("menuAdd"), items: [
      { label: t("menuFeed"), hint: keyHint("addFeed"), run: addFeed },
      { label: t("menuFolder"), run: () => $("#btn-addfolder").click() },
    ]},
    "-",
    { label: t("menuImport"), run: () => $("#btn-import").click() },
    { label: t("menuExport"), run: () => $("#btn-export").click() },
    { label: t("menuBackup"), run: backupDatabase },
    "-",
    { label: t("menuView"), items: [
      { label: t("menuUiTextSize"), items: [
        { label: t("menuBigger"), hint: keyHint("uiBigger"), run: uiBigger },
        { label: t("menuSmaller"), hint: keyHint("uiSmaller"), run: uiSmaller },
        { label: t("reset"), hint: keyHint("uiReset"), run: uiReset },
      ]},
      { label: t("menuArticleTextSize"), items: [
        { label: t("menuBigger"), hint: keyHint("textBigger"), run: textBigger },
        { label: t("menuSmaller"), hint: keyHint("textSmaller"), run: textSmaller },
        { label: t("reset"), hint: keyHint("textReset"), run: textReset },
      ]},
      { label: t("menuSortBy"), items: () => {
        const key = state.sort.replace(/^-/, "");
        const desc = state.sort.startsWith("-");
        return [
          ...[["date", t("sortDate")], ["title", t("sortTitle")], ["author", t("sortAuthor")], ["feed", t("sortFeed")]].map(([k, name]) => ({
            label: name, checked: key === k,
            run: () => setSort(desc ? `-${k}` : k),
          })),
          "-",
          { label: t("sortAsc"), checked: !desc, run: () => setSort(key) },
          { label: t("sortDesc"), checked: desc, run: () => setSort(`-${key}`) },
        ];
      }},
      "-",
      { label: t("menuToolbars"), items: () => [
        ...Object.entries(TOOLBARS).map(([k, spec]) => ({
          label: t(spec.nameKey), checked: bars[k].show,
          run: () => { const c = toolbarConfig(); c[k].show = !c[k].show; saveToolbars(c); },
        })),
        "-",
        { label: t("menuCustomize"), run: () => openSettings("toolbars") },
      ]},
      { label: t("menuCategoriesPane"), checked: $("#cats-head").getAttribute("aria-expanded") === "true",
        run: () => $("#cats-head").click() },
    ]},
    { label: t("menuFeeds"), items: [
      { label: t("cmdUpdate"), hint: keyHint("update"), run: () => $("#btn-update").click() },
      { label: t("cmdRefreshOne"), run: () => $("#btn-refreshone").click() },
      "-",
      { label: t("menuFeedProps"), disabled: !currentFeedId(),
        run: () => openFeedSettings(currentFeedId()) },
    ]},
    { label: t("menuArticles"), items: [
      { label: t("cmdMarkAllRead"), hint: keyHint("markAllRead"), run: () => $("#btn-listmarkall").click() },
      { label: t("menuMarkSelRead"), hint: keyHint("toggleRead"), run: () => $("#btn-toggleread").click() },
      { label: t("menuStarSel"), hint: keyHint("star"), run: () => $("#btn-star").click() },
      { label: t("cmdLabels"), hint: keyHint("labels"), items: () => labelMenuItems() },
      "-",
      { label: t("ctxSelectAll"), hint: keyHint("selectAll"), run: selectAllVisible },
      { label: t("menuDeleteSel"), hint: keyHint("delete"), danger: true, run: () => $("#btn-delete").click() },
      { label: t("menuUndo"), hint: keyHint("undo"), disabled: !undoStack.length, run: undo },
    ]},
    { label: t("menuTools"), items: [
      { label: t("ctxSettingsEllipsis"), hint: keyHint("settings"), run: () => openSettings() },
      { label: t("menuFilters"), run: () => openSettings("filters") },
      { label: t("menuLabels"), run: () => openSettings("labels") },
      "-",
      { label: t("menuCleanNow"), run: () => runCleanupNow() },
      { label: t("ctxEmptyTrash"), danger: true, run: () => emptyTrash() },
    ]},
    { label: t("menuHelp"), items: [
      { label: t("menuShortcuts"), run: () => openSettings("shortcuts") },
      { label: t("menuAbout"), run: () => openSettings("about") },
    ]},
    "-",
    { label: t("menuHideToTray"), run: () => getCurrentWindow().hide() },
    { label: t("menuQuit"), hint: keyHint("quit"), run: () => invoke("quit_app") },
  ];
}

/// The feed the tree currently has selected, or null if it is a folder or a
/// smart category.
function currentFeedId() {
  const cur = document.querySelector('.node[aria-current="true"]');
  return cur?.dataset.id && cur.dataset.scope?.startsWith("feed:")
    ? Number(cur.dataset.id)
    : null;
}

$("#btn-appmenu").onclick = (e) => {
  e.stopPropagation();
  const r = (toolbarAnchor || $("#btn-appmenu")).getBoundingClientRect();
  showCtx(r.left, r.bottom + 4, appMenu());
};

async function backupDatabase() {
  let path;
  try {
    path = await dialog.save({
      title: t("backupTitle"),
      defaultPath: `z-rss-${new Date().toISOString().slice(0, 10)}.db`,
      filters: [{ name: t("filterSqlite"), extensions: ["db"] }],
    });
  } catch (e) { return toast(t("couldNotOpenSaveDialog", e)); }
  if (!path) return;
  try {
    const bytes = await invoke("backup_db", { path });
    toast(t("backedUp", fmtBytes(bytes)));
  } catch (e) { toast(String(e)); }
}

async function runCleanupNow() {
  try {
    const r = await invoke("run_cleanup", { feedId: null });
    const n = r.by_read + r.by_age + r.by_count;
    toast(n ? t("cleanedToTrash", n) : t("nothingToClean"));
    if (n) { await loadTree(); await loadList(); await refreshStatus(); }
  } catch (e) { toast(String(e)); }
}

async function emptyTrash() {
  const stats = await invoke("db_stats").catch(() => null);
  if (!stats?.deleted) return toast(t("trashAlreadyEmpty"));
  const ok = await ask({
    title: t("confirmEmptyTrash", stats.deleted),
    placeholder: null, confirmLabel: t("delete"), danger: true,
  });
  if (!ok) return;
  const r = await invoke("purge_deleted", { olderThanDays: null });
  toast(t("purgedArticles", r.purged));
  await loadTree(); await loadList(); await refreshStatus();
}

function fmtBytes(n) {
  const u = t("bytesUnits");
  if (!n) return `0 ${u[0]}`;
  const i = Math.min(u.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
  return `${(n / 1024 ** i).toFixed(i ? 1 : 0)} ${u[i]}`;
}

// ------------------------------------------------------------------ settings
//
// One window, a page per topic. Everything global lives in the `settings`
// table; per-feed options are reached from the feed's own properties page,
// because a setting that silently applies to 200 feeds is a trap.

/// Everything the settings window reads and writes, with its default. Keeping
/// the list here means adding an option is one line plus a control.
const SETTING_DEFAULTS = {
  "ui.lang": "en",
  "update.interval_minutes": "15",
  "update.on_startup": "1",
  "reading.mark_read_on_open": "1",
  "reading.default_description_only": "0",
  "reading.enter_opens_browser": "1",
  "feeds.folder_dblclick": "rename",
  "cleanup.delete_read": "0",
  "cleanup.max_age_days": "14",
  "cleanup.max_to_keep": "",
  "cleanup.never_delete_unread": "1",
  "cleanup.never_delete_starred": "1",
  "cleanup.never_delete_labeled": "1",
  "cleanup.purge_after_days": "30",
  "startup.minimized": "0",
  "startup.close_to_tray": "0",
  "startup.minimize_to_tray": "0",
  "tray.show_unread": "1",
};

let sheetEl = null;

function closeSheet() { sheetEl?.remove(); sheetEl = null; keyCapture = null; }

/// A choice between a few values for a stored setting, saved with the rest
/// of the sheet. `options` is [value, label] pairs.
function segPick(key, current, options) {
  return `<div class="seg" data-seg-setting="${key}">${options.map(([val, label]) =>
    `<button data-v="${esc(val)}" aria-pressed="${val === current}">${esc(label)}</button>`).join("")}</div>`;
}

function sw(key, on) {
  return `<span class="sw" role="switch" tabindex="0" aria-checked="${!!on}" data-sw="${key}"><i></i></span>`;
}

/// Opening a sheet awaits the backend before drawing it. Two opens in flight
/// (Ctrl+, twice while an update held the database) drew two sheets, and the
/// first could not be closed by anything. Only the latest open draws.
let sheetTicket = 0;

async function openSettings(page = "general") {
  closeSheet();
  const ticket = ++sheetTicket;
  const values = { ...SETTING_DEFAULTS, ...(await invoke("get_settings").catch(() => ({}))) };
  // The login item lives in the OS, not the database, so it is read from there
  // and written straight through rather than waiting for Save.
  values._autostart = (await invoke("autostart_enabled").catch(() => false)) ? "1" : "0";
  if (ticket !== sheetTicket) return;
  closeSheet();
  const pending = { ...values };

  const back = document.createElement("div");
  back.className = "sheet-back";
  back.innerHTML = `
    <div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(t("settingsTitle"))}">
      <div class="sheet-top">
        <span>${esc(t("settingsTitle"))}</span><span class="grow"></span>
        <button class="ibtn" data-close aria-label="${esc(t("close"))}">
          ${CLOSE_ICON}
        </button>
      </div>
      <div class="sheet-body">
        <div class="sheet-nav"></div>
        <div class="sheet-page"></div>
      </div>
      <div class="sheet-foot">
        <span class="grow"></span>
        <button class="pill" data-close>${esc(t("cancel"))}</button>
        <button class="primary" data-save>${esc(t("save"))}</button>
      </div>
    </div>`;
  document.body.append(back);
  sheetEl = back;

  const PAGES = [
    ["general", t("navGeneral")],
    ["appearance", t("navAppearance")],
    ["toolbars", t("navToolbars")],
    ["reading", t("navReading")],
    ["labels", t("navLabels")],
    ["filters", t("navFilters")],
    ["cleanup", t("navCleanup")],
    ["shortcuts", t("navShortcuts")],
    ["about", t("navAbout")],
  ];
  const nav = back.querySelector(".sheet-nav");
  nav.innerHTML = PAGES.map(([k, n]) =>
    `<button data-page="${k}" aria-current="${k === page}">${n}</button>`).join("");

  let renderTicket = 0;
  const render = async (k) => {
    page = k;
    keyCapture = null;
    const ticket = ++renderTicket;
    nav.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-current", String(b.dataset.page === k)));
    const host = back.querySelector(".sheet-page");
    const html = await settingsPage(k, pending);
    // A slower page finishing after a quicker click must not replace it.
    if (ticket !== renderTicket) return;
    host.innerHTML = html;
    paint(host);
    host.scrollTop = 0;
    wireSheet(host, pending, render);
  };

  nav.onclick = (e) => { const b = e.target.closest("[data-page]"); if (b) render(b.dataset.page); };
  back.querySelectorAll("[data-close]").forEach((b) => (b.onclick = closeSheet));
  back.onclick = (e) => { if (e.target === back) closeSheet(); };
  back.querySelector("[data-save]").onclick = async () => {
    try {
      const toSave = { ...pending };
      delete toSave._autostart;
      await invoke("set_settings", { values: toSave });
      // The close handler is synchronous and cannot read the database, so it
      // gets told directly.
      await invoke("set_close_to_tray", { on: toSave["startup.close_to_tray"] === "1" })
        .catch(() => {});
      applyTrayBehaviour(toSave);
      const langChanged = (toSave["ui.lang"] === "fr" ? "fr" : "en") !== currentLang;
      applyLanguage(toSave["ui.lang"] || "en");
      closeSheet();
      toast(t("settingsSaved"));
      await loadTree(); await loadList();
      if (langChanged && state.selected) openArticle(state.selected, { keepSelection: true });
      refreshStatus().catch(() => {}); // also redraws the tray's count
    } catch (e) { toast(String(e)); }
  };
  // Bound to this sheet. Checking only "is a sheet open" left the listener of
  // every earlier sheet running, so one Esc closed a dialog and then, through
  // the next listener, Settings as well.
  const thisSheet = sheetEl;
  document.addEventListener("keydown", function esc(e) {
    if (sheetEl !== thisSheet) { document.removeEventListener("keydown", esc, true); return; }
    if (e.key !== "Escape") return;
    e.stopPropagation();
    // A dialog opened from Settings closes first, on its own. Esc used to
    // close Settings underneath it too, and orphaned the filter editor.
    const top = [...document.querySelectorAll(".modal-back")].pop();
    if (top) top.click();
    else closeSheet();
  }, true);

  await render(page);
}

async function settingsPage(k, v) {
  const on = (key) => v[key] === "1";

  if (k === "general") return `
    <div class="grp">${esc(t("grpLanguage"))}</div>
    <div class="fld">
      <label for="s-lang">${esc(t("interfaceLanguage"))}</label>
      <select id="s-lang" data-sel="ui.lang">
        <option value="en"${v["ui.lang"] !== "fr" ? " selected" : ""}>English</option>
        <option value="fr"${v["ui.lang"] === "fr" ? " selected" : ""}>Français</option>
      </select>
    </div>

    <div class="grp">${esc(t("grpUpdates"))}</div>
    <div class="fld">
      <label for="s-iv">${esc(t("checkFeedsEvery"))}</label>
      <input id="s-iv" type="number" min="1" max="1440" value="${esc(v["update.interval_minutes"])}" data-num="update.interval_minutes">
      <span class="note">${esc(t("minutes"))}</span>
    </div>
    <div class="fld">
      <label>${esc(t("updateOnStartup"))}</label>
      ${sw("update.on_startup", on("update.on_startup"))}
    </div>

    <div class="grp">${esc(t("grpStartup"))}</div>
    <div class="fld">
      <label>${esc(t("launchAtLogin"))}</label>
      <span class="sw" role="switch" tabindex="0" aria-checked="${v._autostart === "1"}" data-sw="_autostart"><i></i></span>
    </div>
    <div class="fld">
      <label>${esc(t("startMinimized"))}</label>
      ${sw("startup.minimized", on("startup.minimized"))}
    </div>
    <div class="fld">
      <label>${esc(t("closeToTray"))}</label>
      ${sw("startup.close_to_tray", on("startup.close_to_tray"))}
    </div>
    <div class="fld">
      <label>${esc(t("minimizeToTray"))}</label>
      ${sw("startup.minimize_to_tray", on("startup.minimize_to_tray"))}
    </div>
    <div class="fld">
      <label>${esc(t("showUnreadBadge"))}</label>
      ${sw("tray.show_unread", on("tray.show_unread"))}
    </div>

    <div class="grp">${esc(t("grpSubscriptions"))}</div>
    <div class="fld">
      <label>${esc(t("importLabel"))}</label>
      <button class="pill" data-act="import">${esc(t("importBtn"))}</button>
    </div>
    <div class="fld">
      <label>${esc(t("exportLabel"))}</label>
      <button class="pill" data-act="export">${esc(t("exportBtn"))}</button>
    </div>`;

  if (k === "appearance") return `
    <div class="grp">${esc(t("grpDisplay"))}</div>
    <div class="fld">
      <label>${esc(t("menuCategoriesPane"))}</label>
      ${sw("_cats", $("#cats-head").getAttribute("aria-expanded") === "true")}
    </div>

    <div class="grp">${esc(t("grpInterface"))}</div>
    <div class="fld">
      <label>${esc(t("textSize"))}</label>
      <span class="grow1"></span>
      <button class="mini" data-uiact="smaller" title="${esc(t("menuSmaller"))} (${esc(keyHint("uiSmaller") || "")})">A&#8722;</button>
      <span class="textsize" data-uifont>${Math.round(uiFont() * 100)}%</span>
      <button class="mini" data-uiact="bigger" title="${esc(t("menuBigger"))} (${esc(keyHint("uiBigger") || "")})">A+</button>
      <button class="pill" data-uiact="reset">${esc(t("reset"))}</button>
    </div>
    <div class="fld"><span class="note">${esc(t("uiSizeNote"))}</span></div>

    <div class="grp">${esc(t("grpReadingPane"))}</div>
    <div class="fld">
      <label>${esc(t("articleTextSize"))}</label>
      <span class="grow1"></span>
      <button class="mini" data-textact="smaller" title="${esc(t("menuSmaller"))} (${esc(keyHint("textSmaller") || "")})">A&#8722;</button>
      <span class="textsize" data-textsize>${Math.round(textScale() * 100)}%</span>
      <button class="mini" data-textact="bigger" title="${esc(t("menuBigger"))} (${esc(keyHint("textBigger") || "")})">A+</button>
      <button class="pill" data-textact="reset">${esc(t("reset"))}</button>
    </div>
    <div class="fld"><span class="note">${esc(t("articleSizeNote"))}</span></div>`;

  if (k === "toolbars") {
    const cfg = toolbarConfig();
    const STYLES = [["icon", t("styleIcons")], ["icontext", t("styleIconText")], ["text", t("styleText")]];
    return Object.entries(TOOLBARS).map(([key, spec]) => {
      const c = cfg[key];
      const chosen = c.items;
      const rest = ALL_COMMANDS.filter((x) => !chosen.includes(x));
      const locked = (item) => item === "appmenu" && key === "main";
      return `
      <div class="grp">${esc(t("tbBarHeader", t(spec.nameKey)))}</div>
      <div class="fld">
        <label>${esc(t("showThisToolbar"))}</label>
        <span class="sw" role="switch" tabindex="0" aria-checked="${c.show}" data-tbshow="${key}"><i></i></span>
      </div>
      <div class="fld">
        <label>${esc(t("buttonsLabel"))}</label>
        <select data-tbstyle="${key}">
          ${STYLES.map(([v, n]) =>
            `<option value="${v}"${c.style === v ? " selected" : ""}>${esc(n)}</option>`).join("")}
        </select>
      </div>
      <div class="tb-list">
        ${chosen.map((item, i) => `
          <div class="tb-item">
            <span class="en">${item.startsWith("sep")
              ? `<span class="dim">${esc(t("separatorItem"))}</span>`
              : esc(COMMANDS[item] ? t(COMMANDS[item].nameKey) : item)}</span>
            <button class="mini" data-tbmove="${key}:${i}:-1" title="${esc(t("moveUp"))}" ${i === 0 ? "disabled" : ""}>&#9650;</button>
            <button class="mini" data-tbmove="${key}:${i}:1" title="${esc(t("moveDown"))}" ${i === chosen.length - 1 ? "disabled" : ""}>&#9660;</button>
            <button class="mini danger" data-tbdrop="${key}:${i}" title="${esc(locked(item) ? t("menuMustStay") : t("remove"))}" ${locked(item) ? "disabled" : ""}>&#215;</button>
          </div>`).join("")}
      </div>
      <div class="fld">
        <label>${esc(t("add"))}</label>
        <select data-tbadd="${key}">
          <option value="">${esc(t("chooseButton"))}</option>
          ${optionsHtml(rest, null, (x) => t(COMMANDS[x].nameKey))}
          <option value="sep">${esc(t("separatorItem"))}</option>
        </select>
        <button class="pill" data-tbreset="${key}">${esc(t("reset"))}</button>
      </div>`;
    }).join("") + `
      <div class="fld"><span class="note">${esc(t("toolbarNote"))}</span></div>`;
  }

  if (k === "labels") {
    const rows = await invoke("labels").catch(() => []);
    return `
    <div class="grp">${esc(t("labelsUpper"))}</div>

    ${rows.length ? rows.map((l, i) => `
      <div class="erow">
        <span class="swatch" data-bg="${esc(l.color_bg || "var(--ink-4)")}"></span>
        <span class="en">${esc(l.name)}</span>
        <span class="sub2">${esc(t("articleCount", l.count))}</span>
        <button class="mini" data-lmove="${l.id}:-1" title="${esc(t("moveUp"))}" ${i === 0 ? "disabled" : ""}>&#9650;</button>
        <button class="mini" data-lmove="${l.id}:1" title="${esc(t("moveDown"))}" ${i === rows.length - 1 ? "disabled" : ""}>&#9660;</button>
        <button class="mini" data-ledit="${l.id}" title="${esc(t("edit"))}">&#9998;</button>
        <button class="mini danger" data-ldel="${l.id}" title="${esc(t("delete"))}">&#215;</button>
      </div>`).join("")
      : `<div class="note pad">${esc(t("noLabelsYet"))}</div>`}
    <div class="fld"><button class="pill" data-lnew>${esc(t("newLabelEllipsis"))}</button></div>`;
  }

  if (k === "filters") {
    const rows = await invoke("filters").catch(() => []);
    const MODE = [t("filterModeEvery"), t("filterModeAll"), t("filterModeAny")];
    return `
    <div class="grp">${esc(t("navFilters").toUpperCase())}</div>
    <div class="fld"><span class="note">${esc(t("filtersOrderNote"))}</span></div>
    ${rows.length ? rows.map((f, i) => `
      <div class="erow${f.enabled ? "" : " off"}">
        <span class="sw" role="switch" tabindex="0" aria-checked="${f.enabled}" data-fen="${f.id}"><i></i></span>
        <span class="en">${esc(f.name)}${f.broken ? ` <span class="warn">${esc(t("invalidRegex"))}</span>` : ""}</span>
        <span class="sub2">${esc(MODE[f.mode] || "?")} &middot; ${esc(t("conditionCount", f.conditions.length))}</span>
        <button class="mini" data-fmove="${f.id}:-1" title="${esc(t("moveUp"))}" ${i === 0 ? "disabled" : ""}>&#9650;</button>
        <button class="mini" data-fmove="${f.id}:1" title="${esc(t("moveDown"))}" ${i === rows.length - 1 ? "disabled" : ""}>&#9660;</button>
        <button class="mini" data-fedit="${f.id}" title="${esc(t("edit"))}">&#9998;</button>
        <button class="mini danger" data-fdel="${f.id}" title="${esc(t("delete"))}">&#215;</button>
      </div>`).join("")
      : `<div class="note pad">${esc(t("noFiltersYet"))}</div>`}
    <div class="fld">
      <button class="pill" data-fnew>${esc(t("newFilterEllipsis"))}</button>
      <button class="pill" data-fapply${rows.length ? "" : " disabled"}>${esc(t("runOnExisting"))}</button>
    </div>`;
  }

  if (k === "reading") return `
    <div class="grp">${esc(t("grpFeedsPane"))}</div>
    <div class="fld">
      <label>${esc(t("folderDblClick"))}</label>
      ${segPick("feeds.folder_dblclick", v["feeds.folder_dblclick"], [["rename", t("folderDblRename")], ["toggle", t("folderDblToggle")]])}
    </div>

    <div class="grp">${esc(t("grpReadingPane"))}</div>
    <div class="fld">
      <label>${esc(t("defaultSummaryOnly"))}</label>
      ${sw("reading.default_description_only", on("reading.default_description_only"))}
    </div>
    <div class="fld">
      <label>${esc(t("markReadOnOpen"))}</label>
      ${sw("reading.mark_read_on_open", on("reading.mark_read_on_open"))}
    </div>
    <div class="fld">
      <label>${esc(t("enterOpensBrowser"))}</label>
      ${sw("reading.enter_opens_browser", on("reading.enter_opens_browser"))}
    </div>
    <div class="fld">
      <span class="note">${esc(t("feedOverrideNote"))}</span>
    </div>`;

  if (k === "cleanup") {
    const st = await invoke("db_stats").catch(() => null);
    return `
    <div class="grp">${esc(t("grpRetention"))}</div>
    <div class="fld"><span class="note">${esc(t("retentionNote"))}</span></div>
    <div class="fld">
      <label>${esc(t("deleteWhenRead"))}</label>
      ${sw("cleanup.delete_read", on("cleanup.delete_read"))}
    </div>
    <div class="fld">
      <label for="s-age">${esc(t("deleteOlderThan"))}</label>
      <input id="s-age" type="number" min="0" max="3650" placeholder="${esc(t("neverPlaceholder"))}" value="${esc(v["cleanup.max_age_days"])}" data-num="cleanup.max_age_days">
      <span class="note">${esc(t("daysEmptyNever"))}</span>
    </div>
    <div class="fld">
      <label for="s-keep">${esc(t("keepAtMost"))}</label>
      <input id="s-keep" type="number" min="0" max="100000" placeholder="${esc(t("allPlaceholder"))}" value="${esc(v["cleanup.max_to_keep"])}" data-num="cleanup.max_to_keep">
      <span class="note">${esc(t("perFeedEmptyAll"))}</span>
    </div>

    <div class="grp">${esc(t("grpNeverDelete"))}</div>
    <div class="fld sub"><label>${esc(t("neverDeleteUnread"))}</label>${sw("cleanup.never_delete_unread", on("cleanup.never_delete_unread"))}</div>
    <div class="fld sub"><label>${esc(t("neverDeleteStarred"))}</label>${sw("cleanup.never_delete_starred", on("cleanup.never_delete_starred"))}</div>
    <div class="fld sub"><label>${esc(t("neverDeleteLabeled"))}</label>${sw("cleanup.never_delete_labeled", on("cleanup.never_delete_labeled"))}</div>

    <div class="grp">${esc(t("grpDatabase"))}</div>
    ${st ? `
    <div class="stat"><span>${esc(t("statFileSize"))}</span><span class="v">${fmtBytes(st.bytes)}</span></div>
    <div class="stat"><span>${esc(t("statFeeds"))}</span><span class="v">${st.feeds}</span></div>
    <div class="stat"><span>${esc(t("statArticles"))}</span><span class="v">${esc(t("statArticlesVal", st.articles.toLocaleString(loc()), st.unread.toLocaleString(loc()), st.starred))}</span></div>
    <div class="stat"><span>${esc(t("statInTrash"))}</span><span class="v">${st.deleted.toLocaleString(loc())}</span></div>
    <div class="stat"><span>${esc(t("statCached"))}</span><span class="v">${esc(t("articleCount", st.with_cached_article.toLocaleString(loc())))}</span></div>
    <div class="stat"><span>${esc(t("statOldest"))}</span><span class="v">${st.oldest ? new Date(st.oldest).toLocaleDateString(loc()) : "&mdash;"}</span></div>
    <div class="stat"><span>${esc(t("statLastBackup"))}</span><span class="v">${v["backup.last_opml_at"] ? new Date(v["backup.last_opml_at"]).toLocaleString(loc()) : esc(t("backupPending"))}</span></div>` : ""}

    <div class="danger-zone">
      <div class="fld">
        <label>${esc(t("actCleanNow"))}</label>
        <button class="pill" data-act="cleanup">${esc(t("actCleanBtn"))}</button>
      </div>
      <div class="fld">
        <label>${esc(t("actClearCache"))}</label>
        <button class="pill" data-act="clearcache">${esc(t("actClearCacheBtn"))}</button>
      </div>
      <div class="fld">
        <label>${esc(t("actEmptyTrash"))} <span class="note">${esc(t("permanentNote"))}</span></label>
        <button class="pill" data-act="purge">${esc(t("actEmptyBtn"))}</button>
      </div>
      <div class="fld">
        <label>${esc(t("actCompact"))} <span class="note">${esc(t("compactSlowNote"))}</span></label>
        <button class="pill" data-act="vacuum">${esc(t("actCompactBtn"))}</button>
      </div>
      <div class="fld">
        <label>${esc(t("actBackup"))}</label>
        <button class="pill" data-act="backup">${esc(t("actBackupBtn"))}</button>
      </div>
    </div>`;
  }

  if (k === "shortcuts") {
    const map = keymap();
    const rows = (ids) => ids.map((id) => {
      const [, labelKey, def] = KEY_ACTIONS.find((a) => a[0] === id);
      const cur = map[id];
      return `<span>${esc(t(labelKey))}</span>
        <button class="keybtn" data-rebind="${id}" title="${esc(t("edit"))}">${cur ? `<kbd>${esc(keyLabel(cur))}</kbd>` : `<span class="faint">${esc(t("noneKey"))}</span>`}</button>
        ${cur !== def
          ? `<button class="mini" data-keyreset="${id}" title="${esc(t("revertTo", keyLabel(def)))}">&#8634;</button>`
          : "<span></span>"}`;
    }).join("");
    return KEY_GROUPS.map(([gKey, ids]) => `
      <div class="grp">${esc(t(gKey))}</div>
      <div class="keyedit">${rows(ids)}</div>`).join("") + `
      <div class="grp">${esc(t("grpFixedShortcuts"))}</div>
      <div class="keys">
        <kbd>Enter</kbd><span>${esc(t("scEnter"))}</span>
        <kbd>Esc</kbd><span>${esc(t("scEsc"))}</span>
        <kbd>Ctrl click</kbd><span>${esc(t("scCtrlClick"))}</span>
        <kbd>Shift click</kbd><span>${esc(t("scShiftClick"))}</span>
        <kbd>&#8593; &#8595;</kbd><span>${esc(t("scArrowsUD"))}</span>
        <kbd>&#8592; &#8594;</kbd><span>${esc(t("scArrowsLR"))}</span>
      </div>
      <div class="fld">
        <span class="note grow1">${esc(t("scHint"))}</span>
        <button class="pill" data-keyresetall>${esc(t("resetAll"))}</button>
      </div>`;
  }

  return `
    <div class="aboutbox">
      <img class="applogo" src="logo.png" alt="" width="56" height="56">
      <div class="appname">Z-RSS</div>
      <div class="note mt5" data-version>${esc(t("aboutVersion", displayVersion()))}</div>
    </div>
    <div class="note about">${esc(t("aboutLicensePrefix"))}<a href="https://github.com/masterrite/SnapRSS" title="https://github.com/masterrite/SnapRSS">SnapRSS</a>.</div>
    <div class="note about mt5"><a href="https://github.com/masterrite/SnapRSS">https://github.com/masterrite/SnapRSS</a></div>`;
}

/// Wire the controls on whichever page is showing. Called on every render
/// because the page is rebuilt from scratch each time.
function wireSheet(host, pending, render) {
  wireToolbarPage(host, render);
  wireLabelPage(host, render);
  wireFilterPage(host, render);

  host.querySelectorAll("a[href]").forEach((link) => {
    link.onclick = (e) => { e.preventDefault(); openUrl(link.href); };
  });

  host.querySelectorAll("[data-sw]").forEach((el) => {
    const toggle = () => {
      const now = el.getAttribute("aria-checked") !== "true";
      el.setAttribute("aria-checked", String(now));
      const key = el.dataset.sw;
      // Keys starting with _ are UI or OS state, not database settings.
      if (key === "_cats") {
        $("#cats-head").click();
      } else if (key === "_autostart") {
        invoke("set_autostart", { on: now })
          .then((actual) => {
            el.setAttribute("aria-checked", String(actual));
            // Kept, or the switch showed the old state after changing page.
            pending._autostart = actual ? "1" : "0";
            if (actual !== now) toast(t("autostartRefused"));
          })
          .catch((e) => { el.setAttribute("aria-checked", String(!now)); toast(String(e)); });
      } else {
        pending[key] = now ? "1" : "0";
      }
    };
    el.onclick = toggle;
    el.onkeydown = (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); }
    };
  });

  host.querySelectorAll("[data-seg-setting]").forEach((seg) => {
    seg.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      pending[seg.dataset.segSetting] = b.dataset.v;
      seg.querySelectorAll("button").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
    };
  });

  host.querySelectorAll("[data-num]").forEach((el) => {
    el.oninput = () => { pending[el.dataset.num] = el.value.trim(); };
  });

  host.querySelectorAll("[data-sel]").forEach((el) => {
    el.onchange = () => { pending[el.dataset.sel] = el.value; };
  });

  host.querySelectorAll("[data-rebind]").forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.rebind;
      host.querySelectorAll("[data-rebind]").forEach((o) => o.removeAttribute("aria-pressed"));
      b.setAttribute("aria-pressed", "true");
      b.innerHTML = `<span class="faint">${esc(t("pressAKey"))}</span>`;
      keyCapture = (e) => {
        // Settings went away some other way: stop listening, let the key through.
        if (!b.isConnected) { keyCapture = null; return; }
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.key === "Escape") { keyCapture = null; render("shortcuts"); return; }
        const map = keymap();
        if (e.key === "Backspace" && !e.ctrlKey && !e.altKey && !e.shiftKey) {
          keyCapture = null;
          map[id] = "";
          saveKeymap(map);
          render("shortcuts");
          return;
        }
        const combo = comboOf(e);
        if (!combo) return; // a modifier on its own: keep waiting
        if (["Enter", "Tab", "Shift+Tab"].includes(combo)) {
          toast(t("reservedKey", combo));
          return;
        }
        keyCapture = null;
        // One key, one job: whatever had it gives it up.
        const other = KEY_ACTIONS.find(([o]) => o !== id && map[o] === combo);
        if (other) {
          map[other[0]] = "";
          toast(t("movedKeyFrom", keyLabel(combo), t(other[1])));
        }
        map[id] = combo;
        saveKeymap(map);
        render("shortcuts");
      };
    };
  });
  host.querySelectorAll("[data-keyreset]").forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.keyreset;
      const map = keymap();
      const def = KEY_ACTIONS.find((a) => a[0] === id)[2];
      const other = KEY_ACTIONS.find(([o]) => o !== id && map[o] === def);
      if (other) map[other[0]] = "";
      map[id] = def;
      saveKeymap(map);
      render("shortcuts");
    };
  });
  host.querySelector("[data-keyresetall]") &&
    (host.querySelector("[data-keyresetall]").onclick = () => {
      try { localStorage.removeItem("keymap"); } catch {}
      refreshKeyTips();
      render("shortcuts");
    });

  host.querySelectorAll("[data-uiact]").forEach((b) => {
    b.onclick = () => ({ bigger: uiBigger, smaller: uiSmaller, reset: uiReset })[b.dataset.uiact]();
  });

  host.querySelectorAll("[data-textact]").forEach((b) => {
    b.onclick = () => ({ bigger: textBigger, smaller: textSmaller, reset: textReset })[b.dataset.textact]();
  });

  host.querySelectorAll("[data-act]").forEach((b) => {
    b.onclick = async () => {
      const act = b.dataset.act;
      b.disabled = true;
      try {
        if (act === "import") { closeSheet(); return $("#btn-import").click(); }
        if (act === "export") { closeSheet(); return $("#btn-export").click(); }
        if (act === "backup") return await backupDatabase();
        if (act === "cleanup") {
          // Cleaning up uses saved rules. Unsaved changes to the rules are
          // saved first, when asked, and nothing else is: saving every
          // pending change here made Cancel meaningless, and left the running
          // app out of step with what it had just written.
          const saved = await invoke("get_settings").catch(() => ({}));
          const changed = Object.keys(pending).filter((k) =>
            k.startsWith("cleanup.") && (saved[k] ?? SETTING_DEFAULTS[k]) !== pending[k]);
          if (changed.length) {
            const ok = await ask({
              title: t("confirmSaveAndClean"),
              placeholder: null, confirmLabel: t("saveAndClean"),
            });
            if (!ok) return;
            await invoke("set_settings", {
              values: Object.fromEntries(changed.map((k) => [k, pending[k]])),
            });
          }
          await runCleanupNow();
          return render("cleanup");
        }
        if (act === "purge") { await emptyTrash(); return render("cleanup"); }
        if (act === "clearcache") {
          const n = await invoke("clear_article_cache");
          toast(n ? t("cacheCleared", n) : t("cacheAlreadyEmpty"));
          return render("cleanup");
        }
        if (act === "vacuum") {
          toast(t("compacting"));
          const freed = await invoke("vacuum_db");
          toast(freed > 0 ? t("reclaimedBytes", fmtBytes(freed)) : t("nothingToReclaim"));
          return render("cleanup");
        }
      } catch (e) {
        toast(String(e));
      } finally {
        b.disabled = false;
      }
    };
  });
}

/// The toolbar page writes straight through rather than waiting for Save, the
/// same as theme and density, so the bar under the cursor changes as you edit.
function wireToolbarPage(host, render) {
  const edit = (fn) => { const c = toolbarConfig(); fn(c); saveToolbars(c); render("toolbars"); };

  host.querySelectorAll("[data-tbshow]").forEach((el) => {
    const toggle = () => edit((c) => { c[el.dataset.tbshow].show = el.getAttribute("aria-checked") !== "true"; });
    el.onclick = toggle;
    el.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); } };
  });

  host.querySelectorAll("[data-tbstyle]").forEach((el) => {
    el.onchange = () => edit((c) => { c[el.dataset.tbstyle].style = el.value; });
  });

  host.querySelectorAll("[data-tbmove]").forEach((b) => {
    const [key, i, d] = b.dataset.tbmove.split(":");
    b.onclick = () => edit((c) => {
      const a = c[key].items, from = +i, to = from + +d;
      if (to < 0 || to >= a.length) return;
      [a[from], a[to]] = [a[to], a[from]];
    });
  });

  host.querySelectorAll("[data-tbdrop]").forEach((b) => {
    const [key, i] = b.dataset.tbdrop.split(":");
    b.onclick = () => edit((c) => { c[key].items.splice(+i, 1); });
  });

  host.querySelectorAll("[data-tbadd]").forEach((el) => {
    el.onchange = () => {
      if (!el.value) return;
      const key = el.dataset.tbadd;
      edit((c) => {
        // Separators are the one thing that can repeat, so each gets a
        // distinct key: the config is de-duplicated on load.
        let item = el.value;
        if (item === "sep") {
          // The first free name. Counting existing ones reused a name still
          // in use after one was removed, and de-duplication then dropped it.
          let n = 1;
          while (c[key].items.includes("sep" + n)) n++;
          item = "sep" + n;
        }
        c[key].items.push(item);
      });
    };
  });

  host.querySelectorAll("[data-tbreset]").forEach((b) => {
    b.onclick = () => edit((c) => { c[b.dataset.tbreset] = structuredClone(TOOLBAR_DEFAULTS[b.dataset.tbreset]); });
  });
}

// ------------------------------------------------------------ label editor

const LABEL_COLOURS = ["#c2571f", "#b33a35", "#9c3d61", "#5e4390", "#2f6cb5",
                       "#2d7d6e", "#3f6b31", "#8a6d1f", "#4c525a"];

/// A small dialog of its own rather than a page, because a label is three
/// fields and a colour and does not deserve a whole screen.
function editLabel(existing) {
  if (modalOpen()) return Promise.resolve(null);
  return new Promise((resolve) => {
    let colour = existing?.color_bg || LABEL_COLOURS[0];
    const back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(t("labelDialogAria"))}">
        <div class="modal-title">${esc(existing ? t("editLabelTitle") : t("newLabelTitle"))}</div>
        <input class="modal-input" data-name placeholder="${esc(t("labelNamePlaceholder"))}"
               value="${esc(existing?.name || "")}" spellcheck="false" autocomplete="off">
        <div class="colors">
          ${LABEL_COLOURS.map((c) =>
            `<button data-c="${c}" data-bg="${c}" aria-pressed="${c === colour}" aria-label="${c}"></button>`).join("")}
        </div>
        <div class="modal-row">
          <button class="pill" data-cancel>${esc(t("cancel"))}</button>
          <button class="primary" data-ok>${esc(existing ? t("save") : t("create"))}</button>
        </div>
      </div>`;
    document.body.append(back);

    paint(back);
    const input = back.querySelector("[data-name]");
    input.focus();
    input.select();

    back.querySelectorAll("[data-c]").forEach((b) => {
      b.onclick = () => {
        colour = b.dataset.c;
        back.querySelectorAll("[data-c]").forEach((o) =>
          o.setAttribute("aria-pressed", String(o === b)));
      };
    });

    const done = (v) => { back.remove(); resolve(v); };
    back.querySelector("[data-cancel]").onclick = () => done(null);
    back.querySelector("[data-ok]").onclick = () => {
      const name = input.value.trim();
      if (!name) return input.focus();
      // Keep an imported label's own text colour.
      done({ id: existing?.id ?? null, name, colorBg: colour, colorText: existing?.color_text || "#ffffff" });
    };
    back.onclick = (e) => { if (e.target === back) done(null); };
    input.onkeydown = (e) => {
      if (e.key === "Enter") back.querySelector("[data-ok]").click();
      if (e.key === "Escape") { e.stopPropagation(); done(null); }
    };
  });
}

/// Edit one label: its name and colour. Used by the Labels page, the sidebar's
/// context menu and a double-click on the label in the sidebar.
async function editLabelById(id) {
  const cur = (await invoke("labels").catch(() => [])).find((l) => l.id === id);
  if (!cur) return false;
  const d = await editLabel(cur);
  if (!d) return false;
  try {
    await invoke("save_label", { draft: { id, name: d.name, colorBg: d.colorBg, colorText: d.colorText } });
  } catch (e) { toast(String(e)); return false; }
  await loadTree();
  await loadList();
  if (state.scope === "label:" + id) {
    state.scopeName = d.name;
    $("#scopename").textContent = d.name;
  }
  return true;
}

/// Delete one label after asking. The articles keep everything else.
async function deleteLabelById(id) {
  const cur = state.labels.find((l) => l.id === id);
  const ok = await ask({
    title: cur ? t("confirmDeleteLabel", cur.name) : t("confirmDeleteLabelAnon"),
    placeholder: null, confirmLabel: t("delete"), danger: true,
  });
  if (!ok) return false;
  await invoke("delete_label", { id });
  // Viewing the label that just went away leaves nothing to show.
  if (state.scope === "label:" + id) await clearScope();
  await loadTree();
  await loadList();
  return true;
}

function wireLabelPage(host, render) {
  const after = async () => { await loadTree(); await loadList(); render("labels"); };

  host.querySelector("[data-lnew]") &&
    (host.querySelector("[data-lnew]").onclick = async () => {
      const d = await editLabel(null);
      if (!d) return;
      try {
        await invoke("save_label", { draft: { id: null, name: d.name, colorBg: d.colorBg, colorText: d.colorText } });
        await after();
      } catch (e) { toast(String(e)); }
    });

  host.querySelectorAll("[data-ledit]").forEach((b) => {
    b.onclick = async () => {
      if (await editLabelById(Number(b.dataset.ledit))) render("labels");
    };
  });

  host.querySelectorAll("[data-ldel]").forEach((b) => {
    b.onclick = async () => {
      if (await deleteLabelById(Number(b.dataset.ldel))) render("labels");
    };
  });

  host.querySelectorAll("[data-lmove]").forEach((b) => {
    const [id, d] = b.dataset.lmove.split(":");
    b.onclick = async () => {
      await invoke("reorder_label", { id: Number(id), delta: Number(d) });
      await after();
    };
  });
}

// ----------------------------------------------------------- filter editor

let VOCAB = null;

async function vocabulary() {
  if (!VOCAB) VOCAB = await invoke("filter_vocabulary");
  return VOCAB;
}

const opName = (k) => t("op_" + k);
const fieldName = (k) => t("field_" + k);
const actionName = (k) => t("act_" + k);
const statusName = (k) => t("status_" + k);
const unitName = (k) => t("unit_" + k);

/// The editor for one filter. Conditions and actions are rows you add and
/// remove; the operator list is re-read from the backend's vocabulary whenever
/// the field changes, so the two can never disagree about what is legal.
async function editFilter(existing, labels) {
  if (modalOpen()) return null;
  const v = await vocabulary();
  if (modalOpen()) return null;
  const feeds = [];
  (function walk(ns) { for (const n of ns) { if (!n.is_folder) feeds.push(n); walk(n.children || []); } })(state.tree);

  const model = {
    id: existing?.id ?? null,
    name: existing?.name || "",
    mode: existing?.mode ?? 1,
    enabled: existing?.enabled ?? true,
    feeds: existing?.feeds ?? null,
    conditions: existing?.conditions?.length
      ? existing.conditions.map((c) => ({ ...c }))
      : [{ field: "title", op: "contains", content: "" }],
    actions: existing?.actions?.length
      ? existing.actions.map((a) => ({ ...a }))
      : [{ action: "mark_read", params: null }],
  };

  return new Promise((resolve) => {
    const back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML = `<div class="modal wide" role="dialog" aria-modal="true" aria-label="${esc(t("filterDialogAria"))}"></div>`;
    document.body.append(back);
    const box = back.querySelector(".modal");

    const opsFor = (field) => v.ops[field] || ["contains"];

    const draw = () => {
      box.innerHTML = `
        <div class="modal-title">${esc(existing ? t("editFilterTitle") : t("newFilterTitle"))}</div>
        <input class="modal-input" data-name placeholder="${esc(t("filterNamePlaceholder"))}"
               value="${esc(model.name)}" spellcheck="false" autocomplete="off">

        <div class="grp">${esc(t("grpConditions"))}</div>
        <div class="fld">
          <select data-mode>
            <option value="1"${model.mode === 1 ? " selected" : ""}>${esc(t("matchAll"))}</option>
            <option value="2"${model.mode === 2 ? " selected" : ""}>${esc(t("matchAny"))}</option>
            <option value="0"${model.mode === 0 ? " selected" : ""}>${esc(t("matchEvery"))}</option>
          </select>
          <span class="note">${esc(t("inScope"))}</span>
          <select data-scope>
            <option value=""${model.feeds === null ? " selected" : ""}>${esc(t("allFeedsScope"))}</option>
            ${model.feeds !== null && !(model.feeds.length === 1 && feeds.some((f) => f.id === model.feeds[0]))
              ? `<option value="keep" selected>${esc(t("customFeedsScope", model.feeds.length))}</option>` : ""}
            ${optionsHtml(feeds, model.feeds?.length === 1 ? model.feeds[0] : null, (f) => f.title, (f) => f.id)}
          </select>
        </div>

        ${model.mode === 0 ? "" : model.conditions.map((c, i) => `
          <div class="crow">
            <select data-cf="${i}">
              ${optionsHtml(v.fields, c.field, (f) => fieldName(f))}
            </select>
            <select data-co="${i}">
              ${optionsHtml(opsFor(c.field), c.op, (o) => opName(o))}
            </select>
            ${c.field === "status"
              ? `<select data-cv="${i}">${v.statuses.map((s) =>
                  `<option value="${s}"${c.content === s ? " selected" : ""}>${esc(statusName(s))}</option>`).join("")}</select>`
              : `<input type="text" data-cv="${i}" value="${esc(c.content)}" placeholder="${esc(t("textPlaceholder"))}" spellcheck="false">`}
            <button class="mini danger" data-cdel="${i}" title="${esc(t("remove"))}"
                    ${model.conditions.length === 1 ? "disabled" : ""}>&#215;</button>
          </div>`).join("")}
        ${model.mode === 0 ? "" : `<div class="fld"><button class="pill" data-cadd>${esc(t("addCondition"))}</button></div>`}

        <div class="grp">${esc(t("grpThen"))}</div>
        ${model.actions.map((a, i) => `
          <div class="crow">
            <select data-af="${i}">
              ${optionsHtml(v.actions, a.action, (x) => actionName(x))}
            </select>
            ${a.action === "add_label"
              ? `<select data-av="${i}">
                   ${labels.length
                     ? optionsHtml(labels, a.params, (l) => l.name, (l) => l.id)
                     : `<option value="">${esc(t("noLabelsOpt"))}</option>`}
                 </select>`
              : a.action === "play_sound"
              ? `<input type="text" data-av="${i}" class="grow1" value="${esc(a.params || "")}"
                        placeholder="${esc(t("soundFilePlaceholder"))}" spellcheck="false">
                 <button class="mini" data-abrowse="${i}" title="${esc(t("chooseSoundFile"))}">…</button>
                 <button class="mini" data-aplay="${i}" title="${esc(t("playSoundTip"))}">&#9654;</button>`
              : ""}
            <span class="grow"></span>
            <button class="mini danger" data-adel="${i}" title="${esc(t("remove"))}"
                    ${model.actions.length === 1 ? "disabled" : ""}>&#215;</button>
          </div>`).join("")}
        <div class="fld"><button class="pill" data-aadd>${esc(t("addAction"))}</button></div>

        <div class="modal-row mt18">
          <button class="pill" data-cancel>${esc(t("cancel"))}</button>
          <button class="primary" data-ok>${esc(existing ? t("save") : t("create"))}</button>
        </div>`;

      box.querySelector("[data-name]").oninput = (e) => { model.name = e.target.value; };
      box.querySelector("[data-mode]").onchange = (e) => { model.mode = Number(e.target.value); draw(); };
      box.querySelector("[data-scope]").onchange = (e) => {
        // "keep" is the list the filter came with, which this select cannot
        // show one by one; choosing it again changes nothing.
        if (e.target.value !== "keep") model.feeds = e.target.value ? [Number(e.target.value)] : null;
      };

      box.querySelectorAll("[data-cf]").forEach((el) => {
        el.onchange = () => {
          const i = +el.dataset.cf;
          model.conditions[i].field = el.value;
          // The operator lists differ per field, so the previous choice may not
          // exist any more. Fall back to the first legal one.
          const ops = opsFor(el.value);
          if (!ops.includes(model.conditions[i].op)) model.conditions[i].op = ops[0];
          if (el.value === "status" && !v.statuses.includes(model.conditions[i].content))
            model.conditions[i].content = v.statuses[0];
          draw();
        };
      });
      box.querySelectorAll("[data-co]").forEach((el) => {
        el.onchange = () => { model.conditions[+el.dataset.co].op = el.value; };
      });
      box.querySelectorAll("[data-cv]").forEach((el) => {
        const set = () => { model.conditions[+el.dataset.cv].content = el.value; };
        el.oninput = set; el.onchange = set;
      });
      box.querySelectorAll("[data-cdel]").forEach((b) => {
        b.onclick = () => { model.conditions.splice(+b.dataset.cdel, 1); draw(); };
      });
      box.querySelector("[data-cadd]") && (box.querySelector("[data-cadd]").onclick = () => {
        model.conditions.push({ field: "title", op: "contains", content: "" }); draw();
      });

      box.querySelectorAll("[data-af]").forEach((el) => {
        el.onchange = () => {
          const i = +el.dataset.af;
          model.actions[i].action = el.value;
          model.actions[i].params = el.value === "add_label" ? (labels[0]?.id ?? null)
            : el.value === "play_sound" ? "" : null;
          draw();
        };
      });
      box.querySelectorAll("[data-av]").forEach((el) => {
        const set = () => { model.actions[+el.dataset.av].params = el.value; };
        el.onchange = set; el.oninput = set;
      });
      box.querySelectorAll("[data-abrowse]").forEach((b) => {
        b.onclick = async () => {
          let picked;
          try {
            picked = await dialog.open({
              title: t("soundDialogTitle"), multiple: false, directory: false,
              filters: [{ name: t("filterSounds"), extensions: ["wav", "mp3", "ogg", "oga", "opus", "m4a", "aac", "flac", "wma"] }],
            });
          } catch (e) { return toast(String(e)); }
          if (!picked) return;
          model.actions[+b.dataset.abrowse].params = String(picked.path ?? picked);
          draw();
        };
      });
      box.querySelectorAll("[data-aplay]").forEach((b) => {
        b.onclick = async () => {
          const path = model.actions[+b.dataset.aplay].params;
          if (!path) return toast(t("chooseSoundFirst"));
          try { await invoke("test_sound", { path }); } catch (e) { toast(String(e)); }
        };
      });
      box.querySelectorAll("[data-adel]").forEach((b) => {
        b.onclick = () => { model.actions.splice(+b.dataset.adel, 1); draw(); };
      });
      box.querySelector("[data-aadd]").onclick = () => {
        model.actions.push({ action: "mark_read", params: null }); draw();
      };

      box.querySelector("[data-cancel]").onclick = () => done(null);
      box.querySelector("[data-ok]").onclick = () => {
        if (!model.name.trim()) return box.querySelector("[data-name]").focus();
        if (model.actions.some((a) => a.action === "add_label" && !a.params))
          return toast(t("filterNeedsLabel"));
        if (model.actions.some((a) => a.action === "play_sound" && !String(a.params || "").trim()))
          return toast(t("filterNeedsSound"));
        done({
          id: model.id,
          name: model.name.trim(),
          mode: model.mode,
          enabled: model.enabled,
          feeds: model.feeds,
          conditions: model.mode === 0 ? [] : model.conditions,
          actions: model.actions.map((a) => ({
            action: a.action,
            params: a.params === null || a.params === undefined ? null : String(a.params),
          })),
        });
      };
    };

    const done = (val) => { back.remove(); resolve(val); };
    back.onclick = (e) => { if (e.target === back) done(null); };
    draw();
  });
}

function wireFilterPage(host, render) {
  const after = async () => { render("filters"); };

  host.querySelector("[data-fnew]") &&
    (host.querySelector("[data-fnew]").onclick = async () => {
      const labels = await invoke("labels").catch(() => []);
      const d = await editFilter(null, labels);
      if (!d) return;
      try { await invoke("save_filter", { draft: d }); await after(); }
      catch (e) { toast(String(e)); }
    });

  host.querySelectorAll("[data-fedit]").forEach((b) => {
    b.onclick = async () => {
      const id = Number(b.dataset.fedit);
      const [all, labels] = await Promise.all([
        invoke("filters").catch(() => []),
        invoke("labels").catch(() => []),
      ]);
      const cur = all.find((f) => f.id === id);
      if (!cur) return;
      const d = await editFilter(cur, labels);
      if (!d) return;
      try { await invoke("save_filter", { draft: d }); await after(); }
      catch (e) { toast(String(e)); }
    };
  });

  host.querySelectorAll("[data-fdel]").forEach((b) => {
    b.onclick = async () => {
      const ok = await ask({
        title: t("confirmDeleteFilter"),
        placeholder: null, confirmLabel: t("delete"), danger: true,
      });
      if (!ok) return;
      await invoke("delete_filter", { id: Number(b.dataset.fdel) });
      await after();
    };
  });

  host.querySelectorAll("[data-fmove]").forEach((b) => {
    const [id, d] = b.dataset.fmove.split(":");
    b.onclick = async () => {
      await invoke("reorder_filter", { id: Number(id), delta: Number(d) });
      await after();
    };
  });

  host.querySelectorAll("[data-fen]").forEach((el) => {
    const toggle = async () => {
      const on = el.getAttribute("aria-checked") !== "true";
      await invoke("set_filter_enabled", { id: Number(el.dataset.fen), on });
      await after();
    };
    el.onclick = toggle;
    el.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); } };
  });

  host.querySelector("[data-fapply]") &&
    (host.querySelector("[data-fapply]").onclick = async () => {
      // Filters normally only touch arriving articles. Running them over
      // everything already stored can mark thousands read or delete them, so
      // it is a deliberate button with a confirmation, not a side effect.
      const ok = await ask({
        title: t("confirmRunFilters"),
        placeholder: null, confirmLabel: t("runBtn"), danger: true,
      });
      if (!ok) return;
      try {
        const r = await invoke("apply_filters_now", { feedId: null, filterId: null });
        toast(r.matched
          ? t("filtersMatched", r.matched, r.considered, r.marked_read, r.starred, r.deleted)
          : t("filtersNoMatch", r.considered));
        await loadTree(); await loadList(); await refreshStatus();
      } catch (e) { toast(String(e)); }
    });
}

// --------------------------------------------------------- feed properties
//
// Per-feed overrides. Separate from the settings window on purpose: a
// retention rule that silently applies to every feed at once is a trap, so
// global defaults and one feed's exceptions are edited in different places.

async function openFeedSettings(id) {
  if (!id) return toast(t("selectFeedFirst"));
  closeSheet();
  const ticket = ++sheetTicket;

  let f;
  try { f = await invoke("feed_settings", { id }); }
  catch (e) { return toast(String(e)); }
  if (ticket !== sheetTicket) return;
  closeSheet();

  const back = document.createElement("div");
  back.className = "sheet-back";
  back.innerHTML = `
    <div class="sheet" data-size="props"
         role="dialog" aria-modal="true" aria-label="${esc(t("feedPropsTitle"))}">
      <div class="sheet-top">
        <span>${esc(t("feedPropsTitle"))}</span><span class="grow"></span>
        <button class="ibtn" data-close aria-label="${esc(t("close"))}">
          ${CLOSE_ICON}
        </button>
      </div>
      <div class="sheet-page">
        <div class="grp">${esc(t("grpFeed"))}</div>
        <div class="fld">
          <label for="f-name" class="flabel">${esc(t("namePlaceholder"))}</label>
          <input id="f-name" type="text" class="grow1" value="${esc(f.title)}">
        </div>
        <div class="fld">
          <label class="flabel">${esc(t("fieldAddress"))}</label>
          <span class="note grow1 mono11">${esc(f.xmlUrl || "")}</span>
        </div>
        <div class="fld">
          <label class="flabel">${esc(t("fieldStatus"))}</label>
          <span class="note grow1">${f.status
            ? `<span class="warn">${esc(f.status)}</span>`
            : esc(t("statusOk"))} &middot; ${esc(t("articleCount", f.articleCount))}${
            f.updated ? " &middot; " + esc(t("updatedAt", new Date(f.updated).toLocaleString(loc()))) : ""}</span>
        </div>

        <div class="grp">${esc(t("grpSignIn"))}</div>
        <div class="fld"><span class="note">${esc(t("signInNote"))}</span></div>
        <div class="fld">
          <label for="f-user" class="flabel">${esc(t("fieldUsername"))}</label>
          <input id="f-user" type="text" class="grow1" autocomplete="off" spellcheck="false"
                 value="${esc(f.signInUser || "")}">
        </div>
        <div class="fld">
          <label for="f-pass" class="flabel">${esc(t("fieldPassword"))}</label>
          <input id="f-pass" type="password" class="grow1" autocomplete="new-password"
                 placeholder="${esc(f.hasPassword ? t("passwordSavedPlaceholder") : "")}">
        </div>

        <div class="grp">${esc(t("grpReading"))}</div>
        <div class="fld">
          <label>${esc(t("showFeedSummaryOnly"))}</label>
          ${sw("descriptionOnly", f.descriptionOnly)}
        </div>
        <div class="fld"><label>${esc(t("loadImages"))}</label>${sw("loadImages", f.loadImages)}</div>
        <div class="fld"><label>${esc(t("keepOffline"))}</label>${sw("saveOffline", f.saveOffline)}</div>
        <div class="fld"><label>${esc(t("rtlText"))}</label>${sw("rtl", f.layoutDirection === 1)}</div>

        <div class="grp">${esc(t("grpUpdatesFeed"))}</div>
        <div class="fld"><label>${esc(t("neverUpdateFeed"))}</label>${sw("disableUpdate", f.disableUpdate)}</div>
        <div class="fld">
          <label>${esc(t("useCustomInterval"))}</label>
          ${sw("ivEnable", f.updateIntervalEnable)}
        </div>
        <div class="fld sub">
          <input id="f-iv" type="number" min="1" max="10000" value="${f.updateInterval ?? 15}">
          <select id="f-ivt">
            ${["seconds", "minutes", "hours", "days"].map((u) =>
              `<option value="${u}" ${(f.updateIntervalType || "minutes") === u ? "selected" : ""}>${esc(unitName(u))}</option>`).join("")}
          </select>
        </div>
        <div class="fld"><label>${esc(t("removeDuplicates"))}</label>${sw("dupes", f.duplicateNewsMode)}</div>

        <div class="grp">${esc(t("grpRetentionFeed"))}</div>
        <div class="fld"><span class="note">${esc(t("retentionFeedNote"))}</span></div>
        <div class="fld"><label>${esc(t("deleteWhenRead"))}</label>${sw("deleteRead", f.deleteRead)}</div>
        <div class="fld">
          <label>${esc(t("keepAtMost"))}</label>${sw("keepEnable", f.maxToKeepEnable)}
          <input id="f-keep" type="number" min="1" max="100000" value="${f.maxToKeep ?? 200}">
          <span class="note">${esc(t("articlesUnit"))}</span>
        </div>
        <div class="fld">
          <label>${esc(t("deleteOlderThan"))}</label>${sw("ageEnable", f.maxAgeEnable)}
          <input id="f-age" type="number" min="1" max="3650" value="${f.maxAgeDays ?? 90}">
          <span class="note">${esc(t("daysUnit"))}</span>
        </div>
        <div class="fld sub"><label>${esc(t("neverDeleteUnread"))}</label>${sw("keepUnread", f.neverDeleteUnread)}</div>
        <div class="fld sub"><label>${esc(t("neverDeleteStarred"))}</label>${sw("keepStarred", f.neverDeleteStarred)}</div>
        <div class="fld sub"><label>${esc(t("neverDeleteLabeled"))}</label>${sw("keepLabeled", f.neverDeleteLabeled)}</div>
      </div>
      <div class="sheet-foot">
        <button class="pill" data-apply-folder>${esc(t("applyToAllFeeds"))}</button>
        <span class="grow"></span>
        <button class="pill" data-close>${esc(t("cancel"))}</button>
        <button class="primary" data-save>${esc(t("save"))}</button>
      </div>
    </div>`;
  document.body.append(back);
  sheetEl = back;

  const flags = {};
  back.querySelectorAll("[data-sw]").forEach((el) => {
    flags[el.dataset.sw] = el.getAttribute("aria-checked") === "true";
    const toggle = () => {
      flags[el.dataset.sw] = el.getAttribute("aria-checked") !== "true";
      el.setAttribute("aria-checked", String(flags[el.dataset.sw]));
    };
    el.onclick = toggle;
    el.onkeydown = (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); }
    };
  });

  const collect = () => ({
    id: f.id,
    title: back.querySelector("#f-name").value.trim() || f.title,
    xmlUrl: f.xmlUrl,
    htmlUrl: f.htmlUrl,
    descriptionOnly: flags.descriptionOnly,
    loadImages: flags.loadImages,
    saveOffline: flags.saveOffline,
    showNotification: f.showNotification,
    disableUpdate: flags.disableUpdate,
    layoutDirection: flags.rtl ? 1 : 0,
    updateIntervalEnable: flags.ivEnable,
    updateInterval: Number(back.querySelector("#f-iv").value) || 15,
    updateIntervalType: back.querySelector("#f-ivt").value,
    duplicateNewsMode: flags.dupes,
    maxToKeepEnable: flags.keepEnable,
    maxToKeep: Number(back.querySelector("#f-keep").value) || null,
    maxAgeEnable: flags.ageEnable,
    maxAgeDays: Number(back.querySelector("#f-age").value) || null,
    deleteRead: flags.deleteRead,
    neverDeleteUnread: flags.keepUnread,
    neverDeleteStarred: flags.keepStarred,
    neverDeleteLabeled: flags.keepLabeled,
    signInUser: back.querySelector("#f-user").value.trim(),
    signInPassword: back.querySelector("#f-pass").value || null,
    hasPassword: f.hasPassword,
    status: f.status,
    updated: f.updated,
    articleCount: f.articleCount,
  });

  back.querySelectorAll("[data-close]").forEach((b) => (b.onclick = closeSheet));
  back.onclick = (e) => { if (e.target === back) closeSheet(); };

  back.querySelector("[data-save]").onclick = async () => {
    try {
      const saved = collect();
      await invoke("save_feed_settings", { s: saved });
      closeSheet();
      toast(t("savedToast"));
      await renamed(f.id, saved.title);
    } catch (e) { toast(String(e)); }
  };

  back.querySelector("[data-apply-folder]").onclick = async () => {
    const ok = await ask({
      title: t("confirmApplyAll"),
      placeholder: null, confirmLabel: t("applyToAllBtn"),
    });
    if (!ok) return;
    try {
      await invoke("save_feed_settings", { s: collect() });
      const n = await invoke("apply_settings_to_folder", { fromId: f.id, folderId: null });
      closeSheet();
      toast(t("appliedToOthers", n));
      await loadTree();
    } catch (e) { toast(String(e)); }
  };
}

// ------------------------------------------------------------- the four bars
//
// Main, Feeds, News and Reading, as QuiteRSS has them. Customisation moves and
// hides buttons that are already in the document; it never builds them, so the
// handlers bound once at startup survive every change. That is the whole trick
// — rebuilding the markup from a registry would silently drop every onclick.
//
// Like theme and density, this is a per-machine preference and lives in
// localStorage rather than the database.

/// Every command a toolbar can show, with the element that already exists in
/// the document for it. A command can appear on more than one bar: the node is
/// cloned once per bar at startup and the clone is wired to the same action,
/// which is what lets "Mark all read" sit on the Feeds bar as well as News.
const COMMANDS = {
  appmenu:    { nameKey: "cmdAppMenu",     home: "main" },
  update:     { nameKey: "cmdUpdate",      home: "main" },
  addfeed:    { nameKey: "cmdAddFeed",     home: "main" },
  addfolder:  { nameKey: "cmdAddFolder",   home: "feeds" },
  refreshone: { nameKey: "cmdRefreshOne",  home: "feeds" },
  feedprops:  { nameKey: "cmdFeedProps",   home: "feeds" },
  removefeed: { nameKey: "cmdRemoveFeed",  home: "feeds" },
  star:       { nameKey: "cmdStar",        home: "news" },
  toggleread: { nameKey: "cmdToggleRead",  home: "news" },
  label:      { nameKey: "cmdLabels",      home: "news" },
  delete:     { nameKey: "cmdDelete",      home: "news" },
  markall:    { nameKey: "cmdMarkAllRead", home: "news" },
  prev:       { nameKey: "cmdPrev",        home: "reading" },
  next:       { nameKey: "cmdNext",        home: "reading" },
  openext:    { nameKey: "cmdOpenExt",     home: "reading" },
  import:     { nameKey: "cmdImport",      home: "main" },
  export:     { nameKey: "cmdExport",      home: "main" },
  settings:   { nameKey: "cmdSettings",    home: "main" },
};

const TOOLBARS = {
  main:    { nameKey: "tbMain",    el: "#toolbar" },
  feeds:   { nameKey: "tbFeeds",   el: "#feedsbar" },
  news:    { nameKey: "tbNews",    el: "#listbar" },
  reading: { nameKey: "tbReading", el: "#readbar" },
};

const ALL_COMMANDS = Object.keys(COMMANDS);

const TOOLBAR_DEFAULTS = {
  main:    { show: true, style: "icontext", items: ["appmenu", "update", "addfeed", "sep", "import", "export", "settings"] },
  feeds:   { show: true, style: "icon",     items: ["addfeed", "addfolder", "sep", "refreshone", "feedprops", "removefeed"] },
  news:    { show: true, style: "icon",     items: ["star", "toggleread", "label", "delete", "sep", "markall"] },
  reading: { show: true, style: "icon",     items: ["prev", "next", "sep", "star", "openext"] },
};

/// Clone the one real element for a command into every other bar, so any
/// command can be placed anywhere. The clone's click is forwarded to the
/// original, which keeps a single handler per command.
/// The toolbar button a forwarded click came from, while it is handled.
let toolbarAnchor = null;

function seedToolbarClones() {
  for (const [cmd, spec] of Object.entries(COMMANDS)) {
    const home = $(`${TOOLBARS[spec.home].el} [data-cmd="${cmd}"]`);
    if (!home) continue;
    home.dataset.home = "1";
    for (const [key, bar] of Object.entries(TOOLBARS)) {
      if (key === spec.home) continue;
      const host = $(bar.el);
      if (!host || host.querySelector(`[data-cmd="${cmd}"]`)) continue;
      const clone = home.cloneNode(true);
      clone.removeAttribute("id");
      delete clone.dataset.home;
      clone.hidden = true;
      if (cmd === "markall" && key === "feeds") {
        // Says what it does here, and has no shortcut of its own: Shift+M
        // is the article list's.
        clone.title = t("markAllFeedsRead");
        clone.dataset.tip = t("markAllFeedsRead");
        delete clone.dataset.keyaction;
        delete clone.dataset.tipkey;
        const label = clone.querySelector(".tlabel");
        if (label) {
          delete label.dataset.i18n;
          label.textContent = t("markAllFeedsRead");
        }
      }
      clone.addEventListener("click", (e) => {
        // Menus open under the button that was clicked, not under the
        // hidden original (or the window's corner).
        toolbarAnchor = clone;
        try { home.click(); } finally { toolbarAnchor = null; }
        e.stopPropagation();
      });
      host.insertBefore(clone, host.querySelector(".grow") || null);
    }
  }
}

function toolbarConfig() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("toolbars") || "{}"); } catch { saved = {}; }
  const out = {};
  for (const [k, def] of Object.entries(TOOLBAR_DEFAULTS)) {
    const s = saved[k] || {};
    const known = new Set(ALL_COMMANDS);
    // Drop anything the current build no longer has, and de-duplicate, so a
    // hand-edited or stale entry cannot produce two copies of one button.
    //
    // The fallback is a *copy* of the default. Handing out the module's own
    // array meant the first edit mutated the defaults in place, and Reset then
    // faithfully restored the corrupted version.
    // Separators are not commands and are allowed to repeat, so they are
    // kept by prefix. Filtering them out silently renumbered every item after
    // the first one.
    const items = Array.isArray(s.items)
      ? [...new Set(s.items.filter((x) => known.has(x) || /^sep/.test(x)))]
      : [...def.items];
    out[k] = {
      show: s.show === undefined ? def.show : !!s.show,
      style: ["icon", "icontext", "text"].includes(s.style) ? s.style : def.style,
      items,
    };
  }
  // The app menu is the only way back to Settings when every bar is hidden, so
  // it is never allowed to disappear. If it has been taken off the main bar,
  // or the main bar is hidden, it goes back on and the bar comes back.
  const onSomeBar = Object.values(out).some((c) => c.show && c.items.includes("appmenu"));
  if (!onSomeBar) {
    out.main.show = true;
    if (!out.main.items.includes("appmenu")) out.main.items.unshift("appmenu");
  }
  return out;
}

function saveToolbars(cfg) {
  localStorage.setItem("toolbars", JSON.stringify(cfg));
  // Re-read rather than applying what was passed, so the "the menu has to be
  // reachable" rule runs on every save and not only on the next start.
  const normalised = toolbarConfig();
  localStorage.setItem("toolbars", JSON.stringify(normalised));
  applyToolbars(normalised);
}

/// Reorder and hide. `appendChild` on an element already in the document moves
/// it, keeping its listeners, which is why nothing here re-creates a button.
function applyToolbars(cfg = toolbarConfig()) {
  for (const [key, spec] of Object.entries(TOOLBARS)) {
    const bar = $(spec.el);
    if (!bar) continue;
    const conf = cfg[key];

    bar.hidden = !conf.show;
    bar.dataset.style = conf.style;

    // Separators are the only things safe to destroy: they carry no state.
    bar.querySelectorAll(".sep").forEach((s) => s.remove());

    const wanted = new Set(conf.items);
    const byCmd = new Map();
    bar.querySelectorAll("[data-cmd]").forEach((el) => {
      byCmd.set(el.dataset.cmd, el);
      el.hidden = !wanted.has(el.dataset.cmd);
    });

    const grow = bar.querySelector(".grow");
    for (const item of conf.items) {
      if (item.startsWith("sep")) {
        const sep = document.createElement("div");
        sep.className = "sep";
        grow ? bar.insertBefore(sep, grow) : bar.append(sep);
        continue;
      }
      const el = byCmd.get(item);
      if (!el) continue;
      grow ? bar.insertBefore(el, grow) : bar.append(el);
    }
  }
  fitToolbars();
}

// A bar is fitted again whenever its width changes: the window, a dragged
// panel edge. Its own buttons coming and going does not change its width.
if (typeof ResizeObserver === "function") {
  const watch = new ResizeObserver((entries) => entries.forEach((e) => fitToolbar(e.target)));
  for (const spec of Object.values(TOOLBARS)) { const bar = $(spec.el); if (bar) watch.observe(bar); }
}
document.fonts?.ready?.then(() => fitToolbars());

// ------------------------------------------------------ toolbar overflow
//
// A bar never runs past its edge. When its buttons do not fit (a narrow
// window, a wide panel, larger interface text, text labels), they leave the
// bar from the end and wait in its » menu, which runs the same buttons.
// Buttons are only hidden, never moved, so everything bound to them keeps
// working, and the bar's own order and settings are left alone.

function fitToolbars() {
  for (const spec of Object.values(TOOLBARS)) {
    const bar = $(spec.el);
    if (bar) fitToolbar(bar);
  }
}

function fitToolbar(bar) {
  let more = bar.querySelector(":scope > .tb-more");
  if (!more) {
    more = document.createElement("button");
    more.className = "ibtn tb-more";
    // No tooltip: the system draws it over the menu that opens below.
    more.setAttribute("aria-label", t("more"));
    more.setAttribute("aria-haspopup", "true");
    more.innerHTML = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 4.5L7 8l-3.5 3.5M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    more.onclick = (e) => { e.stopPropagation(); openOverflow(bar, more); };
  }
  bar.querySelectorAll(":scope > .ovf").forEach((el) => el.classList.remove("ovf"));
  more.remove();
  if (bar.hidden || !bar.clientWidth || bar.scrollWidth <= bar.clientWidth + 1) return;

  bar.insertBefore(more, bar.querySelector(":scope > .grow"));
  const items = [...bar.children].filter((el) =>
    el !== more && !el.hidden && (el.dataset.cmd || el.classList.contains("sep")));
  for (let k = items.length - 1; k >= 0 && bar.scrollWidth > bar.clientWidth + 1; k--) {
    items[k].classList.add("ovf");
  }
  // A separator left with nothing after it before the » button goes too.
  const spare = (el) => el && (el.classList.contains("sep") || el.classList.contains("ovf") || el.hidden);
  for (let el = more.previousElementSibling; spare(el); el = el.previousElementSibling) {
    if (el.classList.contains("sep")) el.classList.add("ovf");
  }
}

/// What a toolbar button is called in a menu: its label, the text of a
/// text button, or its tooltip without the shortcut.
function toolbarItemName(el) {
  const label = el.querySelector(".tlabel")?.textContent.trim();
  if (label) return label;
  if (el.classList.contains("pill")) return el.textContent.trim();
  if (el.title) return el.title.replace(/\s*\([^)]*\)\s*$/, "");
  return el.textContent.trim();
}

function openOverflow(bar, more) {
  const run = (el) => () => {
    // Menus that open under their button open under » instead.
    toolbarAnchor = more;
    try { el.click(); } finally { toolbarAnchor = null; }
  };
  const items = [...bar.querySelectorAll(":scope > .ovf[data-cmd]")].map((el) => {
    return { label: toolbarItemName(el), disabled: !!el.disabled, run: run(el) };
  });
  const r = more.getBoundingClientRect();
  showCtx(r.left, r.bottom + 4, items);
}

// ---------------------------------------------------------------- resizing
//
// Widths and the categories height are CSS custom properties on :root, so a
// drag is one property write and the grid re-lays itself. Pointer capture
// keeps the drag alive when the pointer outruns the 4px grip.

const PANES = {
  "grip-sidebar": { prop: "--w-sidebar", key: "w-sidebar", axis: "x", min: 150, max: 600, sign: 1 },
  "grip-list":    { prop: "--w-list",    key: "w-list",    axis: "x", min: 240, max: 900, sign: 1 },
  // The categories panel grows upward, so dragging the grip down shrinks it.
  "cats-grip":    { prop: "--h-cats",    key: "h-cats",    axis: "y", min: 60,  max: 600, sign: -1 },
};

function wireGrips() {
  for (const [id, spec] of Object.entries(PANES)) {
    const el = document.getElementById(id);
    if (!el) continue;

    const saved = localStorage.getItem(spec.key);
    if (saved) document.documentElement.style.setProperty(spec.prop, saved);

    el.onpointerdown = (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
      document.body.classList.add(spec.axis === "x" ? "resizing" : "resizing-v");

      const start = spec.axis === "x" ? e.clientX : e.clientY;
      const cur = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(spec.prop)) || 0;

      const move = (ev) => {
        const now = spec.axis === "x" ? ev.clientX : ev.clientY;
        const next = Math.min(spec.max, Math.max(spec.min, cur + (now - start) * spec.sign));
        document.documentElement.style.setProperty(spec.prop, next + "px");
      };
      const up = () => {
        el.releasePointerCapture?.(e.pointerId);
        el.classList.remove("dragging");
        document.body.classList.remove("resizing", "resizing-v");
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        localStorage.setItem(
          spec.key,
          getComputedStyle(document.documentElement).getPropertyValue(spec.prop).trim());
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
    };

    // Keyboard, because a 4px target is not reachable for everyone.
    el.onkeydown = (e) => {
      const step = e.shiftKey ? 40 : 10;
      let d = 0;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") d = -step;
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") d = step;
      else return;
      e.preventDefault();
      const cur = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(spec.prop)) || 0;
      const next = Math.min(spec.max, Math.max(spec.min, cur + d * spec.sign));
      document.documentElement.style.setProperty(spec.prop, next + "px");
      localStorage.setItem(spec.key, next + "px");
    };

    el.ondblclick = () => {
      document.documentElement.style.removeProperty(spec.prop);
      localStorage.removeItem(spec.key);
    };
  }
}

// ------------------------------------------------------------------- labels
//
// The menu that puts labels on the selected articles. Ticks reflect the
// selection: a label is ticked when every selected article already has it, so
// clicking it takes it off all of them.

function labelMenuItems() {
  const ids = targetIds();
  const rows = itemsFor(ids);
  if (!state.labels.length) {
    return [{ label: t("noLabelsInMenu"), disabled: true },
            "-",
            { label: t("ctxManageLabels"), run: () => openSettings("labels") }];
  }
  const items = state.labels.map((l) => {
    const all = rows.length > 0 && rows.every((r) => (r.labels || []).includes(l.id));
    return {
      label: l.name,
      checked: all,
      disabled: !ids.length,
      run: async () => {
        try {
          await invoke("set_label", { ids, labelId: l.id, on: !all });
          await loadList();
          await loadTree();
        } catch (e) { toast(String(e)); }
      },
    };
  });
  const anyLabelled = rows.some((r) => (r.labels || []).length);
  items.push("-");
  items.push({
    label: t("removeLabelChip"), disabled: !anyLabelled,
    run: async () => {
      await invoke("clear_labels", { ids });
      await loadList(); await loadTree();
    },
  });
  items.push({ label: t("ctxManageLabels"), run: () => openSettings("labels") });
  return items;
}

/// Minimise-to-tray has to be done from the frontend: the window event fires
/// before the platform minimises, and hiding from there is the only way to get
/// the taskbar button to go away too.
let minimiseToTray = false;
/// The global settings as last loaded or saved, for behaviour that reads
/// them at the moment it happens (mark read on open, Enter opens browser).
let appSettings = null;
function applyTrayBehaviour(values) {
  appSettings = { ...SETTING_DEFAULTS, ...(appSettings || {}), ...values };
  minimiseToTray = appSettings["startup.minimize_to_tray"] === "1";
}
function settingOn(key) {
  return ((appSettings || SETTING_DEFAULTS)[key] ?? SETTING_DEFAULTS[key]) === "1";
}

$("#btn-settings").onclick = () => openSettings();
$("#btn-feedprops").onclick = () => openFeedSettings(currentFeedId());
// The article on screen, not whatever else is selected in the list.
$("#btn-readdelete").onclick = () => deleteArticles(state.selected ? [state.selected] : []);
$("#btn-labelmenu").onclick = (e) => {
  e.stopPropagation();
  const r = (toolbarAnchor || $("#btn-labelmenu")).getBoundingClientRect();
  showCtx(r.left, r.bottom + 4, labelMenuItems(), t("cmdLabels"));
};

$("#cats-head").onclick = () => {
  const h = $("#cats-head");
  const open = h.getAttribute("aria-expanded") !== "true";
  h.setAttribute("aria-expanded", String(open));
  h.title = open ? t("collapseCategories") : t("expandCategories");
  localStorage.setItem("catsOpen", String(open));
};

// The search runs over the whole scope in the database, a moment after the
// last keystroke rather than on every one.
let searchTimer = null;
$("#q").oninput = (e) => {
  state.query = e.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { $("#list").scrollTop = 0; loadList(); }, 250);
};
// Ctrl + wheel over an article changes its text size, as in a browser.
for (const sel of ["#article", "#list"]) {
  $(sel).addEventListener("wheel", (e) => {
    if (!e.ctrlKey) return;
    if (sel === "#list" && !e.target.closest(".full")) return;
    e.preventDefault();
    if (e.deltaY < 0) textBigger(); else if (e.deltaY > 0) textSmaller();
  }, { passive: false });
}
$("#list").addEventListener("scroll", () => {
  const el = $("#list");
  if (el.scrollTop + el.clientHeight > el.scrollHeight - 600) loadMore();
});
document.querySelectorAll("#listhead [data-sort]").forEach((b) => {
  b.onclick = () => toggleSort(b.dataset.sort);
});
paintSortHead();

// ------------------------------------------------------------- shortcuts
// Every rebindable shortcut: what it is called, its default key, and what it
// does. The Shortcuts page edits `localStorage.keymap`, which holds only the
// keys changed from these defaults.
const KEY_ACTIONS = [
  ["next",        "ka_next",        "J",          () => step(1)],
  ["prev",        "ka_prev",        "K",          () => step(-1)],
  ["extendNext",  "ka_extendNext",  "Shift+J",    () => extendSelection(1)],
  ["extendPrev",  "ka_extendPrev",  "Shift+K",    () => extendSelection(-1)],
  ["openBrowser", "ka_openBrowser", "B",          () => $("#openext").click()],
  ["star",        "ka_star",        "S",          () => toggleStar()],
  ["toggleRead",  "ka_toggleRead",  "M",          () => $("#btn-toggleread").click()],
  ["markAllRead", "ka_markAllRead", "Shift+M",    () => $("#btn-listmarkall").click()],
  ["labels",      "ka_labels",      "L",          () => openLabelMenu()],
  ["delete",      "ka_delete",      "Delete",     () => deleteByFocus()],
  ["selectAll",   "ka_selectAll",   "Ctrl+A",     () => selectAllVisible()],
  ["undo",        "ka_undo",        "Ctrl+Z",     () => undo()],
  ["search",      "ka_search",      "/",          () => $("#q").focus()],
  ["update",      "ka_update",      "F5",         () => $("#btn-update").click()],
  ["addFeed",     "ka_addFeed",     "Ctrl+N",     () => addFeed()],
  ["settings",    "ka_settings",    "Ctrl+,",     () => openSettings()],
  ["textBigger",  "ka_textBigger",  "Ctrl+=",     () => textBigger()],
  ["textSmaller", "ka_textSmaller", "Ctrl+-",     () => textSmaller()],
  ["textReset",   "ka_textReset",   "Ctrl+0",     () => textReset()],
  ["uiBigger",    "ka_uiBigger",    "Ctrl+Alt+=", () => uiBigger()],
  ["uiSmaller",   "ka_uiSmaller",   "Ctrl+Alt+-", () => uiSmaller()],
  ["uiReset",     "ka_uiReset",     "Ctrl+Alt+0", () => uiReset()],
  ["quit",        "ka_quit",        "Ctrl+Q",     () => invoke("quit_app")],
];
const KEY_GROUPS = [
  ["kgReading",   ["next", "prev", "openBrowser"]],
  ["kgSize",      ["uiBigger", "uiSmaller", "uiReset", "textBigger", "textSmaller", "textReset"]],
  ["kgMarking",   ["star", "toggleRead", "labels", "markAllRead", "delete", "undo"]],
  ["kgSelection", ["extendNext", "extendPrev", "selectAll"]],
  ["kgOther",     ["search", "update", "addFeed", "settings", "quit"]],
];
/// Second keys that come free with a default: Ctrl and the + key, which
/// is Shift and = on most keyboards, or the number pad's +.
const KEY_EXTRAS = { textBigger: ["Ctrl++"] };

/// The key that was pressed, as the keymap writes it: "Ctrl+Shift+J", "F5".
/// Shift is named only where it does not already change the character, so
/// Shift+= arrives as "+". The Windows key is its own modifier, not Ctrl:
/// Win+Shift+S (the screenshot tool) starred the open article when it was
/// read as a plain S.
function comboOf(e) {
  let k = e.key;
  if (!k || ["Control", "Shift", "Alt", "Meta", "OS", "AltGraph"].includes(k)) return null;
  if (k === " ") k = "Space";
  if (k.length === 1) k = k.toUpperCase();
  const mods = [];
  if (e.ctrlKey) mods.push("Ctrl");
  if (e.altKey) mods.push("Alt");
  if (e.metaKey) mods.push("Win");
  if (e.shiftKey && (/^[A-Z0-9]$/.test(k) || k.length > 1)) mods.push("Shift");
  return [...mods, k].join("+");
}

function keymap() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("keymap") || "{}") || {}; } catch {}
  const map = {};
  for (const [id, , def] of KEY_ACTIONS) map[id] = id in saved ? saved[id] : def;
  return map;
}
function saveKeymap(map) {
  const changed = {};
  for (const [id, , def] of KEY_ACTIONS) if (map[id] !== def) changed[id] = map[id];
  try { localStorage.setItem("keymap", JSON.stringify(changed)); } catch {}
  refreshKeyTips();
}
function actionFor(combo) {
  const map = keymap();
  for (const [id] of KEY_ACTIONS) if (map[id] && map[id] === combo) return id;
  // Second keys only after every chosen one: a key the user gave to another
  // action belongs to that action.
  for (const [id, , def] of KEY_ACTIONS) {
    if ((KEY_EXTRAS[id] || []).includes(combo) && map[id] === def) return id;
  }
  return null;
}
/// How a key reads in menus and tooltips.
function keyLabel(combo) {
  return (combo || "").replace(/(^|\+)Delete$/, `$1${t("delKeyName")}`);
}
function keyHint(id) { return keyLabel(keymap()[id]) || undefined; }

/// Tooltips name the shortcut, and follow it when it is changed.
function refreshKeyTips() {
  const map = keymap();
  document.querySelectorAll("[data-tipkey]").forEach((el) => {
    const tip = el.dataset.tip || t(el.dataset.tipkey);
    if (el.dataset.keyaction) {
      const k = keyLabel(map[el.dataset.keyaction]);
      el.title = k ? `${tip} (${k})` : tip;
    } else {
      el.title = tip;
    }
  });
  document.querySelectorAll("[data-keyaction]:not([data-tipkey])").forEach((el) => {
    const tip = el.dataset.tip || el.title.replace(/\s*\([^()]*\)$/, "");
    el.dataset.tip = tip;
    const k = keyLabel(map[el.dataset.keyaction]);
    el.title = k ? `${tip} (${k})` : tip;
  });
}

function extendSelection(dir) {
  const items = visibleItems();
  const idx = items.findIndex((i) => i.id === state.selected);
  // With nothing open, start at the end being extended from.
  const next = idx < 0 ? items[dir > 0 ? 0 : items.length - 1] : items[idx + dir];
  if (next) {
    const sel = new Set(state.sel);
    sel.add(next.id);
    setSelection(sel);
    openArticle(next.id, { keepSelection: true });
    rowNode(next.id)?.scrollIntoView?.({ block: "nearest" });
  }
}

function openLabelMenu() {
  // Anchored to the list selection rather than to the button, because the
  // button can be hidden by a customised toolbar.
  const row = document.querySelector('.item[aria-selected="true"]')
           || document.querySelector(".item");
  const r = (row || $("#listbar")).getBoundingClientRect();
  showCtx(r.left + 40, r.top + 20, labelMenuItems(), t("cmdLabels"));
}

function deleteByFocus() {
  // With a feed selected in the tree, Delete means that feed. Otherwise it
  // means the articles. Previously it always meant the articles, so
  // pressing Delete over the tree quietly deleted whatever was open.
  // The row with keyboard focus, which need not be the selected one.
  const focused = document.activeElement?.closest?.("#tree .node");
  if (focused) removeNode(focused);
  else if (document.activeElement?.closest("#tree")) $("#btn-removefeed").click();
  else $("#btn-delete").click();
}

// Capturing, and registered before Settings' own Esc handler, so a key
// being recorded reaches the Shortcuts page and nothing else.
document.addEventListener("keydown", (e) => { if (keyCapture) keyCapture(e); }, true);

/// Whether a dialog or sheet is open. They are all added straight to
/// <body>, so only its own children are looked at: searching the whole page
/// for one on every key press took milliseconds with thousands of articles
/// loaded.
function dialogUp() {
  for (const el of document.body.children) {
    if (el.classList.contains("modal-back") || el.classList.contains("sheet-back")
        || el.getAttribute("aria-modal") === "true") return true;
  }
  return false;
}

document.addEventListener("keydown", (e) => {
  if (keyCapture) return;
  // Handled already, by the focused tree row for one: Space there opened the
  // feed and then, bound to "Next article", moved on as well.
  if (e.defaultPrevented) return;
  const dialog = dialogUp();
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
  // Esc in a dialog's field closes the dialog; elsewhere it leaves the field.
  if (typing && !(dialog && e.key === "Escape")) { if (e.key === "Escape") e.target.blur(); return; }
  const combo = comboOf(e);
  const action = combo && actionFor(combo);

  // Settings, feed properties and every dialog own the keyboard while open.
  // Without this, a key pressed in a dialog also acted on the article list
  // behind it: S starred, Delete deleted, Enter opened the browser.
  if (dialog) {
    if (action === "quit") { e.preventDefault(); invoke("quit_app"); }
    // Esc closes the topmost dialog. Settings handles its own; this covers
    // Feed properties and dialogs opened from the sidebar.
    if (e.key === "Escape") {
      const top = [...document.querySelectorAll(".modal-back")].pop();
      if (top) top.click();
      else if (sheetEl) closeSheet();
    }
    return;
  }

  if (action) {
    // Enter and Delete on a focused button or menu belong to that element.
    e.preventDefault();
    KEY_ACTIONS.find((a) => a[0] === action)[3]();
    return;
  }

  // Navigation au clavier dans l'arbre des flux dès que le focus est sur le
  // fond de fenêtre (sans avoir à cliquer d'abord).
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    const targetEl = e.target;
    if (targetEl === document.body || targetEl === document.documentElement) {
      const target = document.querySelector('#tree .node[aria-current="true"]')
                  || document.querySelector('#tree .node');
      if (target) {
        e.preventDefault();
        target.focus({ preventScroll: true });
        target.dispatchEvent(new KeyboardEvent("keydown", { key: e.key, bubbles: false, cancelable: true }));
        return;
      }
    }
  }

  // Not rebindable: Escape and Enter keep their usual meanings.
  if (e.key === "Escape" && state.sel.size > 1) {
    setSelection(state.selected ? [state.selected] : []);
    return;
  }
  if (combo === "Enter") {
    // Enter on a button, a tree row or a menu item belongs to that element;
    // opening the article as well sent it to the browser twice, or on top
    // of switching feeds.
    const targetEl = e.target;
    const plain = targetEl === document.body || targetEl.closest?.("#list, #article");
    if (plain && !targetEl.closest?.("button, a, [role=button], select") && settingOn("reading.enter_opens_browser")) {
      $("#openext").click();
    }
  }
});

// A filter's sound, when the app could not play it itself (on Windows it
// plays .wav files directly).
listen("play-sound", async (e) => {
  try {
    const bytes = await invoke("read_sound", { path: e.payload });
    const url = URL.createObjectURL(new Blob([bytes]));
    const audio = new Audio(url);
    audio.onended = audio.onerror = () => URL.revokeObjectURL(url);
    await audio.play();
  } catch (err) {
    console.warn("sound", err);
  }
});

// The backend paints the feed summary at once and fetches the real article
// behind it. When it lands, swap it in — but only if the pane is still showing
// that article, or a slow fetch would overwrite whatever the user moved on to.
listen("article-ready", async (e) => {
  const { id, ok } = e.payload || {};
  if (id !== state.selected) return;
  if (!ok) {
    // The feed's summary is what there is; stop saying more is coming.
    $(".pendingchip")?.remove();
    return;
  }
  try {
    const a = await invoke("article", { id });
    if (id !== state.selected) return;
    state.current = a;
    const prose = $("#article .prose");
    if (prose) {
      prose.innerHTML = a.html;
      prose.querySelectorAll("a[href]").forEach((link) => {
        link.onclick = (ev) => { ev.preventDefault(); openUrl(link.href); };
      });
    }
    // The full article is what is showing now, not the feed's summary.
    $(".pendingchip")?.remove();
    $(".summarychip")?.remove();
    if (document.documentElement.dataset.layout === "newspaper") redrawRows([id]);
  } catch { /* the summary stays */ }
});

// Live progress while feeds update.
listen("tray-update", () => $("#btn-update").click());

// "Mark all read" in the tray menu: the backend has marked them already.
listen("tray-marked-read", async (e) => {
  const ids = e.payload || [];
  if (!ids.length) return;
  pushUndo(t("undoMarkRead", ids.length), () => invoke("set_read", { ids, read: false }));
  await loadList(); await loadTree(); await refreshStatus();
  toast(t("markedReadAll", ids.length));
});

listen("update-progress", (e) => {
  const p = e.payload || {};
  // The last fetch finishing is not the update finishing: results are still
  // being written, and a manual update is done when its call returns.
  if (manualUpdate) setUpdating(true, p);
  else setUpdating(p.done < p.total, p);
});

listen("icons-updated", async () => {
  await loadIcons();
  await loadTree();
  refreshRowIcons();
});

listen("feeds-updated", async (e) => {
  await loadTree();
  await loadList();
  await refreshStatus();
  if (e.payload) toast(t("newBadge", e.payload));
});

async function refreshStatus() {
  const c = await invoke("counts");
  $("#st-counts").textContent = t("statusCounts", c.unread, c.total);
}

(async function start() {
  document.documentElement.dataset.theme = "dark";
  document.documentElement.dataset.density = "compact";
  document.documentElement.dataset.layout = "classic";
  setTextScale(textScale(), { quiet: true });
  setUiFont(uiFont(), { quiet: true });

  seedToolbarClones();
  applyToolbars();
  applyLanguage(currentLang);
  wireGrips();
  wireTreeRootDrop();

  if (localStorage.getItem("catsOpen") === "false") {
    $("#cats-head").setAttribute("aria-expanded", "false");
    $("#cats-head").title = t("expandCategories");
  }

  $("#scopename").textContent = state.scopeName;

  // Content first. Icons are one quick read, needed by both panes. The tree
  // and the list do not depend on each other, so they load together; the
  // list is drawn once more afterwards so its label chips can use the labels
  // the tree brought back.
  try {
    await loadIcons();
    await Promise.all([loadTree(), loadList(), refreshStatus()]);
    renderList();
  } finally {
    // The window was placed while hidden; it appears now, with its content.
    invoke("window_ready").catch(() => {});
  }
  setInterval(refreshStatus, 15000);

  // Then the plumbing that has no effect on the first paint. The backend
  // already applied close-to-tray from the database at launch.
  invoke("get_settings")
    .then((v) => {
      applyTrayBehaviour({ ...SETTING_DEFAULTS, ...v });
      const dbLang = v["ui.lang"] === "fr" ? "fr" : "en";
      if (dbLang !== currentLang) {
        applyLanguage(dbLang);
        loadTree();
        loadList();
        refreshStatus();
      }
    })
    .catch(() => {});
  try {
    getCurrentWindow().onResized(async () => {
      if (minimiseToTray && (await getCurrentWindow().isMinimized())) {
        await getCurrentWindow().hide();
      }
    })?.catch?.(() => {});
  } catch { /* no window API in the harness */ }
})();
