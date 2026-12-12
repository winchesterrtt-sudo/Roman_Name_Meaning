/* Roman Names and their Meanings (Roman_Cognomina project): search page. Reads data/cognomina.json (built by scripts/build_site_data.py) and searches it in the browser. */
(() => {
  const $ = id => document.getElementById(id);
  const PAGE = 100, FIELDS = ['q', 'm', 'type', 'cat', 'orig', 'sort', 'only'];
  let C = {}, ROWS = [], HN = [], HM = [], found = [], shown = 0, open = -1;
  const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/j/g, 'i').replace(/v/g, 'u');
  const words = s => fold(s).match(/[a-z0-9]+/g) || [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const has = (hay, q) => words(q).every(w => hay.includes(' ' + w));
  async function init() {
    const res = await fetch(new URL('data/cognomina.json', location.href));
    if (!res.ok) throw new Error('data file not found');
    const d = await res.json();
    d.cols.forEach((k, i) => C[k] = i); ROWS = d.rows;
    HN = ROWS.map(r => ' ' + words([r[C.name], r[C.ns], r[C.fem]].join(' ')).join(' '));
    HM = ROWS.map(r => ' ' + words([r[C.mean], r[C.cat]].join(' ')).join(' '));
    const fill = (id, k) => $(id).insertAdjacentHTML('beforeend', [...new Set(ROWS.map(r => r[C[k]]).filter(Boolean))].sort().map(v => `<option>${esc(v)}</option>`).join(''));
    fill('cat', 'cat'); fill('orig', 'orig');
    const p = new URLSearchParams(location.search);
    FIELDS.forEach(f => { if (p.get(f)) { if (f === 'only') $(f).checked = true; else $(f).value = p.get(f); } });
    $('go').disabled = false;
    search(false);
  }
  function search(push) {
    const q = $('q').value, m = $('m').value, type = $('type').value, cat = $('cat').value, orig = $('orig').value, only = $('only').checked;
    found = [];
    ROWS.forEach((r, i) => {
      if (q && !has(HN[i], q)) return;
      if (m && !has(HM[i], m)) return;
      if (type && !String(r[C.type]).includes(type)) return;
      if (cat && r[C.cat] !== cat) return;
      if (orig && r[C.orig] !== orig) return;
      if (only && !r[C.mean]) return;
      found.push(i);
    });
    if ($('sort').value === 'name') found.sort((a, b) => ROWS[a][C.name].localeCompare(ROWS[b][C.name]));
    else found.sort((a, b) => (ROWS[b][C.n] || 0) - (ROWS[a][C.n] || 0));
    shown = 0; open = -1; $('rows').innerHTML = ''; more();
    $('state').textContent = `${found.length} of ${ROWS.length} names. Click a row for details.`;
    if (push) {
      const p = new URLSearchParams();
      FIELDS.forEach(f => { const v = f === 'only' ? ($(f).checked ? '1' : '') : $(f).value; if (v && !(f === 'sort' && v === 'n')) p.set(f, v); });
      try { history.replaceState(null, '', '?' + p.toString()); } catch (e) {}
    }
  }
  function line(i) {
    const r = ROWS[i];
    return `<tr class="hit" data-i="${i}"><td><b>${esc(r[C.name])}</b>${r[C.fem] ? ' <span class="tag">' + esc(r[C.fem]) + '</span>' : ''}</td><td class="hide-s">${esc(r[C.type])}</td>` +
      `<td>${r[C.mean] ? esc(r[C.mean]) : '<span class="none">not yet written</span>'}</td>` +
      `<td class="hide-s">${esc(r[C.cat])}</td><td class="hide-s">${esc(r[C.orig])}</td><td class="num">${r[C.n] == null ? '' : r[C.n].toLocaleString()}</td></tr>`;
  }
  function detail(i) {
    const r = ROWS[i], p = (t, v) => v ? `<p><b>${t}:</b> ${esc(v)}</p>` : '';
    return `<tr class="det"><td colspan="6">` + p('Part of the name', r[C.type]) + p('Meaning', r[C.mean]) + p('Kind of name', r[C.cat]) + p('Language of origin', r[C.orig]) +
      p('Feminine form', r[C.fem]) + p('Spellings found', r[C.ns]) + p('Examples in the names list', r[C.ex]) +
      p('Wiktionary', r[C.wik]) + p('Sources', r[C.src]) +
      `<p><a href="https://www.winchesterrtt.com/roman-names?q=${encodeURIComponent(r[C.name])}" target="_blank" rel="noopener">Find people named ${esc(r[C.name])}</a></p></td></tr>`;
  }
  function more() {
    const next = found.slice(shown, shown + PAGE);
    $('rows').insertAdjacentHTML('beforeend', next.map(line).join(''));
    shown += next.length; $('more').hidden = shown >= found.length;
  }
  $('rows').addEventListener('click', e => {
    const tr = e.target.closest('tr.hit'); if (!tr || e.target.closest('a')) return;
    const i = +tr.dataset.i, old = $('rows').querySelector('tr.det');
    if (old) { old.previousElementSibling.classList.remove('open'); old.remove(); }
    if (open === i) { open = -1; return; }
    open = i; tr.classList.add('open'); tr.insertAdjacentHTML('afterend', detail(i));
  });
  $('form').addEventListener('submit', e => { e.preventDefault(); search(true); });
  $('more').addEventListener('click', more);
  $('clear').addEventListener('click', () => { FIELDS.forEach(f => { if (f === 'only') $(f).checked = false; else $(f).value = f === 'sort' ? 'n' : ''; }); search(true); });
  init().catch(err => { $('state').textContent = 'Could not load the data: ' + err.message; });
})();
