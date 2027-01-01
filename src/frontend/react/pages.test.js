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

const settingsEntry = path.join(__dirname, 'SettingsInteractions.jsx');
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

const pluginsEntry = path.join(__dirname, 'PluginsInteractions.jsx');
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

const explorerEntry = path.join(__dirname, 'ExplorerInteractions.jsx');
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

const playerEntry = path.join(__dirname, 'PlayerInteractions.jsx');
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
    global.window = { translations: { en: {} }, location: { href: 'http://localhost/', protocol: 'http:' } };
    global.localStorage = { getItem: key => key === 'user_lang' ? 'en' : null };
    try {
        const markup = renderToStaticMarkup(React.createElement(explorerModule.exports.default));
        assert.match(markup, /id="searchInput"/);
        assert.match(markup, /id="filtersContainer"/);
        assert.match(markup, /role="tablist"/);
        assert.match(markup, /id="musicdelModal"/);
        const explorerHtml = fs.readFileSync(path.join(__dirname, '..', 'explorer.html'), 'utf8');
        assert.doesNotMatch(explorerHtml, /<script>\s*\(async function\(\)/);
        assert.match(explorerHtml, /src="react-ui\.bundle\.js"/);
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
