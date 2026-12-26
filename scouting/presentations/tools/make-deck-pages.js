#!/usr/bin/env node
/* Writes scouting/presentations/<slug>/index.html for every deck in data/decks.json from deck-page.template.html.
 * Run after adding a deck:  node scouting/presentations/tools/make-deck-pages.js */
var fs = require('fs'), path = require('path');
var root = path.join(__dirname, '..');
var tpl = fs.readFileSync(path.join(__dirname, 'deck-page.template.html'), 'utf8');
var decks = JSON.parse(fs.readFileSync(path.join(root, 'data', 'decks.json'), 'utf8')).decks;
decks.forEach(function (d) {
  var dir = path.join(root, d.slug);
  fs.mkdirSync(dir, { recursive: true });
  var html = tpl.replace(/__SLUG__/g, d.slug).replace(/__TITLE__/g, d.title.replace(/&/g, '&amp;'));
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('wrote ' + d.slug + '/index.html');
});
