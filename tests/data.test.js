/** data.test.js — Le contenu tient ses promesses : forme, liens, absence d'indices et de données personnelles. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { DD, ROOT } = require('./load.js');
const all = DD.cours.flatMap((c) => c.qcm.map((q, i) => ({ ...q, id: c.id + '-' + i })));
const ids = DD.cours.map((c) => c.id);

test('chaque chapitre est complet, avec au moins une question à rédiger', () => {
  assert.equal(new Set(ids).size, ids.length);
  DD.cours.forEach((c) => {
    assert.ok(['comprendre', 'decider', 'agir', 'depasser'].includes(c.fam), c.id);
    ['title', 'src', 'lead'].forEach((k) => assert.ok(c[k], c.id + ' ' + k));
    assert.ok(c.blocks.length >= 5 && c.qcm.length >= 10, c.id);
    assert.ok(DD.ecrits.some((e) => e.ch === c.id), c.id);
  });
});

test('chaque question a des propositions distinctes, une faute possible et une explication', () => {
  all.forEach((q) => {
    assert.ok(q.c.length >= 3 && new Set(q.c).size === q.c.length, q.id);
    assert.ok((q.ok || 1) < q.c.length, q.id);
    assert.ok(q.why && q.why.length > 5, q.id);
  });
  assert.equal(new Set(all.map((q) => q.q)).size, all.length, 'énoncé en double');
});

test('la bonne réponse ne se devine pas à sa longueur', () => {
  const single = all.filter((q) => !q.ok);
  const longest = single.filter((q) => q.c.slice(1).every((x) => x.length < q.c[0].length));
  assert.ok(longest.length / single.length < 0.36, Math.round((longest.length / single.length) * 100) + ' %');
});

test('chaque question rédigée a une grille et un modèle', () => {
  assert.equal(new Set(DD.ecrits.map((e) => e.id)).size, DD.ecrits.length);
  DD.ecrits.forEach((e) => {
    assert.ok(ids.includes(e.ch), e.id);
    assert.ok(e.points.length >= 4 && new Set(e.points).size === e.points.length, e.id);
    assert.ok(e.model.length > 300 && e.min > 0, e.id);
    assert.equal(e.kind === 'cas', Boolean(e.ctx), e.id);
  });
});

test('le balisage est équilibré partout', () => {
  const walk = (x) => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(walk) : []);
  [DD.cours, DD.ecrits, DD.reperes, DD.classer].flatMap(walk).forEach((s) => {
    s.split('\n').forEach((line) => assert.equal((line.match(/\*\*/g) || []).length % 2, 0, line));
    assert.equal((s.match(/«/g) || []).length, (s.match(/»/g) || []).length, s);
  });
});

test('les blocs ont une forme connue, les tableaux sont réguliers, les liens existent', () => {
  const labs = DD.exercices.list().map((g) => g.id);
  DD.cours.forEach((c) => c.blocks.forEach((b) => {
    assert.ok(['p', 'h', 'list', 'table', 'def', 'trap', 'fix', 'link'].includes(b.t), c.id + ' ' + b.t);
    if (b.t === 'table') b.rows.forEach((r) => assert.equal(r.length, b.head.length, c.id + ' : ' + r[0]));
    if (b.t === 'link') assert.ok(labs.includes(b.href.replace('#exercices--', '')), b.href);
  }));
  const refs = [...DD.reperes.auteurs.map((a) => a[3]), ...DD.reperes.sigles.map((s) => s[2]), ...DD.reperes.listes.map((l) => l.ch), ...DD.classer.map((s) => s.ch)];
  refs.forEach((r) => assert.ok(ids.includes(r), r));
});

test('repères : dates croissantes, sigles triés', () => {
  const years = DD.reperes.auteurs.map((a) => Number(a[1]));
  assert.deepEqual(years, years.slice().sort((a, b) => a - b));
  const sigles = DD.reperes.sigles.map((s) => s[0]);
  assert.deepEqual(sigles, sigles.slice().sort((a, b) => a.localeCompare(b, 'fr')));
});

test('index.html charge chaque script du site, une seule fois', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const loaded = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).sort();
  const files = ['engines', 'data', 'core', 'modes'].flatMap((d) => fs.readdirSync(path.join(ROOT, 'js', d)).map((f) => 'js/' + d + '/' + f)).sort();
  assert.deepEqual(loaded, files);
  assert.ok(html.includes(all.length + ' questions, ' + DD.ecrits.length + ' réponses'), 'nombres de la description');
});

/* Règles de forme seulement : ne jamais écrire ici une vraie valeur à interdire. */
test('aucune adresse mail ni chemin personnel', () => {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name === '.git' ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  walk(ROOT).filter((f) => !f.endsWith('.mp3')).forEach((f) => {
    const s = fs.readFileSync(f, 'utf8');
    assert.doesNotMatch(s, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(s, /[A-Z]:[\\/]Users/i, f);
  });
});
