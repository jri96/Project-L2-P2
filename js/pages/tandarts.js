/* Tandarts: agenda en verzoeken (#298, #518), beschikbaarheid (#287) en afwezigheid (#545),
   dossier (#509) en behandelplan (#527), tips en nieuws (#536), nieuwe behandelingen melden (#554) */
route('agenda', ['tandarts']); route('accepteren', ['tandarts'], true); route('beschikbaarheid', ['tandarts']);
route('dossiers', ['tandarts']); route('dossier', ['tandarts'], true); route('berichten', ['tandarts']);
NAV.tandarts = [['agenda', 'Agenda'], ['beschikbaarheid', 'Beschikbaarheid'], ['dossiers', 'Dossiers'], ['berichten', 'Berichten']];

/* ----- verzoek accepteren + bevestiging versturen ----- */
function accepteer(id) {
  const a = S.afspraken.find(a => a.id === +id), u = me();
  if (!a || a.tandartsId !== u.id) { log(`Verzoek #${id} accepteren geweigerd`, 'geweigerd', a?.patientId); return setFlash('error', 'Je hebt geen toegang tot dit verzoek.'); }
  if (a.status !== 'aangevraagd') return setFlash('warn', 'Dit verzoek is al verwerkt.');
  try {
    db();
    if (S.afspraken.some(x => x.id !== a.id && x.tandartsId === a.tandartsId && x.datum === a.datum && x.tijd === a.tijd && x.status === 'bevestigd'))
      return setFlash('error', 'Dit tijdslot is al bezet. Verzet het verzoek naar een ander tijdstip.');
    a.status = 'bevestigd'; save();
  } catch (x) { if (x instanceof DbError) return setFlash('error', DBMSG); throw x; }
  const p = user(a.patientId);
  if (!p.email) return setFlash('warn', 'De afspraak is geaccepteerd. De patiënt heeft geen e-mailadres, er is geen bevestiging verstuurd.');
  if (S.sim.mail) return setFlash('warn', 'De afspraak is geaccepteerd. De bevestiging kon niet worden verstuurd.');
  mail(p.email, 'Bevestiging van je afspraak bij SmilePro', `Beste ${p.voornaam},\n\nJe afspraak is bevestigd.\nDatum: ${fmtD(a.datum)}\nTijd: ${a.tijd}\nTandarts: ${naam(u)}\nSoort: ${a.soort}\nAdres: ${PRAKTIJK.adres}\n\nTot dan!\n${PRAKTIJK.naam}`);
  setFlash('ok', 'De afspraak is geaccepteerd. Bevestiging verstuurd.');
}
P.accepteren = id => { accepteer(id); go('agenda'); };

P.agenda = () => {
  db(); const u = me(); const mine = S.afspraken.filter(a => a.tandartsId === u.id).sort((a, b) => (a.datum + a.tijd).localeCompare(b.datum + b.tijd));
  const req = mine.filter(a => a.status === 'aangevraagd'), conf = mine.filter(a => a.status === 'bevestigd');
  const row = (a, btn) => `<tr><td class="nowrap">${fmtD(a.datum)}</td><td>${a.tijd}</td><td>${esc(naam(user(a.patientId)))}</td><td>${esc(a.soort)}</td><td>${btn}</td></tr>`;
  const head = '<thead><tr><th>Datum</th><th>Tijd</th><th>Patiënt</th><th>Soort</th><th></th></tr></thead>';
  view(`<h1>Agenda van ${esc(naam(u))}</h1><p class="sub">Accepteer verzoeken; de patiënt krijgt automatisch een bevestigingsmail.</p>
  <div class="card"><h2>Verzoeken (${req.length})</h2>${req.length ? `<table class="stack">${head}<tbody>${req.map(a => row(a, `<button class="btn sm" data-ok="${a.id}">Accepteren</button>`)).join('')}</tbody></table>` : '<p class="muted">Geen openstaande verzoeken.</p>'}</div>
  <div class="card"><h2>Bevestigd (${conf.length})</h2>${conf.length ? `<table class="stack">${head}<tbody>${conf.map(a => row(a, `<div class="actions" style="margin:0">${a.datum <= today() ? `<button class="btn sm sec" data-done="${a.id}">Afronden</button>` : ''}<a class="btn sm ghost" href="#dossier-${a.patientId}">Dossier</a></div>`)).join('')}</tbody></table>` : '<p class="muted">Geen bevestigde afspraken.</p>'}</div>`);
  $$('[data-ok]').forEach(b => b.onclick = () => { accepteer(b.dataset.ok); P.agenda(); });
  $$('[data-done]').forEach(b => b.onclick = () => { guard(() => { S.afspraken.find(a => a.id === +b.dataset.done).status = 'afgerond'; save(); setFlash('ok', 'Afspraak afgerond. De assistent kan nu factureren.'); }, t => setFlash('error', t)); P.agenda(); });
};

