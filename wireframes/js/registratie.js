/* US-01: leeg verplicht veld blokkeert het account. Andere invoer blijft staan. */
(function () {
  const VERPLICHT = ['voornaam', 'achternaam', 'geboortedatum', 'adres', 'postcode', 'woonplaats', 'telefoon', 'email', 'wachtwoord'];
  const form = document.getElementById('form-registratie');

  function wisFouten() {
    form.querySelectorAll('.fout').forEach((p) => { p.textContent = ''; });
    form.querySelectorAll('.ongeldig').forEach((el) => {
      el.classList.remove('ongeldig');
      el.removeAttribute('aria-invalid');
    });
  }

  function foutBij(naam, tekst) {
    const veld = form.elements[naam];
    veld.classList.add('ongeldig');
    veld.setAttribute('aria-invalid', 'true');
    document.getElementById('fout-' + naam).textContent = tekst;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    wisFouten();
    let eerste = null;
    for (const naam of VERPLICHT) {
      if (!form.elements[naam].value.trim()) {
        foutBij(naam, 'Dit veld is verplicht.');
        if (!eerste) eerste = form.elements[naam];
      }
    }
    if (eerste) eerste.focus();
  });
})();
