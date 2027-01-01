import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import SettingsInteractions from './interactions/SettingsInteractions.jsx';
import PluginsInteractions from './interactions/PluginsInteractions.jsx';
import ExplorerInteractions from './interactions/ExplorerInteractions.jsx';
import PlayerInteractions from './interactions/PlayerInteractions.jsx';

const pageName = window.location.pathname.split('/').pop().toLowerCase();
const pages = {
    'index.html': PlayerInteractions,
    'settings.html': SettingsInteractions,
    'plugins.html': PluginsInteractions,
    'explorer.html': ExplorerInteractions
};
const Page = pages[pageName];
const mountNode = document.getElementById('koraiReactRoot');

if (!Page) {
    throw new Error(`No React page is registered for "${pageName}".`);
}

if (!mountNode) {
    throw new Error('React application mount point was not found.');
}

const root = createRoot(mountNode);
flushSync(() => root.render(<Page />));
