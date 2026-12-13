// Nowe zdjęcie dodaj jako jeden wiersz: plik, artysta i opis dla czytnika ekranu.
// Puste pole artysta oznacza zdjęcie widoczne w widoku „Wszystkie”.
const artysci = ['OKI', 'MATA', 'QUEBO', 'BAMBI', 'SOBEL', 'OTSO'];
const portfolio = 'https://cinek477.github.io/portfolio/assets/images/gallery/800px/';

const zdjecia = [
  { plik: 'zdjecia/zdjecie-01.jpg', artysta: '', alt: 'Sylwetka artysty na pomarańczowo oświetlonej scenie' },
  { plik: 'zdjecia/zdjecie-02.jpg', artysta: '', alt: 'Trzy osoby na niebiesko oświetlonej scenie' },
  { plik: 'zdjecia/zdjecie-03.jpg', artysta: '', alt: 'Artysta w jasnym stroju siedzi na scenie' },
  { plik: 'zdjecia/zdjecie-04.jpg', artysta: '', alt: 'Artystka w czarnym stroju śpiewa do mikrofonu' },
  { plik: 'zdjecia/zdjecie-05.jpg', artysta: '', alt: 'Artysta w białym stroju w niebieskim świetle' },
  { plik: 'zdjecia/zdjecie-06.jpg', artysta: 'OKI', alt: 'OKI na scenie MoshpitMember, czarno-biały kadr' },
  { plik: 'zdjecia/zdjecie-07.jpg', artysta: '', alt: 'Artysta z mikrofonem nad czerwono podświetlonym podestem' },
  { plik: 'zdjecia/zdjecie-08.jpg', artysta: '', alt: 'Artysta przykuca na scenie oświetlonej na czerwono' },
  { plik: 'zdjecia/zdjecie-09.jpg', artysta: '', alt: 'Artysta w bieli śpiewa w ciepłym świetle' },
  { plik: portfolio + 'oki-moshpitmember-lodz-2026_thumb.webp', artysta: 'OKI', alt: 'OKI podczas koncertu MoshpitMember w Atlas Arenie' },
  { plik: portfolio + 'mata-warszawa-2026-05-16_thumb.jpg', artysta: 'MATA', alt: 'Kadr z finału Mata2040 w Warszawie' },
  { plik: portfolio + 'quebonafide-warszawa-2025-06-28-02_thumb.jpg', artysta: 'QUEBO', alt: 'Quebonafide na scenie podczas ostatniego koncertu' },
  { plik: portfolio + 'quebo-ostatni-koncert-2025-03_thumb.webp', artysta: 'QUEBO', alt: 'Quebonafide w niebieskim świetle scenicznym' },
  { plik: portfolio + 'sobel-ostatni-koncert-quebo-2025_thumb.webp', artysta: 'SOBEL', alt: 'Sobel na scenie podczas Ostatniego Koncertu Quebonafide' }
];

const filtry = document.querySelector('.filters');
const galeria = document.querySelector('.photos');
const pustyWidok = document.querySelector('#brak-zdjec');

for (const zdjecie of zdjecia) {
  const karta = document.createElement('figure');
  karta.className = 'photo';
  karta.dataset.artysta = zdjecie.artysta;

  const obraz = document.createElement('img');
  obraz.src = zdjecie.plik;
  obraz.alt = zdjecie.alt;
  obraz.loading = 'lazy';
  karta.append(obraz);

  if (zdjecie.artysta) {
    const podpis = document.createElement('figcaption');
    podpis.textContent = zdjecie.artysta;
    karta.append(podpis);
  }

  galeria.append(karta);
}

function filtruj(artysta, aktywnyPrzycisk) {
  let liczbaWidocznych = 0;

  for (const karta of galeria.children) {
    karta.hidden = artysta !== 'Wszystkie' && karta.dataset.artysta !== artysta;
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
