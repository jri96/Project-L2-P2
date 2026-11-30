/* Assistent: patiënten (#256, #455, #482), planning (#437, #464, #491), facturatie (#446, #473), opvolgen (#500) */
route('patienten', ['assistent']); route('patient', ['assistent'], true); route('inschrijven', ['assistent']); route('samenvoegen', ['assistent']);
route('planning', ['assistent']); route('verzetten', ['assistent'], true); route('facturatie', ['assistent']); route('opvolgen', ['assistent']);
NAV.assistent = [['patienten', 'Patiënten'], ['planning', 'Planning'], ['facturatie', 'Facturatie'], ['opvolgen', 'Verlopen facturen']];

/* ----- patiënten ----- */
P.patienten = () => {
  db();
  view(`<h1>Patiënten</h1><p class="sub">Zoek een patiënt om de gegevens te bekijken en bij te werken.</p>
  <div class="actions" style="margin:0 0 18px"><a class="btn" href="#inschrijven">Patiënt inschrijven</a><a class="btn sec" href="#samenvoegen">Dossiers samenvoegen</a></div>
  <div class="card"><label for="q" style="margin-top:0">Zoeken op naam of e-mail</label><input id="q" placeholder="Bijv. de Boer"><div id="pl" style="margin-top:12px"></div></div>`);
  const draw = () => {
    const q = $('#q').value.toLowerCase(); const L = patients().filter(p => (naam(p) + ' ' + p.email).toLowerCase().includes(q));
    $('#pl').innerHTML = L.length ? `<table class="stack"><thead><tr><th>Naam</th><th>Geboortedatum</th><th>E-mail</th><th>Account</th><th></th></tr></thead><tbody>${L.map(p => `<tr><td>${esc(naam(p))}</td><td class="nowrap">${p.geboortedatum ? fmtD(p.geboortedatum) : ''}</td><td>${esc(p.email || '—')}</td><td>${p.pw ? 'Ja' : 'Nee'}</td><td><a class="btn sm sec" href="#patient-${p.id}">Bewerken</a></td></tr>`).join('')}</tbody></table>` : '<p class="muted">Geen patiënten gevonden.</p>';
  };
  $('#q').oninput = draw; draw();
};

P.patient = id => {
  const p = db().users.find(u => u.id === +id && u.rol === 'patient' && !u.verwijderd); if (!p) return view(msg('error', 'Patiënt niet gevonden.'));
  log(`Patiëntgegevens bekeken`, 'bekeken', p.id);
  const plan = S.plannen.filter(x => x.patientId === p.id).sort((a, b) => b.tijd.localeCompare(a.tijd))[0];
  view(`<a href="#patienten" class="small">← Patiënten</a><h1>${esc(naam(p))}</h1><p class="sub">Patiëntgegevens bekijken en bijwerken.</p>
  <form class="card form" id="f" novalidate><div class="fmsg"></div>${pfieldsHtml(p, false)}<div class="actions"><button class="btn">Opslaan</button><a class="btn ghost" href="#patienten">Annuleren</a></div></form>
  ${plan ? `<div class="card form"><h2>Behandelplan</h2><p class="small muted" style="margin-top:0">${esc(plan.titel)} · ${esc(naam(user(plan.tandartsId)))}</p><ol>${plan.stappen.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>` : ''}`);
  const f = $('#f'); f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    const v = validatePatient(f, false, p.id); if (!v.ok) return topMsg(f, 'error', v.dup ? 'Dit e-mailadres is al in gebruik.' : 'Controleer de gemarkeerde velden.');
    guard(() => { Object.assign(p, readPatient(f)); save(); log('Patiëntgegevens gewijzigd', 'gewijzigd', p.id); topMsg(f, 'ok', 'De gegevens zijn opgeslagen.'); }, t => topMsg(f, 'error', t));
  };
};

