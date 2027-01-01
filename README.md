<div align="center">

<img src="korai.png" width="112" alt="KORAI Player logo" />

# KORAI Player

### v1.8.0 · Local-first desktop music player

**Your music library. Your sound. Your control.**

KORAI is a desktop music player for organizing and enjoying a personal music collection. It brings library management, playlists, playback, audio customization, analysis, recommendations, visualizations, and an extensible plugin system into one application.

Core local playback does not require an account or subscription. KORAI is built around the music you already own.

<p>
  <a href="https://github.com/Behdad-kanaani/korai-player/releases/latest"><img src="https://img.shields.io/github/v/release/Behdad-kanaani/korai-player?style=for-the-badge&logo=github&label=Latest%20release" alt="Latest release"></a>
  <a href="https://github.com/Behdad-kanaani/korai-player/releases"><img src="https://img.shields.io/github/downloads/Behdad-kanaani/korai-player/total?style=for-the-badge&logo=github&label=Downloads" alt="Downloads"></a>
  <a href="https://github.com/Behdad-kanaani/korai-player/stargazers"><img src="https://img.shields.io/github/stars/Behdad-kanaani/korai-player?style=for-the-badge&logo=github&label=GitHub%20stars" alt="GitHub stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0%20%2B%20Commons%20Clause-3f3f46?style=for-the-badge&logo=apache" alt="Project license"></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Desktop-Electron-47848F?style=for-the-badge&logo=electron&logoColor=white" alt="Electron desktop">
  <img src="https://img.shields.io/badge/Windows-x64-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Windows x64">
  <img src="https://img.shields.io/badge/macOS-x64%20%7C%20ARM64-555555?style=for-the-badge&logo=apple" alt="macOS">
  <img src="https://img.shields.io/badge/Linux-AppImage%20%7C%20deb-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Linux">
  <img src="https://img.shields.io/badge/Local--first-by%20design-1f8f58?style=for-the-badge" alt="Local first">
</p>

<p>
  <a href="https://github.com/Behdad-kanaani/korai-player/releases/latest"><strong>Download KORAI</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Behdad-kanaani/korai-player/issues"><strong>Report an issue</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Behdad-kanaani/korai-player/discussions"><strong>Discussions</strong></a>
</p>

</div>

---

## Project status

The repository's current application is the **Electron-based KORAI desktop app**, with package version **1.8.0**. This README describes the implementation and feature set of that codebase. It does not describe the separate Native Rust direction as an already integrated replacement.

## About KORAI

Your music collection is more than a folder of audio files. It includes albums you revisit, playlists you build, and tracks whose metadata and sound you want to manage on your own terms.

KORAI gives that collection a dedicated home. Browse tracks, albums, and artists; organize playlists; inspect audio information; customize playback; and use recommendations based on signals from your own library.

KORAI is **local-first**: local playback is designed to work without an account or subscription. Some optional discovery and catalog features may use network access.

## Features

### Music library

- Import music from individual files or folders.
- Browse and search tracks, albums, and artists.
- Manage favorites and supported metadata.
- Handle multilingual metadata and album artwork.
- Work with CUE sheets.
- Open supported audio and playlist files with KORAI.
- Export library information to CSV.

### Playback and queue

- Play, pause, seek, and navigate between tracks.
- Shuffle and repeat modes.
- Reorder and remove queue entries.
- Gapless playback and configurable crossfade.
- Playback speed from 0.5× to 2×, with pitch preservation where supported.
- Playback resume, fullscreen, media keys, and tray/background behavior where supported.
- Compact mini-player for quick access to playback.

### Playlists

Create and organize playlists for albums, moods, activities, or listening sessions.

Supported playlist formats include **M3U, M3U8, PLS, XSPF, ASX, WPL, and JSON**. Actual compatibility depends on the contents and features used by each file.

### Audio engine, DSP, and sound profiles

KORAI includes a shared `KoraiAudioEngine` master audio bus that routes playback through a common processing chain.

The documented signal path is:

`Input → Preamp → Low-cut → Bass / Treble → Warmth → Stereo Width → Crossfeed → Reverb → Compressor → Balance → Limiter → Output`

Available processing controls include:

