#!/usr/bin/env node
/*
 * Checks the presentation data. Run from anywhere:  node scouting/presentations/tools/validate.js
 *  - every requirement (Tenderfoot, Second Class, First Class) has exactly one category
 *  - every category has a deck, and every deck lists each of its requirements in exactly one lesson
 *  - no lesson lists a requirement from another category, and no requirement appears twice
 *  - every deck/lesson has the fields the player needs; links are https
 *  - no unit numbers, email addresses, or phone numbers slipped into the data (a simple pattern check; read your own text too)
 * Exits 1 with a list of problems if anything is wrong.
 */
var fs = require('fs'), path = require('path');
var model = require('../engine/slides-model.js');
var base = path.join(__dirname, '..', 'data');
var read = function (p) { return JSON.parse(fs.readFileSync(path.join(base, p), 'utf8')); };
var problems = [];
function bad(m) { problems.push(m); }

var reqData = read('requirements.json');
var decksMeta = read('decks.json').decks;
var idx = model.indexRequirements(reqData);

var cats = {};
idx.order.forEach(function (r) { (cats[r.category] = cats[r.category] || []).push(r.key); if (!r.category) bad('No category: ' + r.key); });
var deckByCat = {};
decksMeta.forEach(function (d) {
  if (deckByCat[d.category]) bad('Two decks for category ' + d.category);
  deckByCat[d.category] = d;
});
Object.keys(cats).forEach(function (c) { if (!deckByCat[c]) bad('Category without a deck: ' + c); });

var covered = {}, totalSlides = 0, summary = [];
decksMeta.forEach(function (meta) {
  var deck = read(meta.file);
  if (deck.slug !== meta.slug) bad(meta.file + ': slug mismatch');
  if (deck.category !== meta.category) bad(meta.file + ': category mismatch');
  if (!cats[deck.category]) bad(meta.file + ': category has no requirements: ' + deck.category);
  var inDeck = {};
  deck.lessons.forEach(function (l) {
    ['id', 'title'].forEach(function (f) { if (!l[f]) bad(meta.slug + ': lesson missing ' + f); });
    ['teach', 'activity', 'check'].forEach(function (f) { if (!Array.isArray(l[f]) || !l[f].length) bad(meta.slug + '/' + l.id + ': needs ' + f); });
    l.reqs.forEach(function (k) {
      var r = idx.byKey[k];
      if (!r) return bad(meta.slug + '/' + l.id + ': unknown requirement ' + k);
      if (r.category !== deck.category) bad(meta.slug + '/' + l.id + ': ' + k + ' belongs to category ' + r.category);
      if (inDeck[k] || covered[k]) bad('Requirement listed twice: ' + k);
      inDeck[k] = covered[k] = true;
    });
  });
  (cats[deck.category] || []).forEach(function (k) { if (!inDeck[k]) bad(meta.slug + ': missing requirement ' + k); });
  (deck.resources || []).forEach(function (r) { if (!/^https:\/\//.test(r.url)) bad(meta.slug + ': non-https resource ' + r.url); });
  var n = model.buildSlides(deck, reqData).length;
  totalSlides += n; summary.push(meta.slug + ': ' + (cats[deck.category] || []).length + ' requirements, ' + deck.lessons.length + ' lessons, ' + n + ' slides');
  if (/\b(troop|pack|crew)\s*#?\s*\d+|[\w.+-]+@[\w-]+\.\w+|\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/i.test(JSON.stringify(deck))) bad(meta.slug + ': looks like it has a unit number, email address, or phone number');
});
idx.order.forEach(function (r) { if (!covered[r.key]) bad('Requirement not in any deck: ' + r.key); });
reqData.sources.forEach(function (s) { if (!/^https:\/\//.test(s.url)) bad('non-https source ' + s.url); });

if (problems.length) { console.error('PROBLEMS:\n - ' + problems.join('\n - ')); process.exit(1); }
console.log(summary.join('\n'));
console.log('OK: ' + idx.order.length + ' requirements, each in exactly one of ' + decksMeta.length + ' decks (' + totalSlides + ' slides total).');
