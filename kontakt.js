const formularz = document.querySelector('#formularz');
const komunikat = document.querySelector('.feedback');
const adres = 'podyma.marcin33@gmail.com';

formularz.addEventListener('input', () => {
  komunikat.textContent = '';
});

formularz.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = document.querySelector('#email').value;
  const temat = document.querySelector('#temat').value;
  const wiadomosc = document.querySelector('#wiadomosc').value;
  const tresc = wiadomosc + '\r\n\r\nE-mail do odpowiedzi: ' + email;

  komunikat.textContent = 'Dokończ wysyłkę w swoim programie pocztowym.';
  window.location.href = 'mailto:' + adres + '?subject=' + encodeURIComponent(temat) + '&body=' + encodeURIComponent(tresc);
});
