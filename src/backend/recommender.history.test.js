'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { persistUserHistory, flushUserHistoryWrites } = require('./userHistoryStore');
const { initDatabase, getDb } = require('./database');

test('concurrent listening interactions are serialized and persisted atomically', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'korai-user-history-'));
  try {
    await initDatabase(dir);
    const history = { 42: { playCount: 0, skipCount: 0, skipQuickCount: 0, interactions: [] } };
    for (let index = 0; index < 25; index += 1) {
      history['42'].playCount += 1;
      history['42'].interactions.push({ type: 'play', timestamp: index });
      void persistUserHistory(history);
      if (index % 5 === 0) {
        history['42'].skipCount += 1;
        history['42'].skipQuickCount += 1;
        history['42'].interactions.push({ type: 'skip', timestamp: index });
        void persistUserHistory(history);
      }
    }

    await flushUserHistoryWrites(dir);
    const persisted = getDb().getUserHistory();
    assert.equal(persisted['42'].playCount, 25);
    assert.equal(persisted['42'].skipCount, 5);
    assert.equal(persisted['42'].skipQuickCount, 5);
    assert.equal(persisted['42'].interactions.length, 30);
    await initDatabase(dir);
    assert.equal(getDb().getUserHistory()['42'].interactions.length, 30);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('legacy recommendation history migrates to SQLite and remains available after restart', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'korai-user-history-migrate-'));
  const legacyPath = path.join(dir, 'user_history.json');
  try {
    await initDatabase(dir);
    fs.writeFileSync(legacyPath, JSON.stringify({
      42: { playCount: 7, skipCount: 1, interactions: [{ type: 'play', timestamp: 123 }] }
    }));

    const { loadUserHistory } = require('./recommender');
    assert.equal(loadUserHistory(dir)['42'].playCount, 7);
    assert.ok(fs.existsSync(`${legacyPath}.migrated`));
    assert.equal(fs.existsSync(legacyPath), false);

    await initDatabase(dir);
    assert.equal(getDb().getUserHistory()['42'].interactions[0].timestamp, 123);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
