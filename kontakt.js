const formularz = document.querySelector('#formularz');
const komunikat = document.querySelector('.feedback');

formularz.addEventListener('input', () => {
  komunikat.textContent = '';
});

formularz.addEventListener('submit', (event) => {
  event.preventDefault();
  komunikat.textContent = 'Dane przeszły walidację. To podgląd, więc wiadomość nie została wysłana.';
});
