'use strict';

const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');

let sqlModulePromise = null;

const SCHEMA = `
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS tracks (
    id INTEGER PRIMARY KEY,
    file_path TEXT NOT NULL,
    title TEXT NOT NULL,
    artist TEXT NOT NULL,
    album TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    play_count INTEGER NOT NULL DEFAULT 0,
    is_liked INTEGER NOT NULL DEFAULT 0,
    payload_json TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_tracks_file_path ON tracks(file_path);
  CREATE INDEX IF NOT EXISTS idx_tracks_artist ON tracks(artist COLLATE NOCASE);
  CREATE INDEX IF NOT EXISTS idx_tracks_album ON tracks(album COLLATE NOCASE);
  CREATE TABLE IF NOT EXISTS playlists (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    payload_json TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS playlist_tracks (
    playlist_id INTEGER NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
    track_id INTEGER NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    PRIMARY KEY (playlist_id, position)
  );
  CREATE INDEX IF NOT EXISTS idx_playlist_tracks_track ON playlist_tracks(track_id);
  CREATE TABLE IF NOT EXISTS play_history (
    id INTEGER PRIMARY KEY,
    track_id INTEGER NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
    played_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_play_history_track ON play_history(track_id);
  CREATE INDEX IF NOT EXISTS idx_play_history_time ON play_history(played_at);
  CREATE TABLE IF NOT EXISTS likes (
    id INTEGER PRIMARY KEY,
    track_id INTEGER NOT NULL UNIQUE REFERENCES tracks(id) ON DELETE CASCADE,
    liked_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value_json TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS metadata (
    key TEXT PRIMARY KEY,
    value_json TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS user_history (
    track_id TEXT PRIMARY KEY,
    payload_json TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS plugin_registry_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    initialized INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS plugin_registry (
    id TEXT PRIMARY KEY,
    payload_json TEXT NOT NULL
  );
  PRAGMA user_version = 2;
`;

function getSqlModule() {
  if (!sqlModulePromise) {
    const distPath = path.dirname(require.resolve('sql.js'));
    sqlModulePromise = initSqlJs({ locateFile: filename => path.join(distPath, filename) });
  }
  return sqlModulePromise;
}

