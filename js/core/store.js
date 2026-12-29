/**
 * store.js — Progression de l'élève, gardée dans le navigateur (localStorage).
 *
 * q : questions fermées { box, due } ; w : questions rédigées { text, ticked, ratio, box, due }
 * axes(ch) : position d'un chapitre dans la matrice, de 1 (su) à 4 (rien fait) sur chaque axe
 *
 * Choix : une réussite avant l'échéance ne fait pas monter le niveau. Revoir deux fois dans la
 * même heure ne prouve rien ; réussir après un délai, si.
 * Invariant : un stockage absent, plein ou abîmé ne bloque jamais le site.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const KEY = 'dd01-deux-axes';
  const DAY = 86400000;
  const DELAY = [0, 1, 3, 5, 7];
  const GOOD = 0.75;
  const defaults = () => ({ version: 1, camp: {}, read: {}, q: {}, w: {}, ex: {}, used: {}, exams: [], draft: null, theme: null });
  const isObject = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  const same = (model, value) => (Array.isArray(model) ? Array.isArray(value) : isObject(model) ? isObject(value) : model === null || typeof model === typeof value);

  const questions = DD.cours.flatMap((c) => c.qcm.map((q, i) => ({ ...q, id: c.id + '-' + i, ch: c.id })));
  const byId = Object.fromEntries(questions.map((q) => [q.id, q]));
  const written = Object.fromEntries(DD.ecrits.map((e) => [e.id, e]));

  function load() {
    const base = defaults();
    try {
      const raw = JSON.parse(root.localStorage.getItem(KEY));
      if (!isObject(raw) || raw.version !== 1) return base;
      return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, k in raw && same(v, raw[k]) ? raw[k] : v]));
    } catch (e) { return base; }
  }

  let state = load();
  let saveFailed = false;
  function update(fn) {
    fn(state);
    try { root.localStorage.setItem(KEY, JSON.stringify(state)); saveFailed = false; } catch (e) { saveFailed = true; }
  }

  /** Nouvelle fiche de répétition après une réussite ou un échec. */
  function next(old, right) {
    if (right && old && old.box >= 1 && old.due > Date.now()) return { box: old.box, due: old.due };
    const box = right ? Math.min(DELAY.length - 1, ((old && old.box) || 0) + 1) : 0;
    return { box, due: Date.now() + DELAY[box] * DAY };
  }

  const answer = (id, right) => update((s) => { s.q[id] = next(s.q[id], right); });
  function grade(id, ticked) {
    const ratio = DD.notation.ratio(written[id], ticked);
    update((s) => { const old = s.w[id]; s.w[id] = { ...(old || {}), ...next(old && old.box !== undefined ? old : null, ratio >= GOOD), ticked: ticked.slice(), ratio }; });
    return ratio;
  }
  const draftText = (id, text) => update((s) => { s.w[id] = { ...(s.w[id] || {}), text }; });

  const level = (id) => { const c = state.q[id]; return !c ? 'neuve' : c.box >= 2 ? 'acquise' : c.box === 1 ? 'fragile' : 'ratee'; };
  const graded = (id) => !!state.w[id] && Number.isFinite(state.w[id].ratio);
  const LEFT = { neuve: 1, ratee: 1, fragile: 1 / 3, acquise: 0 };
  const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);
  const of = (ch) => questions.filter((q) => q.ch === ch);
  const writtenOf = (ch) => DD.ecrits.filter((e) => e.ch === ch);

  function axes(ch) {
    const savoir = mean(of(ch).map((q) => LEFT[level(q.id)]));
    const rediger = mean(writtenOf(ch).map((e) => (graded(e.id) ? (state.w[e.id].ratio >= GOOD ? 0 : 1 - state.w[e.id].ratio) : 1)));
    const x = DD.notation.level(savoir);
    const y = DD.notation.level(rediger);
    return { x, y, material: DD.notation.material(x, y) };
  }

  const now = () => Date.now();
  DD.store = {
    get state() { return state; },
    get saveFailed() { return saveFailed; },
    GOOD, questions, byId, written, update, answer, grade, draftText, level, graded, of, writtenOf, axes,
    due: () => questions.filter((q) => state.q[q.id] && state.q[q.id].due <= now()),
    dueWritten: () => DD.ecrits.filter((e) => graded(e.id) && state.w[e.id].due <= now()),
    fresh: () => questions.filter((q) => !state.q[q.id]),
    reset() { state = { ...defaults(), theme: state.theme }; update(() => {}); },
  };
})(window);
