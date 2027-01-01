import React from 'react';
import TitleBar from './TitleBar.jsx';
import PlaybackMetadata from './PlaybackMetadata.jsx';

export function PlayerPage() {
    return React.createElement(
        React.Fragment,
        null,
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "glass-bg-blobs-container"},
            "\n        ",
            React.createElement("div", {"className": "glass-blob glass-blob-1"}),
            "\n        ",
            React.createElement("div", {"className": "glass-blob glass-blob-2"}),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "splash-screen-overlay", "id": "koraiSplashScreen"},
            "\n        ",
            React.createElement(
                "div",
                {"className": "splash-loader-box"},
                "\n            ",
                React.createElement("div", {"className": "splash-glow-accent"}),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "splash-content"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-compact-disc spin-logo splash-spinning-disc", "aria-hidden": "true"}),
                    "\n                ",
                    React.createElement(
                        "h2",
                        {"className": "splash-brand"},
                        "KORAI Core"
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "splash-dev-credit"},
                        "\n                    ",
                        React.createElement(
                            "a",
                            {"href": "https://github.com/Behdad-kanaani/", "className": "credit-link", "target": "_blank"},
                            "\n                        ",
                            React.createElement("i", {"className": "fa-brands fa-github"}),
                            "\n                        Behdad Kanaani\n                        ",
                            React.createElement("i", {"className": "fa-solid fa-arrow-up-right-from-musical-note"}),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "p",
                        {"className": "splash-status", "data-translate": "loadingText"},
                        "Loading KORAI Audio Core..."
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "splash-progress-track"},
                        "\n                    ",
                        React.createElement("div", {"className": "splash-progress-fill", "id": "splashProgressFill", "style": {"width": "0%"}}),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "welcome-screen-overlay", "id": "welcomeScreen", "style": {"display": "none"}},
            "\n        ",
            React.createElement(
                "div",
                {"className": "welcome-oobe-container"},
                "\n            ",
                React.createElement("div", {"className": "oobe-glow-accent"}),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "welcome-oobe-card"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "oobe-header"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-compact-disc spin-logo oobe-spinning-icon"}),
                        "\n                    ",
                        React.createElement(
                            "h1",
                            {"data-translate": "welcomeOobeTitle"},
                            "Welcome to KORAI Stage"
                        ),
                        "\n                    ",
                        React.createElement(
                            "p",
                            {"className": "oobe-sub", "data-translate": "welcomeOobeSub"},
                            "Immersive local audio system designed for audiophiles"
                        ),
                        "\n                "
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "oobe-content-grid"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "oobe-info-block"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "oobe-block-title"},
                                "\n                            ",
                                React.createElement("i", {"className": "fa-solid fa-bullseye"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"data-translate": "welcomeOobeGoalTitle"},
                                    "Project Core"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "p",
                                {"data-translate": "welcomeOobeGoalDesc"},
                                "\n                            A beautiful, modern, and completely free music player. Built to provide endless and powerful features, usable on all computers without any limitations. This project is ready for development and achieving greater goals.\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "oobe-info-block creator"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "oobe-block-title"},
                                "\n                            ",
                                React.createElement("i", {"className": "fa-solid fa-code"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"data-translate": "welcomeOobeCreatorTitle"},
                                    "The Craft"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "p",
                                {"data-translate": "welcomeOobeCreatorDesc"},
                                "\n                            I am Behdad Kanaani, a teenage programmer and lover of music, AI, computer vision, and everything related to programming and computers. I have many projects; visit my GitHub to see them.\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n\n                ",
                    React.createElement(
                        "div",
                        {"className": "oobe-footer"},
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "oobe-start-btn", "id": "closeOobeBtn"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "welcomeOobeBtn"},
                                "Initialize Studio Core"
                            ),
                            "\n                        ",
                            React.createElement("i", {"className": "fa-solid fa-arrow-right"}),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(TitleBar),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "miniplayer-floating-card", "id": "miniplayerCard", "style": {"display": "none"}},
            "\n        ",
            React.createElement(
                "div",
                {"className": "miniplayer-glass-content"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "mini-art-box", "id": "miniArt"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-music"}),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "mini-track-info"},
                    "\n                ",
                    React.createElement(
                        "h5",
                        {"id": "miniTitle", "className": "truncate-text", "data-translate": "readyToPlay"},
                        "Ready to Play"
                    ),
                    "\n                ",
                    React.createElement(
                        "p",
                        {"id": "miniArtist", "className": "truncate-text", "data-translate": "miniPlayerName"},
                        "KORAI Player"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "mini-controls"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "mini-ctrl-btn", "id": "miniPrevBtn", "onClick": (event) => { window.prevTrack() }, "data-translate-aria": "previousTrackAria", "aria-label": "Previous track"},
                        React.createElement("i", {"className": "fa-solid fa-backward-step"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "playback-play-main mini", "id": "miniPlayBtn", "data-translate-aria": "playOrPause", "aria-label": "Play or pause"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-play", "id": "miniPlayIcon"}),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "mini-ctrl-btn", "id": "miniNextBtn", "onClick": (event) => { window.nextTrack() }, "data-translate-aria": "nextTrackAria", "aria-label": "Next track"},
                        React.createElement("i", {"className": "fa-solid fa-forward-step"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "mini-ctrl-btn toggle-back", "id": "exitMiniBtn", "data-translate-aria": "returnToPlayer", "aria-label": "Return to main player"},
                        React.createElement("i", {"className": "fa-solid fa-expand"})
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n        ",
            React.createElement(
                "div",
                {"className": "mini-timeline-bar", "onClick": (event) => { window.seekFromMini(event) }},
                "\n            ",
                React.createElement("div", {"className": "mini-timeline-fill", "id": "miniTimelineFill"}),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "korai-app-container", "id": "appContainer", "style": {"opacity": "0", "transition": "opacity 0.8s ease"}},
            "\n        \n        ",
            React.createElement(
                "aside",
                {"className": "spotify-sidebar"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "app-logo"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-compact-disc spin-logo sidebar-logo-icon"}),
                    "\n                ",
                    React.createElement(
                        "span",
                        null,
                        "KORAI"
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "nav",
                    {"className": "sidebar-nav"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navHome", "onClick": (event) => { window.switchSection('home') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-house"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"id": "navHomeText", "data-translate": "navHomeText"},
                            "Home"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navLibrary", "onClick": (event) => { window.switchSection('library') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-music"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"id": "navLibText", "data-translate": "navLibText"},
                            "My Library"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navDuplicates", "onClick": (event) => { window.switchSection('duplicates') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-clone"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "navDuplicates"},
                            "Duplicate finder"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navExplorer", "onClick": (event) => { window.location.href='explorer.html' }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-compass"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "navExplorerText"},
                            "Explorer"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navArtists", "onClick": (event) => { window.switchSection('artists') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-microphone"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"id": "navArtistsText", "data-translate": "navArtistsText"},
                            "Artists"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navAlbums", "onClick": (event) => { window.switchSection('albums') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-cubes"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"id": "navAlbumsText", "data-translate": "navAlbumsText"},
                            "Albums"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navFavorites", "onClick": (event) => { window.switchSection('favorites') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-heart"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"id": "navFavText", "data-translate": "navFavText"},
                            "Favorites"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navStats", "onClick": (event) => { window.switchSection('stats') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-chart-simple"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"id": "navStatsText", "data-translate": "navStatsText"},
                            "Live Telemetry"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navIntelligence", "onClick": (event) => { window.switchSection('intelligence') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-brain"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            null,
                            "Intelligence"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item", "id": "navSettings", "onClick": (event) => { window.location.href='settings.html' }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-gear"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "navSettingsText", "id": "navSettingsText"},
                            "Settings"
                        ),
                        "\n                "
                    ),
                    "\n\n            "
                ),
                "\n            \n\n            ",
                React.createElement("div", {"className": "nav-divider"}),
                "\n\n            ",
                React.createElement(
                    "nav",
                    {"className": "sidebar-nav sidebar-tools-nav"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-item plugin-item", "id": "navPlugins", "onClick": (event) => { window.openPluginsManager() }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-plug"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "navPluginsText"},
                            "Plugins"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "ai-recommendation-panel"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "ai-panel-heading"},
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "ai-heading-icon"},
                            React.createElement("i", {"className": "fa-solid fa-wand-magic-sparkles"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "ai-heading-copy"},
                            "\n                        ",
                            React.createElement(
                                "strong",
                                {"data-translate": "aiPanelTitle"},
                                "Acoustic AI"
                            ),
                            "\n                        ",
                            React.createElement(
                                "small",
                                {"data-translate": "aiPanelDesc"},
                                "Discover new tracks from the rhythm and frequency of your music."
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"id": "aiRecommendBtn", "className": "ai-action-btn ai-action-recommend", "data-tooltip": "Get AI recommendations", "data-translate-tooltip": "aiBtnText", "data-translate-aria": "aiBtnText"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-chart-line"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            null,
                            React.createElement(
                                "strong",
                                {"data-translate": "aiBtnText"},
                                "Get AI recommendations"
                            ),
                            React.createElement(
                                "small",
                                {"data-translate": "aiRecommendDesc"},
                                "Find tracks that match what you love."
                            )
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"id": "createSimilarPlaylistBtn", "className": "ai-action-btn", "data-tooltip": "Smart Playlist", "data-translate-tooltip": "similarPlaylist", "data-translate-aria": "similarPlaylist"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-music"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            null,
                            React.createElement(
                                "strong",
                                {"data-translate": "similarPlaylist"},
                                "Smart Playlist"
                            ),
                            React.createElement(
                                "small",
                                {"data-translate": "smartPlaylistDesc"},
                                "Build a playlist around this track."
                            )
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"id": "exportLibraryBtn", "className": "ai-action-btn", "data-tooltip": "Export Library", "data-translate-tooltip": "exportLibrary", "data-translate-aria": "exportLibrary"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-download"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            null,
                            React.createElement(
                                "strong",
                                {"data-translate": "exportLibrary"},
                                "Export Library"
                            ),
                            React.createElement(
                                "small",
                                {"data-translate": "exportLibraryDesc"},
                                "Save your library as a CSV file."
                            )
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"id": "importCueBtn", "className": "ai-action-btn", "data-tooltip": "Import CUE Sheet", "data-translate-tooltip": "importCue", "data-translate-aria": "importCue"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-file-lines"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            null,
                            React.createElement(
                                "strong",
                                {"data-translate": "importCue"},
                                "Import CUE"
                            ),
                            React.createElement(
                                "small",
                                {"data-translate": "importCueDesc"},
                                "Import track markers from a CUE file."
                            )
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "playlists-sidebar-section"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "playlists-header"},
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "menuTitle"},
                            "Playlists Library"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "create-playlist-btn", "onClick": (event) => { window.promptCreateSmartPlaylist() }, "data-translate-title": "smartPlaylistCreate", "data-translate-aria": "smartPlaylistCreate", "aria-label": "Create smart playlist"},
                            React.createElement("i", {"className": "fa-solid fa-wand-magic-sparkles"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "create-playlist-btn", "onClick": (event) => { window.promptCreatePlaylist() }, "data-translate-title": "createPlaylist", "data-translate-aria": "createPlaylist"},
                            React.createElement("i", {"className": "fa-solid fa-plus"})
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement("div", {"className": "playlists-scroll-list", "id": "sidebarPlaylists"}),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "sidebar-footer-controls"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "upload-music-trigger", "id": "uploadArea"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "upload-icon-box"},
                            React.createElement("i", {"className": "fa-solid fa-plus"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "upload-text-box"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"id": "upTextTitle", "data-translate": "upTextTitle"},
                                "Import Audio File"
                            ),
                            "\n                        ",
                            React.createElement(
                                "small",
                                {"id": "upTextSub", "data-translate": "upTextSub"},
                                "Add single local track"
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "upload-music-trigger upload-gap", "id": "uploadFolderArea"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "upload-icon-box"},
                            React.createElement("i", {"className": "fa-solid fa-folder-open"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "upload-text-box"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"id": "upFolderTitle", "data-translate": "upFolderTitle"},
                                "Scan Audio Folder"
                            ),
                            "\n                        ",
                            React.createElement(
                                "small",
                                {"id": "upFolderSub", "data-translate": "upFolderSub"},
                                "Bulk import entire directory"
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "upload-music-trigger online-download upload-gap", "onClick": (event) => { window.promptDownloadFromUrl() }},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "upload-icon-box"},
                            React.createElement("i", {"className": "fa-solid fa-cloud-arrow-down"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "upload-text-box"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"id": "upUrlTitle", "data-translate": "upUrlTitle"},
                                "Stream from Link"
                            ),
                            "\n                        ",
                            React.createElement(
                                "small",
                                {"id": "upUrlSub", "data-translate": "upUrlSub"},
                                "Direct URL capture"
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "main",
                {"className": "spotify-main-panel"},
                "\n            ",
                React.createElement(
                    "header",
                    {"className": "main-header-bar"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "search-wrapper"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-magnifying-glass search-icon"}),
                        "\n                    ",
                        React.createElement("input", {"type": "text", "id": "searchInput", "data-translate-placeholder": "searchPlaceholder", "placeholder": "Search songs, artists, albums..."}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "search-shortcut"},
                            "Ctrl + K"
                        ),
                        "\n                "
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "profile-header-widget"},
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "utility-trigger-btn", "id": "queueBtn", "data-translate-title": "openQueue", "data-translate-aria": "openQueue", "title": "Play queue", "aria-label": "Open play queue"},
                            React.createElement("i", {"className": "fa-solid fa-list-ol"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "utility-trigger-btn", "id": "miniplayerToggleBtn", "data-translate-title": "openMiniPlayer", "data-translate-aria": "openMiniPlayer", "title": "Mini player", "aria-label": "Open mini player"},
                            React.createElement("i", {"className": "fa-solid fa-compress"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "utility-trigger-btn", "id": "dspToggleBtn", "data-translate-title": "openDsp", "data-translate-aria": "openDsp", "title": "DSP Studio", "aria-label": "Open DSP Studio"},
                            React.createElement("i", {"className": "fa-solid fa-sliders"})
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "quick-counter"},
                            "\n                        ",
                            React.createElement("i", {"className": "fa-solid fa-music"}),
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"id": "quickTotalTracks"},
                                "0"
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "quick-counter liked"},
                            "\n                        ",
                            React.createElement("i", {"className": "fa-solid fa-heart"}),
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"id": "quickTotalLikes"},
                                "0"
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "lang-switch-btn", "id": "langToggleBtn"},
                            "\n                        ",
                            React.createElement("i", {"className": "fa-solid fa-globe"}),
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"id": "langBtnText"},
                                "EN"
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "scrollable-content", "id": "mainContentScroll"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"id": "dynamicSectionContainer"}
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "footer",
            {"className": "premium-playback-bar", "id": "playbackBar"},
            "\n        ",
            React.createElement(PlaybackMetadata),
            "\n\n        ",
            React.createElement(
                "div",
                {"className": "player-center-controls player-zone player-zone-center"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "playback-buttons-row"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "playback-utility-btn", "id": "shuffleBtnK", "data-translate-title": "shuffle", "data-translate-aria": "shuffle", "title": "Shuffle", "aria-label": "Shuffle"},
                        React.createElement("i", {"className": "fa-solid fa-shuffle"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "playback-utility-btn", "id": "preferredGenreBtn", "data-translate-title": "preferredGenre", "data-translate-aria": "preferredGenre", "title": "Preferred genre", "aria-label": "Preferred genre"},
                        React.createElement("i", {"className": "fa-solid fa-wand-magic-sparkles"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "playback-step-btn", "id": "prevBtnK", "data-translate-title": "previousTrackAria", "data-translate-aria": "previousTrackAria", "title": "Previous track", "aria-label": "Previous track"},
                        React.createElement("i", {"className": "fa-solid fa-backward-step"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "playback-play-main", "id": "mainPlayBtn", "data-translate-title": "playOrPause", "data-translate-aria": "playOrPause", "title": "Play / Pause", "aria-label": "Play or pause"},
                        React.createElement("i", {"className": "fa-solid fa-play", "id": "mainPlayIcon"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "playback-step-btn", "id": "nextBtnK", "data-translate-title": "nextTrackAria", "data-translate-aria": "nextTrackAria", "title": "Next track", "aria-label": "Next track"},
                        React.createElement("i", {"className": "fa-solid fa-forward-step"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "playback-utility-btn", "id": "repeatBtnK", "data-translate-title": "repeat", "data-translate-aria": "repeat", "title": "Repeat", "aria-label": "Repeat"},
                        React.createElement("i", {"className": "fa-solid fa-repeat"})
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "playback-timeline-wrapper"},
                    "\n                ",
                    React.createElement(
                        "span",
                        {"className": "time-stamp-current", "id": "currentTimeK"},
                        "0:00"
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "timeline-bar-bg", "id": "progressBarK", "role": "slider", "tabIndex": "0", "data-translate-aria": "trackProgress", "aria-label": "Track progress", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "0"},
                        "\n                    ",
                        React.createElement("div", {"className": "timeline-progress-fill", "id": "progressFillK"}),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "scrub-time-tooltip", "id": "scrubTooltip"},
                            "0:00"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "span",
                        {"className": "time-stamp-duration", "id": "durationK"},
                        "0:00"
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "div",
                {"className": "player-right-utilities player-zone player-zone-actions"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "player-volume-cluster"},
                    "\n            ",
                    React.createElement(
                        "span",
                        {"className": "player-control-label", "data-translate": "volume"},
                        "VOLUME"
                    ),
                    "\n            ",
                    React.createElement(
                        "div",
                        {"className": "volume-widget"},
                        "\n                ",
                        React.createElement(
                            "button",
                            {"className": "volume-mute-toggle", "id": "volumeIcon", "data-translate-title": "muteUnmute", "data-translate-aria": "muteUnmute", "title": "Mute / unmute", "aria-label": "Mute or unmute"},
                            React.createElement("i", {"className": "fa-solid fa-volume-high"})
                        ),
                        "\n                ",
                        React.createElement(
                            "div",
                            {"className": "volume-slider-bg"},
                            "\n                    ",
                            React.createElement("input", {"type": "range", "className": "volume-input-range", "id": "volumeSlider", "min": "0", "max": "1", "step": "0.01", "defaultValue": "0.7"}),
                            "\n                "
                        ),
                        "\n            "
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "utility-trigger-btn expand small-like-btn", "id": "fullscreenBtn", "data-translate-title": "immersivePlayer", "data-translate-aria": "immersivePlayer", "title": "Immersive player", "aria-label": "Open immersive player"},
                    React.createElement("i", {"className": "fa-solid fa-maximize"})
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "small-like-btn", "id": "songInfoBtn", "data-translate-title": "songInfoVocal", "data-translate-aria": "songInfo", "title": "Song Info & Vocal Extraction", "aria-label": "Song info"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-circle-info"}),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "small-like-btn", "id": "likeBtnK", "data-translate-title": "likeTrack", "data-translate-aria": "likeTrack", "title": "Like track", "aria-label": "Like track"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-regular fa-heart"}),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "context-menu is-hidden", "id": "playlistContextMenu", "hidden": true},
            "\n        ",
            React.createElement(
                "div",
                {"className": "context-header", "data-translate": "addToPlaylist"},
                "Add to Playlist"
            ),
            "\n        ",
            React.createElement("div", {"className": "context-items-list", "id": "contextPlaylistItems"}),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "queue-drawer-panel", "id": "queuePanel"},
            "\n        ",
            React.createElement(
                "div",
                {"className": "queue-drawer-header"},
                "\n            ",
                React.createElement(
                    "h3",
                    null,
                    React.createElement("i", {"className": "fa-solid fa-list-ul"}),
                    " ",
                    React.createElement(
                        "span",
                        {"id": "queuePanelTitle", "data-translate": "queuePanelTitle"},
                        "Active Play Queue"
                    )
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "close-drawer-btn", "id": "closeQueueBtn"},
                    React.createElement("i", {"className": "fa-solid fa-xmark"})
                ),
                "\n        "
            ),
            "\n        ",
            React.createElement("div", {"className": "queue-drawer-list", "id": "queueList"}),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "fullscreen-immersive-player", "id": "fullscreenPlayer"},
            "\n        ",
            React.createElement("div", {"className": "immersive-ambient-blur-bg", "id": "fsBgBlur"}),
            "\n        ",
            React.createElement(
                "header",
                {"className": "immersive-header"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "brand-badge-fs"},
                    React.createElement(
                        "span",
                        {"data-translate": "cinematicStage"},
                        "KORAI CINEMATIC STAGE"
                    )
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "exit-immersive-btn", "id": "fsCloseBtn"},
                    React.createElement("i", {"className": "fa-solid fa-compress"}),
                    " ",
                    React.createElement(
                        "span",
                        {"id": "fsExitText", "data-translate": "fsExitText"},
                        "Exit Immersive Stage"
                    )
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "div",
                {"className": "immersive-layout-grid"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "immersive-art-column"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "immersive-vinyl-case"},
                        "\n                    ",
                        React.createElement("div", {"className": "vinyl-light-reflection"}),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "immersive-vinyl-disc", "id": "fsAlbumArt"},
                            React.createElement("i", {"className": "fa-solid fa-music"})
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "immersive-track-badges"},
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "track-badge-pill", "id": "fsBpmBadge"},
                            React.createElement("i", {"className": "fa-solid fa-heartbeat"}),
                            " -- BPM"
                        ),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "track-badge-pill energy", "id": "fsEnergyBadge"},
                            React.createElement("i", {"className": "fa-solid fa-bolt"}),
                            " -- ",
                            React.createElement(
                                "span",
                                {"data-translate": "energy"},
                                "Energy"
                            )
                        ),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "track-badge-pill key", "id": "fsKeyBadge"},
                            React.createElement("i", {"className": "fa-solid fa-music"}),
                            " —"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "immersive-lyrics-column"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "lyrics-header"},
                        "\n                    ",
                        React.createElement(
                            "h1",
                            {"id": "fsTitle", "data-translate": "untitled"},
                            "Untitled"
                        ),
                        "\n                    ",
                        React.createElement(
                            "p",
                            {"id": "fsArtist", "data-translate": "unknownArtist"},
                            "Unknown Artist"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "lyrics-scroller-view", "id": "fsLyrics"},
                        "\n                    ",
                        React.createElement(
                            "p",
                            {"className": "no-lyrics-msg", "data-translate": "analyzingLyrics"},
                            "Analyzing lyrics in track metadata..."
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "div",
                {"className": "immersive-bottom-mirror-controls"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "mirror-buttons-row"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "mirror-btn", "onClick": (event) => { window.prevTrack() }},
                        React.createElement("i", {"className": "fa-solid fa-backward-step"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "mirror-btn main-play", "onClick": (event) => { window.togglePlay() }},
                        React.createElement("i", {"className": "fa-solid fa-play", "id": "fsMirrorPlayIcon"})
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "mirror-btn", "onClick": (event) => { window.nextTrack() }},
                        React.createElement("i", {"className": "fa-solid fa-forward-step"})
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "mirror-progress-wrapper"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "mirror-timeline-bg", "id": "fsMirrorProgressContainer", "onClick": (event) => { window.handleMirrorSeek(event) }},
                        "\n                    ",
                        React.createElement("div", {"className": "mirror-timeline-fill", "id": "fsMirrorProgressFill"}),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "custom-modal-overlay", "id": "createPlaylistModal", "style": {"display": "none"}},
            "\n        ",
            React.createElement(
                "div",
                {"className": "custom-modal-card"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-indicator-header"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-folder-plus accent-icon"}),
                    "\n                ",
                    React.createElement(
                        "h4",
                        {"id": "playlistModalTitle", "data-translate": "playlistModalTitle"},
                        "Create New Playlist"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-body-content modal-body-spaced"},
                    "\n                ",
                    React.createElement("input", {"type": "text", "id": "newPlaylistInputName", "data-translate-placeholder": "playlistPlaceholder", "placeholder": "Enter playlist name..."}),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-buttons-footer"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn cancel", "onClick": (event) => { window.closeCreatePlaylistModal() }, "data-translate": "dialogCancel"},
                        "Cancel"
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn confirm", "id": "confirmPlaylistCreateBtn", "data-translate": "createPlaylist"},
                        "Create Playlist"
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "custom-modal-overlay", "id": "smartPlaylistModal", "style": {"display": "none"}},
            "\n        ",
            React.createElement(
                "div",
                {"className": "custom-modal-card smart-playlist-modal-card", "role": "dialog", "aria-modal": "true", "aria-labelledby": "smartPlaylistTitle"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-indicator-header"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-wand-magic-sparkles accent-icon"}),
                    "\n                ",
                    React.createElement(
                        "h4",
                        {"id": "smartPlaylistTitle", "data-translate": "smartPlaylistCreate"},
                        "Create Smart Playlist"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-body-content modal-body-spaced"},
                    "\n                ",
                    React.createElement(
                        "label",
                        {"className": "smart-playlist-label", "htmlFor": "smartPlaylistName", "data-translate": "smartPlaylistName"},
                        "Name"
                    ),
                    "\n                ",
                    React.createElement("input", {"type": "text", "id": "smartPlaylistName", "maxLength": "200", "data-translate-placeholder": "playlistPlaceholder", "placeholder": "Enter playlist name..."}),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "smart-playlist-options"},
                        "\n                    ",
                        React.createElement(
                            "label",
                            null,
                            React.createElement(
                                "span",
                                {"data-translate": "smartPlaylistMatch"},
                                "Match"
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"id": "smartPlaylistMatch"},
                                React.createElement(
                                    "option",
                                    {"value": "all", "data-translate": "smartPlaylistAll"},
                                    "All rules"
                                ),
                                React.createElement(
                                    "option",
                                    {"value": "any", "data-translate": "smartPlaylistAny"},
                                    "Any rule"
                                )
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement(
                            "label",
                            null,
                            React.createElement(
                                "span",
                                {"data-translate": "smartPlaylistSort"},
                                "Sort by"
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"id": "smartPlaylistSort"},
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "createdAt", "data-translate": "smartPlaylistRecentlyAdded"},
                                    "Recently added"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "title", "data-translate": "smartPlaylistTitleField"},
                                    "Title"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "artist", "data-translate": "smartPlaylistArtist"},
                                    "Artist"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "year", "data-translate": "smartPlaylistYear"},
                                    "Year"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "bpm", "data-translate": "smartPlaylistBpm"},
                                    "BPM"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "playCount", "data-translate": "smartPlaylistPlayCount"},
                                    "Play count"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement(
                            "label",
                            null,
                            React.createElement(
                                "span",
                                {"data-translate": "smartPlaylistLimit"},
                                "Maximum tracks"
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"id": "smartPlaylistLimit"},
                                React.createElement(
                                    "option",
                                    {"value": "0", "data-translate": "smartPlaylistUnlimited"},
                                    "Unlimited"
                                ),
                                React.createElement(
                                    "option",
                                    {"value": "25"},
                                    "25"
                                ),
                                React.createElement(
                                    "option",
                                    {"value": "50"},
                                    "50"
                                ),
                                React.createElement(
                                    "option",
                                    {"value": "100"},
                                    "100"
                                ),
                                React.createElement(
                                    "option",
                                    {"value": "500"},
                                    "500"
                                )
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement("div", {"id": "smartPlaylistRules", "className": "smart-playlist-rules"}),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"type": "button", "className": "modal-btn cancel smart-playlist-add-rule", "onClick": (event) => { window.addSmartPlaylistRule() }, "data-translate": "smartPlaylistAddRule"},
                        "Add condition"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-buttons-footer"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn cancel", "onClick": (event) => { window.closeSmartPlaylistModal() }, "data-translate": "dialogCancel"},
                        "Cancel"
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn confirm", "id": "confirmSmartPlaylistBtn", "onClick": (event) => { window.submitSmartPlaylist() }, "data-translate": "smartPlaylistCreate"},
                        "Create Smart Playlist"
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "custom-modal-overlay", "id": "downloadUrlModal", "style": {"display": "none"}},
            "\n        ",
            React.createElement(
                "div",
                {"className": "custom-modal-card"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-indicator-header"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-cloud-arrow-down accent-icon"}),
                    "\n                ",
                    React.createElement(
                        "h4",
                        {"id": "downloadModalTitle", "data-translate": "downloadModalTitle"},
                        "Download MP3 from Link"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-body-content modal-body-spaced"},
                    "\n                ",
                    React.createElement("input", {"type": "url", "id": "downloadUrlInput", "data-translate-placeholder": "downloadPlaceholder", "placeholder": "Paste direct audio stream URL here..."}),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-buttons-footer"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn cancel", "onClick": (event) => { window.closeDownloadUrlModal() }, "data-translate": "dialogCancel"},
                        "Cancel"
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn confirm accent-confirm", "id": "confirmDownloadBtn", "data-translate": "downloadBtn"},
                        "Download & Import"
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "custom-modal-overlay", "id": "folderScanModal", "style": {"display": "none"}, "role": "dialog", "aria-modal": "true", "aria-labelledby": "folderScanTitle"},
            "\n        ",
            React.createElement(
                "div",
                {"className": "custom-modal-card folder-scan-modal-card"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-indicator-header"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-folder-tree accent-icon"}),
                    "\n                ",
                    React.createElement(
                        "h4",
                        {"id": "folderScanTitle", "data-translate": "folderScanTitle"},
                        "Scanning folder"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "folder-scan-status", "role": "status", "aria-live": "polite"},
                    "\n                ",
                    React.createElement("span", {"className": "folder-scan-spinner", "aria-hidden": "true"}),
                    "\n                ",
                    React.createElement(
                        "span",
                        {"data-translate": "folderScanCurrentPathLabel"},
                        "Currently searching:"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "code",
                    {"className": "folder-scan-path", "id": "folderScanPath", "dir": "ltr", "data-translate": "folderScanSelectingPath"},
                    "Select a folder to scan..."
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "custom-modal-overlay", "id": "dialogOverlay", "style": {"display": "none"}},
            "\n        ",
            React.createElement(
                "div",
                {"className": "custom-modal-card"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-indicator-header"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-triangle-exclamation"}),
                    "\n                ",
                    React.createElement(
                        "h4",
                        {"id": "dialogTitle", "data-translate": "systemWarning"},
                        "System Warning"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "p",
                    {"className": "modal-body-text", "id": "dialogMessage", "data-translate": "confirmProceed"},
                    "Are you sure you want to proceed?"
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-buttons-footer"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn cancel", "id": "dialogCancelBtn", "data-translate": "dialogCancel"},
                        "Cancel"
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn confirm", "id": "dialogConfirmBtn", "data-translate": "dialogConfirm"},
                        "Confirm"
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "div",
            {"className": "dsp-drawer-panel", "id": "dspPanel", "aria-label": "DSP Studio"},
            "\n        ",
            React.createElement(
                "div",
                {"className": "dsp-drawer-header"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "dsp-heading"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-heading-icon"},
                        React.createElement("i", {"className": "fa-solid fa-sliders"})
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        null,
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "dsp-kicker", "data-translate": "dspProcessing"},
                            "AUDIO PROCESSING"
                        ),
                        "\n                    ",
                        React.createElement(
                            "h3",
                            {"data-translate": "openDsp"},
                            "DSP Studio"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "close-drawer-btn", "id": "closeDspBtn", "data-translate-aria": "closeDsp", "aria-label": "Close DSP Studio"},
                    React.createElement("i", {"className": "fa-solid fa-xmark"})
                ),
                "\n        "
            ),
            "\n        ",
            React.createElement(
                "div",
                {"className": "dsp-drawer-content"},
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "dsp-section dsp-section-playback"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-section-heading"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            null,
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"className": "dsp-section-kicker", "data-translate": "playbackSection"},
                                "PLAYBACK"
                            ),
                            "\n                        ",
                            React.createElement(
                                "h4",
                                {"data-translate": "motionTransition"},
                                "Motion & transition"
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-waveform-lines"}),
                        "\n                "
                    ),
                    "\n\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-control-group"},
                        "\n                    ",
                        React.createElement(
                            "label",
                            {"className": "dsp-label-display", "htmlFor": "tempoSlider"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "tempo"},
                                React.createElement("i", {"className": "fa-solid fa-gauge-high"}),
                                " Playback Tempo"
                            ),
                            "\n                        ",
                            React.createElement(
                                "strong",
                                {"id": "tempoVal"},
                                "1.00x"
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement("input", {"type": "range", "id": "tempoSlider", "min": "0.5", "max": "2.0", "step": "0.05", "defaultValue": "1.0", "className": "dsp-slider-track"}),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "dsp-range-scale"},
                            React.createElement(
                                "span",
                                null,
                                "0.50x"
                            ),
                            React.createElement(
                                "span",
                                null,
                                "1.00x"
                            ),
                            React.createElement(
                                "span",
                                null,
                                "2.00x"
                            )
                        ),
                        "\n                "
                    ),
                    "\n\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-toggle-row"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "dsp-toggle-copy"},
                            React.createElement("i", {"className": "fa-solid fa-music"}),
                            React.createElement(
                                "div",
                                null,
                                React.createElement(
                                    "strong",
                                    {"data-translate": "preservePitch"},
                                    "Preserve Pitch"
                                ),
                                React.createElement(
                                    "span",
                                    {"data-translate": "preservePitchDesc"},
                                    "Keep vocals natural when tempo changes"
                                )
                            )
                        ),
                        "\n                    ",
                        React.createElement(
                            "label",
                            {"className": "switch", "data-translate-aria": "preservePitch", "aria-label": "Preserve Pitch"},
                            React.createElement("input", {"type": "checkbox", "id": "pitchToggle", "defaultChecked": true}),
                            React.createElement("span", {"className": "switch-slider"})
                        ),
                        "\n                "
                    ),
                    "\n\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-toggle-row"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "dsp-toggle-copy"},
                            React.createElement("i", {"className": "fa-solid fa-link"}),
                            React.createElement(
                                "div",
                                null,
                                React.createElement(
                                    "strong",
                                    {"data-translate": "gaplessPlayback"},
                                    "Preload next track"
                                ),
                                React.createElement(
                                    "span",
                                    {"data-translate": "gaplessPlaybackDesc"},
                                    "Preloads the next track to reduce transition delays"
                                )
                            )
                        ),
                        "\n                    ",
                        React.createElement(
                            "label",
                            {"className": "switch", "data-translate-aria": "gaplessPlayback", "aria-label": "Preload next track"},
                            React.createElement("input", {"type": "checkbox", "id": "gaplessToggle", "defaultChecked": true}),
                            React.createElement("span", {"className": "switch-slider"})
                        ),
                        "\n                "
                    ),
                    "\n\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-control-group dsp-control-group-nested"},
                        "\n                    ",
                        React.createElement(
                            "label",
                            {"className": "dsp-label-display", "htmlFor": "crossfadeSlider"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "playbackCrossfade"},
                                React.createElement("i", {"className": "fa-solid fa-arrows-left-right"}),
                                " Crossfade"
                            ),
                            "\n                        ",
                            React.createElement(
                                "strong",
                                {"id": "crossfadeVal"},
                                "0s"
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement("input", {"type": "range", "id": "crossfadeSlider", "min": "0", "max": "12", "step": "0.5", "defaultValue": "0", "className": "dsp-slider-track"}),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "dsp-range-scale"},
                            React.createElement(
                                "span",
                                {"data-translate": "off"},
                                "Off"
                            ),
                            React.createElement(
                                "span",
                                null,
                                "6s"
                            ),
                            React.createElement(
                                "span",
                                null,
                                "12s"
                            )
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "section",
                    {"className": "dsp-section dsp-section-eq"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-section-heading"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            null,
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"className": "dsp-section-kicker", "data-translate": "equalizer"},
                                "EQUALIZER"
                            ),
                            "\n                        ",
                            React.createElement(
                                "h4",
                                {"data-translate": "graphicStudio"},
                                "Graphic Studio"
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "dsp-reset-btn", "id": "resetEqBtn", "type": "button"},
                            React.createElement("i", {"className": "fa-solid fa-rotate-left"}),
                            React.createElement(
                                "span",
                                {"data-translate": "reset"},
                                "Reset"
                            )
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "dsp-eq-presets", "role": "group", "aria-label": "Equalizer presets", "data-translate-aria": "audioEqPresets"},
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "dsp-eq-preset active", "type": "button", "data-preset": "flat", "data-translate": "audioEqFlat"},
                            "Flat"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "dsp-eq-preset", "type": "button", "data-preset": "rock", "data-translate": "audioEqRock"},
                            "Rock"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "dsp-eq-preset", "type": "button", "data-preset": "pop", "data-translate": "audioEqPop"},
                            "Pop"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "dsp-eq-preset", "type": "button", "data-preset": "classical", "data-translate": "audioEqClassical"},
                            "Classical"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "dsp-eq-preset", "type": "button", "data-preset": "bass", "data-translate": "audioEqBass"},
                            "Bass Boost"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "dsp-eq-preset", "type": "button", "data-preset": "treble", "data-translate": "audioEqTreble"},
                            "Treble Boost"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "eq-grid", "role": "group", "data-translate-aria": "graphicStudio", "aria-label": "Graphic equalizer"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "eq-slider-col"},
                            React.createElement(
                                "span",
                                {"className": "eq-val", "id": "eqVal0"},
                                "0dB"
                            ),
                            React.createElement("input", {"type": "range", "className": "eq-slider", "id": "eqSlider0", "min": "-12", "max": "12", "step": "1", "defaultValue": "0", "aria-label": "60Hz"}),
                            React.createElement(
                                "span",
                                {"className": "eq-label"},
                                "60Hz"
                            )
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "eq-slider-col"},
                            React.createElement(
                                "span",
                                {"className": "eq-val", "id": "eqVal1"},
                                "0dB"
                            ),
                            React.createElement("input", {"type": "range", "className": "eq-slider", "id": "eqSlider1", "min": "-12", "max": "12", "step": "1", "defaultValue": "0", "aria-label": "230Hz"}),
                            React.createElement(
                                "span",
                                {"className": "eq-label"},
                                "230Hz"
                            )
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "eq-slider-col"},
                            React.createElement(
                                "span",
                                {"className": "eq-val", "id": "eqVal2"},
                                "0dB"
                            ),
                            React.createElement("input", {"type": "range", "className": "eq-slider", "id": "eqSlider2", "min": "-12", "max": "12", "step": "1", "defaultValue": "0", "aria-label": "910Hz"}),
                            React.createElement(
                                "span",
                                {"className": "eq-label"},
                                "910Hz"
                            )
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "eq-slider-col"},
                            React.createElement(
                                "span",
                                {"className": "eq-val", "id": "eqVal3"},
                                "0dB"
                            ),
                            React.createElement("input", {"type": "range", "className": "eq-slider", "id": "eqSlider3", "min": "-12", "max": "12", "step": "1", "defaultValue": "0", "aria-label": "4kHz"}),
                            React.createElement(
                                "span",
                                {"className": "eq-label"},
                                "4kHz"
                            )
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "eq-slider-col"},
                            React.createElement(
                                "span",
                                {"className": "eq-val", "id": "eqVal4"},
                                "0dB"
                            ),
                            React.createElement("input", {"type": "range", "className": "eq-slider", "id": "eqSlider4", "min": "-12", "max": "12", "step": "1", "defaultValue": "0", "aria-label": "14kHz"}),
                            React.createElement(
                                "span",
                                {"className": "eq-label"},
                                "14kHz"
                            )
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "eq-baseline"},
                        React.createElement(
                            "span",
                            null,
                            "−12"
                        ),
                        React.createElement(
                            "span",
                            null,
                            "0"
                        ),
                        React.createElement(
                            "span",
                            null,
                            "+12 dB"
                        )
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        "\n    ",
        React.createElement(
            "div",
            {"className": "custom-modal-overlay", "id": "songInfoModal", "style": {"display": "none"}},
            "\n        ",
            React.createElement(
                "div",
                {"className": "custom-modal-card song-info-card"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-indicator-header"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-music accent-icon"}),
                    "\n                ",
                    React.createElement(
                        "h4",
                        {"data-translate": "songInfo"},
                        "Song Info"
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "close-modal-btn modal-close-start", "onClick": (event) => { window.closeSongInfoModal() }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-xmark"}),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"id": "songInfoContent"},
                    "\n                ",
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "modal-buttons-footer"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn cancel", "onClick": (event) => { window.closeSongInfoModal() }, "data-translate": "close"},
                        "Close"
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "modal-btn confirm accent-confirm", "id": "extractVocalBtn"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-microphone-slash"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "extractVocalNewTrack"},
                            "Extract Vocal (new track)"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "svg",
            {"xmlns": "http://www.w3.org/2000/svg", "width": "0", "height": "0", "className": "visually-hidden-svg"},
            "\n        ",
            React.createElement(
                "defs",
                null,
                "\n            ",
                React.createElement(
                    "filter",
                    {"id": "glass-distortion", "x": "-20%", "y": "-20%", "width": "140%", "height": "140%"},
                    "\n                ",
                    React.createElement("feTurbulence", {"type": "fractalNoise", "baseFrequency": "0.004 0.004", "numOctaves": "1", "seed": "92", "result": "noise"}),
                    "\n                ",
                    React.createElement("feGaussianBlur", {"in": "noise", "stdDeviation": "5", "result": "blurredNoise"}),
                    "\n                ",
                    React.createElement("feDisplacementMap", {"in": "SourceGraphic", "in2": "blurredNoise", "scale": "15", "xChannelSelector": "R", "yChannelSelector": "G"}),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n",
        "\n",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n\n"
    );
}

export function SettingsPage() {
    return React.createElement(
        React.Fragment,
        null,
        "\n\n    ",
        React.createElement(
            "aside",
            {"className": "settings-sidebar"},
            "\n        ",
            React.createElement(
                "div",
                {"className": "sidebar-header"},
                "\n            ",
                React.createElement("i", {"className": "fa-solid fa-compact-disc spin-logo"}),
                "\n            ",
                React.createElement(
                    "span",
                    {"data-translate": "settingsTitle"},
                    "KORAI"
                ),
                "\n            ",
                React.createElement(
                    "span",
                    {"className": "version-badge", "id": "settingsVersion"},
                    "v1.6.0"
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "nav",
                {"className": "settings-nav"},
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item active", "data-section": "playback"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-play"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavPlayback"},
                        "Playback"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item", "data-section": "audio"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-sliders"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavAudio"},
                        "Audio & EQ"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item", "data-section": "appearance"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-palette"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavAppearance"},
                        "Appearance"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item", "data-section": "library"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-folder-music"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavLibrary"},
                        "Library"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item", "data-section": "plugins"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-puzzle-piece"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavPlugins"},
                        "Plugins"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item", "data-section": "ai"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-brain"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavAI"},
                        "AI & Recommendations"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item", "data-section": "system"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-gear"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavSystem"},
                        "System & Tray"
                    ),
                    "\n            "
                ),
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "nav-item", "data-section": "advanced"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-code"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsNavAdvanced"},
                        "Advanced"
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "div",
                {"className": "sidebar-footer"},
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "back-to-player-btn", "id": "backToPlayerBtn"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-arrow-left"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "settingsBackToPlayer"},
                        "Back to Player"
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement(
            "main",
            {"className": "settings-main"},
            "\n        ",
            React.createElement(
                "header",
                {"className": "settings-header"},
                "\n            ",
                React.createElement(
                    "h1",
                    {"data-translate": "settingsTitle"},
                    "Settings"
                ),
                "\n            ",
                React.createElement(
                    "p",
                    {"data-translate": "settingsSubtitle"},
                    "Configure your KORAI experience"
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "div",
                {"className": "settings-content", "id": "settingsContent"},
                "\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section active", "id": "section-playback"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-play"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavPlayback"},
                            "Playback"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "playbackGapless"},
                                    "Gapless Playback"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "playbackGaplessDesc"},
                                    "Preloads the next track to reduce transition delays; a perfectly gapless result depends on the audio format"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "gaplessToggle"}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "playbackCrossfade"},
                                    "Crossfade Duration"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "crossfadeValueLabel", "data-translate": "playbackCrossfadeDesc"},
                                    "Fade duration between tracks"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement("input", {"type": "range", "className": "setting-slider", "id": "crossfadeSlider", "min": "0", "max": "12", "step": "0.5", "defaultValue": "0"}),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "replayGainMode"},
                                    "ReplayGain normalization"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "replayGainModeDesc"},
                                    "Uses ReplayGain tags embedded in audio files; files without tags stay unchanged"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"className": "setting-select", "id": "replayGainModeSelect"},
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "off", "data-translate": "off"},
                                    "Off"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "track", "data-translate": "replayGainTrack"},
                                    "Track"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "album", "data-translate": "replayGainAlbum"},
                                    "Album"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "replayGainPreamp"},
                                    "ReplayGain preamp"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc"},
                                    React.createElement(
                                        "span",
                                        {"data-translate": "replayGainPreampDesc"},
                                        "Additional gain applied to tagged tracks"
                                    ),
                                    " (",
                                    React.createElement(
                                        "span",
                                        {"id": "replayGainPreampLabel"},
                                        "0 dB"
                                    ),
                                    ")"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement("input", {"type": "range", "className": "setting-slider", "id": "replayGainPreampSlider", "min": "-12", "max": "12", "step": "0.5", "defaultValue": "0"}),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "replayGainPreventClipping"},
                                    "Limit gain from peak tags"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "replayGainPreventClippingDesc"},
                                    "Uses embedded peak tags to limit ReplayGain; EQ boosts may still clip"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "replayGainPreventClippingToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "playbackRepeatMode"},
                                    "Default Repeat Mode"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "playbackRepeatModeDesc"},
                                    "Repeat behavior when starting playback"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"className": "setting-select", "id": "repeatModeSelect"},
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "off", "data-translate": "off"},
                                    "Off"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "all", "data-translate": "repeatAll"},
                                    "Repeat All"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "one", "data-translate": "repeatOne"},
                                    "Repeat One"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "playbackShuffleDefault"},
                                    "Default Shuffle Mode"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "playbackShuffleDefaultDesc"},
                                    "Enable shuffle by default"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "shuffleDefaultToggle"}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "playbackResumeOnStart"},
                                    "Resume on Start"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "playbackResumeOnStartDesc"},
                                    "Continue playback from last position when launching"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "resumeOnStartToggle"}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section", "id": "section-audio"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-sliders"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavAudio"},
                            "Audio & EQ"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "audioDefaultVolume"},
                                    "Default Volume"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "defaultVolumeLabel", "data-translate": "audioDefaultVolumeDesc"},
                                    "Initial volume level"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement("input", {"type": "range", "className": "setting-slider", "id": "defaultVolumeSlider", "min": "0", "max": "100", "step": "1", "defaultValue": "70"}),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "audioOutput"},
                                    "Audio Output"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "audioOutputDesc"},
                                    "Stereo or Mono output"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"className": "setting-select", "id": "audioOutputSelect"},
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "stereo", "data-translate": "stereo"},
                                    "Stereo"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "mono", "data-translate": "mono"},
                                    "Mono"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-divider"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "audioEqPresets"},
                                "Equalizer"
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "eq-presets-row"},
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "eq-preset-btn", "data-preset": "flat", "data-translate": "audioEqFlat"},
                                "Flat"
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "eq-preset-btn", "data-preset": "rock", "data-translate": "audioEqRock"},
                                "Rock"
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "eq-preset-btn", "data-preset": "pop", "data-translate": "audioEqPop"},
                                "Pop"
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "eq-preset-btn", "data-preset": "classical", "data-translate": "audioEqClassical"},
                                "Classical"
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "eq-preset-btn", "data-preset": "bass", "data-translate": "audioEqBass"},
                                "Bass Boost"
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "eq-preset-btn", "data-preset": "treble", "data-translate": "audioEqTreble"},
                                "Treble Boost"
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "eq-sliders-row"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "eq-slider-col"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-freq-label", "data-translate": "eq60Hz"},
                                    "60Hz"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "eq-slider-vertical", "id": "eqSlider0", "min": "-12", "max": "12", "step": "1", "defaultValue": "0"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-value", "id": "eqVal0"},
                                    "0dB"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "eq-slider-col"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-freq-label", "data-translate": "eq230Hz"},
                                    "230Hz"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "eq-slider-vertical", "id": "eqSlider1", "min": "-12", "max": "12", "step": "1", "defaultValue": "0"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-value", "id": "eqVal1"},
                                    "0dB"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "eq-slider-col"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-freq-label", "data-translate": "eq910Hz"},
                                    "910Hz"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "eq-slider-vertical", "id": "eqSlider2", "min": "-12", "max": "12", "step": "1", "defaultValue": "0"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-value", "id": "eqVal2"},
                                    "0dB"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "eq-slider-col"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-freq-label", "data-translate": "eq4kHz"},
                                    "4kHz"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "eq-slider-vertical", "id": "eqSlider3", "min": "-12", "max": "12", "step": "1", "defaultValue": "0"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-value", "id": "eqVal3"},
                                    "0dB"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "eq-slider-col"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-freq-label", "data-translate": "eq14kHz"},
                                    "14kHz"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "eq-slider-vertical", "id": "eqSlider4", "min": "-12", "max": "12", "step": "1", "defaultValue": "0"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "eq-value", "id": "eqVal4"},
                                    "0dB"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section", "id": "section-appearance"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-palette"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavAppearance"},
                            "Appearance"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "appearanceDirection"},
                                    "Direction"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "appearanceDirectionDesc"},
                                    "UI text direction"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"className": "setting-select", "id": "directionSelect"},
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "ltr", "data-translate": "appearanceDirectionLTR"},
                                    "LTR (English)"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "rtl", "data-translate": "appearanceDirectionRTL"},
                                    "RTL (Persian)"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "appearanceFontSize"},
                                    "Font Size"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "appearanceFontSizeDesc"},
                                    "Adjust text size"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"className": "setting-select", "id": "fontSizeSelect", "defaultValue": "medium"},
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "small", "data-translate": "appearanceFontSizeSmall"},
                                    "Small"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "medium", "data-translate": "appearanceFontSizeMedium"},
                                    "Medium"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "large", "data-translate": "appearanceFontSizeLarge"},
                                    "Large"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "appearanceShowAlbumArt"},
                                    "Show Album Art in Player"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "appearanceShowAlbumArtDesc"},
                                    "Display cover art in the playback bar"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "showAlbumArtToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section", "id": "section-library"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-folder-music"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavLibrary"},
                            "Library"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "libraryScanPath"},
                                    "Default Scan Path"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "defaultScanPathDisplay", "data-translate": "libraryScanPathNotSet"},
                                    "Not set"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "setting-btn", "id": "selectScanPathBtn", "data-translate": "librarySelectFolder"},
                                "\n                            ",
                                React.createElement("i", {"className": "fa-solid fa-folder-open"}),
                                " Select Folder\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "libraryFormats"},
                                    "Supported Formats"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "libraryFormatsDesc"},
                                    "Audio formats to scan"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "format-tags", "id": "formatTags"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "format-tag active", "data-format": "mp3"},
                                    "MP3"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "format-tag active", "data-format": "wav"},
                                    "WAV"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "format-tag active", "data-format": "flac"},
                                    "FLAC"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "format-tag active", "data-format": "ogg"},
                                    "OGG"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "format-tag active", "data-format": "m4a"},
                                    "M4A"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "libraryAutoScan"},
                                    "Auto-Scan on Startup"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "libraryAutoScanDesc"},
                                    "Automatically scan library folder when launching"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "autoScanToggle"}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "libraryMaxScanDepth"},
                                    "Max Scan Depth"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "maxScanDepthLabel", "data-translate": "libraryMaxScanDepthDesc"},
                                    "How deep to scan subfolders"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement("input", {"type": "range", "className": "setting-slider", "id": "maxScanDepthSlider", "min": "10", "max": "200", "step": "10", "defaultValue": "100"}),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "libraryBackupTitle"},
                                    "Library Backup"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "libraryBackupDesc"},
                                    "Back up playlists, settings, listening history, metadata, and artwork. Audio files are not copied."
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "setting-btn", "id": "backupLibraryBtn", "data-translate": "libraryBackupCreate"},
                                "Create Backup"
                            ),
                            "\n                    "
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "libraryBackupRestoreTitle"},
                                    "Restore Library"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "libraryBackupRestoreDesc"},
                                    "Restoring replaces your current library data and settings."
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "setting-btn", "id": "restoreLibraryBackupBtn", "data-translate": "libraryBackupRestore"},
                                "Restore Backup"
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section", "id": "section-plugins"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-puzzle-piece"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavPlugins"},
                            "Plugins"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "pluginsAutoActivate"},
                                    "Auto-Activate Critical Plugins"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "pluginsAutoActivateDesc"},
                                    "Start essential plugins automatically"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "autoActivatePluginsToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "pluginsHotReload"},
                                    "Hot-Reload for Development"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "pluginsHotReloadDesc"},
                                    "Reload plugins automatically on file change"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "hotReloadToggle"}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "pluginsHookTimeout"},
                                    "Hook Timeout"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "hookTimeoutLabel", "data-translate": "pluginsHookTimeoutDesc"},
                                    "Timeout for plugin hook execution"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement("input", {"type": "range", "className": "setting-slider", "id": "hookTimeoutSlider", "min": "1000", "max": "10000", "step": "500", "defaultValue": "5000"}),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "pluginsMemory"},
                                    "Max Memory per Plugin"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "pluginMemoryLabel", "data-translate": "pluginsMemoryDesc"},
                                    "Memory limit for each plugin"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement("input", {"type": "range", "className": "setting-slider", "id": "pluginMemorySlider", "min": "16", "max": "256", "step": "8", "defaultValue": "64"}),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section", "id": "section-ai"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-brain"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavAI"},
                            "AI & Recommendations"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "aiEnable"},
                                    "Enable AI Recommendations"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "aiEnableDesc"},
                                    "Personalized track suggestions"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "aiRecommendationsToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "aiDiscovery"},
                                    "Discovery Mode"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "aiDiscoveryDesc"},
                                    "Suggest new and unheard tracks"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "discoveryModeToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-divider"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "aiWeights"},
                                "Behavior Weights"
                            ),
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"className": "setting-desc", "data-translate": "aiWeightsDesc"},
                                "Adjust how each interaction affects recommendations"
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "weight-sliders"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "weight-item"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"data-translate": "aiWeightLike"},
                                    "Like"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "weight-slider", "id": "weightLike", "min": "0", "max": "1", "step": "0.05", "defaultValue": "0.40"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "weight-value", "id": "weightLikeVal"},
                                    "0.40"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "weight-item"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"data-translate": "aiWeightPlay"},
                                    "Play"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "weight-slider", "id": "weightPlay", "min": "0", "max": "1", "step": "0.05", "defaultValue": "0.12"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "weight-value", "id": "weightPlayVal"},
                                    "0.12"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "weight-item"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"data-translate": "aiWeightSkip"},
                                    "Skip"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "weight-slider", "id": "weightSkip", "min": "0", "max": "1", "step": "0.05", "defaultValue": "0.30"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "weight-value", "id": "weightSkipVal"},
                                    "0.30"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "weight-item"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"data-translate": "aiWeightRepeat"},
                                    "Repeat"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "weight-slider", "id": "weightRepeat", "min": "0", "max": "1", "step": "0.05", "defaultValue": "0.25"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "weight-value", "id": "weightRepeatVal"},
                                    "0.25"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "weight-item"},
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"data-translate": "aiWeightPlaylistAdd"},
                                    "Playlist Add"
                                ),
                                "\n                            ",
                                React.createElement("input", {"type": "range", "className": "weight-slider", "id": "weightPlaylistAdd", "min": "0", "max": "1", "step": "0.05", "defaultValue": "0.15"}),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "weight-value", "id": "weightPlaylistAddVal"},
                                    "0.15"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "aiDiversity"},
                                    "Diversity Boost"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "diversityBoostLabel", "data-translate": "aiDiversityDesc"},
                                    "How much variety to include in recommendations"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement("input", {"type": "range", "className": "setting-slider", "id": "diversityBoostSlider", "min": "0.5", "max": "1", "step": "0.05", "defaultValue": "0.85"}),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section", "id": "section-system"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-gear"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavSystem"},
                            "System & Tray"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item highlight"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "systemStayInTray"},
                                    "Stay in Tray on Close"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "systemStayInTrayDesc"},
                                    "When enabled, closing the window keeps KORAI running in the system tray"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "stayInTrayToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "systemTrayNotification"},
                                    "Show Notification on Hide"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "systemTrayNotificationDesc"},
                                    "Show a notification when minimized to tray"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "trayNotificationToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-divider"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "systemAutoUpdate"},
                                "Updates"
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "systemAutoUpdate"},
                                    "Auto-Check Updates"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "systemAutoUpdateDesc"},
                                    "Automatically check for new versions"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "autoUpdateToggle", "defaultChecked": true}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "systemUpdateInterval"},
                                    "Update Check Interval"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "updateIntervalLabel", "data-translate": "systemUpdateIntervalDesc"},
                                    "How often to check for updates"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "select",
                                {"className": "setting-select", "id": "updateIntervalSelect", "defaultValue": "24"},
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "12", "data-translate": "systemUpdateInterval12h"},
                                    "12 hours"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "24", "data-translate": "systemUpdateInterval24h"},
                                    "24 hours"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "48", "data-translate": "systemUpdateInterval48h"},
                                    "48 hours"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "option",
                                    {"value": "168", "data-translate": "systemUpdateIntervalWeekly"},
                                    "Weekly"
                                ),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-divider"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "systemDataDirectory"},
                                "Data"
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "systemDataDirectory"},
                                    "Data Directory"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "dataPathDisplay", "data-translate": "systemDataDirectoryDesc"},
                                    "Location of your KORAI data"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "setting-btn", "id": "openDataDirBtn", "data-translate": "systemOpenDataDir"},
                                "\n                            ",
                                React.createElement("i", {"className": "fa-solid fa-folder-open"}),
                                " Open\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "systemClearCache"},
                                    "Clear Cache & Telemetry"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "systemClearCacheDesc"},
                                    "Remove temporary files and performance logs"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "setting-btn danger", "id": "clearCacheBtn", "data-translate": "systemClearCacheBtn"},
                                "\n                            ",
                                React.createElement("i", {"className": "fa-solid fa-trash"}),
                                " Clear\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-divider"},
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"data-translate": "systemVersion"},
                                "Version"
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "systemVersion"},
                                    "Current Version"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "currentVersionDisplay", "data-translate": "systemVersionDesc"},
                                    "Your KORAI version"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "setting-btn", "id": "checkUpdateBtn", "data-translate": "systemCheckUpdates"},
                                "\n                            ",
                                React.createElement("i", {"className": "fa-solid fa-rotate"}),
                                " Check for Updates\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "section",
                    {"className": "settings-section", "id": "section-advanced"},
                    "\n                ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-code"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "settingsNavAdvanced"},
                            "Advanced"
                        )
                    ),
                    "\n                \n                ",
                    React.createElement(
                        "div",
                        {"className": "setting-group"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "advancedPerformance"},
                                    "Performance Mode"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "advancedPerformanceDesc"},
                                    "Reduce animations and effects for better performance"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "performanceModeToggle"}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "advancedDebugLogs"},
                                    "Show Logs in Console"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "advancedDebugLogsDesc"},
                                    "Enable debug logging to developer console"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "label",
                                {"className": "switch"},
                                "\n                            ",
                                React.createElement("input", {"type": "checkbox", "id": "debugLogsToggle"}),
                                "\n                            ",
                                React.createElement("span", {"className": "switch-slider"}),
                                "\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"data-translate": "advancedServerPort"},
                                    "Server Port"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "id": "serverPortDisplay", "data-translate": "advancedServerPortDesc"},
                                    "Local API server port (read-only)"
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "span",
                                {"className": "setting-readonly"},
                                "(Read-only)"
                            ),
                            "\n                    "
                        ),
                        "\n\n                    ",
                        React.createElement("div", {"className": "setting-divider"}),
                        "\n\n                    ",
                        React.createElement(
                            "div",
                            {"className": "setting-item danger-zone"},
                            "\n                        ",
                            React.createElement(
                                "div",
                                {"className": "setting-info"},
                                "\n                            ",
                                React.createElement(
                                    "label",
                                    {"style": {"color": "#ff2a5f"}, "data-translate": "advancedResetAll"},
                                    "Reset All Settings"
                                ),
                                "\n                            ",
                                React.createElement(
                                    "span",
                                    {"className": "setting-desc", "data-translate": "advancedResetAllDesc"},
                                    "Restore all settings to factory defaults. This cannot be undone."
                                ),
                                "\n                        "
                            ),
                            "\n                        ",
                            React.createElement(
                                "button",
                                {"className": "setting-btn danger", "id": "resetAllBtn", "data-translate": "advancedResetBtn"},
                                "\n                            ",
                                React.createElement("i", {"className": "fa-solid fa-rotate-left"}),
                                " Reset All\n                        "
                            ),
                            "\n                    "
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n\n        ",
            React.createElement(
                "div",
                {"className": "settings-actions"},
                "\n            ",
                React.createElement(
                    "button",
                    {"className": "save-settings-btn", "id": "saveSettingsBtn", "data-translate": "settingsSave"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-check"}),
                    " Save Settings\n            "
                ),
                "\n            ",
                React.createElement("span", {"id": "saveStatus", "className": "save-status"}),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        React.createElement("div", {"id": "toastContainer", "className": "toast-container"}),
        "\n    ",
        "\n\n    ",
        "\n"
    );
}

export function PluginsPage() {
    return React.createElement(
        React.Fragment,
        null,
        "\n    ",
        "\n    ",
        React.createElement(
            "div",
            {"className": "ambient-bg"},
            "\n        ",
            React.createElement("div", {"className": "bg-blob bg-blob-1"}),
            "\n        ",
            React.createElement("div", {"className": "bg-blob bg-blob-2"}),
            "\n        ",
            React.createElement("div", {"className": "bg-blob bg-blob-3"}),
            "\n    "
        ),
        "\n\n    ",
        "\n    ",
        React.createElement(
            "div",
            {"className": "app-wrapper"},
            "\n        ",
            "\n        ",
            React.createElement(
                "aside",
                {"className": "studio-sidebar"},
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "logo-area"},
                    "\n                ",
                    React.createElement("i", {"className": "fa-solid fa-bolt logo-icon"}),
                    "\n                ",
                    React.createElement(
                        "div",
                        null,
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "logo-text"},
                            "KORAI"
                        ),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"className": "logo-badge", "data-translate": "pluginStudio"},
                            "PLUGINS"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "nav-section"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "nav-title", "data-translate": "pluginManagement"},
                        "MANAGEMENT"
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "nav-item active", "data-tab": "installed"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-puzzle-piece"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "pluginInstalled"},
                            "Installed Plugins"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "nav-item", "data-tab": "performance"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-chart-line"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "pluginPerformance"},
                            "Performance"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                React.createElement(
                    "div",
                    {"className": "nav-section exit-btn"},
                    "\n                ",
                    React.createElement(
                        "button",
                        {"id": "backToPlayerBtn", "className": "nav-item"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-arrow-left"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"data-translate": "pluginExit"},
                            "Exit to Player"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n        "
            ),
            "\n\n        ",
            "\n        ",
            React.createElement(
                "main",
                {"className": "main-content", "id": "mainContent"},
                "\n            ",
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "page-header"},
                    "\n                ",
                    React.createElement(
                        "h1",
                        {"className": "page-title", "data-translate": "pluginStudio"},
                        "Plugin Studio"
                    ),
                    "\n                ",
                    React.createElement(
                        "p",
                        {"className": "page-subtitle", "data-translate": "pluginSubtitle"},
                        "Extend KORAI with powerful modules and custom integrations"
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "stats-grid", "id": "statsGrid"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "stat-card"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "stat-label", "data-translate": "pluginTotal"},
                            "Total Plugins"
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "stat-value", "id": "statTotal"},
                            "0"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "stat-card"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "stat-label", "data-translate": "pluginActive"},
                            "Active"
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "stat-value", "id": "statActive"},
                            "0"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "stat-card"},
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "stat-label", "data-translate": "pluginRunning"},
                            "Running"
                        ),
                        "\n                    ",
                        React.createElement(
                            "div",
                            {"className": "stat-value", "id": "statRunning"},
                            "0"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "div",
                    {"className": "toolbar"},
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "search-container"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-search"}),
                        "\n                    ",
                        React.createElement("input", {"type": "text", "id": "pluginSearch", "data-translate-placeholder": "pluginSearch", "placeholder": "Search plugins by name or ID..."}),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "div",
                        {"className": "filter-group"},
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "filter-chip active", "data-filter": "all", "data-translate": "all"},
                            "All"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "filter-chip", "data-filter": "enabled", "data-translate": "pluginEnabled"},
                            "Active"
                        ),
                        "\n                    ",
                        React.createElement(
                            "button",
                            {"className": "filter-chip", "data-filter": "disabled", "data-translate": "pluginDisabled"},
                            "Inactive"
                        ),
                        "\n                "
                    ),
                    "\n                ",
                    React.createElement(
                        "button",
                        {"className": "install-btn", "id": "installPluginBtn"},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-cloud-arrow-up"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "pluginInstall"},
                            "Install Plugin"
                        ),
                        "\n                "
                    ),
                    "\n            "
                ),
                "\n\n            ",
                "\n            ",
                React.createElement(
                    "div",
                    {"id": "pluginContainer", "className": "plugin-grid"},
                    "\n                ",
                    "\n            "
                ),
                "\n        "
            ),
            "\n    "
        ),
        "\n\n    ",
        "\n    ",
        React.createElement("div", {"id": "modalRoot"}),
        "\n\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n    ",
        "\n"
    );
}