/* ----- beschikbaarheid + afwezigheid ----- */
P.beschikbaarheid = () => {
  db(); const u = me(); const L = S.beschikbaarheid.filter(b => b.tandartsId === u.id).sort((a, b) => a.dag - b.dag || a.begin.localeCompare(b.begin));
  const W = S.afwezigheid.filter(w => w.tandartsId === u.id && w.tot >= today()).sort((a, b) => a.van.localeCompare(b.van));
  view(`<h1>Beschikbaarheid</h1><p class="sub">Stel per dag je tijdblokken in. Patiënten kunnen alleen binnen deze blokken boeken (slots van 30 minuten).</p>
  <form class="card form" id="f" novalidate><div class="fmsg"></div><h2>Tijdblok toevoegen</h2><label for="dg">Dag</label><select id="dg" name="dag">${opts(DAGEN.slice(1).map((d, i) => [i + 1, d]))}</select>
  <div class="row2"><div><label for="bt">Begintijd</label><input id="bt" name="begin" type="time" step="1800" value="09:00"></div><div><label for="et">Eindtijd</label><input id="et" name="eind" type="time" step="1800" value="12:00"></div></div>
  <div class="actions"><button class="btn">Tijdblok toevoegen</button></div></form>
  <div class="card"><h2>Mijn tijdblokken</h2>${L.length ? `<table><thead><tr><th>Dag</th><th>Van</th><th>Tot</th><th></th></tr></thead><tbody>${L.map(b => `<tr><td>${DAGEN[b.dag]}</td><td>${b.begin}</td><td>${b.eind}</td><td class="num"><button class="btn sm ghost" data-rm="${b.id}">Verwijderen</button></td></tr>`).join('')}</tbody></table>` : '<p class="muted">Nog geen tijdblokken.</p>'}</div>
  <form class="card form" id="g" novalidate><div class="fmsg"></div><h2>Afwezigheid inplannen</h2><p class="small muted" style="margin-top:0">Tijdens vakantie of ziekte kunnen er geen afspraken bij je gemaakt worden.</p>
  <div class="row2"><div><label for="van">Van</label><input id="van" name="van" type="date" min="${today()}"></div><div><label for="tot">Tot en met</label><input id="tot" name="tot" type="date" min="${today()}"></div></div>
  <label for="rd">Reden</label><select id="rd" name="reden">${opts([['Vakantie', 'Vakantie'], ['Ziekte', 'Ziekte'], ['Cursus', 'Cursus'], ['Anders', 'Anders']])}</select>
  <div class="actions"><button class="btn">Afwezigheid opslaan</button></div>
  ${W.length ? `<table style="margin-top:16px"><thead><tr><th>Periode</th><th>Reden</th><th></th></tr></thead><tbody>${W.map(w => `<tr><td>${fmtD(w.van)} t/m ${fmtD(w.tot)}</td><td>${esc(w.reden)}</td><td class="num"><button type="button" class="btn sm ghost" data-aw="${w.id}">Verwijderen</button></td></tr>`).join('')}</tbody></table>` : ''}</form>`);
  const f = $('#f'); f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    const dag = +f.dag.value, bg = f.begin.value, ei = f.eind.value;
    if (!bg) return ferr(f, 'begin', 'Dit veld is verplicht.'); if (!ei) return ferr(f, 'eind', 'Dit veld is verplicht.');
    if (toMin(ei) <= toMin(bg)) { ferr(f, 'eind', 'De eindtijd moet na de begintijd liggen.'); return topMsg(f, 'error', 'De eindtijd moet na de begintijd liggen.'); }
    guard(() => {
      if (S.beschikbaarheid.some(b => b.tandartsId === u.id && b.dag === dag && toMin(bg) < toMin(b.eind) && toMin(ei) > toMin(b.begin))) return topMsg(f, 'error', 'Dit tijdblok overlapt met een bestaand tijdblok.');
      S.beschikbaarheid.push({ id: nid('b'), tandartsId: u.id, dag, begin: bg, eind: ei }); save(); setFlash('ok', 'Het tijdblok is toegevoegd.'); P.beschikbaarheid();
    }, t => topMsg(f, 'error', t));
  };
  $$('[data-rm]').forEach(b => b.onclick = () => { guard(() => { S.beschikbaarheid = S.beschikbaarheid.filter(x => x.id !== +b.dataset.rm); save(); setFlash('ok', 'Het tijdblok is verwijderd.'); }, t => setFlash('error', t)); P.beschikbaarheid(); });
  const g = $('#g'); g.onsubmit = e => {
    e.preventDefault(); clearErrs(g);
    if (!g.van.value) return ferr(g, 'van', 'Dit veld is verplicht.'); if (!g.tot.value) return ferr(g, 'tot', 'Dit veld is verplicht.');
    if (g.tot.value < g.van.value) { ferr(g, 'tot', 'De einddatum moet na de begindatum liggen.'); return topMsg(g, 'error', 'De einddatum moet na de begindatum liggen.'); }
    guard(() => {
      const bots = S.afspraken.filter(a => a.tandartsId === u.id && ['aangevraagd', 'bevestigd'].includes(a.status) && a.datum >= g.van.value && a.datum <= g.tot.value);
      if (bots.length) return topMsg(g, 'error', `Er staan nog afspraken in deze periode. Verzet deze eerst. (${bots.map(a => fmtD(a.datum) + ' ' + a.tijd).join(', ')})`);
      S.afwezigheid.push({ id: nid('aw'), tandartsId: u.id, van: g.van.value, tot: g.tot.value, reden: g.reden.value }); save();
      setFlash('ok', `Je afwezigheid van ${fmtD(g.van.value)} t/m ${fmtD(g.tot.value)} is ingepland. Deze dagen zijn geblokkeerd in je agenda.`); P.beschikbaarheid();
    }, t => topMsg(g, 'error', t));
  };
  $$('[data-aw]').forEach(b => b.onclick = () => { guard(() => { S.afwezigheid = S.afwezigheid.filter(x => x.id !== +b.dataset.aw); save(); setFlash('ok', 'De afwezigheid is verwijderd.'); }, t => setFlash('error', t)); P.beschikbaarheid(); });
};

