/* SmilePro – kern: helpers, "database" (localStorage), bedrijfsregels, UI-helpers en router.
   In productie vervangt een PHP/MySQL-backend de functies in dit bestand (zie database/schema.sql). */

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => iso(new Date());
const addDays = (n, from) => { const d = from ? new Date(from + 'T00:00') : new Date(); d.setDate(d.getDate() + n); return iso(d); };
const dagnr = s => { const g = new Date(s + 'T00:00').getDay(); return g === 0 ? 7 : g; };
const DAGEN = ['', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag', 'Zondag'];
const fmtD = s => new Date(s + 'T00:00').toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const fmtDT = s => new Date(s).toLocaleString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const euro = n => n.toLocaleString('nl-NL', { style: 'currency', currency: 'EUR' });
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fromMin = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const startOf = a => new Date(a.datum + 'T' + a.tijd);

const DBMSG = 'Onze excuses, er is iets misgegaan. Probeer het later opnieuw.';
const DBLOAD = 'Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw.';
const NOACCESS = 'Je hebt geen toegang tot deze pagina.';
const PRIVACY_VERSIE = 'v1.2 (1 september 2026)';
const BETAALTERMIJN = 14; // dagen
const SOORTEN = ['Controle', 'Gebitsreiniging', 'Vulling', 'Wortelkanaalbehandeling', 'Spoedconsult'];
const TARIEVEN = [['Controle (C11)', 29.5], ['Gebitsreiniging, 5 min (M03)', 15.6], ['Röntgenfoto (X10)', 18.4], ['Verdoving (A10)', 16.5], ['Vulling één vlak (V71)', 57], ['Vulling twee vlakken (V72)', 79.2], ['Wortelkanaalbehandeling (E13)', 170]];
const ROLNAAM = { patient: 'Patiënt', assistent: 'Assistent', tandarts: 'Tandarts', manager: 'Praktijkmanager' };
const PRAKTIJK = { naam: 'Tandartspraktijk SmilePro', adres: 'Witte de Withstraat 20, 3012 BP Rotterdam', tel: '010 - 123 45 67' };

/* ---------- demo-database ---------- */
function seed() {
  const PW = hash('Welkom123!'), T = today(), y = new Date().getFullYear();
  const tst = { datum: addDays(-200) + 'T10:00:00.000Z', versie: PRIVACY_VERSIE };
  const U = [
    { id: 1, rol: 'manager', voornaam: 'Mila', achternaam: 'Jansen', email: 'manager@smilepro.nl', pw: PW },
    { id: 2, rol: 'assistent', voornaam: 'Sara', achternaam: 'Bakker', email: 'assistent@smilepro.nl', pw: PW },
    { id: 3, rol: 'tandarts', voornaam: 'Tom', achternaam: 'de Groot', email: 'tandarts@smilepro.nl', pw: PW },
    { id: 4, rol: 'tandarts', voornaam: 'Lisa', achternaam: 'Visser', email: 'lisa@smilepro.nl', pw: PW },
    { id: 5, rol: 'patient', voornaam: 'Emma', achternaam: 'de Boer', email: 'patient@smilepro.nl', pw: PW, geboortedatum: '1994-03-12', adres: 'Lijnbaan 12', postcode: '3012 EL', woonplaats: 'Rotterdam', telefoon: '06-12345678', medisch: 'Allergisch voor penicilline.', toestemming: tst, berichten: true },
    { id: 6, rol: 'patient', voornaam: 'Noah', achternaam: 'Smit', email: 'noah@smilepro.nl', pw: PW, geboortedatum: '1988-11-02', adres: 'Coolsingel 40', postcode: '3011 AD', woonplaats: 'Rotterdam', telefoon: '06-87654321', medisch: '', toestemming: tst, berichten: false },
    { id: 7, rol: 'patient', voornaam: 'Henk', achternaam: 'de Vries', email: '', pw: null, geboortedatum: '1951-06-23', adres: 'Kade 3', postcode: '3024 EA', woonplaats: 'Rotterdam', telefoon: '010-1234567', medisch: 'Gebruikt bloedverdunners.', berichten: false },
    { id: 8, rol: 'patient', voornaam: 'E.', achternaam: 'de Boer', email: '', pw: null, geboortedatum: '1994-03-12', adres: 'Lijnbaan 12', postcode: '3012 EL', woonplaats: 'Rotterdam', telefoon: '06-12345678', medisch: '', berichten: false },
    { id: 9, rol: 'patient', voornaam: 'Sanne', achternaam: 'Mulder', email: 'sanne@smilepro.nl', pw: PW, geboortedatum: '2001-09-30', adres: 'Nieuwe Binnenweg 101', postcode: '3014 GH', woonplaats: 'Rotterdam', telefoon: '06-11223344', medisch: '', toestemming: tst, berichten: true }];
  const B = []; let bid = 1;
  for (const d of [1, 2, 3, 4, 5]) B.push({ id: bid++, tandartsId: 3, dag: d, begin: '09:00', eind: '12:00' }, { id: bid++, tandartsId: 3, dag: d, begin: '13:00', eind: '17:00' });
  for (const d of [1, 3, 5]) B.push({ id: bid++, tandartsId: 4, dag: d, begin: '08:30', eind: '12:30' });
  const bh = (...k) => k.map(i => ({ o: TARIEVEN[i][0], p: TARIEVEN[i][1] }));
  const ap = (id, patientId, tandartsId, soort, datum, tijd, status, behandelingen = []) => ({ id, patientId, tandartsId, soort, datum, tijd, status, behandelingen });
  const A = [
    ap(1, 5, 3, 'Controle', addDays(5), '10:00', 'aangevraagd'),
    ap(2, 5, 3, 'Gebitsreiniging', T, '14:00', 'bevestigd'),
    ap(3, 6, 4, 'Controle', addDays(2), '09:00', 'aangevraagd'),
    ap(4, 7, 3, 'Vulling', addDays(3), '11:00', 'aangevraagd'),
    ap(5, 5, 3, 'Vulling', addDays(-7), '09:30', 'afgerond'),
    ap(6, 6, 4, 'Controle', addDays(-5), '10:00', 'afgerond', bh(0, 2)),
    ap(7, 5, 3, 'Controle', addDays(-30), '11:00', 'afgerond', bh(0, 4)),
    ap(8, 5, 3, 'Gebitsreiniging', addDays(-14), '15:00', 'afgerond', bh(1, 1)),
    ap(9, 6, 4, 'Controle', addDays(-40), '09:00', 'afgerond', bh(0)),
    ap(10, 6, 3, 'Controle', addDays(6), '15:00', 'bevestigd'),
    ap(11, 5, 3, 'Spoedconsult', addDays(6), '15:00', 'aangevraagd'),
    ap(12, 7, 4, 'Controle', addDays(1), '09:00', 'bevestigd'),
    ap(13, 6, 3, 'Controle', addDays(1), '10:00', 'geannuleerd'),
    ap(14, 9, 3, 'Controle', addDays(-60), '13:30', 'afgerond', bh(0, 2, 3, 4))];
  const tot = a => Math.round(a.behandelingen.reduce((s, b) => s + b.p, 0) * 100) / 100;
  const fa = (id, nr, a, datum, status) => ({ id, nummer: 'F' + y + '-' + pad(nr).padStart(4, '0'), afspraakId: a.id, patientId: a.patientId, datum, regels: a.behandelingen.map(b => ({ ...b })), totaal: tot(a), status, herinneringen: [] });
  const F = [fa(1, 1, A[6], addDays(-29), 'betaald'), fa(2, 2, A[7], addDays(-13), 'open'), fa(3, 3, A[8], addDays(-39), 'open'), fa(4, 4, A[13], addDays(-59), 'betaald')];
  const ago = d => new Date(Date.now() - d * 864e5).toISOString();
  return {
    users: U, beschikbaarheid: B, afspraken: A, facturen: F,
    dossier: [{ id: 1, patientId: 5, tandartsId: 3, tijd: ago(30), tekst: 'Cariës 36 distaal, vulling één vlak geplaatst. Controle over 6 maanden.' },
      { id: 2, patientId: 5, tandartsId: 3, tijd: ago(14), tekst: 'Gebitsreiniging, lichte tandsteenvorming onderfront. Poetsinstructie gegeven.' },
      { id: 3, patientId: 6, tandartsId: 4, tijd: ago(5), tekst: 'Controle, bitewings gemaakt. Geen bijzonderheden.' },
      { id: 4, patientId: 8, tandartsId: 3, tijd: ago(400), tekst: 'Eerste consult (telefonisch ingeschreven).' }],
    plannen: [{ id: 1, patientId: 5, tandartsId: 3, tijd: ago(7), titel: 'Herstel onderkaak rechts', stappen: ['Vulling 46 (twee vlakken)', 'Röntgenfoto ter controle', 'Controle na 6 maanden'] }],
    feedback: [{ id: 1, afspraakId: 7, patientId: 5, tandartsId: 3, score: 4, opmerking: 'Vriendelijk en duidelijk uitgelegd.', tijd: ago(28) },
      { id: 2, afspraakId: 14, patientId: 9, tandartsId: 3, score: 5, opmerking: '', tijd: ago(58) }],
    nieuws: [{ id: 1, tandartsId: 3, tijd: ago(3), titel: 'Poetsen na het ontbijt of ervoor?', tekst: 'Na zure dranken zoals sinaasappelsap kun je beter 30 minuten wachten met poetsen. Poets daarom het liefst vóór het ontbijt.' },
      { id: 2, tandartsId: 4, tijd: ago(20), titel: 'Praktijk gesloten op 2e kerstdag', tekst: 'Bij spoed kun je de dienstdoende tandarts bellen via ons algemene nummer.' }],
    meldingen: [], afwezigheid: [], log: [], mails: [],
    seq: { u: 10, b: bid, a: 15, f: 5, d: 5, pl: 2, fb: 3, n: 3, m: 1, aw: 1 }, factuurSeq: 5,
    session: null, sim: { db: false, mail: false }
  };
}
const KEY = 'smilepro-v2';
let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
if (!S || !S.users || !S.seq) S = seed();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
class DbError extends Error { }
const db = () => { if (S.sim.db) throw new DbError('db'); return S; };
const nid = k => S.seq[k]++;
const me = () => S.users.find(u => u.id === S.session) || null;
const user = id => S.users.find(u => u.id === id);
const naam = u => !u ? '–' : u.verwijderd ? 'Verwijderde patiënt' : (u.rol === 'tandarts' ? 'Dr. ' : '') + u.voornaam + ' ' + u.achternaam;
const patients = () => S.users.filter(u => u.rol === 'patient' && !u.verwijderd);
const dentists = () => S.users.filter(u => u.rol === 'tandarts');
/* toegangslog: type = ingelogd | bekeken | gewijzigd | geweigerd | verwijderd */
const log = (actie, type = 'bekeken', patientId = null, u = me()) => {
  S.log.unshift({ id: S.log.length + 1, tijd: new Date().toISOString(), userId: u?.id, naam: u ? naam(u) : 'Onbekend', rol: u?.rol, type, actie, patientId });
  save();
};
const mail = (aan, onderwerp, tekst, bijlage) => { S.mails.unshift({ tijd: new Date().toISOString(), aan, onderwerp, tekst, bijlage }); save(); };

/* ---------- bedrijfsregels ---------- */
const afwezig = (tid, datum) => S.afwezigheid.some(w => w.tandartsId === tid && datum >= w.van && datum <= w.tot);
const slotsFor = (tid, datum) => {
  if (afwezig(tid, datum)) return [];
  const out = [];
  for (const b of S.beschikbaarheid.filter(b => b.tandartsId === tid && b.dag === dagnr(datum)))
    for (let m = toMin(b.begin); m + 30 <= toMin(b.eind); m += 30) out.push(fromMin(m));
  return [...new Set(out)].sort();
};
const isTaken = (tid, datum, tijd, exceptId) => S.afspraken.some(a => a.id !== exceptId && a.tandartsId === tid && a.datum === datum && a.tijd === tijd && a.status !== 'geannuleerd');
/* check + insert in één stap (in MySQL: transactie + UNIQUE(tandarts_id, datum, tijd)) */
function checkSlot(o, exceptId) {
  if (o.datum < today()) return { ok: false, field: 'datum', msg: 'Kies een datum vanaf vandaag.' };
  if (!slotsFor(o.tandartsId, o.datum).includes(o.tijd)) return { ok: false, field: 'tijd', msg: 'De tandarts is op dit moment niet beschikbaar. Kies een ander tijdstip.' };
  if (isTaken(o.tandartsId, o.datum, o.tijd, exceptId)) return { ok: false, field: 'tijd', msg: 'Dit tijdslot is al bezet. Kies een ander tijdstip.' };
  return { ok: true };
}
function book(o) {
  db(); const c = checkSlot(o); if (!c.ok) return c;
  const a = { id: nid('a'), behandelingen: [], status: 'aangevraagd', ...o }; S.afspraken.push(a); save(); return { ok: true, a };
}
const verlopen = f => f.status === 'open' && addDays(BETAALTERMIJN, f.datum) < today();

/* ---------- UI-helpers ---------- */
let flash = null;
const setFlash = (type, text) => flash = { type, text };
const msg = (type, text) => `<div class="msg ${type}" role="status">${esc(text)}</div>`;
const view = h => { $('#main').innerHTML = (flash ? msg(flash.type, flash.text) : '') + h; flash = null; window.scrollTo(0, 0); };
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };
const badge = s => `<span class="badge b-${esc(s)}">${esc(s)}</span>`;
function clearErrs(f) { f.querySelectorAll('.ferr').forEach(e => e.remove()); f.querySelectorAll('.bad').forEach(e => e.classList.remove('bad')); const m = f.querySelector('.fmsg'); if (m) m.innerHTML = ''; }
function ferr(f, name, text) {
  const el = f.elements[name]; if (!el) return; const t = el.length && !el.tagName ? el[0] : el;
  t.classList.add('bad'); const d = document.createElement('div'); d.className = 'ferr'; d.textContent = text;
  (t.type === 'checkbox' ? t.closest('label') : t.type === 'radio' ? t.closest('.stars') : t).after(d);
}
const topMsg = (f, type, text) => { const b = f.querySelector('.fmsg'); b.innerHTML = msg(type, text); b.scrollIntoView({ block: 'nearest' }); };
const opts = (arr, sel) => arr.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(sel) ? ' selected' : ''}>${esc(t)}</option>`).join('');
/* voert een database-actie uit; bij storing verschijnt de foutmelding (en wordt niets opgeslagen) */
const guard = (fn, onErr, text = DBMSG) => { try { db(); return fn(); } catch (x) { if (x instanceof DbError) onErr(text); else throw x; } };
function confirmBox(title, text, okLabel, onOk, onNo) {
  $('#modal-root').innerHTML = `<div class="modal"><div class="card" role="dialog" aria-modal="true" aria-labelledby="m-t"><h2 id="m-t">${esc(title)}</h2><p>${esc(text)}</p><div class="actions"><button class="btn danger" id="m-ok">${esc(okLabel)}</button><button class="btn ghost" id="m-no">Annuleren</button></div></div></div>`;
  $('#m-no').onclick = () => { $('#modal-root').innerHTML = ''; onNo && onNo(); };
  $('#m-ok').onclick = () => { $('#modal-root').innerHTML = ''; onOk(); };
  $('#m-ok').focus();
}
function download(name, type, text) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---------- gedeelde formulieronderdelen ---------- */
const PFIELDS = [['voornaam', 'Voornaam', 'text'], ['achternaam', 'Achternaam', 'text'], ['geboortedatum', 'Geboortedatum', 'date'], ['telefoon', 'Telefoonnummer', 'tel'], ['adres', 'Straat en huisnummer', 'text'], ['postcode', 'Postcode', 'text'], ['woonplaats', 'Woonplaats', 'text']];
const pfieldsHtml = (u = {}, emailReq = true, medisch = true) => `<div class="row2">${PFIELDS.map(([n, l, t]) => `<div><label for="i-${n}">${l}</label><input id="i-${n}" name="${n}" type="${t}" value="${esc(u[n] || '')}"${t === 'date' ? ` max="${today()}"` : ''}></div>`).join('')}
<div><label for="i-email">E-mailadres${emailReq ? '' : ' <span class="opt">(optioneel)</span>'}</label><input id="i-email" name="email" type="email" value="${esc(u.email || '')}"></div></div>
${medisch ? `<label for="i-med">Medisch dossier: allergieën, medicijnen, aandoeningen <span class="opt">(optioneel)</span></label><textarea id="i-med" name="medisch">${esc(u.medisch || '')}</textarea>` : ''}`;
function validatePatient(f, emailReq, selfId) {
  let ok = true, dup = false;
  for (const [n] of PFIELDS) if (f[n] && !f[n].value.trim()) { ferr(f, n, 'Dit veld is verplicht.'); ok = false; }
  if (f.geboortedatum?.value && f.geboortedatum.value > today()) { ferr(f, 'geboortedatum', 'De geboortedatum mag niet in de toekomst liggen.'); ok = false; }
  const em = f.email.value.trim();
  if (!em && emailReq) { ferr(f, 'email', 'Dit veld is verplicht.'); ok = false; }
  else if (em && !emailOk(em)) { ferr(f, 'email', 'Vul een geldig e-mailadres in.'); ok = false; }
  else if (em && S.users.some(u => u.id !== selfId && u.email && u.email.toLowerCase() === em.toLowerCase())) { ferr(f, 'email', 'Dit e-mailadres is al in gebruik.'); ok = false; dup = true; }
  return { ok, dup };
}
const readPatient = f => { const o = {}; for (const [n] of PFIELDS) if (f[n]) o[n] = f[n].value.trim(); o.email = f.email.value.trim(); if (f.medisch) o.medisch = f.medisch.value.trim(); return o; };

/* ---------- router ---------- */
const P = {};          // pagina's worden in js/pages/*.js toegevoegd
const ROUTES = {};     // naam -> { rollen, metId }
const route = (name, rollen, metId = false) => ROUTES[name] = { rollen, metId };
const NAV = { none: [['home', 'Home'], ['nieuws', 'Nieuws'], ['inloggen', 'Inloggen'], ['registreren', 'Registreren']] };
const homeOf = u => ({ patient: 'afspraken', assistent: 'patienten', tandarts: 'agenda', manager: 'dashboard' })[u.rol];
const mag = (h, u) => { const r = ROUTES[h.replace(/-\d+$/, '')]; return !!r && (!r.rollen || (u && r.rollen.includes(u.rol))); };

function render() {
  const h = location.hash.slice(1) || 'home'; let name = h, arg = null;
  const m = h.match(/^([a-z-]+?)-(\d+)$/); if (m && ROUTES[m[1]]?.metId) { name = m[1]; arg = m[2]; }
  let r = ROUTES[name]; if (!r || !!r.metId !== !!arg) { name = 'home'; r = ROUTES.home; }
  const u = me();
  if (r.rollen && !u) { P._after = h; setFlash('warn', 'Log eerst in om deze pagina te bekijken.'); return go('inloggen'); }
  if (r.rollen && !r.rollen.includes(u.rol)) { log(`Pagina ${h} geweigerd`, 'geweigerd'); setFlash('error', NOACCESS); return go(homeOf(u)); }
  drawNav(name);
  try { P[name](arg); }
  catch (x) { if (x instanceof DbError) view(msg('error', DBLOAD)); else { console.error(x); view(msg('error', 'Er ging iets mis op deze pagina.')); } }
}
function drawNav(cur) {
  const u = me(); const items = [...(u ? NAV[u.rol] : NAV.none), ['backlog', 'Backlog']];
  $('#nav').innerHTML = items.map(([h, t]) => `<a href="#${h}"${h === cur ? ' class="on" aria-current="page"' : ''}>${t}</a>`).join('');
  $('#who').innerHTML = u ? `<span><b>${esc(naam(u))}</b> · ${ROLNAAM[u.rol]}</span><button class="btn sm sec" style="color:#fff;border-color:#9cc3dd" id="lo">Uitloggen</button>` : '';
  if (u) $('#lo').onclick = () => { log('Uitgelogd', 'ingelogd'); S.session = null; save(); setFlash('ok', 'Je bent uitgelogd.'); go('home'); };
}
