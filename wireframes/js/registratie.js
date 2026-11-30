/* US-01: verplichte velden, geboortedatum, e-mail, wachtwoord en privacytoestemming. */
(function () {
  const VERPLICHT = ['voornaam', 'achternaam', 'geboortedatum', 'adres', 'postcode', 'woonplaats', 'telefoon', 'email', 'wachtwoord'];
  const form = document.getElementById('form-registratie');

  const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const vandaag = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  };
  form.elements.geboortedatum.max = vandaag();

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
    let ok = true;
    let eerste = null;
    const mark = (naam, tekst) => {
      foutBij(naam, tekst);
      ok = false;
      if (!eerste) eerste = form.elements[naam];
    };

    for (const naam of VERPLICHT) {
      if (!form.elements[naam].value.trim()) mark(naam, 'Dit veld is verplicht.');
    }
    const geb = form.elements.geboortedatum.value;
    if (geb && geb > vandaag()) mark('geboortedatum', 'De geboortedatum mag niet in de toekomst liggen.');
    const email = form.elements.email.value.trim();
    if (email && !emailOk(email)) mark('email', 'Vul een geldig e-mailadres in.');
    const pw = form.elements.wachtwoord.value;
    if (pw && pw.length < 8) mark('wachtwoord', 'Het wachtwoord moet minimaal 8 tekens hebben.');
    if (!form.elements.privacy.checked) mark('privacy', 'Je moet akkoord gaan met de privacyverklaring om verder te gaan.');
    if (!ok && eerste) eerste.focus();
  });
})();
