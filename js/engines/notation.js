/**
 * notation.js — Tout ce qui se calcule : correction, note d'un sujet, matérialité d'un chapitre.
 *
 * judge     : une question fermée est juste si toutes les bonnes cases, et elles seules, sont cochées
 * ratio     : part des points attendus présents dans une réponse rédigée
 * total     : note sur 20 d'un sujet, selon les poids du format
 * level     : ce qu'il reste à apprendre (0 à 1) devient une note de 1 à 4, comme dans une matrice
 * material  : un chapitre est à réviser s'il atteint le seuil sur l'un AU MOINS des deux axes
 *
 * Choix : la règle « l'un ou l'autre » est celle du cours 5. Le site l'applique à tes révisions
 * pour que tu la pratiques à chaque visite.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const SEUIL = 3;

  const rightOnes = (q) => Array.from({ length: q.ok || 1 }, (_, i) => i);
  function judge(q, picked) {
    if (!picked || !picked.length) return 'vide';
    const want = rightOnes(q);
    return picked.length === want.length && want.every((i) => picked.includes(i)) ? 'juste' : 'faux';
  }
  const ratio = (e, ticked) => (e.points.length ? ticked.length / e.points.length : 0);

  /**
   * Formats de sujet blanc. `qcm` et `cours` : nombre de questions ; `pts` : points sur 20.
   * Le format réel n'est pas annoncé : ce sont des hypothèses, pas des annales.
   */
  const FORMATS = [
    { id: 'mixte', name: 'Mixte', minutes: 120, qcm: 20, cours: 2, cas: 1, pts: { qcm: 8, cours: 3, cas: 6 } },
    { id: 'redige', name: 'Tout rédigé', minutes: 120, qcm: 0, cours: 4, cas: 1, pts: { qcm: 0, cours: 3, cas: 8 } },
    { id: 'qcm', name: 'QCM seul', minutes: 30, qcm: 30, cours: 0, cas: 0, pts: { qcm: 20, cours: 0, cas: 0 } },
  ];

  /** verdicts : liste de judge() ; written : liste de { kind, ratio }. */
  function total(format, verdicts, written) {
    const right = verdicts.filter((v) => v === 'juste').length;
    const qcm = verdicts.length ? (right / verdicts.length) * format.pts.qcm : 0;
    const redac = written.reduce((s, w) => s + w.ratio * format.pts[w.kind], 0);
    return { right, qcm, redac, note: qcm + redac };
  }

  function level(remaining) {
    if (remaining <= 0) return 1;
    return remaining <= 1 / 3 + 1e-9 ? 2 : remaining <= 2 / 3 + 1e-9 ? 3 : 4;
  }
  const material = (x, y, seuil) => x >= (seuil || SEUIL) || y >= (seuil || SEUIL);

  DD.notation = { SEUIL, FORMATS, rightOnes, judge, ratio, total, level, material };
})(typeof window !== 'undefined' ? window : globalThis);
