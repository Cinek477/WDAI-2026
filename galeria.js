// Nowe zdjęcie dodaj jako jeden wiersz: plik, artysta i opis dla czytnika ekranu.
// Pusta lista artystów oznacza, że zdjęcie widać tylko w widoku „Wszystkie”.
const artysci = ['OKI', 'MATA', 'QUEBO', 'BAMBI', 'SOBEL', 'OTSO'];

const zdjecia = [
  { plik: 'zdjecia/oki-krakow-na-scenie.jpg', artysci: ['OKI'], alt: 'OKI siedzi z mikrofonem na lustrzanej scenie w TAURON Arenie', szer: 822, wys: 1462 },
  { plik: 'zdjecia/oki-krakow-niebieskie-swiatlo.jpg', artysci: ['OKI'], alt: 'OKI w białym stroju w niebieskim świetle', szer: 716, wys: 1272 },
  { plik: 'zdjecia/oki-krakow-cieple-swiatlo.jpg', artysci: ['OKI'], alt: 'OKI w jasnym stroju śpiewa w ciepłym świetle', szer: 822, wys: 1462 },
  { plik: 'zdjecia/oki-krakow-odbicie.jpg', artysci: ['OKI'], alt: 'OKI siedzi przed instrumentami, a jego sylwetka odbija się w scenie', szer: 716, wys: 716 },
  { plik: 'zdjecia/zdjecie-02.jpg', artysci: ['OKI'], alt: 'OKI w bieli obok dwóch wykonawców na niebiesko oświetlonej scenie', szer: 1440, wys: 1440 },
  { plik: 'zdjecia/zdjecie-06.jpg', artysci: ['OKI'], alt: 'Czarno-biały kadr OKI na scenie Moshpit Member', szer: 822, wys: 1462 },
  { plik: 'zdjecia/zdjecie-07.jpg', artysci: ['OKI'], alt: 'OKI z mikrofonem na podeście z napisem Moshpit Member', szer: 822, wys: 1462 },
  { plik: 'zdjecia/zdjecie-08.jpg', artysci: ['OKI'], alt: 'OKI przykuca na scenie oświetlonej na czerwono', szer: 822, wys: 1462 },
  { plik: 'zdjecia/oki-moshpitmember-lodz-2026.jpg', artysci: ['OKI'], alt: 'OKI podczas koncertu Moshpit Member w Atlas Arenie', szer: 822, wys: 1462 },
  { plik: 'zdjecia/oki-dopefest-rzeszow-2025.jpg', artysci: ['OKI'], alt: 'OKI na scenie DopeFest 2025 w Rzeszowie', szer: 1462, wys: 1462 },
  { plik: 'zdjecia/mata-warszawa-2026-05-16.jpg', artysci: ['MATA'], alt: 'Kadr z finału Mata2040 w Warszawie', szer: 721, wys: 1280 },
  { plik: 'zdjecia/mata-the-best-of.jpg', artysci: ['MATA'], alt: 'Kadr z koncertu The Best of Mata', szer: 1251, wys: 2221 },
  { plik: 'zdjecia/mata-quebo-ostatni-koncert-2025.jpg', artysci: ['MATA', 'QUEBO'], alt: 'Mata i Quebonafide razem na scenie PGE Narodowego', szer: 822, wys: 1462 },
  { plik: 'zdjecia/quebonafide-warszawa-2025-06-28.jpg', artysci: ['QUEBO'], alt: 'Quebonafide na PGE Narodowym podczas Ostatniego Koncertu', szer: 1351, wys: 2400 },
  { plik: 'zdjecia/quebonafide-warszawa-2025-06-28-02.jpg', artysci: ['QUEBO'], alt: 'Quebonafide na scenie podczas Ostatniego Koncertu', szer: 1351, wys: 2400 },
  { plik: 'zdjecia/quebo-ostatni-koncert-2025-03.jpg', artysci: ['QUEBO'], alt: 'Quebonafide w niebieskim świetle scenicznym', szer: 721, wys: 1280 },
  { plik: 'zdjecia/sobel-ostatni-koncert-quebo-2025.jpg', artysci: ['SOBEL'], alt: 'Sobel na scenie podczas Ostatniego Koncertu Quebonafide', szer: 824, wys: 1462 },
  { plik: 'zdjecia/zdjecie-01.jpg', artysci: ['LEMON'], alt: 'Sylwetka artysty na pomarańczowo oświetlonej scenie', szer: 822, wys: 1462 },
  { plik: 'zdjecia/artystka-w-czarnym-stroju.jpg', artysci: ['BAMBI'], alt: 'Artystka w czarnym stroju śpiewa do mikrofonu', szer: 716, wys: 716 }
];

const filtry = document.querySelector('.filters');
const galeria = document.querySelector('.photos');
const pustyWidok = document.querySelector('#brak-zdjec');

for (const zdjecie of zdjecia) {
  const karta = document.createElement('figure');
  karta.className = 'photo';
  karta.dataset.artysci = zdjecie.artysci.join(' ');

  const obraz = document.createElement('img');
  obraz.src = zdjecie.plik;
  obraz.alt = zdjecie.alt;
  obraz.loading = 'lazy';
  if (zdjecie.szer && zdjecie.wys) {
    obraz.width = zdjecie.szer;
    obraz.height = zdjecie.wys;
  }

  karta.append(obraz);
  galeria.append(karta);
}

function filtruj(artysta, aktywnyPrzycisk) {
  let liczbaWidocznych = 0;

  for (const karta of galeria.children) {
    karta.hidden = artysta !== 'Wszystkie' && !karta.dataset.artysci.split(' ').includes(artysta);
    if (!karta.hidden) liczbaWidocznych++;
  }

  for (const przycisk of filtry.children) {
    przycisk.setAttribute('aria-pressed', String(przycisk === aktywnyPrzycisk));
  }

  pustyWidok.hidden = liczbaWidocznych > 0;
}

for (const nazwa of ['Wszystkie', ...artysci]) {
  const przycisk = document.createElement('button');
  przycisk.type = 'button';
  przycisk.className = 'button';
  przycisk.textContent = nazwa;
  przycisk.setAttribute('aria-pressed', String(nazwa === 'Wszystkie'));
  przycisk.addEventListener('click', () => filtruj(nazwa, przycisk));
  filtry.append(przycisk);
}
