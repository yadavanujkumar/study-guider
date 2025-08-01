import * as SQLite from 'expo-sqlite';
import { v4 as uuidv4 } from 'uuid';

const db = SQLite.openDatabase('study_guider.db');

export function initDB() {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS notes (
        id TEXT PRIMARY KEY,
        title TEXT,
        content TEXT,
        domain TEXT,
        createdAt INTEGER,
        modifiedAt INTEGER,
        version INTEGER
      );`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS qa_cache (
        query TEXT PRIMARY KEY,
        answer TEXT,
        source TEXT,
        cachedAt INTEGER
      );`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS documents (
        id TEXT PRIMARY KEY,
        title TEXT,
        type TEXT,
        domain TEXT,
        localUri TEXT,
        remoteUri TEXT,
        createdAt INTEGER,
        modifiedAt INTEGER
      );`
    );
  });
}

export function saveNote({ id, title, content, domain }, success, failure) {
  const now = Date.now();
  const noteId = id || uuidv4();
  db.transaction(tx => {
    tx.executeSql(
      `REPLACE INTO notes (id, title, content, domain, createdAt, modifiedAt, version) VALUES (?, ?, ?, ?, ?, ?, ?);`,
      [noteId, title, content, domain, now, now, 1],
      (_, result) => { success && success({ ...{ id: noteId, title, content, domain, createdAt: now, modifiedAt: now, version: 1 }, result }); },
      (_, error) => { failure && failure(error); return false; }
    );
  });
}

export function fetchNotes(domain, success, failure) {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT * FROM notes WHERE domain = ? ORDER BY modifiedAt DESC;`,
      [domain],
      (_, { rows }) => { success && success(rows._array); },
      (_, error) => { failure && failure(error); return false; }
    );
  });
}

export function queryLocalAnswer(query, success, failure) {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT answer FROM qa_cache WHERE query = ?;`,
      [query],
      (_, { rows }) => { success && success(rows.length ? rows._array[0].answer : null); },
      (_, error) => { failure && failure(error); return false; }
    );
  });
}

export function cacheAnswer(query, answer, source, success, failure) {
  const now = Date.now();
  db.transaction(tx => {
    tx.executeSql(
      `REPLACE INTO qa_cache (query, answer, source, cachedAt) VALUES (?, ?, ?, ?);`,
      [query, answer, source, now],
      (_, result) => { success && success(result); },
      (_, error) => { failure && failure(error); return false; }
    );
  });
}
