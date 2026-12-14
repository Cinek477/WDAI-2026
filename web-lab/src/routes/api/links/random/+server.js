import { json } from '@sveltejs/kit';
import { randomLink } from '#lib/server/links.js';

export function GET() {
  const link = randomLink();
  return link ? json(link) : json({ error: 'Biblioteka jest pusta' }, { status: 404 });
}