/* ----- dossiers + behandelplan ----- */
P.dossiers = () => {
  db(); view(`<h1>Dossiers</h1><p class="sub">Open het dossier van een patiënt om de behandelgeschiedenis te zien en aan te vullen.</p>
  <div class="card"><table class="stack"><thead><tr><th>Patiënt</th><th>Geboortedatum</th><th>Notities</th><th></th></tr></thead><tbody>${patients().map(p => `<tr><td>${esc(naam(p))}</td><td class="nowrap">${p.geboortedatum ? fmtD(p.geboortedatum) : ''}</td><td>${S.dossier.filter(d => d.patientId === p.id).length}</td><td><a class="btn sm sec" href="#dossier-${p.id}">Openen</a></td></tr>`).join('')}</tbody></table></div>`);
};
P.dossier = (id, skipLog) => {
  const p = db().users.find(u => u.id === +id && u.rol === 'patient' && !u.verwijderd); if (!p) return view(msg('error', 'Patiënt niet gevonden.'));
  if (!skipLog) log('Dossier bekeken', 'bekeken', p.id);
  const H = S.dossier.filter(d => d.patientId === p.id).sort((a, b) => b.tijd.localeCompare(a.tijd));
  const PL = S.plannen.filter(x => x.patientId === p.id).sort((a, b) => b.tijd.localeCompare(a.tijd));
  view(`<a href="#dossiers" class="small">← Dossiers</a><h1>Dossier ${esc(naam(p))}</h1><p class="sub">Geboren ${p.geboortedatum ? fmtD(p.geboortedatum) : '–'} · ${esc(p.telefoon || '')}</p>
  ${p.medisch ? `<div class="msg warn">Medisch: ${esc(p.medisch)}</div>` : ''}
  <form class="card" id="f" novalidate><div class="fmsg"></div><label for="nt" style="margin-top:0">Nieuwe notitie</label><textarea id="nt" name="tekst" placeholder="Bevindingen, behandeling, advies…"></textarea><div class="actions"><button class="btn">Notitie opslaan</button></div></form>
  <div class="card"><h2>Behandelgeschiedenis</h2>${H.length ? `<ul class="timeline">${H.map(d => `<li><div class="small muted">${fmtDT(d.tijd)} · ${esc(naam(user(d.tandartsId)))}</div>${esc(d.tekst)}</li>`).join('')}</ul>` : '<p class="muted">Nog geen notities.</p>'}</div>
  <form class="card" id="g" novalidate><div class="fmsg"></div><h2>Behandelplan</h2>
  ${PL.map(pl => `<div class="note" style="margin:0 0 12px;border:0;padding:0"><b>${esc(pl.titel)}</b> <span class="small muted">· ${fmtDT(pl.tijd)} · ${esc(naam(user(pl.tandartsId)))}</span><ol style="margin:4px 0">${pl.stappen.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`).join('')}
  <label for="pt">Titel nieuw plan</label><input id="pt" name="titel" placeholder="Bijv. Herstel bovenkaak links">
  <label>Stappen</label><div id="steps"></div><div class="actions" style="margin-top:8px"><button type="button" class="btn sm ghost" id="addstep">Stap toevoegen</button></div>
  <div class="actions"><button class="btn">Behandelplan opslaan</button></div></form>`);
  const f = $('#f'); f.onsubmit = e => {
    e.preventDefault(); clearErrs(f); const t = f.tekst.value.trim();
    if (!t) { ferr(f, 'tekst', 'Vul een notitie in.'); return topMsg(f, 'error', 'Vul een notitie in.'); }
    guard(() => { S.dossier.push({ id: nid('d'), patientId: p.id, tandartsId: me().id, tijd: new Date().toISOString(), tekst: t }); save(); log('Dossiernotitie toegevoegd', 'gewijzigd', p.id); setFlash('ok', 'De notitie is opgeslagen.'); P.dossier(id, true); }, x => topMsg(f, 'error', x));
  };
  const addStep = () => { const d = document.createElement('div'); d.className = 'step'; d.innerHTML = `<input name="stap" placeholder="Stap ${$$('#steps .step').length + 1}" aria-label="Stap"><button type="button" class="btn sm ghost" aria-label="Stap verwijderen">×</button>`; d.querySelector('button').onclick = () => d.remove(); $('#steps').append(d); };
  $('#addstep').onclick = addStep; addStep();
  const g = $('#g'); g.onsubmit = e => {
    e.preventDefault(); clearErrs(g); const stappen = $$('#steps input').map(i => i.value.trim()).filter(Boolean);
    if (!g.titel.value.trim()) return ferr(g, 'titel', 'Dit veld is verplicht.');
    if (!stappen.length) return topMsg(g, 'error', 'Voeg minimaal één stap toe.');
    guard(() => { S.plannen.push({ id: nid('pl'), patientId: p.id, tandartsId: me().id, tijd: new Date().toISOString(), titel: g.titel.value.trim(), stappen }); save(); log('Behandelplan opgeslagen', 'gewijzigd', p.id); setFlash('ok', 'Het behandelplan is opgeslagen.'); P.dossier(id, true); }, x => topMsg(g, 'error', x));
  };
};

/* ----- tips en nieuws + nieuwe behandelingen melden ----- */
P.berichten = () => {
  db(); const mine = S.nieuws.filter(n => n.tandartsId === me().id).sort((a, b) => b.tijd.localeCompare(a.tijd));
  view(`<h1>Berichten aan patiënten</h1><p class="sub">Plaats tips en nieuws, of meld een nieuwe behandeling aan patiënten die berichten willen ontvangen.</p>
  <form class="card form" id="f" novalidate><div class="fmsg"></div><h2>Tip of nieuws plaatsen</h2><label for="ti">Titel</label><input id="ti" name="titel"><label for="tx">Tekst</label><textarea id="tx" name="tekst"></textarea><div class="actions"><button class="btn">Plaatsen</button><a class="btn ghost" href="#nieuws">Bekijk nieuwsoverzicht</a></div></form>
  <form class="card form" id="g" novalidate><div class="fmsg"></div><h2>Nieuwe behandeling melden</h2><p class="small muted" style="margin-top:0">Alleen patiënten die toestemming gaven voor berichten zien deze melding (${patients().filter(p => p.berichten).length} nu).</p>
  <label for="bn">Behandeling</label><input id="bn" name="titel" placeholder="Bijv. Tanden bleken"><label for="bo">Omschrijving</label><textarea id="bo" name="tekst"></textarea><div class="actions"><button class="btn">Melden</button></div></form>
  <div class="card"><h2>Mijn geplaatste berichten</h2>${mine.length ? mine.map(n => `<div class="news"><div class="small muted">${fmtDT(n.tijd)}</div><b>${esc(n.titel)}</b></div>`).join('') : '<p class="muted">Nog geen berichten geplaatst.</p>'}</div>`);
  const f = $('#f'); f.onsubmit = e => {
    e.preventDefault(); clearErrs(f);
    if (!f.titel.value.trim()) { ferr(f, 'titel', 'Vul een titel in.'); return topMsg(f, 'error', 'Vul een titel in.'); }
    if (!f.tekst.value.trim()) return ferr(f, 'tekst', 'Dit veld is verplicht.');
    guard(() => { S.nieuws.push({ id: nid('n'), tandartsId: me().id, tijd: new Date().toISOString(), titel: f.titel.value.trim(), tekst: f.tekst.value.trim() }); save(); setFlash('ok', 'Het bericht staat bovenaan het nieuwsoverzicht voor patiënten.'); P.berichten(); }, t => topMsg(f, 'error', t));
  };
  const g = $('#g'); g.onsubmit = e => {
    e.preventDefault(); clearErrs(g);
    if (!g.titel.value.trim()) return ferr(g, 'titel', 'Dit veld is verplicht.');
    guard(() => {
      const R = patients().filter(p => p.berichten);
      if (!R.length) return topMsg(g, 'warn', 'Er zijn geen patiënten die berichten willen ontvangen.');
      const t = new Date().toISOString(); for (const p of R) S.meldingen.push({ id: nid('m'), patientId: p.id, tandartsId: me().id, tijd: t, titel: g.titel.value.trim(), tekst: g.tekst.value.trim() });
      save(); setFlash('ok', `De nieuwe behandeling is gemeld aan ${R.length} patiënt(en).`); P.berichten();
    }, t => topMsg(g, 'error', t));
  };
};
