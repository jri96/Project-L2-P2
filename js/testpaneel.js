/* Testpaneel: snel van rol wisselen, storingen simuleren en verstuurde e-mails bekijken.
   Alleen bedoeld om de acceptatiecriteria te demonstreren; hoort niet in productie. */
function drawTP() {
  const tp = $('#tp');
  tp.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">Testpaneel</h2><button class="btn sm ghost" id="tpx">Sluiten</button></div>
  <p class="small muted">Alleen voor het testen van de acceptatiecriteria.</p><h3>Snel inloggen als</h3><div class="actions" style="margin-top:6px">${S.users.filter(u => u.pw && !u.verwijderd && u.id <= 9).map(u => `<button class="btn sm ghost" data-as="${u.id}">${esc(u.voornaam)} · ${ROLNAAM[u.rol]}</button>`).join('')}</div>
  <h3 style="margin-top:18px">Storingen simuleren</h3>
  <label class="sw">Database niet bereikbaar<input type="checkbox" id="sdb"${S.sim.db ? ' checked' : ''}></label>
  <label class="sw">Mailserver niet bereikbaar<input type="checkbox" id="sml"${S.sim.mail ? ' checked' : ''}></label>
  <h3 style="margin-top:18px">Gegevens</h3><div class="actions" style="margin-top:6px"><button class="btn sm ghost" id="empty">Lege praktijk</button><button class="btn sm ghost" id="nolog">Toegangslog leegmaken</button><button class="btn sm ghost" id="reset">Demo-data herstellen</button></div>
  <h3 style="margin-top:18px">Verstuurde e-mails (${S.mails.length})</h3>${S.mails.slice(0, 8).map(m => `<div class="mail"><span class="muted">${fmtDT(m.tijd)}</span><br><b>Aan:</b> ${esc(m.aan)}<br><b>${esc(m.onderwerp)}</b>${m.bijlage ? `<br>Bijlage: ${esc(m.bijlage.naam)}` : ''}<br>${esc(m.tekst)}</div>`).join('') || '<p class="small muted">Nog geen e-mails.</p>'}`;
  const close = () => tp.classList.remove('open');
  $('#tpx').onclick = close;
  tp.querySelectorAll('[data-as]').forEach(b => b.onclick = () => { const u = user(+b.dataset.as); S.session = u.id; log('Ingelogd (testpaneel)', 'ingelogd', null, u); close(); go(homeOf(u)); });
  $('#sdb').onchange = e => { S.sim.db = e.target.checked; save(); render(); };
  $('#sml').onchange = e => { S.sim.mail = e.target.checked; save(); };
  $('#empty').onclick = () => { S.users = S.users.filter(u => u.rol !== 'patient'); for (const k of ['afspraken', 'facturen', 'dossier', 'plannen', 'feedback', 'meldingen']) S[k] = []; save(); setFlash('info', 'Alle patiënten, afspraken en facturen zijn verwijderd.'); close(); render(); };
  $('#nolog').onclick = () => { S.log = []; save(); setFlash('info', 'De toegangslog is leeggemaakt (alleen in de demo mogelijk).'); close(); render(); };
  $('#reset').onclick = () => { const s = S.session; S = seed(); S.session = s && user(s) ? s : null; save(); setFlash('ok', 'Demo-data is hersteld.'); close(); render(); };
}
$('#tp-btn').onclick = () => { drawTP(); $('#tp').classList.add('open'); };
addEventListener('keydown', e => { if (e.key === 'Escape') { $('#tp').classList.remove('open'); $('#modal-root').innerHTML = ''; } });
addEventListener('hashchange', render);
render();
