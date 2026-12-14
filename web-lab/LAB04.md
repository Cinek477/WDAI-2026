# Lab 04 — HTTP, API i biblioteka linków

Zbudowałeś backend zakładek. Możesz zapisać link, odczytać go, zmienić, usunąć albo wylosować. Osobny program zwraca polecane linki. **Formularz i właściwy interfejs to zadanie na Lab 05**; tutaj testujemy adresy API i odpowiedzi JSON.

```text
PRZEGLĄDARKA / REST CLIENT
        │  GET, POST, PUT, DELETE
        ▼
WEB-LAB :5173 ── operacje na zakładkach ──► SQLite: links.sqlite
        │
        │  GET /api/recommendations z tokenem
        ▼
LINK-CATALOG :5174 ── zwraca dwa stałe polecane linki: MDN i Svelte
```

## Najpierw uruchom i zobacz, że działa

W PowerShellu, w folderze `web-lab`:

```powershell
npm.cmd run dev -- --port 5173 --strictPort
```

Zostaw ten terminal włączony. W **drugim terminalu**, też w `web-lab`, uruchom `npm.cmd run catalog`.

| Wejdź na | Co powinno się pokazać |
| --- | --- |
| [localhost:5173/api/health](http://localhost:5173/api/health) | `{"status":"ok"}` — działa główny serwer |
| [localhost:5173/api/links](http://localhost:5173/api/links) | Tablica zakładek; `[]` oznacza pustą bazę, nie błąd |
| [localhost:5173/api/links/count](http://localhost:5173/api/links/count) | `{"count":2}`, jeżeli w bazie są tylko dwa przykłady |
| [localhost:5173/api/recommendations](http://localhost:5173/api/recommendations) | Dwa polecane linki, kiedy działają oba serwery |
| [127.0.0.1:5174/api/recommendations](http://127.0.0.1:5174/api/recommendations) | `401` bez tokenu — to celowe |

Na świeżej kopii projektu uruchom `npm.cmd ci`, jeśli brakuje zależności. `.env` i `links.sqlite` nie są śledzone przez Git. Jeśli brakuje `.env`, przygotuj go **przed** startem serwerów. `npm.cmd run seed` dodaje brakujące przykładowe linki, bez duplikowania istniejących URL-i.

```powershell
if (-not (Test-Path .env)) {
    $token = (node.exe -p 'crypto.randomUUID()').Trim()
    Set-Content -LiteralPath .env -Value "CATALOG_TOKEN=$token" -Encoding utf8
}
npm.cmd run seed
```

## 1. HTTP, `fetch` i Network — str. 1

**HTTP** to sposób rozmowy klienta z serwerem. Żądanie ma metodę (`GET`, `POST` itd.), adres i opcjonalnie nagłówki oraz treść. Odpowiedź ma status (`200`, `404` itd.) i może zawierać dane. **JSON** to format danych. Samo otwarcie adresu w przeglądarce wysyła `GET`, więc nie dodaje wpisu.

Ćwiczenie: otwórz [wpis Hacker News](https://hacker-news.firebaseio.com/v0/item/8863.json?print=pretty), wciśnij **F12 → Network**, wybierz **All**, zaznacz **Disable cache** i odśwież. Kliknij `8863.json`. W **Headers** znajdź adres, metodę `GET` i oczekiwany status `200`; w **Response** znajdź `id`, `title` i `url`. To samo możesz potem zrobić z lokalnym `/api/links`.

`fetch` zwykle nie rzuca wyjątku po `400` czy `404`; serwer przecież odpowiedział. Sprawdź `response.ok` albo `response.status`, zanim potraktujesz treść jako sukces. `await response.json()` zamienia JSON na dane JavaScript.

## 2. Framework, projekt i pierwszy endpoint — str. 2–4

- **Svelte** służy do budowy widoku. W przykładzie z licznikiem `$state(0)` oznacza stan: po `count++` widok sam pokazuje nową liczbę, zamiast ręcznie zmieniać `textContent`.
- **SvelteKit** pozwala mieć strony i kod serwera w jednym projekcie. `src/routes/+page.svelte` to strona `/`; `src/routes/api/health/+server.js` to obsługa `/api/health`. Eksport funkcji `GET` mówi, co ma się stać dla żądania `GET`; `json()` buduje odpowiedź JSON.
- Projekt jest już utworzony przez `sv create`; nie uruchamiaj kreatora drugi raz. Kod jest w `src`, a `node_modules` i `.svelte-kit` generują narzędzia. `package.json` zawiera zależności oraz polecenia npm.

## 3. Baza, pobieranie i zapisywanie linków — str. 5–7

`src/lib/server/links.js` otwiera plik `links.sqlite` i w razie potrzeby tworzy tabelę `links`. Każdy wiersz ma `id`, `title` i `url`. Zamiast wklejać dane użytkownika do SQL, zapytanie ma znaczniki `?`, a tytuł i adres są przekazywane jako osobne argumenty. Dzięki plikowi bazy restart serwera nie kasuje wpisów.

- **`GET /api/links`** odczytuje listę uporządkowaną według `id` (`200`).
- **`POST /api/links`** sprawdza dane, a potem je zapisuje. SQLite nadaje `id`; odpowiedź `201` zawiera zapisany obiekt.

```text
POST → odczytaj JSON → przytnij tytuł → sprawdź pola i URL
                                           ├─ błędne → 400, nic do bazy
                                           └─ poprawne → INSERT → 201 z id
```

`src/lib/server/validate-link.js` używa Ajv: dozwolone są dokładnie `title` oraz `url`, oba tekstowe, z tytułem 3–80 znaków po `trim()`. Adres ma zaczynać się od `http://` albo `https://` i dać się odczytać przez `new URL`. Nie przechodzą np. `abc`, `https://`, zbyt krótki tytuł, uszkodzony JSON ani dodatkowe `id`.

**Próba bez rozszerzeń:** otwórz lokalną [stronę główną](http://localhost:5173/), przejdź do **F12 → Console** i wpisz:

```js
const r = await fetch('/api/links', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Link testowy', url: 'https://example.com/' })
});
console.log(r.status, await r.json());
```

Zobaczysz `201` i obiekt z `id`. W **Network → Payload** zobaczysz, co wysłałeś, a w **Response**, co wróciło. Odczytaj `/api/links`, zrestartuj `web-lab` i odczytaj listę jeszcze raz: ten sam wpis ma to samo `id`. W `lab04.http` jest drugi wariant testu przez REST Client. Podgląd tabeli przez `sqlite3 links.sqlite ".tables"` jest opcjonalny; API korzysta z SQLite wbudowanego w Node.

## 4. Domowe: jeden wpis, licznik i losowanie — str. 8

Folder nazywa się dosłownie `[id]`. Dla `/api/links/7` SvelteKit przekazuje `params.id` jako napis `'7'`. Kod sprawdza same cyfry, dodatnią wartość i `Number.isSafeInteger`. **Złe `id` → `400`; poprawne, którego nie ma → `404`.**

| Żądanie | Co dzieje się w SQLite | Wynik |
| --- | --- | --- |
| `GET /api/links/7` | `SELECT … WHERE id = ?` | `200` i jeden obiekt |
| `PUT /api/links/7` | Walidacja jak w `POST`, potem `UPDATE … WHERE id = ?` | `200`, nowy tytuł i URL, stare `id` |
| `DELETE /api/links/7` | `DELETE … WHERE id = ?`; sprawdzenie liczby usuniętych wierszy | `204` bez treści |
| `GET /api/links/count` | `COUNT(*)` | `200` i liczba, także `0` |
| `GET /api/links/random` | `ORDER BY random() LIMIT 1` | `200` i jeden link, albo `404` dla pustej bazy |

Ścieżki `count` i `random` mają pierwszeństwo przed `[id]`. W `lab04.http` wyślij „Dodaj link testowy”, ustaw zwrócone `id` w `@id`, a potem zrób `GET → PUT → GET → DELETE → GET`. Ostatni `GET` ma dać `404`. Oba niepoprawne `PUT` mają zwrócić `400` i nic nie zmienić. Po usunięciu również `PUT` z poprawną treścią i ponowny `DELETE` dają `404`. Porównaj licznik z długością listy i sprawdź, czy wynik losowania należy do tej listy.

## 5. Domowe: drugi proces i token — str. 9–10

`services/link-catalog.mjs` uruchamia osobny serwer Node na `127.0.0.1:5174`, niezależnie od SvelteKit. Katalog ma własne dane (dwa stałe linki), a nie dostęp do bazy zakładek. `GET /api/recommendations` na tym porcie wymaga `Authorization: Bearer …`: poprawny token daje `200`, a brak lub zły token daje `401`. Inna metoda na tej ścieżce daje `405`, a nieznana ścieżka `404`.

Token jest wspólnym hasłem dwóch procesów. `node --env-file=.env` wczytuje go w katalogu, a `src/env.js` deklaruje `CATALOG_TOKEN` po prywatnej stronie SvelteKit. Przeglądarka nie wysyła tokenu do głównej aplikacji. W `lab04.http` zapis `{{$dotenv CATALOG_TOKEN}}` pobiera wartość z lokalnego `.env`, bez wpisywania sekretu do żądania w repozytorium.

## 6. Domowe: połączenie usług i awaria — str. 11

`src/routes/api/recommendations/+server.js` przyjmuje zwykły `GET` na **5173**, ale to **serwer** dodaje token do `fetch` kierowanego na **5174**. Odpowiedź wraca do przeglądarki bez sekretu. `AbortSignal.timeout(2000)` ogranicza czas oczekiwania.

| Sytuacja na `5174` | Odpowiedź z `5173/api/recommendations` |
| --- | --- |
| Katalog działa i zwraca dane | `200` i tablica polecanych linków |
| Katalog odpowiada błędem, np. `401` | `502` — druga usługa odpowiedziała, ale zapytanie się nie udało |
| Brak połączenia albo przekroczony limit czasu | `503` — druga usługa jest chwilowo niedostępna |

Najprostszy pokaz: zobacz polecane na `5173`, zatrzymaj **tylko katalog** (`Ctrl+C` w drugim terminalu) i ponów żądanie. Polecane zwrócą `503`, ale `/api/links` nadal `200`, bo zakładki pochodzą z lokalnej bazy. Włącz katalog ponownie; polecane wrócą bez restartu `web-lab`.

## 7. Oddanie i szybka powtórka — str. 12

- Oddajesz kod obu usług i `lab04.http` (lub eksport kolekcji). Zostaw dwa przykładowe wpisy na Lab 05; możesz je odtworzyć przez `npm.cmd run seed`.
- W REST Client klikaj **Send Request** nad konkretnym żądaniem i czytaj status oraz treść. Testuj usuwanie na linku testowym, nie na przykładach do Lab 05.
- Przejdź cztery historie: **zapis i restart** (`201 → 200`), **błędne dane** (`400` i brak zmian), **edycja i usunięcie** (`200 → 204 → 404`), **awaria katalogu** (`200 → 503 → 200`, przy czym `/api/links` cały czas `200`).
- Pustą bazę sprawdź na czystej kopii przed `npm.cmd run seed`: licznik to `0`, losowanie to `404`. Nie kasuj swojej bazy tylko po to, żeby przetestować ten przypadek.

**Do zapamiętania:** metoda HTTP mówi, *co zrobić*, ścieżka mówi, *na czym*, a status mówi, *jaki był wynik*.

Źródło wymagań: instrukcja `Lab04_HTTP_i_API`, str. 1–12. Odnośniki do stron w nagłówkach pozwalają zestawić gotowy kod z poleceniami.
