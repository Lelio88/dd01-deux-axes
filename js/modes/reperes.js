/** reperes.js — Auteurs, dates, sigles et listes : à filtrer, à cacher pour se tester, à imprimer. */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append } = DD.util;
  const { head, table } = DD.ui;
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  DD.modes = DD.modes || {};
  DD.modes.reperes = (view) => {
    const R = DD.reperes;
    const lists = h('div', { class: 'lists' }, R.listes.map((l) => h('details', { class: 'recite' }, h('summary', null, l.title), h('ol', null, l.items.map((i) => h('li', null, i))))));
    const all = h('button', { type: 'button', class: 'btn', onclick: () => {
      const open = [...lists.children].some((d) => !d.open);
      [...lists.children].forEach((d) => { d.open = open; });
      all.textContent = open ? 'Tout cacher' : 'Tout montrer';
    } }, 'Tout montrer');
    const authors = table(['Auteur', 'Date', 'Idée'], R.auteurs.map((a) => a.slice(0, 3)));
    const sigles = table(['Sigle', 'Sens'], R.sigles.map((s) => ['**' + s[0] + '**', s[1]]));
    const none = h('p', { role: 'status' });
    const filter = h('input', { id: 'filtre', class: 'field', type: 'search', placeholder: 'Porter, vigilance, 1987…', oninput: () => {
      const key = plain(filter.value.trim());
      const rows = [authors, sigles, dates].flatMap((t) => [...t.querySelectorAll('tbody tr')]);
      rows.forEach((r) => { r.hidden = !plain(r.textContent).includes(key); });
      none.textContent = rows.every((r) => r.hidden) ? 'Aucun repère ne correspond.' : '';
    } });
    const dates = table(['Année', 'Événement'], R.dates);
    append(view, [head('Repères', "Ce qui s'apprend par cœur. Récite chaque liste avant de l'ouvrir."),
      h('section', null, h('h2', null, 'Listes à réciter'), h('div', { class: 'actions no-print' }, all), lists),
      h('div', { class: 'filter no-print' }, h('label', { for: 'filtre', class: 'field-label' }, 'Chercher un auteur, une date ou un sigle'), filter, none),
      h('section', null, h('h2', null, 'Auteurs'), authors), h('section', null, h('h2', null, 'Dates'), dates), h('section', null, h('h2', null, 'Sigles'), sigles),
      h('div', { class: 'actions no-print' }, h('button', { type: 'button', class: 'btn', onclick: () => { [...lists.children].forEach((d) => { d.open = true; }); root.print(); } }, 'Imprimer les repères'),
        h('a', { class: 'btn', href: '#exercices--auteurs' }, 'Se tester sur les auteurs'), h('a', { class: 'btn', href: '#exercices--sigles' }, 'Se tester sur les sigles'))]);
  };
})(window);
