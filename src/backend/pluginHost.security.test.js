const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const PluginHost = require('./pluginHost');

test('plugin host rejects prototype-sensitive IDs before registry access or worker creation', async () => {
  const registry = JSON.parse('{"__proto__":{"enabled":true,"path":"/tmp","entry":"index.js"},"constructor":{"enabled":true},"prototype":{"enabled":true}}');
  const host = new PluginHost(registry, { logger: { log() {}, warn() {}, error() {} } });
  for (const id of ['__proto__', 'constructor', 'prototype']) {
    await assert.rejects(host.activatePlugin(id), /Invalid plugin id/);
  }
});

test('plugin host does not activate inherited registry properties', async () => {
  const registry = Object.create({ inherited: { enabled: true, path: process.cwd(), entry: 'main.js' } });
  const host = new PluginHost(registry, { logger: { log() {}, warn() {}, error() {} } });
  await assert.rejects(host.activatePlugin('inherited'), /Plugin not found or not enabled/);
});

test('plugin host activates plugins from the bundled plugin directory', async () => {
  const appRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'korai-plugin-host-'));
  const pluginsDir = path.join(appRoot, 'plugins');
  const bundledDir = path.join(appRoot, 'bundled');
  const pluginDir = path.join(bundledDir, 'change-logs');
  fs.mkdirSync(pluginDir, { recursive: true });
  fs.writeFileSync(
    path.join(pluginDir, 'index.js'),
    "module.exports = { hooks: {}, activate() {}, deactivate() {} };"
  );
  const registry = Object.create(null);
  registry['korai/change-logs'] = {
    enabled: true,
    path: pluginDir,
    entry: 'index.js',
    grantedPermissions: []
  };
  const host = new PluginHost(registry, {
    pluginsDir,
    bundledPluginsDir: bundledDir,
    timeout: 2000,
    logger: { log() {}, warn() {}, error() {} }
  });
  try {
    await assert.doesNotReject(() => host.activatePlugin('korai/change-logs'));
  } finally {
    if (host.runningPlugins.has('korai/change-logs')) {
      await host.deactivatePlugin('korai/change-logs');
    }
    fs.rmSync(appRoot, { recursive: true, force: true });
  }
});
