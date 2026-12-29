/**
 * questions.js — Entraînement aux questions fermées, avec explication et répétition.
 *
 * Une séance compte 12 questions au plus : les dues d'abord, puis les nouvelles. Une question
 * ratée revient quatre rangs plus loin ; ce second passage n'est pas enregistré, sinon la
 * réussite viendrait de la mémoire immédiate.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append, p, plural } = DD.util;
  const { head, note, options, chapter } = DD.ui;
  const S = DD.store;
  const SIZE = 12;
  const mix = (list) => DD.tirage.shuffle(list, Math.random);

  function compose(ch) {
    if (ch) {
      const order = { ratee: 0, neuve: 1, fragile: 2, acquise: 3 };
      return mix(S.of(ch)).sort((a, b) => order[S.level(a.id)] - order[S.level(b.id)]).slice(0, SIZE);
    }
    const due = mix(S.due()).slice(0, SIZE);
    return [...due, ...DD.tirage.draw(S.fresh(), SIZE - due.length, Math.random)];
  }

  function summary(view, log, ch) {
    const first = log.filter((x) => !x.again);
    const missed = first.filter((x) => x.verdict !== 'juste');
    const e = ch ? S.writtenOf(ch).find((x) => !S.graded(x.id)) : null;
    view.replaceChildren();
    append(view, [head('Séance terminée', plural(first.length - missed.length, 'réponse juste', 'réponses justes') + ' sur ' + first.length + '.'),
      missed.length ? h('section', null, h('h2', null, 'À retenir'), h('ul', { class: 'missed' }, missed.map(({ q }) => h('li', null, p('**' + q.q + '**'), p(DD.notation.rightOnes(q).map((i) => q.c[i]).join(' ; ') + '.'), p(q.why, 'small'))))) : p("Aucune erreur. Ces questions reviendront dans quelques jours."),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn btn-main', onclick: () => DD.app.route() }, 'Nouvelle séance'),
        e ? h('a', { class: 'btn', href: '#rediger--' + e.id }, 'Rédiger sur ce chapitre') : null, h('a', { class: 'btn', href: '#accueil' }, 'Voir la matrice'))]);
    view.focus({ preventScroll: true });
    root.scrollTo(0, 0);
  }

  function ask(stage, item, done) {
    const { q } = item;
    const check = h('button', { type: 'button', class: 'btn btn-main', disabled: true, onclick: () => settle(false) }, 'Valider');
    const opt = options(q, { onchange: () => { check.disabled = !opt.picked().length; } });
    const bar = h('div', { class: 'actions' }, check, h('button', { type: 'button', class: 'btn', onclick: () => settle(true) }, 'Je ne sais pas'));
    function settle(skip) {
      const verdict = skip ? 'vide' : DD.notation.judge(q, opt.picked());
      if (!item.again) S.answer(q.id, verdict === 'juste');
      opt.reveal();
      const right = DD.notation.rightOnes(q).map((i) => q.c[i]).join(' ; ');
      const go = h('button', { type: 'button', class: 'btn btn-main', onclick: () => done(verdict) }, 'Continuer');
      const box = h('div', { class: 'feedback', role: 'status' }, verdict === 'juste' ? note('ok', 'Juste', q.why) : note('ko', verdict === 'faux' ? 'Faux' : 'À apprendre', 'Réponse : ' + right + '.', q.why),
        h('div', { class: 'actions' }, go, h('a', { class: 'btn', href: '#cours--' + q.ch }, 'Voir le chapitre')));
      bar.replaceWith(box);
      go.focus({ preventScroll: true });
      box.scrollIntoView({ block: 'nearest' });
    }
    stage.replaceChildren(h('p', { class: 'src' }, chapter(q.ch).title + (item.again ? ' (deuxième passage)' : '')), opt.el, bar);
  }

  function session(view, ch) {
    const queue = compose(ch).map((q) => ({ q }));
    const log = [];
    if (!queue.length) {
      append(view, [head('Questions', "Rien à revoir aujourd'hui, et tu as vu toutes les questions."), h('div', { class: 'actions' }, h('a', { class: 'btn btn-main', href: '#rediger' }, 'Rédiger une réponse'), h('a', { class: 'btn', href: '#cours' }, 'Choisir un chapitre'))]);
      return;
    }
    const c = chapter(ch);
    const step = h('p', { class: 'step' });
    const stage = h('section', { class: 'stage' });
    append(view, [head(c ? 'Questions : ' + c.title : 'Questions', null, c ? { href: '#cours--' + ch, label: 'Chapitre' } : null), step, stage]);
    const turn = () => {
      const item = queue.shift();
      if (!item) { summary(view, log, ch); return; }
      step.textContent = 'Question ' + (log.length + 1) + ' sur ' + (log.length + queue.length + 1);
      ask(stage, item, (verdict) => {
        log.push({ ...item, verdict });
        if (verdict !== 'juste' && !item.again) queue.splice(Math.min(4, queue.length), 0, { q: item.q, again: true });
        turn();
        const first = stage.querySelector('input');
        if (first) { first.focus({ preventScroll: true }); step.scrollIntoView({ block: 'nearest' }); }
      });
    };
    turn();
  }

  DD.modes = DD.modes || {};
  DD.modes.questions = (view, ch) => session(view, chapter(ch) ? ch : null);
})(window);
