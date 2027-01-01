import React from 'react';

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
