/** exercices.js — Séries courtes : classer, lire une matrice, calculer un total. Le meilleur score est gardé. */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append, p, plural } = DD.util;
  const { head, note, options } = DD.ui;
  const S = DD.store;

  function index(view) {
    append(view, [head('Exercices', "Des séries de cinq à dix situations, tirées au hasard."),
      h('ul', { class: 'cards' }, DD.exercices.list().map((g) => {
        const best = S.state.ex[g.id];
        return h('li', null, h('a', { href: '#exercices--' + g.id }, h('strong', null, g.title), p(g.lead), h('span', { class: 'src' }, best ? 'Meilleur score : ' + best[0] + '/' + best[1] : 'Jamais fait')));
      }))]);
  }

  const say = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + DD.util.num(Math.abs(x), 1) + '\u00a0%';

  /** Rend { el, ready(), check(), reveal() } pour une question à choix ou un calcul. */
  function field(ex, onchange) {
    if (ex.number !== undefined) {
      const input = h('input', { id: 'val', class: 'field', type: 'text', inputmode: 'text', autocomplete: 'off', placeholder: '+0,0', oninput: onchange });
      return { el: h('div', null, h('p', { class: 'statement', html: DD.util.rich(ex.q) }), h('label', { for: 'val', class: 'field-label' }, 'Variation du total, en % (avec son signe)'), input),
        ready: () => /\d/.test(input.value), check: () => DD.exercices.sameNumber(input.value, ex.number), reveal: () => { input.disabled = true; }, right: say(ex.number) };
    }
    const right = [].concat(ex.right);
    const order = [...right, ...ex.choices.map((_, i) => i).filter((i) => !right.includes(i))];
    const q = { q: ex.q, c: order.map((i) => ex.choices[i]), ok: Array.isArray(ex.right) ? right.length : undefined };
    const shown = ex.choices.map((_, i) => order.indexOf(i));
    const opt = options(q, { onchange, order: shown });
    return { el: opt.el, ready: () => opt.picked().length > 0, check: () => DD.notation.judge(q, opt.picked()) === 'juste', reveal: opt.reveal, right: right.map((i) => ex.choices[i]).join(' ; ') };
  }

  function run(view, g) {
    const items = g.serie(Math.random);
    let score = 0;
    let at = 0;
    const step = h('p', { class: 'step' });
    const stage = h('section', { class: 'stage' });
    append(view, [head(g.title, g.lead, { href: '#exercices', label: 'Exercices' }), step, stage]);
    const end = () => {
      S.update((s) => { const old = s.ex[g.id]; if (!old || score / items.length >= old[0] / old[1]) s.ex[g.id] = [score, items.length]; s.camp = { ...s.camp, essai: { id: g.id, note: Math.max(score / items.length, s.camp.essai && s.camp.essai.id === g.id ? s.camp.essai.note : 0) } }; });
      step.textContent = 'Série terminée';
      const again = h('button', { type: 'button', class: 'btn btn-main', onclick: () => DD.app.route() }, 'Nouvelle série');
      stage.replaceChildren(h('p', { class: 'statement' }, plural(score, 'bonne réponse', 'bonnes réponses') + ' sur ' + items.length + '.'), h('div', { class: 'actions' }, again, g.ch ? h('a', { class: 'btn', href: '#cours--' + g.ch }, 'Relire le chapitre') : null, h('a', { class: 'btn', href: '#exercices' }, 'Autre exercice')));
      again.focus({ preventScroll: true });
    };
    const show = () => {
      if (at >= items.length) { end(); return; }
      const ex = items[at];
      step.textContent = 'Situation ' + (at + 1) + ' sur ' + items.length;
      const ok = h('button', { type: 'submit', class: 'btn btn-main', disabled: true }, 'Valider');
      const f = field(ex, () => { ok.disabled = !f.ready(); });
      const bar = h('div', { class: 'actions' }, ok);
      const form = h('form', { onsubmit: (ev) => {
        ev.preventDefault();
        if (!f.ready() || !bar.isConnected) return;
        const right = f.check();
        if (right) score += 1;
        f.reveal();
        at += 1;
        const go = h('button', { type: 'button', class: 'btn btn-main', onclick: show }, 'Continuer');
        const box = h('div', { class: 'feedback', role: 'status' }, right ? note('ok', 'Juste', ex.why) : note('ko', 'Faux', 'Réponse : ' + f.right + '.', ex.why), h('div', { class: 'actions' }, go));
        bar.replaceWith(box);
        go.focus({ preventScroll: true });
        box.scrollIntoView({ block: 'nearest' });
      } }, f.el, bar);
      stage.replaceChildren(form);
      const first = stage.querySelector('input');
      if (at) first.focus({ preventScroll: true });
      if (at && step.getBoundingClientRect().top < 0) step.scrollIntoView({ block: 'start' });
    };
    show();
  }

  DD.modes = DD.modes || {};
  DD.modes.exercices = (view, id) => { const g = DD.exercices.list().find((x) => x.id === id); if (g) run(view, g); else index(view); };
})(window);
