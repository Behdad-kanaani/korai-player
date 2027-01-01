'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const PluginManager = require('./pluginManager');
const { initDatabase, getDb } = require('./database');

test('plugin registry is persisted in SQLite and restored without a JSON registry file', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'korai-plugin-sqlite-'));
  const pluginsDir = path.join(dir, 'plugins');
  const pluginPath = path.join(pluginsDir, 'valid-plugin');
  const registryFile = path.join(pluginsDir, 'plugins.json');
  try {
    fs.mkdirSync(pluginPath, { recursive: true });
    fs.writeFileSync(registryFile, JSON.stringify({
      'vendor/plugin': {
        name: 'Plugin',
        version: '1.0.0',
        entry: 'index.js',
        enabled: true,
        path: pluginPath
      }
    }));
    await initDatabase(dir);
    const manager = new PluginManager({
      appRoot: dir,
      pluginsDir,
      bundledPluginsDir: pluginsDir,
      database: getDb()
    });
    assert.equal(manager.getPlugin('vendor/plugin').enabled, true);
    assert.ok(fs.existsSync(`${registryFile}.migrated`));
    assert.equal(fs.existsSync(registryFile), false);
    manager.registry['vendor/plugin'].enabled = false;
    manager.saveRegistry();
    getDb().flush();

    await initDatabase(dir);
    const restoredManager = new PluginManager({
      appRoot: dir,
      pluginsDir,
      bundledPluginsDir: pluginsDir,
      database: getDb()
    });
    assert.equal(restoredManager.getPlugin('vendor/plugin').enabled, false);
    assert.equal(restoredManager.getPlugin('vendor/plugin').path, fs.realpathSync.native(pluginPath));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
