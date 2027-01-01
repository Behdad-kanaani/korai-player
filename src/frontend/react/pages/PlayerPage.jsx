import React from 'react';
import TitleBar from '../components/TitleBar.jsx';
import PlaybackMetadata from '../components/PlaybackMetadata.jsx';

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
                        {"className": "nav-item", "id": "navPlaylists", "onClick": (event) => { window.switchSection('playlists') }},
                        "\n                    ",
                        React.createElement("i", {"className": "fa-solid fa-list-ul"}),
                        "\n                    ",
                        React.createElement(
                            "span",
                            {"id": "navPlaylistsText", "data-translate": "navPlaylistsText"},
                            "Playlists"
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
                        {"className": "upload-music-trigger", "id": "uploadArea", "role": "button", "tabIndex": 0, "title": "Import audio files", "aria-label": "Import audio files"},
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
                        {"className": "upload-music-trigger upload-gap", "id": "uploadFolderArea", "role": "button", "tabIndex": 0, "title": "Import an audio folder", "aria-label": "Import an audio folder"},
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
                        React.createElement(
                            "button",
                            {"className": "utility-trigger-btn android-header-settings", "data-translate-title": "navSettingsText", "data-translate-aria": "navSettingsText", "title": "Settings", "aria-label": "Settings", "onClick": () => { window.location.href = 'settings.html'; }},
                            React.createElement("i", {"className": "fa-solid fa-gear"})
                        ),
                        "\n                    ",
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
