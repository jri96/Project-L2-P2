/* Publieke pagina's: home, inloggen (US #245), registreren (#234, #392), privacyverklaring, nieuws (#536) */
route('home'); route('inloggen'); route('registreren'); route('privacy'); route('nieuws');

P.home = () => {
  view(`<section class="hero"><div><h1>Tandartspraktijk SmilePro</h1><p>Maak online een afspraak, bekijk en betaal je facturen en houd je gegevens actueel. Medewerkers plannen, behandelen en factureren vanuit één omgeving.</p>
<div class="actions"><a class="btn" href="#inloggen">Inloggen</a><a class="btn sec" href="#registreren">Account aanmaken</a></div></div>
<svg viewBox="0 0 320 220" role="img" aria-label="Afsprakenkaart met tand"><rect x="40" y="30" width="230" height="170" rx="18" fill="#0f4d72"/><rect x="30" y="20" width="230" height="170" rx="18" fill="#fff"/><rect x="30" y="20" width="230" height="44" rx="18" fill="#7fe0c4"/><rect x="30" y="46" width="230" height="18" fill="#7fe0c4"/>
<g fill="#dce5ec">${[0, 1, 2, 3, 4].map(c => [0, 1, 2].map(r => `<rect x="${50 + c * 42}" y="${80 + r * 34}" width="32" height="24" rx="6"/>`).join('')).join('')}</g><rect x="134" y="114" width="32" height="24" rx="6" fill="#e8604c"/>
<path d="M210 120c8 0 13 5 21 5s13-5 21-5c11 0 16 11 13 24-3 11-5 19-8 32-1 8-8 11-11 3l-5-19c-1-5-9-5-10 0l-5 19c-3 8-10 5-11-3-3-13-5-21-8-32-3-13 2-24 13-24z" fill="#fff" stroke="#0b5d8c" stroke-width="4"/></svg></section>
<div class="grid">${[['Voor patiënten', 'Registreren, afspraken maken en in je agenda zetten, facturen online betalen, feedback geven.'], ['Voor tandartsen', 'Beschikbaarheid en afwezigheid, verzoeken accepteren, dossier en behandelplan, tips en nieuws.'], ['Voor assistenten', 'Patiënten inschrijven en beheren, plannen en verzetten, factureren, herinneringen en opvolging.'], ['Voor de praktijkmanager', 'Dashboard, omzet, behandelingen en scores, toegangslog en het recht op vergetelheid (AVG).']].map(([t, d]) => `<div class="card"><h3>${t}</h3><p class="muted small" style="margin:0">${d}</p></div>`).join('')}</div>
<div class="card"><h2>Demo-accounts</h2><p class="muted small">Wachtwoord voor alle accounts: <b>Welkom123!</b> – of log snel in via het Testpaneel rechtsonder.</p>
<table class="stack"><thead><tr><th>Rol</th><th>E-mailadres</th><th>Naam</th></tr></thead><tbody>${[1, 2, 3, 4, 5, 6].map(user).filter(Boolean).map(u => `<tr><td>${ROLNAAM[u.rol]}</td><td>${esc(u.email)}</td><td>${esc(naam(u))}</td></tr>`).join('')}</tbody></table></div>`);
};

P.inloggen = () => {
  view(`<h1>Inloggen</h1><p class="sub">Voor patiënten en medewerkers van SmilePro.</p>
<form class="card form" id="f" novalidate><div class="fmsg"></div>
<label for="e">E-mailadres</label><input id="e" name="email" type="email" autocomplete="username">
<label for="w">Wachtwoord</label><input id="w" name="pw" type="password" autocomplete="current-password">
<div class="actions"><button class="btn">Inloggen</button><a class="btn ghost" href="#registreren">Nog geen account?</a></div></form>`);
  const f = $('#f'); if (P._prefill) { f.email.value = P._prefill; P._prefill = null; }
  f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    guard(() => {
      const u = S.users.find(u => !u.verwijderd && u.email && u.email.toLowerCase() === f.email.value.trim().toLowerCase() && u.pw === hash(f.pw.value));
      if (!u) { f.pw.value = ''; return topMsg(f, 'error', 'E-mailadres of wachtwoord is onjuist.'); }
      S.session = u.id; log('Ingelogd', 'ingelogd', null, u);
      const t = P._after; P._after = null; go(t && mag(t, u) ? t : homeOf(u));
    }, t => topMsg(f, 'error', t));
  };
};

