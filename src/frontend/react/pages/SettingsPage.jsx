import React from 'react';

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