/* ----- inschrijven (#455) ----- */
P.inschrijven = () => {
  view(`<a href="#patienten" class="small">← Patiënten</a><h1>Patiënt inschrijven</h1><p class="sub">Voor patiënten zonder eigen account, bijvoorbeeld aan de balie of telefonisch.</p>
  <form class="card form" id="f" novalidate><div class="fmsg"></div>${pfieldsHtml({}, false)}<div class="actions"><button class="btn">Opslaan</button></div></form>`);
  const f = $('#f'); f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    const v = validatePatient(f, false, null); if (!v.ok) return topMsg(f, 'error', v.dup ? 'Dit e-mailadres is al in gebruik.' : 'Vul alle verplichte velden in.');
    const o = readPatient(f);
    guard(() => {
      if (patients().some(p => p.voornaam.toLowerCase() === o.voornaam.toLowerCase() && p.achternaam.toLowerCase() === o.achternaam.toLowerCase() && p.geboortedatum === o.geboortedatum)) return topMsg(f, 'error', 'Deze patiënt staat al ingeschreven.');
      const p = { id: nid('u'), rol: 'patient', ...o, pw: null, berichten: false }; S.users.push(p); save(); log('Patiënt ingeschreven', 'gewijzigd', p.id);
      setFlash('ok', 'De patiënt is ingeschreven.'); go('patient-' + p.id);
    }, t => topMsg(f, 'error', t));
  };
};

/* ----- dossiers samenvoegen (#482) ----- */
P.samenvoegen = () => {
  db(); const L = patients().map(p => [p.id, `${naam(p)} · ${p.geboortedatum || '?'} · ${p.email || 'geen e-mail'}`]);
  view(`<a href="#patienten" class="small">← Patiënten</a><h1>Dossiers samenvoegen</h1><p class="sub">Voeg twee dossiers van dezelfde patiënt samen. Afspraken, facturen, dossierregels, behandelplannen en feedback gaan naar het dossier dat blijft.</p>
  <form class="card form" id="f" novalidate><div class="fmsg"></div>
  <label for="a">Dossier dat blijft (deze persoonsgegevens worden bewaard)</label><select id="a" name="a"><option value="">Kies een patiënt</option>${opts(L, 5)}</select>
  <label for="b">Dubbel dossier (wordt opgenomen en daarna verwijderd)</label><select id="b" name="b"><option value="">Kies een patiënt</option>${opts(L, 8)}</select>
  <div id="cmp"></div>
  <div class="actions"><button class="btn">Samenvoegen</button></div></form>`);
  const f = $('#f');
  const cmp = () => {
    const a = user(+f.a.value), b = user(+f.b.value);
    $('#cmp').innerHTML = a && b && a !== b ? `<div class="note small"><b>Controle</b><br>${[['Naam', naam(a), naam(b)], ['Geboortedatum', a.geboortedatum, b.geboortedatum], ['E-mail', a.email || '—', b.email || '—'], ['Telefoon', a.telefoon, b.telefoon]].map(([k, x, y]) => `${k}: ${esc(x)} / ${esc(y)}${x !== y ? ' <b>(verschilt)</b>' : ''}`).join('<br>')}
    ${a.geboortedatum !== b.geboortedatum ? `<div class="msg warn" style="margin:10px 0 0">Deze dossiers lijken van verschillende patiënten te zijn.</div><label class="chk"><input type="checkbox" name="zeker"> Ik weet zeker dat dit dezelfde patiënt is.</label>` : ''}</div>` : '';
  };
  f.a.onchange = cmp; f.b.onchange = cmp; cmp();
  f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    const a = user(+f.a.value), b = user(+f.b.value);
    if (!a) return ferr(f, 'a', 'Dit veld is verplicht.'); if (!b) return ferr(f, 'b', 'Dit veld is verplicht.');
    if (a === b) return topMsg(f, 'error', 'Kies twee verschillende dossiers.');
    if (a.geboortedatum !== b.geboortedatum && !f.zeker?.checked) return topMsg(f, 'warn', 'Deze dossiers lijken van verschillende patiënten te zijn.');
    confirmBox('Dossiers samenvoegen?', `Alle gegevens van "${naam(b)}" worden opgenomen in het dossier van "${naam(a)}". Dit kan niet ongedaan worden gemaakt.`, 'Samenvoegen', () => guard(() => {
      let n = 0; for (const k of ['afspraken', 'facturen', 'dossier', 'plannen', 'feedback', 'meldingen']) for (const x of S[k]) if (x.patientId === b.id) { x.patientId = a.id; n++; }
      for (const k of PFIELDS.map(x => x[0]).concat('email', 'medisch')) if (!a[k] && b[k]) a[k] = b[k];
      S.users = S.users.filter(u => u.id !== b.id); save(); log(`Dossier #${b.id} samengevoegd (${n} items)`, 'gewijzigd', a.id);
      setFlash('ok', `De dossiers zijn samengevoegd: ${n} afspraken, facturen en dossierregels overgezet.`); go('patient-' + a.id);
    }, t => topMsg(f, 'error', t)));
  };
};

