/* Index page: deck cards and the requirement crosswalk, built from data/*.json. */
(function () {
  'use strict';
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function fetchJson(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); }); }

  var state = { rank: 'all' };
  var rows = [], reqData, decks = [];

  function renderCards() {
    var ul = document.getElementById('deck-cards'); ul.textContent = '';
    decks.forEach(function (d, i) {
      var counts = {};
      d.model.forEach(function (s) { if (s.type === 'requirement') counts[s.rankId] = (counts[s.rankId] || 0) + 1; });
      var total = Object.keys(counts).reduce(function (a, k) { return a + counts[k]; }, 0);
      var a = el('a', 'card glass res rp-card'); a.href = d.meta.slug + '/';
      a.setAttribute('aria-label', 'Open the ' + d.meta.title + ' presentation');
      var top = el('div', 'res-top');
      top.appendChild(el('span', 'ftype ft-slides', 'Slides'));
      top.appendChild(el('span', 'res-meta', d.model.length + ' slides'));
      a.appendChild(top);
      a.appendChild(el('h3', 'rp-card-title', d.meta.title));
      a.appendChild(el('p', 'rp-card-desc', d.meta.tagline));
      var chips = el('div', 'rp-chips');
      reqData.ranks.forEach(function (r) { if (counts[r.id]) chips.appendChild(el('span', 'rp-chip r-' + r.id, r.name + ' ' + counts[r.id])); });
      a.appendChild(chips);
      a.appendChild(el('span', 'btn primary rp-open', 'Open slides · ' + total + ' requirements'));
      var li = el('li'); li.style.display = 'flex'; li.appendChild(a); ul.appendChild(li);
    });
    document.getElementById('deck-status').textContent = '';
  }

  function renderRows() {
    var body = document.getElementById('crosswalk-body'); body.textContent = '';
    rows.forEach(function (r) {
      if (state.rank !== 'all' && r.rankId !== state.rank) return;
      var tr = el('tr');
      var th = el('th'); th.scope = 'row'; th.appendChild(el('span', 'rp-chip r-' + r.rankId, r.rank)); tr.appendChild(th);
      tr.appendChild(el('td', 'rp-num', r.num));
      tr.appendChild(el('td', 'rp-start', r.start));
      var td = el('td'); var a = el('a', 'rp-deck-link', r.deckTitle); a.href = r.slug + '/#' + (r.slideNo); td.appendChild(a); tr.appendChild(td);
      body.appendChild(tr);
    });
  }

  function renderChips() {
    var box = document.getElementById('rank-chips'); box.textContent = '';
    var all = [{ id: 'all', name: 'All ranks', n: rows.length }].concat(reqData.ranks.map(function (r) { return { id: r.id, name: r.name, n: r.requirements.length }; }));
    all.forEach(function (c) {
      var b = el('button', 'sc-chip'); b.type = 'button'; b.setAttribute('aria-pressed', String(c.id === state.rank));
      b.appendChild(document.createTextNode(c.name)); b.appendChild(el('b', null, String(c.n)));
      b.addEventListener('click', function () { state.rank = c.id; renderChips(); renderRows(); });
      box.appendChild(b);
    });
  }

  function renderSources() {
    var ul = document.getElementById('source-list');
    reqData.sources.forEach(function (s) {
      var li = el('li'); var a = el('a', null, s.title); a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; li.appendChild(a); ul.appendChild(li);
    });
  }

  fetchJson('data/requirements.json').then(function (rd) {
    reqData = rd;
    return fetchJson('data/decks.json').then(function (dj) {
      return Promise.all(dj.decks.map(function (m) { return fetchJson('data/' + m.file).then(function (d) { return { meta: m, deck: d, model: SlidesModel.buildSlides(d, rd) }; }); }));
    });
  }).then(function (list) {
    decks = list;
    var byCat = {};
    decks.forEach(function (d) {
      d.model.forEach(function (s, i) { if (s.type === 'requirement') byCat[s.key] = { meta: d.meta, slideNo: i + 1 }; });
    });
    reqData.ranks.forEach(function (rank) {
      rank.requirements.forEach(function (r) {
        var hit = byCat[r.key];
        var start = r.text.length > 70 ? r.text.slice(0, 70).replace(/\s+\S*$/, '') + '…' : r.text;
        rows.push({ rankId: rank.id, rank: rank.name, num: r.id, start: start, slug: hit.meta.slug, deckTitle: hit.meta.title, slideNo: hit.slideNo });
      });
    });
    renderCards(); renderChips(); renderRows(); renderSources();
  }).catch(function () {
    document.getElementById('deck-status').textContent = 'The presentations could not be loaded. Please refresh the page.';
  });
})();