export function ExplorerPage() {
    return React.createElement(
        React.Fragment,
        null,
        "\n  ",
        "\n  ",
        React.createElement(
            "div",
            {"className": "ambient-orbs"},
            "\n    ",
            React.createElement("span", null),
            React.createElement("span", null),
            React.createElement("span", null),
            "\n  "
        ),
        "\n\n  ",
        React.createElement(
            "div",
            {"className": "app-container"},
            "\n    ",
            "\n    ",
            React.createElement(
                "header",
                {"className": "top-bar"},
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "brand-logo"},
                    "\n        ",
                    React.createElement("i", {"className": "fa-solid fa-compass"}),
                    "\n        ",
                    React.createElement(
                        "span",
                        {"data-translate": "explorerBrand"},
                        "KORAI Explore"
                    ),
                    "\n        ",
                    React.createElement(
                        "span",
                        {"className": "brand-attribution", "data-translate": "explorerBrandAttribution"},
                        "Downloads are sourced from MusicDel."
                    ),
                    "\n      "
                ),
                "\n      ",
                React.createElement(
                    "a",
                    {"className": "btn-back", "href": "index.html"},
                    "\n        ",
                    React.createElement("i", {"className": "fa-solid fa-arrow-left"}),
                    " ",
                    React.createElement(
                        "span",
                        {"data-translate": "explorerBack"},
                        "Back to player"
                    ),
                    "\n      "
                ),
                "\n    "
            ),
            "\n\n    ",
            "\n    ",
            React.createElement(
                "nav",
                {"className": "tabs-wrapper", "role": "tablist", "data-translate-aria-label": "explorerSections", "aria-label": "Explorer sections"},
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "tabs-container"},
                    "\n        ",
                    React.createElement(
                        "button",
                        {"className": "tab-btn active", "id": "tab-search-control", "type": "button", "role": "tab", "aria-selected": "true", "aria-controls": "tab-search", "data-tab": "search"},
                        "\n          ",
                        React.createElement("i", {"className": "fa-solid fa-magnifying-glass"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "explorerTabExplore"},
                            "Explore"
                        ),
                        "\n        "
                    ),
                    "\n        ",
                    React.createElement(
                        "button",
                        {"className": "tab-btn", "id": "tab-newreleases-control", "type": "button", "role": "tab", "aria-selected": "false", "aria-controls": "tab-newreleases", "data-tab": "newreleases"},
                        "\n          ",
                        React.createElement("i", {"className": "fa-solid fa-bolt"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "explorerTabDiscover"},
                            "Discover"
                        ),
                        "\n        "
                    ),
                    "\n        ",
                    React.createElement(
                        "button",
                        {"className": "tab-btn", "id": "tab-liked-control", "type": "button", "role": "tab", "aria-selected": "false", "aria-controls": "tab-liked", "data-tab": "liked"},
                        "\n          ",
                        React.createElement("i", {"className": "fa-solid fa-heart"}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "explorerFavorites"},
                            "Favorites"
                        ),
                        "\n        "
                    ),
                    "\n      "
                ),
                "\n    "
            ),
            "\n\n    ",
            "\n    ",
            React.createElement(
                "main",
                {"className": "tab-content active", "id": "tab-search", "role": "tabpanel", "aria-labelledby": "tab-search-control"},
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "section-hero"},
                    "\n        ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-magnifying-glass", "style": {"color": "var(--primary)", "fontSize": "3rem", "filter": "drop-shadow(0 0 15px var(--primary-glow))"}}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "explorerSearchTitle"},
                            "Search the universe"
                        )
                    ),
                    "\n        ",
                    React.createElement(
                        "p",
                        {"data-translate": "explorerSearchDesc"},
                        "Find tracks, artists, albums, and playlists in great quality."
                    ),
                    "\n      "
                ),
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "search-box"},
                    "\n        ",
                    React.createElement(
                        "div",
                        {"className": "search-input-wrap"},
                        "\n          ",
                        React.createElement("i", {"className": "fa-solid fa-search"}),
                        "\n          ",
                        React.createElement("input", {"type": "search", "id": "searchInput", "data-translate-placeholder": "explorerSearchPlaceholder", "data-translate-aria-label": "explorerSearchPlaceholder", "placeholder": "Type a song, artist or album name...", "autoComplete": "off", "aria-label": "Search tracks, artists, albums, and playlists"}),
                        "\n        "
                    ),
                    "\n        ",
                    React.createElement(
                        "button",
                        {"className": "btn-search", "id": "searchBtn", "type": "button", "data-translate": "explorerSearchBtn"},
                        "Search"
                    ),
                    "\n      "
                ),
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "filters-container", "id": "filtersContainer"},
                    "\n        ",
                    "\n      "
                ),
                "\n      \n      ",
                React.createElement(
                    "div",
                    {"className": "meta-bar", "id": "searchMeta"},
                    React.createElement(
                        "span",
                        {"data-translate": "explorerSearchHint"},
                        "Ready to explore new sounds."
                    )
                ),
                "\n      ",
                React.createElement("div", {"className": "results-grid", "id": "searchGrid"}),
                "\n      ",
                React.createElement("div", {"className": "skeleton-grid", "id": "searchSkeleton"}),
                "\n    "
            ),
            "\n\n    ",
            "\n    ",
            React.createElement(
                "section",
                {"className": "tab-content", "id": "tab-newreleases", "role": "tabpanel", "aria-labelledby": "tab-newreleases-control", "hidden": true},
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "section-hero"},
                    "\n        ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-bolt", "style": {"color": "var(--primary)", "fontSize": "3rem"}}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "explorerFreshDrops"},
                            "Fresh Drops"
                        )
                    ),
                    "\n        ",
                    React.createElement(
                        "p",
                        {"data-translate": "explorerFreshDropsDesc"},
                        "The hottest new releases and trending albums updated daily."
                    ),
                    "\n      "
                ),
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "meta-bar", "id": "nrMeta"},
                    React.createElement(
                        "span",
                        {"data-translate": "explorerFetching"},
                        "Fetching latest hits..."
                    )
                ),
                "\n      ",
                React.createElement("div", {"className": "results-grid", "id": "nrGrid"}),
                "\n      ",
                React.createElement("div", {"className": "skeleton-grid", "id": "nrSkeleton"}),
                "\n    "
            ),
            "\n\n    ",
            "\n    ",
            React.createElement(
                "section",
                {"className": "tab-content", "id": "tab-liked", "role": "tabpanel", "aria-labelledby": "tab-liked-control", "hidden": true},
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "section-hero"},
                    "\n        ",
                    React.createElement(
                        "h2",
                        null,
                        React.createElement("i", {"className": "fa-solid fa-heart", "style": {"color": "var(--accent)", "fontSize": "3rem", "filter": "drop-shadow(0 0 15px var(--accent-glow))"}}),
                        " ",
                        React.createElement(
                            "span",
                            {"data-translate": "explorerCollectionTitle"},
                            "Your collection"
                        )
                    ),
                    "\n        ",
                    React.createElement(
                        "p",
                        {"data-translate": "explorerLikedEmptyDesc"},
                        "All the tracks you've loved and saved in one beautiful place."
                    ),
                    "\n      "
                ),
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "meta-bar", "id": "likedMeta"},
                    React.createElement("span", null)
                ),
                "\n      ",
                React.createElement("div", {"className": "results-grid", "id": "likedGrid"}),
                "\n    "
            ),
            "\n\n  "
        ),
        "\n\n  ",
        "\n  ",
        React.createElement(
            "div",
            {"className": "musicdel-modal-overlay", "id": "musicdelModal", "aria-hidden": "true"},
            "\n    ",
            React.createElement(
                "section",
                {"className": "musicdel-modal", "role": "dialog", "aria-modal": "true", "aria-labelledby": "musicdelModalTitle"},
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "musicdel-modal-header"},
                    "\n        ",
                    React.createElement(
                        "h3",
                        null,
                        "\n          ",
                        React.createElement("i", {"className": "fa-solid fa-music"}),
                        "\n          ",
                        React.createElement(
                            "span",
                            {"id": "musicdelModalTitle", "data-translate": "explorerMusicDelTitle"},
                            "MusicDel Engine"
                        ),
                        "\n          ",
                        React.createElement(
                            "span",
                            {"className": "modal-subtitle", "data-translate": "explorerMusicDelSubtitle"},
                            "Advanced multi-strategy search"
                        ),
                        "\n        "
                    ),
                    "\n        ",
                    React.createElement(
                        "button",
                        {"className": "musicdel-modal-close", "id": "musicdelModalClose", "type": "button", "data-translate-title": "explorerClose", "aria-label": "Close"},
                        "\n          ",
                        React.createElement("i", {"className": "fa-solid fa-xmark"}),
                        "\n        "
                    ),
                    "\n      "
                ),
                "\n      ",
                React.createElement(
                    "div",
                    {"className": "musicdel-modal-body", "id": "musicdelModalBody", "aria-live": "polite"},
                    "\n        ",
                    "\n      "
                ),
                "\n    "
            ),
            "\n  "
        ),
        "\n\n  ",
        React.createElement("div", {"className": "toast-container", "id": "toastContainer", "aria-live": "polite", "aria-atomic": "false"}),
        "\n\n  ",
        "\n  ",
        "\n"
    );
}
