import { Ajv } from 'ajv';

/** @typedef {{ title: string, url: string }} LinkInput */

/** @type {import('ajv').ValidateFunction<LinkInput>} */
const isLink = new Ajv().compile({
  type: 'object',
  required: ['title', 'url'],
  additionalProperties: false,
  properties: {
    title: { type: 'string', minLength: 3, maxLength: 80 },
    url: { type: 'string' }
  }
});

/**
 * @param {Request} request
 * @returns {Promise<{ ok: true, data: LinkInput } | { ok: false, error: string }>}
 */
export async function readLink(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return { ok: false, error: 'Niepoprawny JSON' };
  }

  if (typeof data?.title === 'string') data.title = data.title.trim();
  if (!isLink(data)) {
    return { ok: false, error: 'Podaj tytuł (3–80 znaków) i adres URL, bez dodatkowych pól' };
  }

  try {
    if (!/^https?:\/\//i.test(data.url)) throw new TypeError('Niedozwolony protokół');
    new URL(data.url);
  } catch {
    return { ok: false, error: 'Podaj poprawny adres zaczynający się od http:// lub https://' };
  }

  return { ok: true, data };
}
