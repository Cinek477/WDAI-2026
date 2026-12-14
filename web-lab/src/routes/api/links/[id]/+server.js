import { json } from '@sveltejs/kit';
import { deleteLink, getLink, updateLink } from '#lib/server/links.js';
import { readLink } from '#lib/server/validate-link.js';

/** @param {string} value */
function parseId(value) {
  if (!/^\d+$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

const badId = () => json({ error: 'Niepoprawny identyfikator' }, { status: 400 });
const notFound = () => json({ error: 'Nie znaleziono linku' }, { status: 404 });

/** @type {import('./$types').RequestHandler} */
export function GET({ params }) {
  const id = parseId(params.id);
  if (id === null) return badId();
  const link = getLink(id);
  return link ? json(link) : notFound();
}

/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request }) {
  const id = parseId(params.id);
  if (id === null) return badId();
  const result = await readLink(request);
  if (!result.ok) return json({ error: result.error }, { status: 400 });
  const link = updateLink(id, result.data.title, result.data.url);
  return link ? json(link) : notFound();
}

/** @type {import('./$types').RequestHandler} */
export function DELETE({ params }) {
  const id = parseId(params.id);
  if (id === null) return badId();
  return deleteLink(id) ? new Response(null, { status: 204 }) : notFound();
}
