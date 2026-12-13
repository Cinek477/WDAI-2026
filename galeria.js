// Nowe zdjęcie dodaj jako jeden wiersz: plik, artysta i opis dla czytnika ekranu.
// Puste pole artysta oznacza zdjęcie widoczne w widoku „Wszystkie”.
const artysci = ['OKI', 'MATA', 'QUEBO', 'BAMBI', 'SOBEL', 'OTSO'];
const opisyArtystow = {
  OKI: 'Raper z Lubina, autor albumów „PRODUKT47” i „ERA47”.',
  MATA: 'Polski raper, który zakończył trasę #MATA2040 koncertem na PGE Narodowym.',
  QUEBO: 'Quebonafide, polski raper i twórca widowiska „Akt II – Ostatni koncert”.',
  BAMBI: 'Polska raperka, która łączy melodyjny wokal z rapem i elektroniką.',
  SOBEL: 'Wokalista, kompozytor i autor tekstów. Zadebiutował albumem „Pułapka na motyle”.',
  OTSO: 'Otsochodzi, raper z warszawskiego Tarchomina, autor „Nowego koloru” i „Tarcho Terror”.'
};
const portfolio = 'https://cinek477.github.io/portfolio/assets/images/gallery/800px/';

const zdjecia = [
  { plik: 'zdjecia/zdjecie-01.jpg', artysta: '', alt: 'Sylwetka artysty na pomarańczowo oświetlonej scenie', szer: 822, wys: 1462 },
  { plik: 'zdjecia/zdjecie-02.jpg', artysta: '', alt: 'Trzy osoby na niebiesko oświetlonej scenie', szer: 1440, wys: 1440 },
  { plik: 'zdjecia/zdjecie-03.jpg', artysta: '', alt: 'Artysta w jasnym stroju siedzi na scenie', szer: 221, wys: 221 },
  { plik: 'zdjecia/zdjecie-04.jpg', artysta: '', alt: 'Artystka w czarnym stroju śpiewa do mikrofonu', szer: 220, wys: 220 },
  { plik: 'zdjecia/zdjecie-05.jpg', artysta: '', alt: 'Artysta w białym stroju w niebieskim świetle', szer: 120, wys: 214 },
  { plik: 'zdjecia/zdjecie-06.jpg', artysta: 'OKI', alt: 'OKI na scenie MoshpitMember, czarno-biały kadr', szer: 822, wys: 1462 },
  { plik: 'zdjecia/zdjecie-07.jpg', artysta: 'OKI', alt: 'OKI z mikrofonem na podeście z napisem Moshpit Member', szer: 822, wys: 1462 },
  { plik: 'zdjecia/zdjecie-08.jpg', artysta: 'OKI', alt: 'OKI przykuca na scenie oświetlonej na czerwono', szer: 822, wys: 1462 },
  { plik: 'zdjecia/zdjecie-09.jpg', artysta: '', alt: 'Artysta w bieli śpiewa w ciepłym świetle', szer: 120, wys: 214 },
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
  if (zdjecie.szer && zdjecie.wys) {
    obraz.width = zdjecie.szer;
    obraz.height = zdjecie.wys;
  }

  const podpis = document.createElement('figcaption');
  if (zdjecie.artysta) {
    const nazwa = document.createElement('strong');
    nazwa.textContent = zdjecie.artysta;
    const opis = document.createElement('span');
    opis.textContent = opisyArtystow[zdjecie.artysta];
    podpis.append(nazwa, opis);
  } else {
    podpis.textContent = zdjecie.alt;
  }

  karta.append(obraz, podpis);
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
  if (!liczbaWidocznych) {
    pustyWidok.textContent = opisyArtystow[artysta] + ' Brak przypisanych zdjęć.';
  }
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
