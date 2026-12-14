import { addLink, listLinks } from '../src/lib/server/links.js';

const existingUrls = new Set(listLinks().map((link) => link.url));
const examples = [
  { title: 'MDN', url: 'https://developer.mozilla.org/' },
  { title: 'Dokumentacja SQLite', url: 'https://sqlite.org/docs.html' }
];

for (const { title, url } of examples) {
  if (!existingUrls.has(url)) addLink(title, url);
}

console.log(`Biblioteka zawiera ${listLinks().length} linków.`);