/* ----- planning (#437) + herinneringen (#491) ----- */
P.planning = () => {
  db(); const up = S.afspraken.filter(a => a.datum >= today() && ['aangevraagd', 'bevestigd'].includes(a.status)).sort((a, b) => (a.datum + a.tijd).localeCompare(b.datum + b.tijd));
  view(`<h1>Planning</h1><p class="sub">Plan afspraken in. Het systeem blokkeert dubbele boekingen per tandarts.</p>${bookingForm(true)}
  <div class="card"><h2>Komende afspraken</h2><table class="stack"><thead><tr><th>Datum</th><th>Tijd</th><th>Patiënt</th><th>Tandarts</th><th>Status</th><th>Herinnering</th><th></th></tr></thead><tbody>${up.map(a => `<tr><td class="nowrap">${fmtD(a.datum)}</td><td>${a.tijd}</td><td>${esc(naam(user(a.patientId)))}</td><td>${esc(naam(user(a.tandartsId)))}</td><td>${badge(a.status)}</td><td class="small">${a.herinnering ? 'Verstuurd ' + fmtDT(a.herinnering) : a.herinneringOvergeslagen ? 'Overgeslagen (geen e-mail)' : '—'}</td><td><a class="btn sm sec" href="#verzetten-${a.id}">Verzetten</a></td></tr>`).join('')}</tbody></table></div>
  <div class="card"><h2>Herinneringen</h2><p class="small muted" style="margin-top:0">Een geplande taak stuurt elk uur een herinneringsmail naar patiënten met een afspraak binnen 24 uur. Hier kun je de taak handmatig starten.</p><div id="hm"></div><button class="btn sec" id="cron">Geplande taak nu uitvoeren</button></div>`);
  const f = $('#f'); wireSlots(f, () => f.tandarts.value);
  f.onsubmit = e => { e.preventDefault(); submitBooking(f, null, a => { setFlash('ok', `Afspraak ingepland: ${naam(user(a.patientId))}, ${fmtD(a.datum)} om ${a.tijd}.`); go('planning'); }); };
  $('#race').onclick = () => {
    const o = { tandartsId: +f.tandarts.value, soort: f.soort.value || 'Controle', datum: f.datum.value, tijd: f.tijd.value };
    if (!o.tandartsId || !o.datum || !o.tijd) return topMsg(f, 'warn', 'Kies eerst een tandarts, datum en een vrije tijd om de test uit te voeren.');
    guard(() => {
      const pp = patients(); const r1 = book({ ...o, patientId: pp[0]?.id || 0 }), r2 = book({ ...o, patientId: (pp[1] || pp[0])?.id || 0 });
      $('#race-out').innerHTML = `<div class="note small"><b>Gelijktijdige boeking van ${o.tijd}:</b><br>Gebruiker A: ${r1.ok ? 'afspraak opgeslagen.' : esc(r1.msg)}<br>Gebruiker B: ${r2.ok ? 'afspraak opgeslagen.' : esc(r2.msg)}<br><span class="muted">Er staat maar één afspraak in de database. In MySQL dwingt de UNIQUE-sleutel (tandarts_id, datum, tijd) dit af.</span></div>`;
    }, t => topMsg(f, 'error', t));
  };
  $('#cron').onclick = () => guard(() => {
    const now = new Date(), r = { verstuurd: [], geenEmail: [], geannuleerd: 0 };
    for (const a of S.afspraken) {
      const h = (startOf(a) - now) / 36e5; if (h <= 0 || h > 24 || a.herinnering) continue;
      if (a.status === 'geannuleerd') { r.geannuleerd++; continue; }
      if (!['aangevraagd', 'bevestigd'].includes(a.status)) continue;
      const p = user(a.patientId);
      if (!p.email) { if (!a.herinneringOvergeslagen) { a.herinneringOvergeslagen = true; log(`Herinnering overgeslagen: geen e-mailadres (afspraak #${a.id})`, 'bekeken', p.id); } r.geenEmail.push(naam(p)); continue; }
      mail(p.email, 'Herinnering: je afspraak bij SmilePro', `Beste ${p.voornaam},\n\nWe zien je graag ${fmtD(a.datum)} om ${a.tijd} bij ${naam(user(a.tandartsId))} voor: ${a.soort}.\nVerhinderd? Bel ${PRAKTIJK.tel}.\n\n${PRAKTIJK.naam}`);
      a.herinnering = now.toISOString(); r.verstuurd.push(naam(p));
    }
    save(); setFlash('info', `Taak uitgevoerd: ${r.verstuurd.length} herinnering(en) verstuurd${r.verstuurd.length ? ' (' + r.verstuurd.join(', ') + ')' : ''}; ${r.geenEmail.length} overgeslagen zonder e-mailadres${r.geenEmail.length ? ' (' + r.geenEmail.join(', ') + ')' : ''}; ${r.geannuleerd} geannuleerde afspraak/afspraken genegeerd.`); P.planning();
  }, t => $('#hm').innerHTML = msg('error', t));
};

