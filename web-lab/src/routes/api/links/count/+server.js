import { json } from '@sveltejs/kit';
import { countLinks } from '#lib/server/links.js';

export function GET() {
  return json(countLinks());
}
