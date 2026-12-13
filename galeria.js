// Zdjęcia dopisuj do listy „zdjecia” we właściwym koncercie.
// Nowy koncert na tej liście automatycznie dostanie własny przycisk.
const koncerty = [
  {
    "id": "quebo",
    "nazwa": "Ostatni Koncert Quebonafide",
    "zdjecia": [
      {
        "src": "https://cinek477.github.io/portfolio/assets/images/gallery/800px/quebonafide-warszawa-2025-06-28-02_thumb.jpg",
        "alt": "Quebonafide na scenie podczas ostatniego koncertu",
        "podpis": "Quebonafide · PGE Narodowy"
      },
      {
        "src": "https://cinek477.github.io/portfolio/assets/images/gallery/800px/quebo-ostatni-koncert-2025-03_thumb.webp",
        "alt": "Quebonafide w niebieskim świetle scenicznym",
        "podpis": "Quebonafide · PGE Narodowy"
      }
    ]
  },
  {
    "id": "mata",
    "nazwa": "Finał Mata2040",
    "zdjecia": [
      {
        "src": "https://cinek477.github.io/portfolio/assets/images/gallery/800px/mata-warszawa-2026-05-16_thumb.jpg",
        "alt": "Kadr z finału Mata2040 w Warszawie",
        "podpis": "Mata · Finał Mata2040"
      }
    ]
  },
  {
    "id": "oki",
    "nazwa": "MoshpitMember",
    "zdjecia": [
      {
        "src": "https://cinek477.github.io/portfolio/assets/images/gallery/800px/oki-moshpitmember-lodz-2026_thumb.webp",
        "alt": "Oki podczas koncertu MoshpitMember w Atlas Arenie",
        "podpis": "Oki · Atlas Arena"
      }
    ]
  }
];

const filtry = document.querySelector('.filters');
const galeria = document.querySelector('.photos');
const przyciski = [];
const karty = [];

function dodajFiltr(nazwa, id) {
  const przycisk = document.createElement('button');
  przycisk.type = 'button';
  przycisk.className = 'button';
  przycisk.textContent = nazwa;
  przycisk.dataset.koncert = id;
  przycisk.setAttribute('aria-pressed', String(id === 'wszystkie'));

  przycisk.addEventListener('click', () => {
    for (const karta of karty) {
      karta.hidden = id !== 'wszystkie' && karta.dataset.koncert !== id;
    }

    for (const opcja of przyciski) {
      opcja.setAttribute('aria-pressed', String(opcja === przycisk));
    }
  });

  filtry.append(przycisk);
  przyciski.push(przycisk);
}

dodajFiltr('Wszystkie', 'wszystkie');

for (const koncert of koncerty) {
  dodajFiltr(koncert.nazwa, koncert.id);

  for (const zdjecie of koncert.zdjecia) {
    const karta = document.createElement('figure');
    karta.className = 'photo';
    karta.dataset.koncert = koncert.id;

    const obraz = document.createElement('img');
    obraz.src = zdjecie.src;
    obraz.alt = zdjecie.alt;

    const podpis = document.createElement('figcaption');
    podpis.textContent = zdjecie.podpis;

    karta.append(obraz, podpis);
    galeria.append(karta);
    karty.push(karta);
  }
}
