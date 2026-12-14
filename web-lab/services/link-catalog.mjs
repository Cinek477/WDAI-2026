import { createServer } from 'node:http';

const port = 5174;
const token = process.env.CATALOG_TOKEN;
if (!token) throw new Error('Ustaw CATALOG_TOKEN w .env');

const links = [
  { id: 1, title: 'MDN', url: 'https://developer.mozilla.org/' },
  { id: 2, title: 'Svelte', url: 'https://svelte.dev/' }
];

/** @param {import('node:http').ServerResponse} res @param {number} status @param {unknown} body */
function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

createServer((req, res) => {
  if (req.url !== '/api/recommendations') {
    return sendJson(res, 404, { error: 'Nieznany adres' });
  }
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Użyj GET' });
  }
  if (req.headers.authorization !== `Bearer ${token}`) {
    res.setHeader('WWW-Authenticate', 'Bearer');
    return sendJson(res, 401, { error: 'Brak poprawnego tokenu' });
  }
  sendJson(res, 200, links);
}).listen(port, '127.0.0.1', () => {
  console.log(`link-catalog działa na http://127.0.0.1:${port}`);
});
