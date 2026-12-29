/**
 * ui.js — Composants partagés.
 *
 * blocks  : contenu d'un chapitre ; note : encadré ; options : propositions d'une question
 * matrix  : la matrice 4 × 4 de l'accueil ; grille : points attendus à cocher, réponse modèle
 * Invariant : ces fonctions rendent des nœuds et n'écrivent pas dans le stockage.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, p, paras, rich, num } = DD.util;
  const FAM = { comprendre: 'Comprendre', decider: 'Décider', agir: 'Agir', depasser: 'Rendre compte et dépasser' };
  const chapter = (id) => DD.cours.find((c) => c.id === id);
  const rank = (id) => DD.cours.findIndex((c) => c.id === id) + 1;

  const head = (title, lead, back) => h('header', { class: 'page-head' },
    back ? h('a', { class: 'back', href: back.href }, '← ' + back.label) : null,
    h('h1', null, title), lead ? p(lead, 'lead') : null);
  const note = (kind, label, ...body) => h('div', { class: 'note note-' + kind },
    h('strong', { class: 'note-label' }, label), body.flat().map((b) => (typeof b === 'string' ? p(b) : b)));
  const table = (headRow, rows) => h('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-label': 'Tableau' }, h('table', null,
    h('thead', null, h('tr', null, headRow.map((c) => (c ? h('th', { scope: 'col', html: rich(c) }) : h('td', null))))),
    h('tbody', null, rows.map((r) => h('tr', null, r.map((c) => h('td', { html: rich(c) })))))));
  const list = (items) => h('ul', { class: 'bullets' }, items.map((i) => h('li', { html: rich(i) })));
  const quote = (s, by) => h('figure', { class: 'quote' }, h('blockquote', null, p(s)), h('figcaption', { html: rich(by) }));

  const RENDER = {
    p: (b) => p(b.s), h: (b) => h('h2', null, b.s), list: (b) => list(b.items), table: (b) => table(b.head, b.rows),
    def: (b) => quote(b.s, b.by), trap: (b) => note('trap', 'À ne pas confondre', b.s), fix: (b) => note('fix', 'La diapo et les faits', b.s),
    link: (b) => h('p', null, h('a', { class: 'btn', href: b.href }, b.s)),
  };
  const blocks = (items) => items.map((b) => RENDER[b.t](b));

  let serial = 0;
  /** Propositions mélangées. Rend { el, inputs, picked(), reveal() } ; onchange à chaque clic. */
  function options(q, { picked = [], order, onchange } = {}) {
    const name = 'q' + (++serial);
    const ranks = order || DD.tirage.shuffle(q.c.map((_, i) => i), Math.random);
    const inputs = ranks.map((i) => {
      const input = h('input', { type: q.ok ? 'checkbox' : 'radio', name, value: String(i) });
      input.checked = picked.includes(i);
      if (onchange) input.addEventListener('change', onchange);
      return input;
    });
    const labels = inputs.map((input, k) => h('label', { class: 'choice' }, input, h('span', { html: rich(q.c[ranks[k]]) })));
    const right = DD.notation.rightOnes(q);
    return {
      el: h('fieldset', { class: 'choices' }, h('legend', { html: rich(q.q) }), q.ok ? h('p', { class: 'small' }, 'Plusieurs bonnes réponses : il les faut toutes.') : null, labels),
      inputs, order: ranks,
      picked: () => inputs.filter((i) => i.checked).map((i) => Number(i.value)),
      reveal() {
        inputs.forEach((input, k) => {
          input.disabled = true;
          const ok = right.includes(ranks[k]);
          if (!ok && !input.checked) return;
          labels[k].classList.add(ok ? 'is-right' : 'is-wrong');
          labels[k].appendChild(h('span', { class: 'tag' }, ok ? 'Juste' : 'Faux'));
        });
      },
    };
  }

  /** Axe horizontal : à savoir (questions). Axe vertical : à rédiger. */
  function matrix() {
    const at = DD.cours.map((c) => ({ c, ...DD.store.axes(c.id) }));
    const cells = [4, 3, 2, 1].flatMap((y) => [1, 2, 3, 4].map((x) => {
      const zone = (x >= DD.notation.SEUIL ? 1 : 0) + (y >= DD.notation.SEUIL ? 1 : 0);
      return h('div', { class: 'cell zone-' + zone, style: { 'grid-column': String(x + 1), 'grid-row': String(5 - y) } },
        at.filter((a) => a.x === x && a.y === y).map(({ c }) => h('a', { class: 'dot-ch', href: '#cours--' + c.id, title: c.title, 'aria-label': rank(c.id) + ', ' + c.title + ' : à savoir ' + x + ' sur 4, à rédiger ' + y + ' sur 4' }, String(rank(c.id)))));
    }));
    const ticks = [1, 2, 3, 4].flatMap((n) => [h('span', { class: 'tick', 'aria-hidden': 'true', style: { 'grid-column': '1', 'grid-row': String(5 - n) } }, String(n)), h('span', { class: 'tick', 'aria-hidden': 'true', style: { 'grid-column': String(n + 1), 'grid-row': '5' } }, String(n))]);
    return h('figure', { class: 'matrix-wrap' }, h('div', { class: 'axis-y', 'aria-hidden': 'true' }, 'Reste à rédiger'), h('div', { class: 'matrix' }, cells, ticks),
      h('div', { class: 'axis-x', 'aria-hidden': 'true' }, 'Reste à savoir'));
  }

  /** Grille d'auto-évaluation d'une réponse rédigée. onchange reçoit la liste des rangs cochés. */
  function grille(e, ticked, onchange) {
    const score = h('strong', null);
    const boxes = e.points.map((_, i) => { const b = h('input', { type: 'checkbox', onchange: () => { paint(); onchange(get()); } }); b.checked = ticked.includes(i); return b; });
    const get = () => boxes.map((b, i) => (b.checked ? i : -1)).filter((i) => i >= 0);
    const paint = () => { score.textContent = num(DD.notation.ratio(e, get()) * 100, 0) + '\u00a0%'; };
    paint();
    return h('div', { class: 'grille' },
      h('fieldset', { class: 'choices' }, h('legend', null, 'Coche ce que ta réponse contient vraiment'),
        e.points.map((s, i) => h('label', { class: 'choice' }, boxes[i], h('span', { html: rich(s) }))), h('p', { class: 'small' }, 'Points présents : ', score)),
      h('section', { class: 'model' }, h('h3', null, 'Une réponse possible'), paras(e.model)));
  }

  DD.ui = { FAM, chapter, rank, head, note, table, list, quote, blocks, options, matrix, grille };
})(window);
