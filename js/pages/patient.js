/* Patiënt: afspraken (#267, #419), feedback (#401), facturen (#383, #428), profiel (#410, #392) */
route('afspraken', ['patient']); route('afspraak-maken', ['patient']); route('afspraak', ['patient'], true);
route('feedback', ['patient'], true); route('facturen', ['patient']); route('factuur', ['patient'], true); route('profiel', ['patient']);
NAV.patient = [['afspraken', 'Mijn afspraken'], ['afspraak-maken', 'Afspraak maken'], ['facturen', 'Facturen'], ['nieuws', 'Nieuws'], ['profiel', 'Profiel']];

/* ----- afspraakformulier (ook gebruikt door de assistent) ----- */
function bookingForm(withPatient) {
  return `<form class="card form" id="f" novalidate><div class="fmsg"></div>
  ${withPatient ? `<label for="p">Patiënt</label><select id="p" name="patient"><option value="">Kies een patiënt</option>${opts(patients().map(p => [p.id, naam(p) + (p.geboortedatum ? ' (' + p.geboortedatum.slice(0, 4) + ')' : '')]))}</select>` : ''}
  <label for="t">Tandarts</label><select id="t" name="tandarts"><option value="">Kies een tandarts</option>${opts(dentists().map(d => [d.id, naam(d)]))}</select>
  <label for="s">Soort afspraak</label><select id="s" name="soort"><option value="">Kies een soort</option>${opts(SOORTEN.map(s => [s, s]))}</select>
  ${slotFields()}
  <div class="actions"><button class="btn">${withPatient ? 'Afspraak inplannen' : 'Afspraak maken'}</button>${withPatient ? '<button type="button" class="btn ghost" id="race">Test: twee gebruikers tegelijk</button>' : ''}</div><div id="race-out"></div></form>`;
}
const slotFields = () => `<div class="row2"><div><label for="d">Datum</label><input id="d" name="datum" type="date" min="${today()}"></div><div><label for="ti">Tijd</label><select id="ti" name="tijd"><option value="">Kies eerst tandarts en datum</option></select></div></div><p class="muted small" id="hint" style="margin:8px 0 0"></p>`;
function wireSlots(f, getTid, exceptId) {
  const upd = () => {
    const tid = +getTid(), d = f.datum.value;
    if (!tid || !d) { f.tijd.innerHTML = '<option value="">Kies eerst tandarts en datum</option>'; $('#hint').textContent = ''; return; }
    const sl = slotsFor(tid, d);
    f.tijd.innerHTML = sl.length ? '<option value="">Kies een tijd</option>' + sl.map(t => `<option value="${t}">${t}${isTaken(tid, d, t, exceptId) ? ' – bezet' : ''}</option>`).join('') : '<option value="">Geen beschikbaarheid op deze dag</option>';
    $('#hint').textContent = afwezig(tid, d) ? 'De tandarts is afwezig op deze dag.' : sl.length ? `${sl.filter(t => !isTaken(tid, d, t, exceptId)).length} van ${sl.length} tijdsloten vrij op ${fmtD(d)}.` : '';
  };
  if (f.tandarts) f.tandarts.onchange = upd; f.datum.onchange = upd; f.datum.oninput = upd; upd();
}
function submitBooking(f, patientId, onOk) {
  clearErrs(f); let ok = true;
  for (const n of ['tandarts', 'soort', 'datum', 'tijd', ...(f.patient ? ['patient'] : [])]) if (!f[n].value) { ferr(f, n, 'Dit veld is verplicht.'); ok = false; }
  if (f.datum.value && f.datum.value < today()) { clearErrs(f); ferr(f, 'datum', 'Kies een datum vanaf vandaag.'); return topMsg(f, 'error', 'Kies een datum vanaf vandaag.'); }
  if (!ok) return;
  guard(() => {
    const r = book({ patientId: patientId ?? +f.patient.value, tandartsId: +f.tandarts.value, soort: f.soort.value, datum: f.datum.value, tijd: f.tijd.value });
    if (!r.ok) { ferr(f, r.field, r.msg); return topMsg(f, 'error', r.msg); }
    onOk(r.a);
  }, t => topMsg(f, 'error', t));
}

