/* US-01: een e-mailadres dat al bestaat maakt geen tweede account. */
(function () {
  const VERSIE = 'v1.2';
  const SLEUTEL = 'smilepro-us01-accounts';
  const VERPLICHT = ['voornaam', 'achternaam', 'geboortedatum', 'adres', 'postcode', 'woonplaats', 'telefoon', 'email', 'wachtwoord'];
  const form = document.getElementById('form-registratie');
  const formulierMelding = document.getElementById('formulier-melding');

  const hash = (s) => {
    let h = 2166136261;
    for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  };
  const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const vandaag = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  };
  form.elements.geboortedatum.max = vandaag();

  function standaard() {
    return [{
      voornaam: 'Emma', achternaam: 'de Boer', geboortedatum: '1994-03-12',
      adres: 'Lijnbaan 12', postcode: '3012 EL', woonplaats: 'Rotterdam',
      telefoon: '06-12345678', email: 'patient@smilepro.nl',
      medisch: 'Allergisch voor penicilline.', wachtwoord: hash('Welkom123!'),
      privacyVersie: VERSIE, privacyOp: '2026-09-02T10:00:00.000Z'
    }];
  }

  function accounts() {
    const raw = localStorage.getItem(SLEUTEL);
    if (!raw) {
      const start = standaard();
      localStorage.setItem(SLEUTEL, JSON.stringify(start));
      return start;
    }
    return JSON.parse(raw);
  }

  function wisFouten() {
    form.querySelectorAll('.fout').forEach((p) => { p.textContent = ''; });
    form.querySelectorAll('.ongeldig').forEach((el) => {
      el.classList.remove('ongeldig');
      el.removeAttribute('aria-invalid');
    });
    formulierMelding.textContent = '';
    formulierMelding.className = 'melding';
  }

  function foutBij(naam, tekst) {
    const veld = form.elements[naam];
    veld.classList.add('ongeldig');
    veld.setAttribute('aria-invalid', 'true');
    document.getElementById('fout-' + naam).textContent = tekst;
  }

  document.getElementById('schets-noot').textContent = 'Schets van de registratiepagina (US-01). Bestaand account: patient@smilepro.nl, wachtwoord Welkom123!.';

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

    let lijst;
    try { lijst = accounts(); }
    catch (err) {
      formulierMelding.textContent = 'Onze excuses, er is iets misgegaan. Probeer het later opnieuw.';
      formulierMelding.className = 'melding fout';
      return;
    }
    if (email && emailOk(email) && lijst.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
      mark('email', 'Dit e-mailadres is al in gebruik.');
      formulierMelding.textContent = 'Dit e-mailadres is al in gebruik.';
      formulierMelding.className = 'melding fout';
    }
    if (!ok && eerste) eerste.focus();
  });
})();