/* ----- verzetten (#464) ----- */
P.verzetten = id => {
  const a = db().afspraken.find(a => a.id === +id); if (!a) return view(msg('error', 'Afspraak niet gevonden.'));
  const head = `<a href="#planning" class="small">← Planning</a><h1>Afspraak verzetten</h1><p class="sub">${esc(naam(user(a.patientId)))} · ${esc(a.soort)} bij ${esc(naam(user(a.tandartsId)))} · nu ${fmtD(a.datum)} om ${a.tijd}</p>`;
  if (startOf(a) < new Date()) return view(head + msg('error', 'Een afspraak in het verleden kan niet worden verzet.'));
  if (a.status === 'geannuleerd' || a.status === 'afgerond') return view(head + msg('error', 'Deze afspraak is ' + a.status + ' en kan niet meer worden verzet.'));
  view(head + `<form class="card form" id="f" novalidate><div class="fmsg"></div>${slotFields()}<div class="actions"><button class="btn">Verzetten</button><a class="btn ghost" href="#planning">Annuleren</a></div></form>`);
  const f = $('#f'); wireSlots(f, () => a.tandartsId, a.id);
  f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    if (!f.datum.value) return ferr(f, 'datum', 'Dit veld is verplicht.'); if (!f.tijd.value) return ferr(f, 'tijd', 'Dit veld is verplicht.');
    guard(() => {
      const c = checkSlot({ tandartsId: a.tandartsId, datum: f.datum.value, tijd: f.tijd.value }, a.id);
      if (!c.ok) { ferr(f, c.field, c.msg); return topMsg(f, 'error', c.msg); }
      a.datum = f.datum.value; a.tijd = f.tijd.value; delete a.herinnering; save(); setFlash('ok', 'De afspraak is verzet.'); go('planning');
    }, t => topMsg(f, 'error', t));
  };
};

