/**
 * rediger.js — Questions de cours et cas à rédiger, puis à comparer à une grille.
 *
 * Le texte est enregistré à chaque frappe. La réponse modèle n'apparaît qu'après avoir écrit
 * ou choisi de la voir : la chercher d'abord est ce qui fait apprendre.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append, p, plural, num } = DD.util;
  const { head, note, grille, chapter, rank, quote } = DD.ui;
  const S = DD.store;
  const MOTS_MIN = 40;
  const words = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);

  /** Première phrase de l'énoncé, coupée sur un mot si elle est longue. */
  const titre = (ctx) => { const t = ctx.replace(/[*`]/g, '').split(/(?<=[.!?])\s/)[0]; return t.length <= 110 ? t : t.slice(0, 110).replace(/\s+\S*$/, '') + '…'; };
  const status = (e) => (S.graded(e.id) ? num(S.state.w[e.id].ratio * 100, 0) + '\u00a0%' : S.state.w[e.id] && S.state.w[e.id].text ? 'brouillon' : 'à faire');
  const item = (e) => h('li', null, h('a', { class: 'w-row', href: '#rediger--' + e.id }, h('span', { class: 'dot-ch', 'aria-hidden': 'true' }, String(rank(e.ch))),
    h('span', null, h('strong', null, e.kind === 'cas' ? titre(e.ctx) : e.q), h('span', { class: 'src' }, chapter(e.ch).title + ', ' + e.min + ' minutes')), h('span', { class: 'ch-v' }, status(e))));

  function index(view) {
    const of = (kind) => DD.ecrits.filter((e) => e.kind === kind);
    append(view, [head('Rédiger', "Écris d'abord, de mémoire. Ensuite seulement, compare ta réponse à la grille."),
      h('section', null, h('h2', null, 'Cas pratiques'), h('ul', { class: 'rows' }, of('cas').map(item))),
      h('section', null, h('h2', null, 'Questions de cours'), h('ul', { class: 'rows' }, of('cours').map(item)))]);
  }

  function compare(e, slot) {
    let ticked = (S.state.w[e.id] && S.state.w[e.id].ticked) || [];
    const saved = h('p', { role: 'status', class: 'small' });
    const next = DD.ecrits[(DD.ecrits.indexOf(e) + 1) % DD.ecrits.length];
    slot.replaceChildren(grille(e, ticked, (t) => { ticked = t; saved.textContent = ''; }), h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn btn-main', onclick: () => {
        const ratio = S.grade(e.id, ticked);
        saved.textContent = ratio >= S.GOOD ? "Enregistré. Cette question reviendra dans quelques jours." : "Enregistré. Relis les points manquants, puis réécris ta réponse demain sans regarder.";
      } }, 'Enregistrer mon évaluation'),
      h('a', { class: 'btn', href: '#cours--' + e.ch }, 'Relire le chapitre'), h('a', { class: 'btn', href: '#rediger--' + next.id }, 'Question suivante')), saved);
  }

  function write(view, e) {
    const text = (S.state.w[e.id] && S.state.w[e.id].text) || '';
    const count = h('span', { class: 'small' });
    const area = h('textarea', { id: 'copie', class: 'field copy', rows: e.kind === 'cas' ? '16' : '10', oninput: () => { S.draftText(e.id, area.value); paint(); } });
    area.value = text;
    /* En mission, la grille n'apparaît qu'après une vraie réponse : cocher une copie vide n'apprend rien. */
    const min = view.classList.contains('greffe') ? MOTS_MIN : 0;
    const paint = () => { const n = words(area.value); count.textContent = plural(n, 'mot') + (n < min ? ', il en faut ' + min + ' pour comparer' : ''); show.disabled = n < min; };
    const slot = h('div', { class: 'compare' });
    const show = h('button', { type: 'button', class: 'btn btn-main', onclick: () => { compare(e, slot); slot.scrollIntoView({ block: 'start' }); slot.querySelector('input').focus({ preventScroll: true }); } }, 'Comparer à la grille');
    paint();
    append(view, [head(e.kind === 'cas' ? 'Cas pratique' : e.q, chapter(e.ch).title + ', environ ' + e.min + ' minutes.', { href: '#rediger', label: 'Rédiger' }),
      e.ctx ? quote(e.ctx, 'Énoncé') : null, e.kind === 'cas' ? p('**' + e.q + '**') : null,
      h('label', { for: 'copie', class: 'field-label' }, 'Ta réponse'), area, h('div', { class: 'actions' }, show, count),
      S.saveFailed ? note('trap', 'Attention', "Ton navigateur n'enregistre pas ton texte. Copie-le ailleurs avant de quitter la page.") : null, slot]);
  }

  DD.modes = DD.modes || {};
  DD.modes.rediger = (view, id) => { const e = Object.prototype.hasOwnProperty.call(S.written, id || '') ? S.written[id] : null; if (e) write(view, e); else index(view); };
})(window);
