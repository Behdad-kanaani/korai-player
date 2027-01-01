'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { initDatabase, getDb, flushDatabase } = require('./database');

test('database restores the last-known-good SQLite snapshot after primary database corruption', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'korai-db-recovery-'));
  const dbPath = path.join(dir, 'korai_data_v2.sqlite');
  try {
    await initDatabase(dir);
    const track = getDb().addTrack({ filePath: path.join(dir, 'audio.mp3'), title: 'Recoverable track' });
    flushDatabase();
    assert.ok(fs.existsSync(`${dbPath}.last-good`));

    fs.writeFileSync(dbPath, 'not a sqlite database', 'utf8');
    await initDatabase(dir);

    const recovered = getDb().getTrackById(track.id);
    assert.equal(recovered.title, 'Recoverable track');
    assert.ok(fs.readdirSync(dir).some(name => name.startsWith('korai_data_v2.sqlite.corrupt-')));
    assert.equal(fs.readFileSync(dbPath).subarray(0, 15).toString('ascii'), 'SQLite format 3');
    flushDatabase();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
