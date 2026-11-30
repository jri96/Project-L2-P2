/* Praktijkmanager: dashboard (#314), omzet en afspraken (#325), behandelingen en scores (#347),
   toegangslog (#336), gegevens verwijderen (#358) */
route('dashboard', ['manager']); route('omzet', ['manager']); route('kwaliteit', ['manager']); route('log', ['manager']); route('verwijderen', ['manager']);
NAV.manager = [['dashboard', 'Dashboard'], ['omzet', 'Omzet'], ['kwaliteit', 'Behandelingen & scores'], ['log', 'Toegangslog'], ['verwijderen', 'Gegevens verwijderen']];

P.dashboard = () => {
  let c; try { db(); c = [['Afspraken vandaag', S.afspraken.filter(a => a.datum === today() && a.status !== 'geannuleerd').length, 'omzet'], ['Patiënten', patients().length, 'verwijderen'], ['Openstaande facturen', S.facturen.filter(f => f.status === 'open').length, 'omzet']]; }
  catch (x) { return view(`<h1>Dashboard</h1>${msg('error', DBLOAD)}`); }
  const empty = c.every(x => x[1] === 0); const open = S.facturen.filter(f => f.status === 'open').reduce((s, f) => s + f.totaal, 0);
  view(`<h1>Dashboard</h1><p class="sub">${new Date().toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>${empty ? msg('info', 'Er zijn nog geen gegevens beschikbaar.') : ''}
  <div class="grid">${c.map(([l, v, link]) => `<a class="card kaart-link" href="#${link}"><div class="muted small">${l}</div><div class="stat">${v}</div></a>`).join('')}</div>
  ${empty ? '' : `<p class="muted small">Openstaand bedrag: <b>${euro(open)}</b> · waarvan verlopen: <b>${euro(S.facturen.filter(verlopen).reduce((s, f) => s + f.totaal, 0))}</b></p>`}
  ${empty ? '' : afsprakenVandaag()}
  <div class="card"><h2>Menu</h2><div class="actions" style="margin:0">${NAV.manager.slice(1).map(([h, t]) => `<a class="btn sec" href="#${h}">${t}</a>`).join('')}<a class="btn ghost" href="#backlog">Backlog</a></div></div>`);
};

/* lijst met de afspraken van vandaag voor op het dashboard */
const afsprakenVandaag = () => {
  const lijst = S.afspraken
    .filter(a => a.datum === today() && a.status !== 'geannuleerd')
    .sort((a, b) => a.tijd.localeCompare(b.tijd));

  if (!lijst.length) return `<div class="card"><h2>Afspraken vandaag</h2><p class="muted">Er zijn vandaag geen afspraken.</p></div>`;

  const rijen = lijst.map(a => `<tr>
      <td class="nowrap">${esc(a.tijd)}</td>
      <td>${esc(naam(user(a.patientId)))}</td>
      <td>${esc(naam(user(a.tandartsId)))}</td>
      <td>${esc(a.soort)}</td>
      <td>${badge(a.status)}</td>
    </tr>`).join('');

  return `<div class="card"><h2>Afspraken vandaag</h2>
    <table class="stack"><thead><tr><th>Tijd</th><th>Patiënt</th><th>Tandarts</th><th>Soort</th><th>Status</th></tr></thead>
    <tbody>${rijen}</tbody></table></div>`;
};

