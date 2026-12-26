/* Slide player. Plain JS, no libraries. See ../README.md.
 * Page contract: <body class="pres"> with <script src="../engine/present.js" data-deck="slug" data-base="../data/"></script>
 * Keys: Right/Down/PageDown/Space = next, Left/Up/PageUp = previous, Home/End, F = full screen, M = slide list.
 * Swipe left/right on touch screens. The URL hash (#7) is the slide number, so slides can be linked.
 */
(function () {
  'use strict';
  var script = document.currentScript;
  var slug = script.getAttribute('data-deck');
  var base = script.getAttribute('data-base') || '../data/';
  var stage = document.getElementById('stage');
  var $ = function (id) { return document.getElementById(id); };
  var slides = [], deck = null, cur = 0;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function safeUrl(u) { return /^https:\/\//i.test(u) ? u : null; }
  function list(items, cls) {
    var ul = el('ul', cls || 'pl');
    items.forEach(function (t) { ul.appendChild(el('li', null, t)); });
    return ul;
  }
  function link(url, text) {
    var a = el('a', 'plink', text || url);
    var u = safeUrl(url);
    if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  function chips(labels) {
    var d = el('div', 'chips');
    labels.forEach(function (l) { d.appendChild(el('span', 'rchip', l)); });
    return d;
  }

  var RENDER = {
    title: function (s) {
      var d = el('div', 's-title');
      d.appendChild(el('p', 'kicker', 'Rank requirements · Tenderfoot, Second Class and First Class'));
      d.appendChild(el('h1', null, s.title));
      d.appendChild(el('p', 'lede', s.tagline));
      var meta = el('div', 'chips');
      s.ranks.forEach(function (r) { meta.appendChild(el('span', 'rchip r-' + r.id, r.name + ' · ' + r.count + (r.count === 1 ? ' requirement' : ' requirements'))); });
      d.appendChild(meta);
      d.appendChild(el('p', 'small', s.reqCount + ' requirements in ' + s.lessonCount + ' short lessons. Press the right arrow, space, or Next to begin.'));
      if (s.safetyNote) d.appendChild(el('p', 'callout safety', s.safetyNote));
      var src = el('p', 'small');
      src.appendChild(document.createTextNode('Requirement text: '));
      src.appendChild(link(s.source.url, s.source.title));
      d.appendChild(src);
      return d;
    },
    roadmap: function (s) {
      var d = el('div', 's-roadmap');
      d.appendChild(el('h2', null, s.title));
      var ol = el('ol', 'road');
      s.items.forEach(function (it) {
        var li = el('li');
        var b = el('button', 'road-link'); b.type = 'button';
        b.appendChild(el('span', 'road-title', it.title));
        b.appendChild(el('span', 'road-labels', it.labels.join(' · ')));
        b.addEventListener('click', function () { go(it.slide); });
        li.appendChild(b); ol.appendChild(li);
      });
      d.appendChild(ol);
      return d;
    },
    requirement: function (s) {
      var d = el('div', 's-req');
      var top = el('div', 'req-top');
      top.appendChild(el('span', 'rchip r-' + s.rankId, s.rank + ' · Requirement ' + s.num));
      top.appendChild(el('span', 'small', 'Official text'));
      d.appendChild(top);
      d.appendChild(el('p', 'req-text', s.text));
      if (s.bullets.length) d.appendChild(list(s.bullets, 'pl req-bullets'));
      if (s.note) d.appendChild(el('p', 'callout note', 'Note from the requirements: ' + s.note));
      if (s.verify) d.appendChild(el('p', 'callout verify', s.verify));
      return d;
    },
    teach: function (s) {
      var d = el('div', 's-teach');
      d.appendChild(el('p', 'kicker', 'Teaching points'));
      d.appendChild(el('h2', null, s.lessonTitle));
      d.appendChild(chips(s.labels));
      d.appendChild(list(s.points));
      if (s.safety) d.appendChild(el('p', 'callout safety', 'Safety: ' + s.safety));
      return d;
    },
    try: function (s) {
      var d = el('div', 's-try');
      d.appendChild(el('p', 'kicker', 'Practice and check'));
      d.appendChild(el('h2', null, s.lessonTitle));
      d.appendChild(chips(s.labels));
      var cols = el('div', 'cols');
      var a = el('section', 'col'); a.appendChild(el('h3', null, 'Try it: demo or activity')); a.appendChild(list(s.activity));
      var c = el('section', 'col'); c.appendChild(el('h3', null, 'Sign off: check for understanding')); c.appendChild(list(s.check, 'pl checks'));
      cols.appendChild(a); cols.appendChild(c); d.appendChild(cols);
      d.appendChild(el('p', 'small', 'Sign-off follows your unit leader\u2019s process and the Guide to Advancement.'));
      return d;
    },
    recap: function (s) {
      var d = el('div', 's-recap');
      d.appendChild(el('h2', null, s.title));
      var ul = el('ul', 'pl recap-list');
      s.items.forEach(function (it, i) {
        var li = el('li');
        li.appendChild(el('strong', null, it.title));
        li.appendChild(el('span', 'road-labels', ' ' + it.labels.join(' · ')));
        ul.appendChild(li);
      });
      d.appendChild(ul);
      d.appendChild(el('p', 'small', 'Next: practice with a buddy, ask your patrol leader or Scoutmaster to watch you demonstrate, and keep your own record.'));
      if (s.references.length) {
        var r = el('p', 'small'); r.appendChild(document.createTextNode('More: '));
        s.references.forEach(function (x, i) { if (i) r.appendChild(document.createTextNode(' · ')); r.appendChild(link(x.url, x.title)); });
        d.appendChild(r);
      }
      return d;
    },
    sources: function (s) {
      var d = el('div', 's-sources');
      d.appendChild(el('h2', null, s.title));
      d.appendChild(el('p', 'small', 'Requirement text on these slides comes from the official Scouting America sources below. Handbook page references are left out; footnotes are kept. Teaching points and activities are general ideas, not official requirements, and are not Handbook text. This is an unofficial resource and is not affiliated with or endorsed by Scouting America.'));
      var ul = el('ul', 'pl src');
      s.sources.forEach(function (x) { var li = el('li'); li.appendChild(link(x.url, x.title)); ul.appendChild(li); });
      d.appendChild(ul);
      if (s.flagged.length) {
        d.appendChild(el('p', 'callout verify', 'Verify before signing off: ' + s.flagged.map(function (f) { return f.label; }).join(', ') + '. The two official sources word these slightly differently. See each requirement slide.'));
      }
      d.appendChild(el('p', 'small', s.rankNotes));
      if (s.safetyNote) d.appendChild(el('p', 'callout safety', s.safetyNote));
      return d;
    }
  };

  function render() {
    var s = slides[cur];
    stage.textContent = '';
    var wrap = el('div', 'slide t-' + s.type);
    wrap.appendChild(RENDER[s.type](s));
    stage.appendChild(wrap);
    stage.scrollTop = 0;
    $('count').textContent = (cur + 1) + ' / ' + slides.length;
    $('prog').style.width = ((cur + 1) / slides.length * 100) + '%';
    $('prev').disabled = cur === 0;
    $('next').disabled = cur === slides.length - 1;
    var lesson = s.lessonTitle || (s.type === 'title' ? 'Title' : s.type === 'roadmap' ? 'Overview' : 'Wrap-up');
    $('where').textContent = lesson;
    document.title = (s.lessonTitle || s.title) + ' · ' + deck.title + ' · Scouting';
    $('live').textContent = 'Slide ' + (cur + 1) + ' of ' + slides.length + ': ' + lesson;
    Array.prototype.forEach.call(document.querySelectorAll('#menu button'), function (b, i) { b.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
    if (history.replaceState) history.replaceState(null, '', '#' + (cur + 1));
  }
  function go(n) { n = Math.max(0, Math.min(slides.length - 1, n)); cur = n; render(); closeMenu(); }
  function closeMenu() { $('menu-wrap').hidden = true; $('menu-btn').setAttribute('aria-expanded', 'false'); }
  function toggleMenu() {
    var open = $('menu-wrap').hidden; $('menu-wrap').hidden = !open;
    $('menu-btn').setAttribute('aria-expanded', String(open));
    if (open) { var c = document.querySelector('#menu button[aria-current="true"]'); if (c) c.scrollIntoView({ block: 'center' }); }
  }
  function slideName(s) {
    if (s.type === 'requirement') return s.label + ' (requirement)';
    if (s.type === 'teach') return s.lessonTitle + ': teach it';
    if (s.type === 'try') return s.lessonTitle + ': try it, sign off';
    return s.title;
  }
  function buildMenu() {
    var m = $('menu'); m.textContent = '';
    slides.forEach(function (s, i) {
      var b = el('button', 'menu-item t-' + s.type); b.type = 'button';
      b.appendChild(el('span', 'mn', String(i + 1)));
      b.appendChild(el('span', null, slideName(s)));
      b.addEventListener('click', function () { go(i); });
      m.appendChild(b);
    });
  }

  function fsSupported() { return !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen); }
  function toggleFs() {
    var d = document, e = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); }
    else (e.requestFullscreen || e.webkitRequestFullscreen).call(e);
  }

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target && e.target.tagName;
    var menuOpen = !$('menu-wrap').hidden;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ':
        if (e.key === ' ' && (t === 'BUTTON' || t === 'A')) return;
        e.preventDefault(); go(cur + 1); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); go(cur - 1); break;
      case 'ArrowDown': if (menuOpen) return; e.preventDefault(); go(cur + 1); break;
      case 'ArrowUp': if (menuOpen) return; e.preventDefault(); go(cur - 1); break;
      case 'Home': e.preventDefault(); go(0); break;
      case 'End': e.preventDefault(); go(slides.length - 1); break;
      case 'f': case 'F': if (fsSupported()) toggleFs(); break;
      case 'm': case 'M': toggleMenu(); break;
      case 'Escape': if (menuOpen) { closeMenu(); $('menu-btn').focus(); } break;
    }
  });
  var tx = null, ty = null;
  stage.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (tx == null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
  $('prev').addEventListener('click', function () { go(cur - 1); });
  $('next').addEventListener('click', function () { go(cur + 1); });
  $('menu-btn').addEventListener('click', toggleMenu);
  $('menu-close').addEventListener('click', function () { closeMenu(); $('menu-btn').focus(); });
  if (fsSupported()) { $('fs-btn').addEventListener('click', toggleFs); } else { $('fs-btn').hidden = true; }
  window.addEventListener('hashchange', function () { var n = parseInt(location.hash.slice(1), 10); if (n && n - 1 !== cur) go(n - 1); });

  function fetchJson(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); }); }
  Promise.all([fetchJson(base + 'decks/' + slug + '.json'), fetchJson(base + 'requirements.json')]).then(function (res) {
    deck = res[0];
    slides = SlidesModel.buildSlides(deck, res[1]);
    $('deck-name').textContent = deck.title;
    buildMenu();
    var n = parseInt(location.hash.slice(1), 10);
    cur = n && n >= 1 && n <= slides.length ? n - 1 : 0;
    render();
    $('next').focus({ preventScroll: true });
  }).catch(function () {
    stage.textContent = '';
    stage.appendChild(el('p', 'load-error', 'This presentation could not be loaded. Please refresh the page. (If you opened the file straight from a folder, serve it over http instead; see the README.)'));
  });
})();
