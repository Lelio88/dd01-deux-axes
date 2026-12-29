/** cours.js — Sommaire des chapitres, puis lecture d'un chapitre et de ses entraînements. */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append, plural } = DD.util;
  const { head, blocks, FAM, rank } = DD.ui;
  const S = DD.store;

  function index(view) {
    append(view, [head('Cours', plural(DD.cours.length, 'chapitre') + ", dans l'ordre des neuf séances."),
      h('div', { class: 'toc' }, Object.entries(FAM).map(([fam, name]) => h('section', null, h('h2', null, name),
        h('ul', null, DD.cours.filter((c) => c.fam === fam).map((c) => h('li', null, h('a', { href: '#cours--' + c.id },
          h('span', { class: 'dot-ch', 'aria-hidden': 'true' }, String(rank(c.id))), h('span', null, h('strong', null, c.title), DD.util.p(c.lead), h('span', { class: 'src' }, c.src)))))))))]);
  }

  function chapter(view, c) {
    const next = DD.cours[DD.cours.indexOf(c) + 1];
    const labs = DD.exercices.list().filter((g) => g.ch === c.id);
    S.update((s) => { s.read[c.id] = true; });
    append(view, [h('article', { class: 'chapter' }, head(rank(c.id) + '. ' + c.title, c.lead, { href: '#cours', label: 'Cours' }),
      h('p', { class: 'src' }, FAM[c.fam] + ', ' + c.src), blocks(c.blocks)),
      h('section', { class: 'train' }, h('h2', null, "S'entraîner sur ce chapitre"),
        h('div', { class: 'actions' }, h('a', { class: 'btn btn-main', href: '#questions--' + c.id }, 'Répondre aux ' + c.qcm.length + ' questions'), labs.map((g) => h('a', { class: 'btn', href: '#exercices--' + g.id }, g.title))),
        h('ul', { class: 'links' }, S.writtenOf(c.id).map((e) => h('li', null, h('a', { href: '#rediger--' + e.id }, (e.kind === 'cas' ? 'Cas à rédiger : ' : 'À rédiger : ') + e.q)))),
        next ? h('p', null, h('a', { href: '#cours--' + next.id }, 'Chapitre suivant : ' + next.title)) : null)]);
  }

  DD.modes = DD.modes || {};
  DD.modes.cours = (view, id) => { const c = DD.ui.chapter(id); if (c) chapter(view, c); else index(view); };
})(window);
