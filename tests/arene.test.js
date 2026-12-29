/** arene.test.js — L'arène trouve dans js/core/monde.js tout ce qu'elle demande : allié, sons, répliques, visages. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { ROOT } = require('./load.js');
const lire = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const C = globalThis.DD01.campagne;

/* Un faux espace de noms : monde.js et portrait.js n'y prennent que des fonctions, jamais appelées ici. */
const vide = () => new Proxy({}, { get: () => () => '' });
const X = { store: vide(), util: vide(), ui: vide(), sons: vide(), campagne: C };
const bac = { window: { DD01: X }, document: {} };
['js/core/monde.js', 'js/core/portrait.js'].forEach((f) => vm.runInNewContext(lire(f), bac));

test('chaque site fournit son allié, ses trois bravos et ses répliques d\'arène', () => {
  assert.ok(C.persos[X.monde.allie]);
  assert.equal(X.monde.bravo.length, 3);
  const adversaire = C.persos[C.adversaire].nom;
  ['defi', 'rage', 'raille'].forEach((k) => assert.ok(X.monde[k].startsWith(adversaire + ' : «'), k));
});

test('chaque décor de mission a une ambiance que le synthétiseur connaît', () => {
  const connues = [...lire('js/core/ambiance.js').matchAll(/^ {6}(\w+): \(\) =>/gm)].map((m) => m[1]);
  assert.ok(connues.includes('tension'));
  C.missions.forEach((m) => assert.ok(connues.includes(X.monde.ambiances[m.decor]), m.id + ' : ' + m.decor));
  assert.match(lire('js/core/sons.js'), new RegExp('^ {4}' + X.monde.timbre.coup + ': ', 'm'));
});

test('chaque personnage a de quoi changer d\'humeur', () => {
  Object.entries(C.persos).forEach(([id, p]) => {
    const svg = X.portrait(p.portrait);
    ['yeux', 'bouche', 'sourire', 'grimace'].forEach((c) => assert.ok(svg.includes('class="' + c), id + ' : ' + c));
  });
});

test('les six fins de l\'histoire sont toutes atteignables, et la meilleure demande de vrais choix', () => {
  const P = globalThis.DD01.partie;
  const decisions = C.missions.filter((m) => [...m.intro, ...m.outro].some((b) => b.options));
  const compte = {};
  const total = 3 ** decisions.length;
  for (let n = 0; n < total; n++) {
    const choix = Object.fromEntries(decisions.map((m, k) => [m.id, Math.floor(n / 3 ** k) % 3]));
    const b = { impact: 0, finances: 0, ...P.bilan(C.missions, choix) };
    const fin = X.monde.fins.find((f) => f.si(b, choix));
    compte[fin.id] = (compte[fin.id] || 0) + 1;
  }
  X.monde.fins.forEach((f) => assert.ok(compte[f.id] > total * 0.01, f.id + ' : ' + compte[f.id] + ' sur ' + total));
  assert.ok(compte.modele < total * 0.3, 'la meilleure fin ne tombe pas au hasard');
});