/* ----- omzet en afspraken per periode ----- */
P.omzet = () => {
  view(`<h1>Omzet en afspraken</h1><p class="sub">Kies een periode om de omzet (gefactureerd) en het aantal afspraken te zien.</p>
  <form class="card" id="f" novalidate><div class="fmsg"></div><div class="tabs">${[['week', 'Deze week'], ['maand', 'Deze maand'], ['jaar', 'Dit jaar'], ['eigen', 'Eigen periode']].map(([k, t]) => `<button type="button" class="btn sm ghost" data-p="${k}">${t}</button>`).join('')}</div>
  <div class="row2" id="eigen" hidden><div><label for="van">Begindatum</label><input id="van" name="van" type="date"></div><div><label for="tot">Einddatum</label><input id="tot" name="tot" type="date"></div></div>
  <div class="actions" id="eigenbtn" hidden><button class="btn sm">Toon periode</button></div></form><div id="out"></div>`);
  const f = $('#f');
  const show = (van, tot, perMaand) => {
    clearErrs(f);
    if (tot < van) { ferr(f, 'tot', 'De einddatum moet na de begindatum liggen.'); $('#out').innerHTML = ''; return topMsg(f, 'error', 'De einddatum moet na de begindatum liggen.'); }
    try { db(); } catch (x) { $('#out').innerHTML = ''; return topMsg(f, 'error', DBLOAD); }
    const F = S.facturen.filter(x => x.datum >= van && x.datum <= tot), A = S.afspraken.filter(a => a.status !== 'geannuleerd' && a.datum >= van && a.datum <= tot);
    if (!F.length && !A.length) return $('#out').innerHTML = msg('info', 'Er zijn geen afspraken of facturen in deze periode.');
    const buckets = []; const key = d => perMaand ? d.slice(0, 7) : d;
    for (let d = van; d <= tot; d = addDays(1, d)) { const k = key(d); if (!buckets.includes(k)) buckets.push(k); }
    const rows = buckets.map(k => ({ k, omzet: F.filter(x => key(x.datum) === k).reduce((s, x) => s + x.totaal, 0), n: A.filter(a => key(a.datum) === k).length }));
    const max = Math.max(...rows.map(r => r.omzet), 1), maxN = Math.max(...rows.map(r => r.n), 1);
    const lbl = k => perMaand ? new Date(k + '-01T00:00').toLocaleDateString('nl-NL', { month: 'short' }) : buckets.length > 10 ? String(+k.slice(8)) : new Date(k + 'T00:00').toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric' });
    const bars = (val, m, fmt) => `<div class="bars">${rows.map(r => `<div class="bar" title="${esc(lbl(r.k))}: ${fmt(r[val])}"><i style="height:${(r[val] / m * 100).toFixed(1)}%"></i><span>${esc(lbl(r.k))}</span></div>`).join('')}</div>`;
    $('#out').innerHTML = `<div class="grid"><div class="card"><div class="muted small">Omzet ${fmtD(van)} – ${fmtD(tot)}</div><div class="stat">${euro(F.reduce((s, x) => s + x.totaal, 0))}</div><div class="small muted">${F.length} facturen, waarvan ${euro(F.filter(x => x.status === 'betaald').reduce((s, x) => s + x.totaal, 0))} betaald</div></div>
    <div class="card"><div class="muted small">Afspraken in deze periode</div><div class="stat">${A.length}</div><div class="small muted">${A.filter(a => a.status === 'afgerond').length} afgerond, ${A.filter(a => a.status !== 'afgerond').length} gepland</div></div></div>
    <div class="card"><h2>Omzet per ${perMaand ? 'maand' : 'dag'}</h2>${bars('omzet', max, euro)}</div><div class="card"><h2>Afspraken per ${perMaand ? 'maand' : 'dag'}</h2>${bars('n', maxN, String)}</div>
    <div class="actions"><button type="button" class="btn sec" id="csv">Download als CSV</button></div>`;

    // overzicht downloaden zodat de praktijkmanager het in Excel kan openen
    $('#csv').onclick = () => {
      const regels = [perMaand ? 'Maand;Omzet;Afspraken' : 'Datum;Omzet;Afspraken'];
      for (const r of rows) regels.push(`${r.k};${r.omzet.toFixed(2).replace('.', ',')};${r.n}`);
      download(`omzet_${van}_${tot}.csv`, 'text/csv;charset=utf-8', '\uFEFF' + regels.join('\r\n'));
    };
  };
  $$('[data-p]').forEach(b => b.onclick = () => {
    $$('[data-p]').forEach(x => x.classList.toggle('ghost', x !== b)); const p = b.dataset.p, t = today(), d = new Date();
    $('#eigen').hidden = $('#eigenbtn').hidden = p !== 'eigen'; if (p === 'eigen') { $('#out').innerHTML = ''; return; }
    if (p === 'week') { const ma = addDays(1 - dagnr(t)); show(ma, addDays(6, ma), false); }
    if (p === 'maand') show(iso(new Date(d.getFullYear(), d.getMonth(), 1)), iso(new Date(d.getFullYear(), d.getMonth() + 1, 0)), false);
    if (p === 'jaar') show(d.getFullYear() + '-01-01', d.getFullYear() + '-12-31', true);
  });
  f.onsubmit = e => { e.preventDefault(); clearErrs(f); if (!f.van.value) return ferr(f, 'van', 'Dit veld is verplicht.'); if (!f.tot.value) return ferr(f, 'tot', 'Dit veld is verplicht.'); const days = (new Date(f.tot.value) - new Date(f.van.value)) / 864e5; show(f.van.value, f.tot.value, days > 62); };
  $('[data-p="maand"]').click();
};

