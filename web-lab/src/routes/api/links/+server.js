import { json } from '@sveltejs/kit';
import { addLink, listLinks } from '#lib/server/links.js';
import { readLink } from '#lib/server/validate-link.js';

export function GET() {
  return json(listLinks());
}

/** @type {import('./$types').RequestHandler} */
export async function POST({ request }) {
  const result = await readLink(request);
  if (!result.ok) return json({ error: result.error }, { status: 400 });
  return json(addLink(result.data.title, result.data.url), { status: 201 });
}