P.registreren = () => {
  view(`<h1>Account aanmaken</h1><p class="sub">Registreer je als nieuwe patiënt bij SmilePro.</p>
<form class="card form" id="f" novalidate><div class="fmsg"></div>${pfieldsHtml()}
<label for="i-pw">Wachtwoord <span class="opt">(minimaal 8 tekens)</span></label><input id="i-pw" name="pw" type="password" autocomplete="new-password">
<label class="chk"><input type="checkbox" name="privacy"> <span>Ik heb de <a href="#privacy" target="_blank">privacyverklaring (${PRIVACY_VERSIE})</a> gelezen en geef SmilePro toestemming mijn (medische) gegevens te verwerken.</span></label>
<label class="chk"><input type="checkbox" name="berichten"> <span>Ik ontvang graag berichten over nieuwe behandelingen. <span class="opt">(optioneel)</span></span></label>
<div class="actions"><button class="btn">Registreren</button></div></form>`);
  const f = $('#f');
  f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    const v = validatePatient(f, true, null); let ok = v.ok;
    if (!f.pw.value) { ferr(f, 'pw', 'Dit veld is verplicht.'); ok = false; }
    else if (f.pw.value.length < 8) { ferr(f, 'pw', 'Het wachtwoord moet minimaal 8 tekens hebben.'); ok = false; }
    if (!f.privacy.checked) { ferr(f, 'privacy', 'Je moet akkoord gaan met de privacyverklaring om verder te gaan.'); if (ok) return topMsg(f, 'error', 'Je moet akkoord gaan met de privacyverklaring om verder te gaan.'); ok = false; }
    if (v.dup) return topMsg(f, 'error', 'Dit e-mailadres is al in gebruik.');
    if (!ok) return;
    guard(() => {
      const u = { id: nid('u'), rol: 'patient', ...readPatient(f), pw: hash(f.pw.value), toestemming: { datum: new Date().toISOString(), versie: PRIVACY_VERSIE }, berichten: f.berichten.checked };
      S.users.push(u); save();
      view(`<div class="card form">${msg('ok', 'Je account is aangemaakt.')}<p>Welkom bij SmilePro, ${esc(u.voornaam)}. Je toestemming is vastgelegd op ${fmtDT(u.toestemming.datum)} (privacyverklaring ${PRIVACY_VERSIE}). Je kunt nu inloggen met je e-mailadres en wachtwoord.</p><button class="btn" id="li">Naar inloggen</button></div>`);
      $('#li').onclick = () => { P._prefill = u.email; go('inloggen'); };
    }, t => topMsg(f, 'error', t));
  };
};

P.privacy = () => view(`<h1>Privacyverklaring</h1><p class="sub">Versie ${PRIVACY_VERSIE}</p><div class="card" style="max-width:720px">
<p style="margin-top:0">${PRAKTIJK.naam} verwerkt je persoonsgegevens en medische gegevens om je als patiënt te kunnen behandelen, afspraken te plannen en te factureren. Dit doen we volgens de Algemene verordening gegevensbescherming (AVG).</p>
<h3>Welke gegevens</h3><p>Naam, geboortedatum, adres, contactgegevens, medische gegevens, afspraken, behandelingen en facturen.</p>
<h3>Wie heeft toegang</h3><p>Alleen medewerkers die het nodig hebben voor hun werk. Elke keer dat iemand je gegevens bekijkt of wijzigt, wordt dat vastgelegd in een toegangslog.</p>
<h3>Je rechten</h3><p>Je kunt je toestemming intrekken via je profiel, je gegevens inzien en laten aanpassen, en vragen om je gegevens te verwijderen (recht op vergetelheid). Neem hiervoor contact op via ${PRAKTIJK.tel}.</p></div>`);

P.nieuws = () => {
  let L; try { db(); L = [...S.nieuws].sort((a, b) => b.tijd.localeCompare(a.tijd)); } catch (x) { return view(`<h1>Tips en nieuws</h1>${msg('error', DBLOAD)}`); }
  const u = me(); const M = u?.rol === 'patient' ? S.meldingen.filter(m => m.patientId === u.id).sort((a, b) => b.tijd.localeCompare(a.tijd)) : [];
  view(`<h1>Tips en nieuws</h1><p class="sub">Van de tandartsen van SmilePro.</p>
  ${M.length ? `<div class="card"><h2>Berichten voor jou</h2>${M.map(m => `<div class="news"><div class="small muted">${fmtDT(m.tijd)} · Nieuwe behandeling</div><h3>${esc(m.titel)}</h3><p style="margin:0">${esc(m.tekst)}</p></div>`).join('')}</div>` : ''}
  <div class="card">${L.length ? L.map(n => `<article class="news"><div class="small muted">${fmtDT(n.tijd)} · ${esc(naam(user(n.tandartsId)))}</div><h3>${esc(n.titel)}</h3><p style="margin:0;white-space:pre-line">${esc(n.tekst)}</p></article>`).join('') : msg('info', 'Er zijn nog geen tips of nieuwsberichten.')}</div>`);
};
