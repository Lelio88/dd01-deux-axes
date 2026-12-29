/**
 * exercices.js — Fabrique les séries d'exercices à partir des données et du hasard.
 *
 * Une question d'exercice : { q, choices, right, why } (right : rang ou liste de rangs),
 * ou { q, number, unit, why } pour un calcul. serie(r) rend une série prête à jouer.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const T = DD.tirage;
  const ENJEUX = ["Prélèvement d'eau", 'Sécurité au travail', 'Déchets de bureau', 'Émissions de GES', 'Mécénat culturel', "Origine des matières premières", 'Innovation produit', 'Égalité professionnelle', 'Protection des données', 'Dialogue avec les riverains'];
  const dec = (x) => String(Math.round(x * 10000) / 10000).replace('.', ',').replace('-', '−');
  const sign = (x) => (x > 0 ? '+' : '') + dec(x);

  const fromSet = (set) => (r) => T.shuffle(set.items, r).slice(0, 10).map(([q, right, why]) => ({ q, choices: set.cats, right, why }));

  function matrice(r) {
    const seuil = T.int(r, 2, 4);
    const names = T.shuffle(ENJEUX, r).slice(0, 5);
    let notes;
    let right;
    do {
      notes = names.map(() => [T.int(r, 1, 5), T.int(r, 1, 5)]);
      right = notes.map((n, i) => (DD.notation.material(n[0], n[1], seuil) ? i : -1)).filter((i) => i >= 0);
    } while (!right.length || right.length === names.length || !right.some((i) => notes[i].some((n) => n < seuil)));
    const one = right.find((i) => notes[i].some((n) => n < seuil));
    return { q: 'Le seuil est fixé à **' + seuil + '**. Quels enjeux sont matériels ?', matrix: names.map((n, i) => [n, ...notes[i]]), seuil,
      choices: names.map((n, i) => n + ' (impact ' + notes[i][0] + ', financier ' + notes[i][1] + ')'), right,
      why: 'Il suffit d\'atteindre ' + seuil + ' sur un axe. Par exemple, « ' + names[one] + ' » est matériel par ' + (notes[one][0] >= seuil ? "l'impact" : 'la finance') + ' seulement.' };
  }

  function intensite(r) {
    const down = T.int(r, 2, 8) * 5;
    const up = T.int(r, 2, 16) * 5;
    const what = T.pick(r, [['émissions de CO2', 'par produit', 'production'], ["consommations d'eau", 'par tonne produite', 'production'], ['déchets', 'par repas servi', 'fréquentation']]);
    const f = (1 - down / 100) * (1 + up / 100);
    const val = Math.round((f - 1) * 1000) / 10;
    return { q: 'Les ' + what[0] + ' ' + what[1] + ' baissent de **' + down + ' %**. La ' + what[2] + ' augmente de **' + up + ' %**. De combien varie le total ?', number: val, unit: '%',
      why: dec(1 - down / 100) + ' × ' + dec(1 + up / 100) + ' = ' + dec(f) + ', soit **' + sign(val) + ' %**. ' + (val > 0 ? "L'intensité baisse, l'impact total augmente." : val < 0 ? "Ici le total baisse aussi, mais moins que l'annonce ne le suggère." : 'Le gain est exactement annulé.') };
  }

  /** Quatre propositions tirées de la même table ; la bonne est repérée après mélange. */
  function quiz(rows, ask, say, why) {
    return (r) => T.shuffle(rows, r).slice(0, 10).map((row) => {
      const others = T.shuffle(rows.filter((x) => say(x) !== say(row)), r).slice(0, 3);
      const choices = T.shuffle([row, ...others], r);
      return { q: ask(row), choices: choices.map(say), right: choices.indexOf(row), why: why(row) };
    });
  }
  const R = () => DD.reperes;

  const list = () => [
    { id: 'matrice', ch: 'materialite', title: 'Lire une matrice', lead: 'Notes, seuil, et la règle « un axe suffit ».', serie: (r) => Array.from({ length: 5 }, () => matrice(r)) },
    { id: 'intensite', ch: 'reporting', title: 'Intensité ou total', lead: 'Retrouver ce que cache un pourcentage par produit.', serie: (r) => Array.from({ length: 5 }, () => intensite(r)) },
    { id: 'auteurs', ch: null, title: 'Qui a dit quoi ?', lead: 'Une idée, quatre auteurs du cours.', serie: quiz(R().auteurs, (a) => a[2], (a) => a[0], (a) => a[0] + ', ' + a[1] + '.') },
    { id: 'sigles', ch: null, title: 'Les sigles', lead: 'Une définition, quatre sigles.', serie: quiz(R().sigles, (s) => s[1].replace(/ : .*/, ''), (s) => s[0], (s) => '**' + s[0] + '** : ' + s[1] + '.') },
    ...DD.classer.map((c) => ({ id: c.id, ch: c.ch, title: c.title, lead: c.lead, serie: fromSet(c) })),
  ];

  /** Compare une saisie comme « +12,5 % » ou « -7 » à la valeur attendue, à 0,1 près. */
  function sameNumber(text, value) {
    const n = Number(String(text).replace(/[−–]/g, '-').replace(',', '.').replace(/[%\s+]/g, ''));
    return String(text).trim() !== '' && Number.isFinite(n) && Math.abs(n - value) <= 0.1 + 1e-9;
  }

  DD.exercices = { list, matrice, intensite, sameNumber };
})(typeof window !== 'undefined' ? window : globalThis);