/* ----- mijn afspraken ----- */
P.afspraken = () => {
  db(); const u = me(); const L = S.afspraken.filter(a => a.patientId === u.id).sort((a, b) => (b.datum + b.tijd).localeCompare(a.datum + a.tijd));
  const up = L.filter(a => a.datum >= today() && a.status !== 'afgerond').reverse(), past = L.filter(a => !up.includes(a));
  const plan = S.plannen.filter(p => p.patientId === u.id).sort((a, b) => b.tijd.localeCompare(a.tijd))[0];
  const tbl = (rows, cur) => rows.length ? `<table class="stack"><thead><tr><th>Datum</th><th>Tijd</th><th>Tandarts</th><th>Soort</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(a => `<tr><td class="nowrap">${fmtD(a.datum)}</td><td>${a.tijd}</td><td>${esc(naam(user(a.tandartsId)))}</td><td>${esc(a.soort)}</td><td>${badge(a.status)}</td><td><div class="actions" style="margin:0"><a class="btn sm ghost" href="#afspraak-${a.id}">Details</a>${!cur && a.status === 'afgerond' && !S.feedback.some(f => f.afspraakId === a.id) ? `<a class="btn sm sec" href="#feedback-${a.id}">Feedback geven</a>` : ''}</div></td></tr>`).join('')}</tbody></table>` : '<p class="muted">Geen afspraken.</p>';
  view(`<h1>Mijn afspraken</h1><p class="sub">Hallo ${esc(u.voornaam)}, hier zie je al je afspraken.</p><div class="actions" style="margin:0 0 18px"><a class="btn" href="#afspraak-maken">Nieuwe afspraak maken</a></div>
  <div class="card"><h2>Komende afspraken</h2>${tbl(up, true)}</div>
  ${plan ? `<div class="card"><h2>Mijn behandelplan</h2><p class="small muted" style="margin-top:0">${esc(plan.titel)} · opgesteld door ${esc(naam(user(plan.tandartsId)))} op ${fmtDT(plan.tijd)}</p><ol>${plan.stappen.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>` : ''}
  <div class="card"><h2>Eerdere en geannuleerde afspraken</h2>${tbl(past, false)}</div>`);
};

P['afspraak-maken'] = () => {
  view(`<h1>Afspraak maken</h1><p class="sub">Kies een tandarts, de soort afspraak en een vrij moment. De tandarts accepteert je aanvraag.</p>${bookingForm(false)}`);
  const f = $('#f'); wireSlots(f, () => f.tandarts.value);
  f.onsubmit = e => { e.preventDefault(); submitBooking(f, me().id, () => { setFlash('ok', 'Je afspraak is aangevraagd.'); go('afspraken'); }); };
};

/* ----- details + agenda-koppeling (#419) ----- */
function ics(a) {
  const t = user(a.tandartsId), st = startOf(a), en = new Date(st.getTime() + 30 * 6e4);
  const f = d => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SmilePro//Afspraken//NL', 'BEGIN:VEVENT', `UID:afspraak-${a.id}@smilepro.nl`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(st)}`, `DTEND:${f(en)}`,
    `SUMMARY:${a.soort} bij ${naam(t)}`, `LOCATION:${PRAKTIJK.naam}\\, ${PRAKTIJK.adres.replace(/,/g, '\\,')}`, `DESCRIPTION:Tandarts: ${naam(t)}. Afmelden kan tot 24 uur van tevoren.`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
P.afspraak = id => {
  const a = db().afspraken.find(a => a.id === +id);
  if (!a || a.patientId !== me().id) return view(`<h1>Afspraak</h1>${msg('error', NOACCESS)}`);
  view(`<a href="#afspraken" class="small">← Mijn afspraken</a><h1>${esc(a.soort)}</h1><p class="sub">${fmtD(a.datum)} om ${a.tijd} · ${badge(a.status)}</p><div id="am"></div>
  <div class="card form"><p style="margin-top:0"><b>Tandarts:</b> ${esc(naam(user(a.tandartsId)))}<br><b>Locatie:</b> ${PRAKTIJK.naam}, ${PRAKTIJK.adres}</p>
  ${a.status === 'geannuleerd' ? msg('warn', 'Deze afspraak is geannuleerd.') : a.status === 'bevestigd' ? '<button class="btn" id="ics">Toevoegen aan agenda</button>' : a.status === 'aangevraagd' ? '<p class="muted small">Je kunt de afspraak aan je agenda toevoegen zodra de tandarts hem heeft bevestigd.</p>' : ''}</div>`);
  const b = $('#ics'); if (b) b.onclick = () => guard(() => { download(`smilepro-afspraak-${a.datum}.ics`, 'text/calendar', ics(a)); $('#am').innerHTML = msg('ok', 'Het agendabestand (.ics) is gedownload.'); }, t => $('#am').innerHTML = msg('error', t));
};

/* ----- feedback (#401) ----- */
P.feedback = id => {
  const a = db().afspraken.find(a => a.id === +id);
  if (!a || a.patientId !== me().id) return view(`<h1>Feedback</h1>${msg('error', NOACCESS)}`);
  if (a.status !== 'afgerond') return view(`<h1>Feedback</h1>${msg('warn', 'Je kunt pas feedback geven als de afspraak is afgerond.')}`);
  if (S.feedback.some(f => f.afspraakId === a.id)) return view(`<a href="#afspraken" class="small">← Mijn afspraken</a><h1>Feedback</h1>${msg('info', 'Je hebt voor deze afspraak al feedback gegeven.')}`);
  view(`<a href="#afspraken" class="small">← Mijn afspraken</a><h1>Hoe was je behandeling?</h1><p class="sub">${esc(a.soort)} bij ${esc(naam(user(a.tandartsId)))} op ${fmtD(a.datum)}</p>
  <form class="card form" id="f" novalidate><div class="fmsg"></div><label style="margin-top:0">Score (1 = slecht, 5 = uitstekend)</label>
  <div class="stars">${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="score" value="${n}"><span>${n}</span></label>`).join('')}</div>
  <label for="op">Opmerking <span class="opt">(optioneel)</span></label><textarea id="op" name="opmerking"></textarea>
  <div class="actions"><button class="btn">Versturen</button></div></form>`);
  const f = $('#f'); f.onsubmit = e => {
    e.preventDefault(); clearErrs(f); const sc = +(f.score.value || 0);
    if (!sc) { ferr(f, 'score', 'Kies een score van 1 tot 5.'); return topMsg(f, 'error', 'Kies een score van 1 tot 5.'); }
    guard(() => { S.feedback.push({ id: nid('fb'), afspraakId: a.id, patientId: a.patientId, tandartsId: a.tandartsId, score: sc, opmerking: f.opmerking.value.trim(), tijd: new Date().toISOString() }); save(); setFlash('ok', 'Bedankt voor je feedback!'); go('afspraken'); }, t => topMsg(f, 'error', t));
  };
};

/* ----- facturen (#383) en online betalen (#428) ----- */
P.facturen = () => {
  try { db(); } catch (x) { return view(`<h1>Mijn facturen</h1>${msg('error', DBMSG)}`); }
  const L = S.facturen.filter(f => f.patientId === me().id).sort((a, b) => b.datum.localeCompare(a.datum));
  view(`<h1>Mijn facturen</h1><p class="sub">Overzicht van je behandelingen en wat er nog openstaat.</p><div class="card">${L.length ? `<table class="stack"><thead><tr><th>Datum</th><th>Behandeling</th><th class="num">Bedrag</th><th>Status</th><th></th></tr></thead><tbody>${L.map(f => `<tr><td class="nowrap">${fmtD(f.datum)}</td><td>${esc(f.regels.map(r => r.o).join(', '))}</td><td class="num">${euro(f.totaal)}</td><td>${badge(f.status)}</td><td><a class="btn sm ${f.status === 'open' ? '' : 'ghost'}" href="#factuur-${f.id}">${f.status === 'open' ? 'Bekijken en betalen' : 'Bekijken'}</a></td></tr>`).join('')}</tbody></table>
  <p class="small" style="margin-top:14px">Nog te betalen: <b>${euro(L.filter(f => f.status === 'open').reduce((s, f) => s + f.totaal, 0))}</b></p>` : msg('info', 'Je hebt nog geen facturen.')}</div>`);
};
P.factuur = id => {
  try { db(); } catch (x) { return view(`<h1>Factuur</h1>${msg('error', DBMSG)}`); }
  const f = S.facturen.find(f => f.id === +id);
  if (!f || f.patientId !== me().id) { log(`Factuur #${id} openen geweigerd`, 'geweigerd'); return view(`<h1>Factuur</h1>${msg('error', 'Je hebt geen toegang tot deze factuur.')}<a class="btn ghost" href="#facturen">Terug naar mijn facturen</a>`); }
  const a = S.afspraken.find(a => a.id === f.afspraakId);
  view(`<a href="#facturen" class="small">← Mijn facturen</a><h1>Factuur ${esc(f.nummer)}</h1><p class="sub">${fmtD(f.datum)} · ${badge(f.status)}${f.status === 'open' ? ` · te betalen vóór ${fmtD(addDays(BETAALTERMIJN, f.datum))}` : ''}</p><div id="pm"></div>
  <div class="card"><p style="margin-top:0"><b>${esc(naam(me()))}</b><br>Behandeling op ${fmtD(a.datum)} bij ${esc(naam(user(a.tandartsId)))}</p>
  <table><thead><tr><th>Omschrijving</th><th class="num">Bedrag</th></tr></thead><tbody>${f.regels.map(r => `<tr><td>${esc(r.o)}</td><td class="num">${euro(r.p)}</td></tr>`).join('')}<tr><td><b>Totaal</b></td><td class="num"><b>${euro(f.totaal)}</b></td></tr></tbody></table>
  ${f.status === 'open' ? `<div class="actions"><button class="btn" id="pay">Betalen ${euro(f.totaal)}</button></div>` : ''}</div>`);
  const b = $('#pay'); if (!b) return;
  b.onclick = () => {
    $('#modal-root').innerHTML = `<div class="modal"><div class="card" role="dialog" aria-modal="true"><p class="small muted" style="margin:0">Betaalprovider · testomgeving</p><h2>${euro(f.totaal)} aan ${PRAKTIJK.naam}</h2><p class="small">Factuur ${esc(f.nummer)}. In productie word je hier doorgestuurd naar de betaalprovider; in deze demo kies je zelf de uitkomst.</p>
    <div class="actions"><button class="btn" data-r="ok">Betaling afronden</button><button class="btn ghost" data-r="fail">Betaling laten mislukken</button><button class="btn ghost" data-r="cancel">Annuleren</button></div></div></div>`;
    $$('[data-r]').forEach(x => x.onclick = () => {
      $('#modal-root').innerHTML = ''; const r = x.dataset.r;
      if (r !== 'ok') { $('#pm').innerHTML = msg('error', 'Je betaling is niet gelukt. Probeer het opnieuw.'); return; }
      guard(() => { f.status = 'betaald'; f.betaaldOp = new Date().toISOString(); save(); setFlash('ok', 'Je betaling is gelukt.'); P.factuur(id); }, t => $('#pm').innerHTML = msg('error', t));
    });
  };
};

/* ----- profiel (#410) + AVG-toestemming intrekken (#392) ----- */
P.profiel = () => {
  const u = me(); db();
  view(`<h1>Mijn profiel</h1><p class="sub">Houd je contactgegevens actueel, zodat de praktijk je altijd kan bereiken.</p>
  <form class="card form" id="f" novalidate><div class="fmsg"></div>
  <p style="margin-top:0"><b>${esc(naam(u))}</b><br><span class="muted small">Geboren ${u.geboortedatum ? fmtD(u.geboortedatum) : '–'}</span></p>
  <div class="row2"><div><label for="tel">Telefoonnummer</label><input id="tel" name="telefoon" type="tel" value="${esc(u.telefoon || '')}"></div><div><label for="i-email">E-mailadres</label><input id="i-email" name="email" type="email" value="${esc(u.email || '')}"></div>
  <div><label for="adr">Straat en huisnummer</label><input id="adr" name="adres" value="${esc(u.adres || '')}"></div><div><label for="pc">Postcode</label><input id="pc" name="postcode" value="${esc(u.postcode || '')}"></div><div><label for="wp">Woonplaats</label><input id="wp" name="woonplaats" value="${esc(u.woonplaats || '')}"></div></div>
  <div class="actions"><button class="btn">Opslaan</button></div></form>
  <form class="card form" id="g" novalidate><div class="fmsg"></div><h2>Privacy en berichten</h2>
  <p class="small">${u.toestemming ? `Toestemming gegeven op ${fmtDT(u.toestemming.datum)} voor privacyverklaring ${esc(u.toestemming.versie)}.` : `Je hebt geen toestemming gegeven${u.toestemmingIngetrokken ? ' (ingetrokken op ' + fmtDT(u.toestemmingIngetrokken) + ')' : ''}. Zonder toestemming kunnen we je niet online helpen.`}</p>
  <label class="chk"><input type="checkbox" name="toestemming"${u.toestemming ? ' checked' : ''}> <span>Ik geef toestemming voor het verwerken van mijn gegevens volgens de <a href="#privacy">privacyverklaring</a>.</span></label>
  <label class="chk"><input type="checkbox" name="berichten"${u.berichten ? ' checked' : ''}> <span>Ik ontvang graag berichten over nieuwe behandelingen.</span></label>
  <div class="actions"><button class="btn sec">Voorkeuren opslaan</button></div></form>`);
  const f = $('#f'); f.onsubmit = e => {
    e.preventDefault(); clearErrs(f); let ok = true;
    for (const n of ['telefoon', 'adres', 'postcode', 'woonplaats', 'email']) if (!f[n].value.trim()) { ferr(f, n, 'Dit veld is verplicht.'); ok = false; }
    const em = f.email.value.trim();
    if (em && !emailOk(em)) { ferr(f, 'email', 'Vul een geldig e-mailadres in.'); return topMsg(f, 'error', 'Vul een geldig e-mailadres in.'); }
    if (em && S.users.some(x => x.id !== u.id && x.email && x.email.toLowerCase() === em.toLowerCase())) { ferr(f, 'email', 'Dit e-mailadres is al in gebruik.'); return topMsg(f, 'error', 'Dit e-mailadres is al in gebruik.'); }
    if (!ok) return;
    guard(() => { for (const n of ['telefoon', 'adres', 'postcode', 'woonplaats', 'email']) u[n] = f[n].value.trim(); save(); log('Eigen profiel gewijzigd', 'gewijzigd', u.id); topMsg(f, 'ok', 'Je profiel is bijgewerkt.'); }, t => topMsg(f, 'error', t));
  };
  const g = $('#g'); g.onsubmit = e => {
    e.preventDefault(); clearErrs(g);
    guard(() => {
      if (g.toestemming.checked && !u.toestemming) { u.toestemming = { datum: new Date().toISOString(), versie: PRIVACY_VERSIE }; }
      if (!g.toestemming.checked && u.toestemming) { u.toestemming = null; u.toestemmingIngetrokken = new Date().toISOString(); }
      u.berichten = g.berichten.checked; save(); log('Privacyvoorkeuren gewijzigd', 'gewijzigd', u.id);
      setFlash('ok', u.toestemming ? 'Je voorkeuren zijn opgeslagen.' : 'Je toestemming is ingetrokken. De praktijk neemt contact met je op over je gegevens.'); P.profiel();
    }, t => topMsg(g, 'error', t));
  };
};
