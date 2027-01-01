const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
const test = require('node:test');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { buildSync } = require('esbuild');

const pagesPath = path.join(__dirname, 'Pages.jsx');
const { outputFiles } = buildSync({
    entryPoints: [pagesPath],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
});
const pagesModule = new Module(pagesPath, module);
pagesModule.filename = pagesPath;
pagesModule.paths = Module._nodeModulePaths(path.dirname(pagesPath));
pagesModule._compile(outputFiles[0].text, pagesPath);

const settingsEntry = path.join(__dirname, 'interactions', 'SettingsInteractions.jsx');
const settingsOutput = buildSync({
    entryPoints: [settingsEntry],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const settingsModule = new Module(settingsEntry, module);
settingsModule.filename = settingsEntry;
settingsModule.paths = Module._nodeModulePaths(path.dirname(settingsEntry));
settingsModule._compile(settingsOutput, settingsEntry);

const pluginsEntry = path.join(__dirname, 'interactions', 'PluginsInteractions.jsx');
const pluginsOutput = buildSync({
    entryPoints: [pluginsEntry],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const pluginsModule = new Module(pluginsEntry, module);
pluginsModule.filename = pluginsEntry;
pluginsModule.paths = Module._nodeModulePaths(path.dirname(pluginsEntry));
pluginsModule._compile(pluginsOutput, pluginsEntry);

const explorerEntry = path.join(__dirname, 'interactions', 'ExplorerInteractions.jsx');
const explorerOutput = buildSync({
    entryPoints: [explorerEntry],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const explorerModule = new Module(explorerEntry, module);
explorerModule.filename = explorerEntry;
explorerModule.paths = Module._nodeModulePaths(path.dirname(explorerEntry));
explorerModule._compile(explorerOutput, explorerEntry);

const playerEntry = path.join(__dirname, 'interactions', 'PlayerInteractions.jsx');
const playerOutput = buildSync({
    entryPoints: [playerEntry],
    bundle: true,
    external: ['react', 'react-dom', 'react-dom/client'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const playerModule = new Module(playerEntry, module);
playerModule.filename = playerEntry;
playerModule.paths = Module._nodeModulePaths(path.dirname(playerEntry));
playerModule._compile(playerOutput, playerEntry);

const homeEntry = path.join(__dirname, 'pages', 'HomeDashboard.jsx');
const homeOutput = buildSync({
    entryPoints: [homeEntry],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const homeModule = new Module(homeEntry, module);
homeModule.filename = homeEntry;
homeModule.paths = Module._nodeModulePaths(path.dirname(homeEntry));
homeModule._compile(homeOutput, homeEntry);

const albumsEntry = path.join(__dirname, 'pages', 'AlbumsDashboard.jsx');
const albumsOutput = buildSync({
    entryPoints: [albumsEntry],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const albumsModule = new Module(albumsEntry, module);
albumsModule.filename = albumsEntry;
albumsModule.paths = Module._nodeModulePaths(path.dirname(albumsEntry));
albumsModule._compile(albumsOutput, albumsEntry);

const favoritesEntry = path.join(__dirname, 'pages', 'FavoritesDashboard.jsx');
const favoritesOutput = buildSync({
    entryPoints: [favoritesEntry],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const favoritesModule = new Module(favoritesEntry, module);
favoritesModule.filename = favoritesEntry;
favoritesModule.paths = Module._nodeModulePaths(path.dirname(favoritesEntry));
favoritesModule._compile(favoritesOutput, favoritesEntry);

const artistsEntry = path.join(__dirname, 'pages', 'ArtistsDashboard.jsx');
const artistsOutput = buildSync({
    entryPoints: [artistsEntry],
    bundle: true,
    external: ['react'],
    format: 'cjs',
    platform: 'node',
    write: false
}).outputFiles[0].text;
const artistsModule = new Module(artistsEntry, module);
artistsModule.filename = artistsEntry;
artistsModule.paths = Module._nodeModulePaths(path.dirname(artistsEntry));
artistsModule._compile(artistsOutput, artistsEntry);

test('all frontend screens render from React page components', () => {
    const cases = [
        ['PlayerPage', 'appContainer'],
        ['SettingsPage', 'settingsContent'],
        ['PluginsPage', 'pluginContainer'],
        ['ExplorerPage', 'tab-search']
    ];

    for (const [pageName, expectedId] of cases) {
        const Page = pagesModule.exports[pageName];
        assert.equal(typeof Page, 'function', `${pageName} should be exported`);

        const markup = renderToStaticMarkup(React.createElement(Page));
        assert.ok(markup.includes(`id="${expectedId}"`), `${pageName} should include #${expectedId}`);
    }
});

test('window title-bar controls expose minimize, maximize and close actions', () => {
    const markup = renderToStaticMarkup(React.createElement(pagesModule.exports.PlayerPage));
    assert.match(markup, /<div class="custom-title-bar">/);
    assert.match(markup, /id="winMinimizeBtn"[^>]*aria-label="Minimize window"/);
    assert.match(markup, /id="winMaximizeBtn"[^>]*aria-label="Maximize window"/);
    assert.match(markup, /id="winCloseBtn"[^>]*aria-label="Close window"/);
});

test('settings controls render with React-managed defaults and active navigation', () => {
    global.window = { translations: { en: { settingsNavPlayback: 'Playback translated' } } };
    global.localStorage = { getItem: key => key === 'user_lang' ? 'en' : null };
    try {
        const markup = renderToStaticMarkup(React.createElement(settingsModule.exports.default));
        assert.match(markup, /id="gaplessToggle"[^>]*checked=""/);
        assert.match(markup, /class="nav-item active" data-section="playback"/);
        assert.match(markup, /class="settings-section active" id="section-playback"/);
        assert.ok(markup.includes('Playback translated'));
        const settingsHtml = fs.readFileSync(path.join(__dirname, '..', 'settings.html'), 'utf8');
        assert.doesNotMatch(settingsHtml, /settings\.js/);
    } finally {
        delete global.window;
        delete global.localStorage;
    }
});

test('plugin manager renders React-owned search, filters, and plugin list', () => {
    global.window = { translations: { en: {} }, location: { protocol: 'korai:' } };
    global.localStorage = { getItem: () => 'en' };
    try {
        const markup = renderToStaticMarkup(React.createElement(pluginsModule.exports.default));
        assert.match(markup, /id="pluginSearch"/);
        assert.match(markup, /id="pluginContainer"/);
        assert.match(markup, /data-filter="enabled"/);
        const pluginsHtml = fs.readFileSync(path.join(__dirname, '..', 'plugins.html'), 'utf8');
        assert.doesNotMatch(pluginsHtml, /<script>\s/);
    } finally {
        delete global.window;
        delete global.localStorage;
    }
});

test('Explorer interactions render React-owned tabs and no longer use an inline controller', () => {
    global.window = { translations: require('../lang'), location: { href: 'http://localhost/', protocol: 'http:' } };
    global.localStorage = { getItem: key => key === 'user_lang' ? 'en' : null };
    try {
        const markup = renderToStaticMarkup(React.createElement(explorerModule.exports.default));
        assert.match(markup, /id="searchInput"/);
        assert.match(markup, /id="filtersContainer"/);
        assert.match(markup, /role="tablist"/);
        assert.match(markup, /id="musicdelModal"/);
        assert.match(markup, /Search for music/);
        assert.match(markup, /Enter a track, artist, album, or playlist above to get started\./);
        assert.match(markup, /id="searchMeta"[^>]*style="display:none"/);
        assert.doesNotMatch(markup, /explorerSearchInputHint/);
        const explorerHtml = fs.readFileSync(path.join(__dirname, '..', 'explorer.html'), 'utf8');
        assert.doesNotMatch(explorerHtml, /<script>\s*\(async function\(\)/);
        assert.match(explorerHtml, /src="react-ui\.bundle\.js"/);

        global.localStorage = { getItem: key => key === 'user_lang' ? 'fa' : null };
        const persianMarkup = renderToStaticMarkup(React.createElement(explorerModule.exports.default));
        assert.match(persianMarkup, /موسیقی موردنظرتان را جستجو کنید/);
        assert.match(persianMarkup, /برای شروع، نام آهنگ، خواننده، آلبوم یا فهرست پخش را بالا وارد کنید\./);
    } finally {
        delete global.window;
        delete global.localStorage;
    }
});

test('Player library table renders tracks and selected rows through React', () => {
    global.localStorage = { getItem: () => null };
    try {
        const labels = Object.fromEntries([
            'emptyLibrary', 'emptyLibraryDesc', 'libraryArchive', 'rightClickTip', 'sortBy',
            'toggleOrder', 'bulkEdit', 'filterByGenre', 'allGenres', 'title', 'album',
            'musicalKey', 'actions', 'selectVisible', 'selectTrack', 'unknownArtist',
            'addToList', 'delete', 'loadMore', 'selectionLimit', 'selectionLimitReached'
        ].map(key => [key, key]));
        const data = {
            rows: [{
                id: 8, title: 'React Track', artist: 'KORAI', album: 'Library',
                bpmLabel: '120', keyLabel: { key: '8A', confidence: 90, title: '90%' },
                durationLabel: '3:00', coverUrl: null
            }],
            genres: [],
            genreFilter: 'all',
            sortKey: 'title',
            sortOrder: 'asc',
            currentTrackId: 8,
            isPlaying: true,
            empty: false,
            sortOptions: [{ value: 'title', label: 'Title' }],
            labels
        };
        const markup = renderToStaticMarkup(React.createElement(playerModule.exports.LibraryTable, {
            data,
            selectedIds: [8],
            onSelectionChange: () => {}
        }));
        assert.match(markup, /id="libraryTableBody"/);
        assert.match(markup, /data-track-id="8"/);
        assert.match(markup, /class="track-row active"/);
        assert.match(markup, /checked=""/);
        assert.match(markup, /<span title="90%">8A<\/span>/);
    } finally {
        delete global.localStorage;
    }
});

test('Android library uses touch-friendly rows with selection and favorites', () => {
    global.window = { KORAI_PLATFORM: 'android', t: () => null };
    global.localStorage = { getItem: () => null };
    try {
        const labels = Object.fromEntries([
            'emptyLibrary', 'emptyLibraryDesc', 'libraryArchive', 'rightClickTip', 'sortBy',
            'toggleOrder', 'bulkEdit', 'filterByGenre', 'allGenres', 'title', 'album',
            'musicalKey', 'actions', 'selectVisible', 'selectTrack', 'unknownArtist',
            'addToList', 'delete', 'loadMore', 'selectionLimit', 'selectionLimitReached'
        ].map(key => [key, key.includes('bulkEdit') ? 'Edit {count} tags' : key]));
        const data = {
            rows: [{
                id: 8, title: 'Android Track', artist: 'KORAI', durationLabel: '3:00',
                coverUrl: null, isLiked: true
            }],
            genres: [],
            genreFilter: 'all',
            sortKey: 'title',
            sortOrder: 'asc',
            currentTrackId: 8,
            isPlaying: false,
            empty: false,
            sortOptions: [{ value: 'title', label: 'Title' }],
            labels
        };
        const markup = renderToStaticMarkup(React.createElement(playerModule.exports.LibraryTable, {
            data, selectedIds: [8], onSelectionChange: () => {}
        }));
        assert.match(markup, /class="android-library"/);
        assert.match(markup, /class="android-library-row is-active"/);
        assert.match(markup, /Android Track/);
        assert.match(markup, /class="android-library-favorite is-liked"/);
        assert.doesNotMatch(markup, /library-tracks-table/);
    } finally {
        delete global.window;
        delete global.localStorage;
    }
});

test('Home dashboard renders track data safely through React', () => {
    global.window = { t: () => null, formatBpm: () => '—', formatTime: () => '1:30' };
    global.document = { documentElement: { lang: 'en' } };
    try {
        const markup = renderToStaticMarkup(React.createElement(homeModule.exports.default, {
            data: {
                tracks: [{
                    id: 7,
                    title: '<img src=x onerror=alert(1)>',
                    artist: 'Test artist',
                    album: 'Test album',
                    duration: 90,
                    createdAt: Date.now(),
                    playCount: 2,
                    isLiked: true,
                    hasCover: false
                }],
                currentTrack: null,
                currentTrackId: null,
                isPlaying: false,
                apiPort: 3000,
                welcomeMessage: 'Welcome',
                greeting: 'Morning'
            }
        }));
        assert.match(markup, /class="home-container-premium"/);
        assert.match(markup, /class="featured-card-premium"/);
        assert.match(markup, /class="recent-item-premium"/);
        assert.match(markup, /&lt;img src=x onerror=alert\(1\)&gt;/);
        assert.doesNotMatch(markup, /<img src=x onerror=alert/);
    } finally {
        delete global.window;
        delete global.document;
    }
});

test('Android home hides unsupported recommendations instead of showing an API error', () => {
    global.window = { KORAI_PLATFORM: 'android', t: key => key, formatBpm: () => '—', formatTime: () => '1:30' };
    global.document = { documentElement: { lang: 'en' } };
    try {
        const markup = renderToStaticMarkup(React.createElement(homeModule.exports.default, {
            data: {
                tracks: [{ id: 7, title: 'Test track', artist: 'Test artist', duration: 90 }],
                currentTrack: null,
                currentTrackId: null,
                isPlaying: false,
                apiPort: 3000,
                welcomeMessage: 'Welcome',
                greeting: 'Morning'
            }
        }));
        assert.match(markup, /class="android-home"/);
        assert.match(markup, /class="android-feature-art"/);
        assert.match(markup, /PICK UP WHERE YOU LEFT OFF/);
        assert.doesNotMatch(markup, /pickUpWhereLeftOff/);
        assert.match(markup, /class="android-home-progress"/);
        assert.match(markup, /class="android-main-controls"/);
        assert.match(markup, /class="android-volume-control"/);
        assert.match(markup, /class="android-track-list"/);
        assert.doesNotMatch(markup, /android-shortcuts|ai-recommend-section|listener-profile-status|hero-cinematic-v2/);

        const emptyMarkup = renderToStaticMarkup(React.createElement(homeModule.exports.default, {
            data: { tracks: [], currentTrack: null, currentTrackId: null, isPlaying: false, apiPort: 3000, language: 'en' }
        }));
        assert.match(emptyMarkup, /class="android-empty-library"/);
        assert.match(emptyMarkup, /Import your first track/);
    } finally {
        delete global.window;
        delete global.document;
    }
});

test('Albums dashboard renders its grid and detail with safely escaped metadata', () => {
    global.window = { t: () => null, formatTime: () => '1:30' };
    try {
        const albumName = 'Dangerous <img src=x onerror=alert(1)>';
        const data = {
            tracks: [{
                id: 8,
                title: 'Track title',
                artist: '<script>bad()</script>',
                album: albumName,
                duration: 90,
                hasCover: false
            }],
            apiPort: 3000,
            lang: 'en',
            currentTrackId: 8,
            isPlaying: true
        };
        const gridMarkup = renderToStaticMarkup(React.createElement(albumsModule.exports.default, { data }));
        assert.match(gridMarkup, /class="albums-page"/);
        assert.match(gridMarkup, /Dangerous &lt;img src=x onerror=alert\(1\)&gt;/);
        assert.doesNotMatch(gridMarkup, /<img src=x onerror=alert/);

        const detailMarkup = renderToStaticMarkup(React.createElement(albumsModule.exports.default, {
            data: { ...data, detailName: albumName }
        }));
        assert.match(detailMarkup, /class="album-detail-page"/);
        assert.match(detailMarkup, /class="album-track-item active"/);
        assert.match(detailMarkup, /&lt;script&gt;bad\(\)&lt;\/script&gt;/);
    } finally {
        delete global.window;
    }
});

test('Favorites dashboard renders favorites and escapes untrusted metadata', () => {
    global.window = { t: () => null, formatTime: () => '2:00' };
    try {
        const markup = renderToStaticMarkup(React.createElement(favoritesModule.exports.default, {
            data: {
                apiPort: 3000,
                lang: 'en',
                tracks: [{
                    id: 9,
                    title: '<svg onload=alert(1)>',
                    artist: 'Test artist',
                    album: 'Test album',
                    duration: 120,
                    playCount: 4,
                    createdAt: Date.now(),
                    isLiked: true,
                    hasCover: false
                }]
            }
        }));
        assert.match(markup, /class="favorites-page"/);
        assert.match(markup, /class="favorite-highlight-card"/);
        assert.match(markup, /class="favorite-track-row"/);
        assert.match(markup, /&lt;svg onload=alert\(1\)&gt;/);
        assert.doesNotMatch(markup, /<svg onload=alert/);
    } finally {
        delete global.window;
    }
});

test('Artists dashboard renders searchable artist cards and safe track details', () => {
    global.window = { t: () => null, formatTime: () => '3:00' };
    try {
        const artistName = '<img src=x onerror=alert(1)>';
        const data = {
            apiPort: 3000,
            lang: 'en',
            currentTrackId: 10,
            isPlaying: true,
            tracks: [{
                id: 10,
                title: '<script>bad()</script>',
                artist: artistName,
                album: 'Album',
                duration: 180,
                hasCover: false,
                isLiked: true,
                playCount: 2
            }]
        };
        const cardsMarkup = renderToStaticMarkup(React.createElement(artistsModule.exports.default, { data }));
        assert.match(cardsMarkup, /class="artists-page"/);
        assert.match(cardsMarkup, /class="artist-card"/);
        assert.match(cardsMarkup, /&lt;img src=x onerror=alert\(1\)&gt;/);
        assert.doesNotMatch(cardsMarkup, /<img src=x onerror=alert/);

        const detailMarkup = renderToStaticMarkup(React.createElement(artistsModule.exports.default, {
            data: { ...data, detailName: artistName }
        }));
        assert.match(detailMarkup, /class="artist-detail-view simple-artist-view"/);
        assert.match(detailMarkup, /class="artist-track-item active"/);
        assert.match(detailMarkup, /&lt;script&gt;bad\(\)&lt;\/script&gt;/);
    } finally {
        delete global.window;
    }
});