- Preamp and low-cut.
- Bass, treble, and warmth.
- Stereo width and headphone crossfeed.
- Reverb amount and character.
- Compression, balance, mono mode, and limiter.
- Live peak and gain-reduction feedback.
- Response-curve visualization and A/B bypass comparison.

KORAI includes 11 built-in sound profiles:

| Profile | Intended use |
|---|---|
| Reference | Neutral starting point |
| Bass Boost | More low-frequency presence |
| Headphone Comfort | A gentler headphone presentation |
| Room Speakers | Speaker-oriented tuning |
| Night Mode | More controlled dynamics |
| Vocal Clarity | Greater vocal intelligibility |
| Concert Hall | Wider, reverberant presentation |
| Vinyl Warmth | Warmer tonal character |
| Ultra Wide | Expanded stereo presentation |
| Loud & Punchy | More compressed, forward sound |
| Mono Focus | Mono-oriented listening |

You can create, save, rename, duplicate, revert, and delete custom profiles. Up to 50 custom profiles can be stored. Individual profiles and profile packs support JSON import and export. Profiles can also be associated with output devices for device-specific switching.

Profiles are starting points, not universal corrections. The result depends on the recording, output equipment, and listening environment.

### Graphic Studio and visualization

- Five-band graphic equalizer.
- Six EQ presets: Flat, Rock, Pop, Classical, Bass Boost, and Treble Boost.
- Real-time spectrum visualization.
- Waveform timeline.
- Response-curve feedback.
- Integrated controls for sound adjustment.

### Audio analysis

- BPM detection when a suitable tempo tag is unavailable.
- Audio-derived track features.
- Lightweight vocal extraction using an FFmpeg-based center-channel approach.

BPM estimation analyzes a bounded mono preview and uses an onset envelope to estimate tempo, accounting for common half-time and double-time ambiguity. Results are estimates and may be less reliable for unusual rhythms, live recordings, or tracks with weak transients.

The vocal extraction feature is based on stereo center-channel processing. It is **not an AI source-separation model**; results depend on the mix and stereo arrangement.

### Local recommendations

Recommendations can use information available in the local library and listening activity, including:

- Listening history, likes, and skips.
- Genre and artist relationships.
- Recency and BPM.
- Content similarity.
- Playlist-flow heuristics.

The goal is to provide useful library-aware suggestions without requiring a remote AI service for core local recommendations. Results depend on the metadata and listening information available.

### Music Explorer

Music Explorer provides an optional way to discover music beyond the files already in your collection. Online discovery and remote catalog integrations may require an internet connection; local playback does not depend on these services.

### Plugin system

KORAI includes a plugin architecture for extending the application.

The repository documents support for plugin workers, manifest validation, permission handling, lifecycle management, performance monitoring, hot reload, command-line tooling, and a registry-based plugin catalog.

The catalog includes validation, search, version comparison, caching, remote registry loading, and a local fallback. Plugins extend the application, so install them only from sources you trust.

### Settings and desktop integration

Application settings cover playback, audio, library scanning, recommendations, plugins, language, appearance, and performance.

Depending on the operating system and packaged build, desktop integration includes file associations and direct file opening, media keys, tray/background behavior, fullscreen playback, playback resume, and compact playback modes.

### Application updates

Packaged builds use `electron-updater` for the supported update workflow. Update availability depends on published release assets and the build configuration.

---

## Privacy and local-first design

KORAI is designed to make a personal music library the center of the experience.

- Core local playback does not require an account.
- Core player use does not require a subscription.
- Your music files remain under your control.
- Library data, playlists, favorites, listening history, settings, and recommendation signals are handled as application data.
- Optional online discovery and remote plugin-catalog features are separate from essential local playback.

Local-first does not mean every optional feature is offline. Network use depends on the feature and integrations you enable. Review plugins and optional services before using them.

## Interface and language

KORAI aims for a focused desktop interface with clear hierarchy, consistent controls, deliberate spacing, and restrained motion.

The application includes Persian and English support, with attention to right-to-left and left-to-right presentation.

- Bundled Vazirmatn typography.
- Persian UI and metadata support.
- RTL/LTR direction handling.
- Persian-aware search and presentation in supported views.

Persian support is treated as part of the product experience, not simply as reversed text alignment.

## Technology

The current GitHub application is built around the following technologies:

