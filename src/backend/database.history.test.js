'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { initDatabase, getDb, flushDatabase } = require('./database');

test('listening history retains substantially more than 500 recent events and cumulative play count', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'korai-db-history-'));
  try {
    await initDatabase(dir);
    const track = getDb().addTrack({ filePath: path.join(dir, 'history-test.mp3'), title: 'History test' });

    for (let index = 0; index < 750; index += 1) {
      getDb().addPlayHistory(track.id);
    }

    const history = getDb().getPlayHistory();
    assert.equal(history.length, 750);
    assert.equal(history[0].id, 1);
    assert.equal(history.at(-1).id, 750);
    assert.equal(getDb().getTrackById(track.id).playCount, 750);

    await new Promise(resolve => setTimeout(resolve, 180));
    flushDatabase();
    await initDatabase(dir);
    assert.equal(getDb().getPlayHistory().length, 750);
    assert.equal(getDb().getTrackById(track.id).playCount, 750);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('database migration keeps the newest 50,000 events from an oversized history', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'korai-db-history-migrate-'));
  try {
    const history = Array.from({ length: 50001 }, (_, index) => ({
      id: index + 1,
      trackId: 1,
      playedAt: index + 1
    }));
    fs.writeFileSync(path.join(dir, 'korai_data_v2.json'), JSON.stringify({
      tracks: [{ id: 1, filePath: path.join(dir, 'track.mp3'), title: 'History migration', playCount: 50001 }],
      playlists: [{ id: 1, name: 'Migration playlist', tracks: [1], createdAt: 1 }],
      play_history: history,
      likes: [{ id: 1, trackId: 1, likedAt: 1 }],
      settings: { userLanguage: 'fa' },
      nextIds: { track: 2, playlist: 2, history: 50002, like: 2 }
    }));

    await initDatabase(dir);
    const retained = getDb().getPlayHistory();
    assert.equal(retained.length, 50000);
    assert.equal(retained[0].id, 2);
    assert.equal(retained.at(-1).id, 50001);
    flushDatabase();
    assert.equal(
      fs.readFileSync(path.join(dir, 'korai_data_v2.sqlite')).subarray(0, 15).toString('ascii'),
      'SQLite format 3'
    );
    assert.ok(fs.existsSync(path.join(dir, 'korai_data_v2.json.migrated')));
    const sqliteStore = require('./sqliteStore');
    const diskDatabase = await sqliteStore.openDatabase(path.join(dir, 'korai_data_v2.sqlite'));
    try {
      const persisted = sqliteStore.readDatabase(diskDatabase);
      assert.equal(persisted.tracks[0].title, 'History migration');
      assert.equal(persisted.tracks[0].isLiked, true);
      assert.equal(persisted.play_history.length, 50000);
      assert.deepEqual(persisted.playlists[0].tracks, [1]);
      assert.equal(persisted.settings.userLanguage, 'fa');
      assert.equal(diskDatabase.exec('SELECT COUNT(*) FROM tracks')[0].values[0][0], 1);
    } finally {
      diskDatabase.close();
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
