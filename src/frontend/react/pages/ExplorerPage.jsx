import React from 'react';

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