/* ----- facturatie (#446) + factuur mailen (#473) ----- */
function factuurTekst(f) {
  const p = user(f.patientId);
  return `${PRAKTIJK.naam}\n${PRAKTIJK.adres}\n\nFACTUUR ${f.nummer}\nDatum: ${fmtD(f.datum)}\nAan: ${naam(p)}, ${p.adres || ''} ${p.postcode || ''} ${p.woonplaats || ''}\n\n` +
    f.regels.map(r => `${r.o.padEnd(34)} ${euro(r.p)}`).join('\n') + `\n${'Totaal'.padEnd(34)} ${euro(f.totaal)}\n\nGraag binnen ${BETAALTERMIJN} dagen betalen.`;
}
P.facturatie = () => {
  db(); const L = S.afspraken.filter(a => a.status === 'afgerond').sort((a, b) => b.datum.localeCompare(a.datum));
  view(`<h1>Facturatie</h1><p class="sub">Vul de behandelingen van afgeronde afspraken in, genereer de factuur en mail hem naar de patiënt.</p><div id="fm"></div>
  ${L.map(a => {
    const f = S.facturen.find(f => f.afspraakId === a.id); const tot = a.behandelingen.reduce((s, b) => s + b.p, 0);
    return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>${esc(naam(user(a.patientId)))} · ${esc(a.soort)}</h3><span>${f ? `Factuur <b>${esc(f.nummer)}</b> ${badge(f.status)}` : '<span class="muted small">Nog niet gefactureerd</span>'}</span></div>
   <p class="muted small" style="margin:0 0 10px">${fmtD(a.datum)} om ${a.tijd} · ${esc(naam(user(a.tandartsId)))}${f?.gemaild ? ' · gemaild op ' + fmtDT(f.gemaild) : ''}</p>
   ${a.behandelingen.length ? `<table><tbody>${a.behandelingen.map((b, i) => `<tr><td>${esc(b.o)}</td><td class="num">${euro(b.p)}</td><td class="num">${f ? '' : `<button class="btn sm ghost" data-del="${a.id}:${i}">Verwijder</button>`}</td></tr>`).join('')}<tr><td><b>Totaal</b></td><td class="num"><b>${euro(tot)}</b></td><td></td></tr></tbody></table>` : '<p class="muted small">Nog geen behandelingen ingevuld.</p>'}
   <div class="actions">${f ? '' : `<select data-sel="${a.id}" aria-label="Behandeling" style="max-width:300px">${opts(TARIEVEN.map(([o, p], i) => [i, o + ' – ' + euro(p)]))}</select><button class="btn sm sec" data-add="${a.id}">Behandeling toevoegen</button>`}<button class="btn sm" data-gen="${a.id}">Factuur genereren</button>${f ? `<button class="btn sm sec" data-mail="${f.id}">Factuur mailen</button>` : ''}</div></div>`;
  }).join('')}`);
  const fm = t => { $('#fm').innerHTML = t; window.scrollTo(0, 0); };
  const run = fn => guard(fn, t => fm(msg('error', t)));
  $$('[data-add]').forEach(b => b.onclick = () => run(() => { const a = S.afspraken.find(a => a.id === +b.dataset.add); const [o, p] = TARIEVEN[+$(`[data-sel="${a.id}"]`).value]; a.behandelingen.push({ o, p }); save(); P.facturatie(); }));
  $$('[data-del]').forEach(b => b.onclick = () => run(() => { const [aid, i] = b.dataset.del.split(':').map(Number); S.afspraken.find(a => a.id === aid).behandelingen.splice(i, 1); save(); P.facturatie(); }));
  $$('[data-gen]').forEach(b => b.onclick = () => run(() => {
    const a = S.afspraken.find(a => a.id === +b.dataset.gen);
    if (S.facturen.some(f => f.afspraakId === a.id)) return fm(msg('error', 'Voor deze afspraak is al een factuur gemaakt.'));
    if (!a.behandelingen.length) return fm(msg('error', 'Voeg minimaal één behandeling toe.'));
    const nr = 'F' + new Date().getFullYear() + '-' + String(S.factuurSeq++).padStart(4, '0');
    S.facturen.push({ id: nid('f'), nummer: nr, afspraakId: a.id, patientId: a.patientId, datum: today(), regels: a.behandelingen.map(b => ({ ...b })), totaal: Math.round(a.behandelingen.reduce((s, b) => s + b.p, 0) * 100) / 100, status: 'open', herinneringen: [] });
    save(); log(`Factuur ${nr} gegenereerd`, 'gewijzigd', a.patientId); setFlash('ok', `Factuur ${nr} is aangemaakt met status open.`); P.facturatie();
  }));
  $$('[data-mail]').forEach(b => b.onclick = () => run(() => {
    const f = S.facturen.find(f => f.id === +b.dataset.mail), p = user(f.patientId);
    if (!p.email) return fm(msg('error', 'Deze patiënt heeft geen e-mailadres.'));
    if (S.sim.mail) return fm(msg('error', 'De e-mail kon niet worden verstuurd. Probeer het later opnieuw.'));
    mail(p.email, `Factuur ${f.nummer} van SmilePro`, `Beste ${p.voornaam},\n\nIn de bijlage vind je factuur ${f.nummer} van ${euro(f.totaal)}. Je kunt hem ook online betalen via Mijn facturen.\n\n${PRAKTIJK.naam}`, { naam: `${f.nummer}.pdf`, tekst: factuurTekst(f) });
    f.gemaild = new Date().toISOString(); save(); setFlash('ok', 'De factuur is verstuurd.'); P.facturatie();
  }));
};

/* ----- facturen opvolgen (#500) ----- */
P.opvolgen = () => {
  let L; try { db(); L = S.facturen.filter(verlopen).sort((a, b) => a.datum.localeCompare(b.datum)); } catch (x) { return view(`<h1>Verlopen facturen</h1>${msg('error', DBMSG)}`); }
  view(`<h1>Verlopen facturen</h1><p class="sub">Openstaande facturen waarvan de betaaltermijn van ${BETAALTERMIJN} dagen verlopen is.</p><div id="om"></div>
  <div class="card">${L.length ? `<table class="stack"><thead><tr><th>Factuur</th><th>Patiënt</th><th>Vervaldatum</th><th class="num">Bedrag</th><th>Laatste herinnering</th><th></th></tr></thead><tbody>${L.map(f => `<tr><td>${esc(f.nummer)}</td><td>${esc(naam(user(f.patientId)))}</td><td class="nowrap">${fmtD(addDays(BETAALTERMIJN, f.datum))}</td><td class="num">${euro(f.totaal)}</td><td>${f.herinneringen.length ? fmtD(f.herinneringen.at(-1)) + ` (${f.herinneringen.length}×)` : '—'}</td><td><button class="btn sm sec" data-h="${f.id}">Herinnering sturen</button></td></tr>`).join('')}</tbody></table>` : msg('info', 'Er zijn geen verlopen facturen.')}</div>`);
  $$('[data-h]').forEach(b => b.onclick = () => guard(() => {
    const f = S.facturen.find(f => f.id === +b.dataset.h), p = user(f.patientId);
    if (f.herinneringen.includes(today())) return $('#om').innerHTML = msg('warn', 'Er is vandaag al een herinnering verstuurd.');
    if (!p.email) return $('#om').innerHTML = msg('error', 'Deze patiënt heeft geen e-mailadres. Stuur de herinnering per post.');
    if (S.sim.mail) return $('#om').innerHTML = msg('error', 'De e-mail kon niet worden verstuurd. Probeer het later opnieuw.');
    mail(p.email, `Betalingsherinnering factuur ${f.nummer}`, `Beste ${p.voornaam},\n\nWe hebben de betaling van factuur ${f.nummer} (${euro(f.totaal)}) nog niet ontvangen. Wil je deze zo snel mogelijk betalen via Mijn facturen?\n\n${PRAKTIJK.naam}`);
    f.herinneringen.push(today()); save(); setFlash('ok', `Betalingsherinnering verstuurd naar ${naam(p)}.`); P.opvolgen();
  }, t => $('#om').innerHTML = msg('error', t)));
};