async function openDatabase(filePath) {
  const SQL = await getSqlModule();
  const db = fs.existsSync(filePath)
    ? new SQL.Database(new Uint8Array(fs.readFileSync(filePath)))
    : new SQL.Database();
  try {
    const version = db.exec('PRAGMA user_version')[0]?.values?.[0]?.[0] || 0;
    if (version > 2) {
      const error = new Error(`SQLite database schema version ${version} is newer than supported version 2.`);
      error.code = 'SQLITE_SCHEMA_TOO_NEW';
      throw error;
    }
    db.exec(SCHEMA);
    const integrity = db.exec('PRAGMA integrity_check');
    if (integrity[0]?.values?.[0]?.[0] !== 'ok') {
      throw new Error('SQLite integrity check failed.');
    }
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}

function readRows(db, query) {
  const statement = db.prepare(query);
  const rows = [];
  try {
    while (statement.step()) rows.push(statement.getAsObject());
  } finally {
    statement.free();
  }
  return rows;
}

function readDatabase(db) {
  const tracks = readRows(db, 'SELECT payload_json FROM tracks ORDER BY id')
    .map(row => JSON.parse(row.payload_json));
  const playlists = readRows(db, 'SELECT id, payload_json FROM playlists ORDER BY id')
    .map(row => ({ ...JSON.parse(row.payload_json), id: Number(row.id), tracks: [] }));
  const playlistsById = new Map(playlists.map(playlist => [playlist.id, playlist]));
  for (const row of readRows(db, 'SELECT playlist_id, track_id FROM playlist_tracks ORDER BY playlist_id, position')) {
    playlistsById.get(Number(row.playlist_id))?.tracks.push(Number(row.track_id));
  }
  const play_history = readRows(db, 'SELECT id, track_id, played_at FROM play_history ORDER BY id')
    .map(row => ({ id: Number(row.id), trackId: Number(row.track_id), playedAt: Number(row.played_at) }));
  const likes = readRows(db, 'SELECT id, track_id, liked_at FROM likes ORDER BY id')
    .map(row => ({ id: Number(row.id), trackId: Number(row.track_id), likedAt: Number(row.liked_at) }));
  const settings = Object.create(null);
  for (const row of readRows(db, 'SELECT key, value_json FROM settings ORDER BY rowid')) {
    settings[row.key] = JSON.parse(row.value_json);
  }
  const nextIds = Object.create(null);
  for (const row of readRows(db, 'SELECT key, value_json FROM metadata ORDER BY rowid')) {
    nextIds[row.key] = JSON.parse(row.value_json);
  }
  const user_history = Object.create(null);
  for (const row of readRows(db, 'SELECT track_id, payload_json FROM user_history ORDER BY rowid')) {
    user_history[row.track_id] = JSON.parse(row.payload_json);
  }
  const pluginRegistryState = readRows(db, 'SELECT initialized FROM plugin_registry_state WHERE id = 1');
  const plugin_registry = pluginRegistryState.length ? Object.create(null) : null;
  if (plugin_registry) {
    for (const row of readRows(db, 'SELECT id, payload_json FROM plugin_registry ORDER BY rowid')) {
      plugin_registry[row.id] = JSON.parse(row.payload_json);
    }
  }
  return { tracks, playlists, play_history, likes, user_history, plugin_registry, settings, nextIds };
}

function replaceDatabase(db, data) {
  db.run('BEGIN IMMEDIATE');
  try {
    db.run('DELETE FROM playlist_tracks');
    db.run('DELETE FROM play_history');
    db.run('DELETE FROM likes');
    db.run('DELETE FROM playlists');
    db.run('DELETE FROM tracks');
    db.run('DELETE FROM settings');
    db.run('DELETE FROM metadata');
    db.run('DELETE FROM user_history');
    db.run('DELETE FROM plugin_registry');
    db.run('DELETE FROM plugin_registry_state');

    const insertTrack = db.prepare(`
      INSERT INTO tracks (id, file_path, title, artist, album, created_at, play_count, is_liked, payload_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    try {
      for (const track of data.tracks) {
        insertTrack.run([
          track.id, track.filePath, track.title, track.artist, track.album,
          track.createdAt, track.playCount, track.isLiked ? 1 : 0, JSON.stringify(track)
        ]);
      }
    } finally {
      insertTrack.free();
    }

    const insertPlaylist = db.prepare(
      'INSERT INTO playlists (id, name, created_at, payload_json) VALUES (?, ?, ?, ?)'
    );
    const insertPlaylistTrack = db.prepare(
      'INSERT INTO playlist_tracks (playlist_id, track_id, position) VALUES (?, ?, ?)'
    );
    try {
      for (const playlist of data.playlists) {
        const { tracks, ...payload } = playlist;
        insertPlaylist.run([playlist.id, playlist.name, playlist.createdAt, JSON.stringify(payload)]);
        (tracks || []).forEach((trackId, position) => {
          insertPlaylistTrack.run([playlist.id, trackId, position]);
        });
      }
    } finally {
      insertPlaylist.free();
      insertPlaylistTrack.free();
    }

    const insertHistory = db.prepare(
      'INSERT INTO play_history (id, track_id, played_at) VALUES (?, ?, ?)'
    );
    try {
      for (const item of data.play_history) insertHistory.run([item.id, item.trackId, item.playedAt]);
    } finally {
      insertHistory.free();
    }

    const insertLike = db.prepare('INSERT INTO likes (id, track_id, liked_at) VALUES (?, ?, ?)');
    try {
      for (const item of data.likes) insertLike.run([item.id, item.trackId, item.likedAt]);
    } finally {
      insertLike.free();
    }

    const insertSetting = db.prepare('INSERT INTO settings (key, value_json) VALUES (?, ?)');
    try {
      for (const [key, value] of Object.entries(data.settings || {})) {
        insertSetting.run([key, JSON.stringify(value)]);
      }
    } finally {
      insertSetting.free();
    }

    const insertMetadata = db.prepare('INSERT INTO metadata (key, value_json) VALUES (?, ?)');
    try {
      for (const [key, value] of Object.entries(data.nextIds || {})) {
        insertMetadata.run([key, JSON.stringify(value)]);
      }
    } finally {
      insertMetadata.free();
    }

    const insertUserHistory = db.prepare(
      'INSERT INTO user_history (track_id, payload_json) VALUES (?, ?)'
    );
    try {
      for (const [trackId, value] of Object.entries(data.user_history || {})) {
        insertUserHistory.run([String(trackId), JSON.stringify(value)]);
      }
    } finally {
      insertUserHistory.free();
    }

    if (data.plugin_registry !== null && data.plugin_registry !== undefined) {
      db.run('INSERT INTO plugin_registry_state (id, initialized) VALUES (1, 1)');
      const insertPlugin = db.prepare(
        'INSERT INTO plugin_registry (id, payload_json) VALUES (?, ?)'
      );
      try {
        for (const [id, plugin] of Object.entries(data.plugin_registry)) {
          insertPlugin.run([id, JSON.stringify(plugin)]);
        }
      } finally {
        insertPlugin.free();
      }
    }
    db.run('COMMIT');
  } catch (error) {
    try { db.run('ROLLBACK'); } catch {}
    throw error;
  }
}

function exportDatabase(db) {
  return Buffer.from(db.export());
}

module.exports = { openDatabase, readDatabase, replaceDatabase, exportDatabase };
