/*
 * Turns one deck data file + the shared requirements file into a flat list of slides.
 * Used by the browser player (present.js), the index page, and the Node tools
 * (tools/validate.js and tools/export-slides.js), so the slide layout is defined in one place.
 *
 * Slide types: title, roadmap, requirement, teach, try, recap, sources.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SlidesModel = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function indexRequirements(reqData) {
    var byKey = {}, order = [];
    reqData.ranks.forEach(function (rank) {
      rank.requirements.forEach(function (r) {
        var item = {
          key: r.key, num: r.id, text: r.text, bullets: r.bullets || [], note: r.note || '',
          verify: r.verify ? 'Verify against the current Scouts BSA Requirements book. ' + r.verify : '', category: r.category, rankId: rank.id, rank: rank.name
        };
        byKey[r.key] = item; order.push(item);
      });
    });
    return { byKey: byKey, order: order };
  }

  function label(r) { return r.rank + ' ' + r.num; }

  function buildSlides(deck, reqData) {
    var idx = indexRequirements(reqData);
    var slides = [];
    var lessons = deck.lessons || [];
    var seen = {};
    var allReqs = [];
    lessons.forEach(function (l) { l.reqs.forEach(function (k) { allReqs.push(idx.byKey[k]); }); });

    var rankCounts = reqData.ranks.map(function (rank) {
      return { id: rank.id, name: rank.name, count: allReqs.filter(function (r) { return r && r.rankId === rank.id; }).length };
    }).filter(function (r) { return r.count > 0; });

    slides.push({
      type: 'title', title: deck.title, tagline: deck.tagline, ranks: rankCounts,
      reqCount: allReqs.length, lessonCount: lessons.length, safetyNote: deck.safetyNote || '',
      source: reqData.sources[0]
    });

    var roadmap = { type: 'roadmap', title: 'What this deck covers', items: [] };
    slides.push(roadmap);

    lessons.forEach(function (lesson) {
      var reqs = lesson.reqs.map(function (k) {
        var r = idx.byKey[k];
        if (!r) throw new Error('Unknown requirement ' + k + ' in lesson ' + lesson.id);
        return r;
      });
      var labels = reqs.map(label);
      var firstIndex = slides.length;
      reqs.forEach(function (r) {
        slides.push({
          type: 'requirement', lessonId: lesson.id, lessonTitle: lesson.title,
          rankId: r.rankId, rank: r.rank, num: r.num, key: r.key, label: label(r),
          text: r.text, bullets: r.bullets, note: r.note, verify: r.verify
        });
      });
      slides.push({
        type: 'teach', lessonId: lesson.id, lessonTitle: lesson.title, labels: labels,
        title: 'Teach it', points: lesson.teach || [], safety: lesson.safety || ''
      });
      slides.push({
        type: 'try', lessonId: lesson.id, lessonTitle: lesson.title, labels: labels,
        title: 'Try it and sign off', activity: lesson.activity || [], check: lesson.check || []
      });
      roadmap.items.push({ title: lesson.title, labels: labels, slide: firstIndex });
    });

    var flagged = allReqs.filter(function (r) { return r.verify; }).map(function (r) {
      return { label: label(r), key: r.key, verify: r.verify };
    });

    slides.push({
      type: 'recap', title: 'Wrap-up',
      items: lessons.map(function (l) { return { title: l.title, labels: l.reqs.map(function (k) { return label(idx.byKey[k]); }) }; }),
      references: deck.resources || []
    });
    slides.push({
      type: 'sources', title: 'Sources and notes',
      sources: reqData.sources, flagged: flagged, rankNotes: reqData.rankNotes, safetyNote: deck.safetyNote || ''
    });
    return slides;
  }

  return { buildSlides: buildSlides, indexRequirements: indexRequirements, label: label };
});