/* ----- behandelingen en scores ----- */
P.kwaliteit = () => {
  view(`<h1>Behandelingen en scores</h1><p class="sub">Hoe vaak behandelingen zijn uitgevoerd en hoe patiënten de tandartsen beoordelen.</p>
  <form class="card" id="f" novalidate><div class="fmsg"></div><div class="row2"><div><label for="van" style="margin-top:0">Van</label><input id="van" name="van" type="date" value="${addDays(-365)}"></div><div><label for="tot" style="margin-top:0">Tot en met</label><input id="tot" name="tot" type="date" value="${today()}"></div></div>
  <label for="td">Tandarts</label><select id="td" name="tandarts"><option value="">Alle tandartsen</option>${opts(dentists().map(d => [d.id, naam(d)]))}</select></form><div id="out"></div>`);
  const f = $('#f');
  const draw = () => {
    clearErrs(f); const van = f.van.value || '0000', tot = f.tot.value || '9999', tid = +f.tandarts.value;
    if (tot < van) { ferr(f, 'tot', 'De einddatum moet na de begindatum liggen.'); return $('#out').innerHTML = ''; }
    try { db(); } catch (x) { return $('#out').innerHTML = msg('error', DBLOAD); }
    const A = S.afspraken.filter(a => a.status === 'afgerond' && a.datum >= van && a.datum <= tot && (!tid || a.tandartsId === tid));
    const cnt = {}; for (const a of A) for (const b of a.behandelingen) cnt[b.o] = (cnt[b.o] || 0) + 1;
    const rows = Object.entries(cnt).sort((a, b) => b[1] - a[1]); const max = Math.max(1, ...rows.map(r => r[1]));
    const T = dentists().filter(d => !tid || d.id === tid);
    $('#out').innerHTML = `<div class="card"><h2>Uitgevoerde behandelingen</h2>${rows.length ? `<table><thead><tr><th>Behandeling</th><th class="num">Aantal</th><th style="width:40%"></th></tr></thead><tbody>${rows.map(([o, n]) => `<tr><td>${esc(o)}</td><td class="num">${n}</td><td><div style="height:12px;border-radius:6px;background:var(--pri);width:${(n / max * 100).toFixed(0)}%"></div></td></tr>`).join('')}</tbody></table>` : '<p class="muted">Geen behandelingen in deze periode.</p>'}</div>
    <div class="card"><h2>Feedbackscores per tandarts</h2><table><thead><tr><th>Tandarts</th><th class="num">Gemiddelde</th><th class="num">Aantal</th></tr></thead><tbody>${scoresPerTandarts(T, van, tot).map(r => `<tr><td>${esc(naam(r.tandarts))}</td><td class="num">${r.aantal ? `<span class="sterren" aria-hidden="true">${sterren(r.gemiddelde)}</span> ` + r.gemiddelde.toFixed(1).replace('.', ',') + ' / 5' : 'Nog geen scores'}</td><td class="num">${r.aantal}</td></tr>`).join('')}</tbody></table></div>`;
  };
  f.onchange = draw; f.onsubmit = e => { e.preventDefault(); draw(); }; draw();
};

/* gemiddelde feedbackscore per tandarts, hoogste score bovenaan */
const scoresPerTandarts = (tandartsen, van, tot) => {
  const lijst = tandartsen.map(d => {
    const fb = S.feedback.filter(x => x.tandartsId === d.id && x.tijd.slice(0, 10) >= van && x.tijd.slice(0, 10) <= tot);
    const gemiddelde = fb.length ? fb.reduce((som, x) => som + x.score, 0) / fb.length : 0;
    return { tandarts: d, aantal: fb.length, gemiddelde };
  });
  return lijst.sort((a, b) => b.gemiddelde - a.gemiddelde);
};

