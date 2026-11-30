/* US-01 Registratiepagina.
   Demo-opslag in localStorage. Productie: database/us01-registratie.sql (sp_registreer_patient). */
(function () {
  const VERSIE = 'v1.2';
  const SLEUTEL = 'smilepro-us01-accounts';
  const VERPLICHT = ['voornaam', 'achternaam', 'geboortedatum', 'adres', 'postcode', 'woonplaats', 'telefoon', 'email', 'wachtwoord'];
  const form = document.getElementById('form-registratie');
  const login = document.getElementById('form-inloggen');
  const gelukt = document.getElementById('gelukt');
  const formulierMelding = document.getElementById('formulier-melding');
  let laatsteEmail = '';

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

  function wisFouten(doel) {
    doel.querySelectorAll('.fout').forEach((p) => { p.textContent = ''; });
    doel.querySelectorAll('.ongeldig').forEach((el) => {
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

  function toonRegistratie() {
    form.hidden = false;
    gelukt.hidden = true;
    login.hidden = true;
    document.getElementById('login-melding').textContent = '';
    document.getElementById('login-melding').className = 'melding';
  }

  document.getElementById('schets-noot').textContent = 'Testaccount dat al bestaat: patient@smilepro.nl, wachtwoord Welkom123!.';

  function koppelToon(knopId, veld) {
    const knop = document.getElementById(knopId);
    knop.addEventListener('click', () => {
      const zichtbaar = veld.type === 'password';
      veld.type = zichtbaar ? 'text' : 'password';
      knop.textContent = zichtbaar ? 'Verberg' : 'Toon';
      knop.setAttribute('aria-pressed', String(zichtbaar));
    });
  }
  koppelToon('toon-wachtwoord', form.elements.wachtwoord);
  koppelToon('toon-login-wachtwoord', login.elements.wachtwoord);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    wisFouten(form);
    formulierMelding.textContent = '';
    formulierMelding.className = 'melding';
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
    if (!ok) { if (eerste) eerste.focus(); return; }

    lijst.push({
      voornaam: form.voornaam.value.trim(),
      achternaam: form.achternaam.value.trim(),
      geboortedatum: geb,
      adres: form.adres.value.trim(),
      postcode: form.postcode.value.trim(),
      woonplaats: form.woonplaats.value.trim(),
      telefoon: form.telefoon.value.trim(),
      email: email,
      medisch: form.medisch.value.trim(),
      wachtwoord: hash(pw),
      privacyVersie: VERSIE,
      privacyOp: new Date().toISOString()
    });
    try { localStorage.setItem(SLEUTEL, JSON.stringify(lijst)); }
    catch (err) {
      formulierMelding.textContent = 'Onze excuses, er is iets misgegaan. Probeer het later opnieuw.';
      formulierMelding.className = 'melding fout';
      return;
    }

    laatsteEmail = email;
    form.hidden = true;
    gelukt.hidden = false;
    document.getElementById('gelukt-tekst').focus();
  });

  document.getElementById('toon-inloggen').addEventListener('click', () => {
    gelukt.hidden = true;
    login.hidden = false;
    login.elements.email.value = laatsteEmail;
    login.elements.wachtwoord.value = '';
    login.elements.email.focus();
  });

  login.addEventListener('submit', (e) => {
    e.preventDefault();
    const melding = document.getElementById('login-melding');
    const email = login.elements.email.value.trim();
    const pw = login.elements.wachtwoord.value;
    if (!email || !pw) {
      melding.textContent = 'Dit veld is verplicht.';
      melding.className = 'melding fout';
      return;
    }
    let lijst;
    try { lijst = accounts(); }
    catch (err) {
      melding.textContent = 'Onze excuses, er is iets misgegaan. Probeer het later opnieuw.';
      melding.className = 'melding fout';
      return;
    }
    const acc = lijst.find((a) => a.email.toLowerCase() === email.toLowerCase() && a.wachtwoord === hash(pw));
    if (!acc) {
      login.elements.wachtwoord.value = '';
      melding.textContent = 'E-mailadres of wachtwoord is onjuist.';
      melding.className = 'melding fout';
      return;
    }
    melding.textContent = 'Je bent ingelogd als ' + acc.voornaam + ' ' + acc.achternaam + '.';
    melding.className = 'melding ok';
  });

  document.getElementById('herstel').addEventListener('click', () => {
    localStorage.setItem(SLEUTEL, JSON.stringify(standaard()));
    form.reset();
    form.elements.wachtwoord.type = 'password';
    const toonKnop = document.getElementById('toon-wachtwoord');
    toonKnop.textContent = 'Toon';
    toonKnop.setAttribute('aria-pressed', 'false');
    wisFouten(form);
    formulierMelding.textContent = '';
    formulierMelding.className = 'melding';
    toonRegistratie();
  });
})();