| Technology | Purpose |
|---|---|
| Electron 28 | Desktop application runtime |
| JavaScript | Main and renderer application code |
| Node.js | Local application services and tooling |
| FFmpeg | Media decoding and audio processing |
| music-metadata | Audio metadata parsing |
| Express | Local application services |
| Ajv | Schema validation |
| Chokidar | File-system watching |
| Sharp | Image processing |
| electron-updater | Packaged application updates |
| electron-builder | Desktop packaging |

See `package.json` for the dependency versions, scripts, and packaging configuration used by this checkout.

## Download and installation

Download the latest published build from:

**[KORAI Player — GitHub Releases](https://github.com/Behdad-kanaani/korai-player/releases/latest)**

The current packaging configuration defines these targets:

| Platform | Configured package |
|---|---|
| Windows | x64 NSIS installer |
| macOS | DMG for x64 and ARM64 |
| Linux | x64 AppImage and deb |

Availability of downloadable installers depends on the assets attached to each published release. Check the release page for the actual files.

## Development

### Requirements

- Node.js (Node 20 LTS is recommended).
- npm.
- Platform build prerequisites required by Electron and native dependencies.

### Clone and run

```bash
git clone https://github.com/Behdad-kanaani/korai-player.git
cd korai-player
npm install
npm start
```

### Checks

```bash
npm test
npm run audit:static
npm run check
```

### Build packages

```bash
npm run dist:win
npm run dist:mac
npm run dist:linux
```

To build all configured desktop targets:

```bash
npm run dist:all
```

To publish a Windows build through the configured electron-builder GitHub publisher:

```bash
npm run publish:win
```

Publishing requires the appropriate GitHub release credentials and configuration. Do not commit access tokens or signing secrets to the repository.

### Plugin tooling

```bash
npm run plugin
npm run plugin -- create my-plugin
```

Refer to `package.json` and the repository's plugin documentation for the commands supported by the current checkout.

## Repository layout

The main application entry points and source areas include:

```text
korai-player/
├── main.js
├── preload.js
├── package.json
├── src/
│   ├── backend/
│   └── frontend/
├── plugins/
├── scripts/
├── screenshot/
├── korai.png
├── korai.ico
└── LICENSE
```

The exact contents may evolve; inspect the current branch for the authoritative file and module layout.

## Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Application overview</strong><br><br>
      <img src="screenshot/V1.6.5/overview.png" alt="KORAI Player application overview" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Previous interface preview</strong><br><br>
      <img src="screenshot/V1.5/demo.png" alt="KORAI Player interface preview" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Earlier interface</strong><br><br>
      <img src="screenshot/V1.4/demo.webp" alt="KORAI Player earlier interface" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Earlier interface</strong><br><br>
      <img src="screenshot/V1.3/demo.png" alt="KORAI Player earlier interface" width="100%">
    </td>
  </tr>
</table>

## Reliability and security

The application includes safeguards and ongoing reliability work around:

- Path, URL, and key validation.
- HTML escaping in relevant contexts.
- Plugin manifest and remote-resource validation.
- Rate limiting on plugin-store routes.
- Database flushing and settings persistence.
- Bounded audio-recovery retries.
- Shutdown and update-installation lifecycle handling.

These measures reduce common failure risks; they do not mean the application is free of defects or security issues. Reproducible bug reports are welcome.

## Contributing and feedback

Bug reports, reproducible issues, technical feedback, and focused feature proposals are welcome.

- [Open an issue](https://github.com/Behdad-kanaani/korai-player/issues)
- [Start a discussion](https://github.com/Behdad-kanaani/korai-player/discussions)
- [Browse releases](https://github.com/Behdad-kanaani/korai-player/releases)

When reporting an issue, include:

- KORAI version and commit, if known.
- Operating system and architecture.
- Steps to reproduce the issue.
- Relevant logs, compiler output, or screenshots.
- For audio problems: input format, sample rate, channel layout, output device, and playback settings when available.

## License

KORAI Player is distributed under **Apache License 2.0 + Commons Clause**. Read the repository's [`LICENSE`](LICENSE) file for the exact terms and restrictions.

Copyright © 2027 Behdad Kanaani.

---

<div align="center">

### KORAI Player · v1.8.0

**Your collection, organized. Your sound, your choice.**

[Download the latest release](https://github.com/Behdad-kanaani/korai-player/releases/latest)

</div>
