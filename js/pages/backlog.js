/* Backlog: alle user stories uit Azure DevOps met een link naar de pagina waar je ze test */
route('backlog');

P.backlog = () => {
  const owners = [...new Set(STORIES.map(s => s.eigenaar))].sort();
  view(`<h1>Backlog · project-L2-P2</h1><p class="sub">${STORIES.length} user stories uit Azure DevOps, allemaal gebouwd. Klik "Uitproberen" en wissel van rol of simuleer storingen via het Testpaneel rechtsonder.</p>
  <div class="card"><div class="row2"><div><label for="bs" style="margin-top:0">Sprint</label><select id="bs"><option value="">Alle sprints</option>${opts(['Sprint 1', 'Sprint 2', 'Sprint 3'].map(s => [s, s]))}</select></div>
  <div><label for="bo" style="margin-top:0">Eigenaar</label><select id="bo"><option value="">Iedereen</option>${opts(owners.map(o => [o, o]))}</select></div></div></div><div id="bl"></div>`);
  const draw = () => {
    const sp = $('#bs').value, ow = $('#bo').value; const L = STORIES.filter(s => (!sp || s.sprint === sp) && (!ow || s.eigenaar === ow));
    $('#bl').innerHTML = `<p class="small muted">${L.length} stories</p><div class="grid">${L.map(s => `<div class="card story"><div class="meta"><span class="tag">#${s.id}</span><span class="small muted">${esc(s.sprint)} · ${esc(s.eigenaar)}</span></div><h3>${esc(s.titel)}</h3>
    <p class="small" style="margin:0">${esc(s.verhaal)}</p><ul class="small">${s.scenarios.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="small muted" style="margin:8px 0 0">Testen: ${esc(s.hint)}</p>
    <details class="small" style="margin-top:8px"><summary>Acceptatiecriteria</summary><pre>${esc(s.ac)}</pre></details>
    <div class="actions" style="margin-top:12px"><a class="btn sm sec" href="#${s.route}">Uitproberen</a></div></div>`).join('')}</div>`;
  };
  $('#bs').onchange = draw; $('#bo').onchange = draw; draw();
};
