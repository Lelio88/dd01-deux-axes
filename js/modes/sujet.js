/**
 * sujet.js — Sujet blanc : tirage, chronomètre, copie, puis correction et auto-évaluation.
 *
 * Le brouillon (state.draft) garde tout : recharger la page ne fait rien perdre. Il passe par
 * deux phases, 'copie' puis 'correction' ; la note n'est enregistrée qu'à la fin de la seconde.
 * Invariant : le chronomètre se déduit de l'heure de fin, jamais d'un compteur.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append, p, num, plural } = DD.util;
  const { head, note, options, table, grille, quote } = DD.ui;
  const S = DD.store;
  const N = DD.notation;
  const NOTE_MIN = 7;
  let timer = null;
  const formatOf = (d) => N.FORMATS.find((f) => f.id === d.format);
  const used = (id) => S.state.used[id] || 0;
  const time = (m) => (m < 60 ? m + ' minutes' : m / 60 + ' heures');

  function start(f) {
    const qs = DD.tirage.draw(S.questions, f.qcm, Math.random, used);
    const pick = (kind, n) => DD.tirage.draw(DD.ecrits.filter((e) => e.kind === kind), n, Math.random, used);
    const written = [...pick('cours', f.cours), ...pick('cas', f.cas)];
    S.update((s) => {
      s.draft = { format: f.id, phase: 'copie', end: Date.now() + f.minutes * 60000, ids: qs.map((q) => q.id), orders: qs.map((q) => DD.tirage.shuffle(q.c.map((_, i) => i), Math.random)), picks: qs.map(() => []), wids: written.map((e) => e.id), texts: written.map(() => ''), ticks: written.map(() => []) };
      [...qs, ...written].forEach((q) => { s.used[q.id] = (s.used[q.id] || 0) + 1; });
    });
    DD.app.route();
  }

  function describe(f) {
    const parts = [f.qcm ? f.qcm + ' questions fermées (' + f.pts.qcm + ' points)' : null, f.cours ? f.cours + ' questions de cours (' + f.cours * f.pts.cours + ' points)' : null, f.cas ? 'un cas pratique (' + f.pts.cas + ' points)' : null];
    return time(f.minutes) + ' : ' + parts.filter(Boolean).join(', ') + '.';
  }

  function intro(view) {
    append(view, [head('Sujet blanc', "Choisis un format. Rien n'est corrigé avant que tu rendes ta copie."),
      note('fix', "Ce que l'on ne sait pas", "Les documents du cours ne disent ni le format du final, ni si des documents sont autorisés. Ces formats sont des hypothèses ; demande à l'enseignant."),
      h('ul', { class: 'cards' }, N.FORMATS.map((f, i) => h('li', null, h('div', { class: 'card' }, h('strong', null, f.name), p(describe(f)), h('button', { type: 'button', class: 'btn' + (i ? '' : ' btn-main'), onclick: () => start(f) }, 'Commencer'))))),
      S.state.exams.length ? h('section', null, h('h2', null, 'Tes sujets'), table(['Date', 'Format', 'Note'], S.state.exams.slice().reverse().map((e) => [new Date(e.date).toLocaleDateString('fr-FR'), (N.FORMATS.find((f) => f.id === e.format) || {}).name || '', num(e.note, 1) + '/20']))) : null]);
  }

  /* --- Copie --- */
  function clock(el) {
    const paint = () => {
      const d = S.state.draft;
      if (!d || d.phase !== 'copie') return;
      const left = Math.max(0, Math.ceil((d.end - Date.now()) / 1000));
      el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      el.classList.toggle('late', left < 300);
      if (!left) handOver();
    };
    clearInterval(timer);
    timer = setInterval(() => { if (el.isConnected) paint(); else clearInterval(timer); }, 1000);
    paint();
  }

  function handOver() {
    clearInterval(timer);
    const d = S.state.draft;
    d.ids.forEach((id, i) => S.answer(id, N.judge(S.byId[id], d.picks[i]) === 'juste'));
    S.update((s) => { s.draft.phase = 'correction'; });
    DD.app.route();
  }

  /** Rendre la copie demande deux clics : le premier annonce ce qui reste vide. */
  function handIn() {
    const b = h('button', { type: 'button', class: 'btn btn-main', onclick: () => {
      if (b.dataset.armed) { handOver(); return; }
      const d = S.state.draft;
      const blank = d.picks.filter((x) => !x.length).length + d.texts.filter((t) => !t.trim()).length;
      b.dataset.armed = '1';
      b.textContent = 'Confirmer' + (blank ? ', ' + plural(blank, 'réponse') + (blank > 1 ? ' vides' : ' vide') : '');
      setTimeout(() => { delete b.dataset.armed; b.textContent = 'Rendre la copie'; }, 5000);
    } }, 'Rendre la copie');
    return b;
  }

  function prompt(e, i) {
    return [h('h3', null, 'Question rédigée ' + (i + 1) + ', ' + num(formatOf(S.state.draft).pts[e.kind]) + ' points'), e.ctx ? quote(e.ctx, 'Énoncé') : null, p('**' + e.q + '**')];
  }

  function copy(view) {
    const d = S.state.draft;
    const el = h('strong', { class: 'clock', role: 'timer', 'aria-label': 'Temps restant' });
    const closed = d.ids.map((id, i) => {
      const opt = options(S.byId[id], { picked: d.picks[i], order: d.orders[i], onchange: () => S.update(() => { d.picks[i] = opt.picked(); }) });
      return h('li', null, opt.el);
    });
    const open = d.wids.map((id, i) => {
      const e = S.written[id];
      const area = h('textarea', { class: 'field copy', rows: e.kind === 'cas' ? '16' : '10', 'aria-label': 'Réponse à la question rédigée ' + (i + 1), oninput: () => S.update(() => { d.texts[i] = area.value; }) });
      area.value = d.texts[i];
      return h('section', { class: 'stage' }, prompt(e, i), area);
    });
    append(view, [h('h1', { class: 'sr' }, 'Sujet blanc en cours'), h('div', { class: 'exam-bar' }, el, h('span', { class: 'small' }, formatOf(d).name), handIn()),
      closed.length ? h('section', null, h('h2', null, 'Questions fermées'), h('ol', { class: 'exam-qs' }, closed)) : null, open.length ? h('section', null, h('h2', null, 'Questions rédigées'), open) : null]);
    clock(el);
  }

  /* --- Correction --- */
  const score = (d) => N.total(formatOf(d), d.ids.map((id, i) => N.judge(S.byId[id], d.picks[i])), d.wids.map((id, i) => ({ kind: S.written[id].kind, ratio: N.ratio(S.written[id], d.ticks[i]) })));

  function fixed(id, picked) {
    const q = S.byId[id];
    const v = N.judge(q, picked);
    const say = (list) => list.map((i) => q.c[i]).join(' ; ');
    return h('details', { class: 'fix fix-' + v }, h('summary', null, h('b', null, { juste: 'Juste', faux: 'Faux', vide: 'Vide' }[v]), h('span', { html: DD.util.rich(q.q) })),
      v === 'faux' ? p('Ta réponse : ' + say(picked)) : null, p('**Bonne réponse :** ' + say(N.rightOnes(q))), p(q.why), h('p', null, h('a', { href: '#cours--' + q.ch }, 'Voir le chapitre')));
  }

  function correction(view) {
    const d = S.state.draft;
    const live = h('p', { class: 'live', role: 'status' });
    const paint = () => {
      const t = score(d);
      live.replaceChildren(h('strong', null, num(t.note, 1) + '/20'), ' ' + [d.ids.length ? 'Questions fermées : ' + t.right + ' justes sur ' + d.ids.length + '.' : null, d.wids.length ? 'Rédaction : ' + num(t.redac, 1) + ' points, selon ce que tu coches.' : null, t.note < NOTE_MIN ? 'Sous la note éliminatoire de 7.' : null].filter(Boolean).join(' '));
    };
    const save = () => {
      const t = score(d);
      d.wids.forEach((id, i) => S.grade(id, d.ticks[i]));
      S.update((s) => { s.draft = null; s.exams = [...s.exams, { date: Date.now(), format: d.format, note: t.note }]; });
      root.location.hash = S.state.camp.sujet ? '#campagne--assemblee' : '#accueil';
    };
    append(view, [head('Correction', d.wids.length ? "Relis tes réponses, coche ce qu'elles contiennent, puis enregistre ta note." : null), live,
      d.wids.length ? h('section', null, h('h2', null, 'Questions rédigées'), d.wids.map((id, i) => {
        const e = S.written[id];
        return h('section', { class: 'stage' }, prompt(e, i), h('div', { class: 'my-copy' }, d.texts[i].trim() || 'Tu as laissé cette question vide.'), grille(e, d.ticks[i], (t) => { S.update(() => { d.ticks[i] = t; }); paint(); }));
      })) : null,
      d.ids.length ? h('section', null, h('h2', null, 'Questions fermées'), d.ids.map((id, i) => fixed(id, d.picks[i]))) : null,
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn btn-main', onclick: save }, 'Enregistrer ma note'))]);
    paint();
  }

  /** Un brouillon abîmé ou d'une ancienne version du contenu est abandonné. */
  const valid = (d) => !!formatOf(d) && ['ids', 'orders', 'picks', 'wids', 'texts', 'ticks'].every((k) => Array.isArray(d[k])) && Number.isFinite(d.end)
    && d.ids.every((id, i) => S.byId[id] && d.orders[i] && S.byId[id].c.length === d.orders[i].length && Array.isArray(d.picks[i]))
    && d.wids.every((id, i) => S.written[id] && typeof d.texts[i] === 'string' && Array.isArray(d.ticks[i]));

  DD.modes = DD.modes || {};
  DD.modes.sujet = (view) => {
    if (S.state.draft && !valid(S.state.draft)) S.update((s) => { s.draft = null; });
    const d = S.state.draft;
    if (!d) intro(view);
    else if (d.phase === 'correction') correction(view);
    else copy(view);
  };
})(window);
