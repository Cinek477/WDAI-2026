const przyciski = document.querySelectorAll('[data-filtr]');
const zdjecia = document.querySelectorAll('[data-koncert]');

for (const przycisk of przyciski) {
  przycisk.addEventListener('click', () => {
    const wybranyFiltr = przycisk.dataset.filtr;

    for (const zdjecie of zdjecia) {
      zdjecie.hidden = wybranyFiltr !== 'wszystkie' && zdjecie.dataset.koncert !== wybranyFiltr;
    }

    for (const opcja of przyciski) {
      opcja.setAttribute('aria-pressed', String(opcja === przycisk));
    }
  });
}
