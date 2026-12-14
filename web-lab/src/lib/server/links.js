import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('links.sqlite');

db.exec(`CREATE TABLE IF NOT EXISTS links (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  url TEXT NOT NULL
)`);

const list = db.prepare('SELECT id, title, url FROM links ORDER BY id');
const insert = db.prepare(`INSERT INTO links (title, url) VALUES (?, ?)
  RETURNING id, title, url`);
const find = db.prepare('SELECT id, title, url FROM links WHERE id = ?');
const update = db.prepare(`UPDATE links SET title = ?, url = ? WHERE id = ?
  RETURNING id, title, url`);
const remove = db.prepare('DELETE FROM links WHERE id = ?');
const count = db.prepare('SELECT COUNT(*) AS count FROM links');
const random = db.prepare('SELECT id, title, url FROM links ORDER BY random() LIMIT 1');

export function listLinks() {
  return list.all();
}

/** @param {string} title @param {string} url */
export function addLink(title, url) {
  return insert.get(title, url);
}

/** @param {number} id */
export function getLink(id) {
  return find.get(id);
}

/** @param {number} id @param {string} title @param {string} url */
export function updateLink(id, title, url) {
  return update.get(title, url, id);
}

/** @param {number} id */
export function deleteLink(id) {
  return remove.run(id).changes > 0;
}

export function countLinks() {
  return count.get();
}

export function randomLink() {
  return random.get();
}