// score van 0 tot 5 als sterren, afgerond op hele sterren
const sterren = score => '★'.repeat(Math.round(score)) + '☆'.repeat(5 - Math.round(score));

/* ----- toegangslog (alleen-lezen) ----- */
P.log = () => {
  try { db(); } catch (x) { return view(`<h1>Toegangslog</h1>${msg('error', DBLOAD)}`); }
  const users = [...new Map(S.log.map(l => [l.userId, l.naam])).entries()];
  view(`<h1>Toegangslog</h1><p class="sub">Wie wanneer patiëntgegevens heeft bekeken of gewijzigd (AVG). Regels kunnen niet worden gewijzigd of verwijderd.</p>
  <div class="card"><div class="row2"><div><label for="fu" style="margin-top:0">Gebruiker</label><select id="fu"><option value="">Alle gebruikers</option>${opts(users)}</select></div><div><label for="fd" style="margin-top:0">Datum</label><input id="fd" type="date"></div></div>
  <label class="chk" style="margin-top:12px"><input type="checkbox" id="fp" checked> Alleen regels over patiëntgegevens</label>
  <div class="actions"><button type="button" class="btn sm ghost" id="wis">Filters wissen</button><button type="button" class="btn sm sec" id="logcsv">Exporteren (CSV)</button><span class="muted small" id="aantal"></span></div>
  <div id="lt" style="margin-top:12px"></div></div>`);
  const draw = () => {
    const u = $('#fu').value, d = $('#fd').value, onlyP = $('#fp').checked;
    if (!S.log.length) return $('#lt').innerHTML = msg('info', 'Er zijn nog geen toegangsregistraties.');
    const L = S.log.filter(l => (!u || String(l.userId) === u) && (!d || l.tijd.slice(0, 10) === d || iso(new Date(l.tijd)) === d) && (!onlyP || l.patientId));
    $('#aantal').textContent = `${L.length} van de ${S.log.length} regels` + (L.length > 300 ? ' (de nieuwste 300 worden getoond)' : '');
    $('#lt').innerHTML = L.length ? `<table class="stack"><thead><tr><th>Datum/tijd</th><th>Gebruiker</th><th>Rol</th><th>Actie</th><th>Patiënt</th><th>Omschrijving</th></tr></thead><tbody>${L.slice(0, 300).map(l => `<tr><td class="nowrap">${fmtDT(l.tijd)}</td><td>${esc(l.naam)}</td><td>${esc(ROLNAAM[l.rol] || '')}</td><td>${esc(l.type)}</td><td>${l.patientId ? esc(naam(user(l.patientId)) === '–' ? 'Patiënt #' + l.patientId : naam(user(l.patientId))) : '—'}</td><td>${esc(l.actie)}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">Geen regels voor dit filter.</p>';
  };
  // export voor een AVG-controle, met de filters die nu aan staan
  $('#logcsv').onclick = () => {
    const u = $('#fu').value, d = $('#fd').value, onlyP = $('#fp').checked;
    const L = S.log.filter(l => (!u || String(l.userId) === u) && (!d || iso(new Date(l.tijd)) === d) && (!onlyP || l.patientId));
    const cel = t => '"' + String(t ?? '').replace(/"/g, '""') + '"';
    const regels = ['Datum/tijd;Gebruiker;Rol;Actie;Patiënt;Omschrijving'];
    for (const l of L) regels.push([fmtDT(l.tijd), l.naam, ROLNAAM[l.rol] || '', l.type, l.patientId ? naam(user(l.patientId)) : '', l.actie].map(cel).join(';'));
    download(`toegangslog_${today()}.csv`, 'text/csv;charset=utf-8', '\uFEFF' + regels.join('\r\n'));
    log('Toegangslog geëxporteerd', 'bekeken');
    draw();
  };
  $('#wis').onclick = () => { $('#fu').value = ''; $('#fd').value = ''; $('#fp').checked = true; draw(); };
  $('#fu').onchange = draw; $('#fd').onchange = draw; $('#fp').onchange = draw; draw();
};

/* ----- gegevens verwijderen (recht op vergetelheid) ----- */
P.verwijderen = () => {
  db();
  if (!patients().length) {
    return view(`<h1>Gegevens verwijderen</h1>${msg('info', 'Er zijn geen patiënten waarvan gegevens verwijderd kunnen worden.')}`);
  }
  view(`<h1>Gegevens verwijderen</h1><p class="sub">Verwijder op verzoek van de patiënt alle persoonsgegevens (AVG, recht op vergetelheid). Financiële gegevens worden geanonimiseerd bewaard vanwege de fiscale bewaarplicht.</p><div id="vm"></div>
  <div class="card"><label for="zoek" style="margin-top:0">Zoek patiënt</label><input id="zoek" type="search" placeholder="Zoek op naam" autocomplete="off">
  <p class="muted small" id="geen" hidden>Geen patiënten gevonden met deze naam.</p><table class="stack" style="margin-top:12px"><thead><tr><th>Patiënt</th><th>Geboortedatum</th><th>Open afspraken</th><th>Open facturen</th><th></th></tr></thead><tbody>${patients().map(p => { const oa = S.afspraken.filter(a => a.patientId === p.id && ['aangevraagd', 'bevestigd'].includes(a.status) && a.datum >= today()).length, of = S.facturen.filter(f => f.patientId === p.id && f.status === 'open').length; return `<tr data-naam="${esc(naam(p).toLowerCase())}"><td>${esc(naam(p))}</td><td class="nowrap">${p.geboortedatum ? fmtD(p.geboortedatum) : ''}</td><td>${oa}</td><td>${of}</td><td><button class="btn sm danger" data-del="${p.id}">Verwijderen</button></td></tr>`; }).join('')}</tbody></table></div>`);
  // rijen filteren terwijl je typt
  $('#zoek').oninput = () => {
    const zoek = $('#zoek').value.trim().toLowerCase();
    let zichtbaar = 0;
    $$('tr[data-naam]').forEach(tr => {
      tr.hidden = !tr.dataset.naam.includes(zoek);
      if (!tr.hidden) zichtbaar++;
    });
    $('#geen').hidden = zichtbaar > 0;
  };
  $$('[data-del]').forEach(b => b.onclick = () => {
    const p = user(+b.dataset.del);
    confirmBox('Gegevens definitief verwijderen?', `Alle persoonsgegevens, dossiernotities, behandelplannen en feedback van ${naam(p)} worden verwijderd. Dit kan niet ongedaan worden gemaakt.`, 'Definitief verwijderen', () => {
      const open = S.afspraken.some(a => a.patientId === p.id && ['aangevraagd', 'bevestigd'].includes(a.status) && a.datum >= today()) || S.facturen.some(f => f.patientId === p.id && f.status === 'open');
      if (open) return $('#vm').innerHTML = msg('error', 'Deze patiënt heeft nog openstaande afspraken of facturen en kan nog niet worden verwijderd.');
      /* transactie: eerst een kopie, bij een storing wordt alles teruggezet */
      const backup = JSON.stringify(S);
      try {
        db(); const n = naam(p);
        for (const k of ['dossier', 'plannen', 'feedback', 'meldingen']) S[k] = S[k].filter(x => x.patientId !== p.id);
        for (const k of ['voornaam', 'achternaam', 'email', 'telefoon', 'adres', 'postcode', 'woonplaats', 'medisch', 'geboortedatum', 'pw', 'toestemming']) p[k] = k === 'pw' || k === 'toestemming' ? null : '';
        p.verwijderd = new Date().toISOString(); db(); save();
        log(`Persoonsgegevens verwijderd op verzoek (was: ${n.charAt(0)}.)`, 'verwijderd', p.id);
        setFlash('ok', 'De gegevens van de patiënt zijn verwijderd.'); P.verwijderen();
      } catch (x) { if (!(x instanceof DbError)) throw x; S = JSON.parse(backup); $('#vm').innerHTML = msg('error', 'Onze excuses, het verwijderen is niet gelukt. Probeer het later opnieuw.'); }
    }, () => $('#vm').innerHTML = msg('info', 'Er is niets verwijderd.'));
  });
};
