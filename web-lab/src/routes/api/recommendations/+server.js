import { CATALOG_TOKEN } from '$app/env/private';
import { json } from '@sveltejs/kit';

export async function GET() {
  let response;
  try {
    response = await fetch('http://127.0.0.1:5174/api/recommendations', {
      headers: { Authorization: `Bearer ${CATALOG_TOKEN}` },
      signal: AbortSignal.timeout(2000)
    });
  } catch {
    return json({ error: 'Katalog polecanych linków jest chwilowo niedostępny' }, { status: 503 });
  }

  if (!response.ok) {
    return json({ error: 'Błąd usługi polecanych linków' }, { status: 502 });
  }

  try {
    return json(await response.json());
  } catch (error) {
    if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) {
      return json({ error: 'Katalog polecanych linków jest chwilowo niedostępny' }, { status: 503 });
    }
    return json({ error: 'Niepoprawna odpowiedź usługi polecanych linków' }, { status: 502 });
  }
}
