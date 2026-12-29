/**
 * accueil.js — La matrice de révision, la prochaine étape, le programme.
 *
 * Choix : une seule étape est mise en avant : ce qui est dû, puis le premier chapitre jamais
 * lu, puis une question à rédiger sur le chapitre le plus en retard, puis un sujet blanc.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append, plural, daysUntil, num } = DD.util;
  const { FAM, rank, matrix } = DD.ui;
  const S = DD.store;
  const EXAM = new Date(2027, 0, 13, 14, 0);
  const PLAN = [
    ['2 et 3 janvier', "Comprendre : cinq chapitres et leurs questions.", '#cours'],
    ['4 et 5 janvier', "Décider et agir : sept chapitres et leurs questions.", '#cours'],
    ['6 et 7 janvier', "Rendre compte et dépasser, puis une question rédigée par chapitre.", '#rediger'],
    ['8 au 10 janvier', "Deux cas pratiques et un sujet blanc de deux heures.", '#sujet'],
    ['12 janvier au soir', "Relire les repères, revoir les questions dues.", '#reperes'],
  ];

  function nextStep() {
    const due = S.due().length;
    if (due) return ['Revoir ' + plural(due, 'question'), "Elles sont dues aujourd'hui.", '#questions'];
    const unread = DD.cours.find((c) => !S.state.read[c.id]);
    if (unread) return ['Lire « ' + unread.title + ' »', "Chapitre " + rank(unread.id) + ", puis ses " + unread.qcm.length + " questions.", '#cours--' + unread.id];
    const again = S.dueWritten()[0];
    if (again) return ['Reprendre une réponse', again.q, '#rediger--' + again.id];
    const late = DD.cours.map((c) => ({ c, ...S.axes(c.id) })).filter((a) => a.material).sort((a, b) => b.x + b.y - a.x - a.y)[0];
    if (late && late.y >= late.x) {
      const e = S.writtenOf(late.c.id).find((x) => !S.graded(x.id)) || S.writtenOf(late.c.id)[0];
      return ['Rédiger une réponse', e.q, '#rediger--' + e.id];
    }
    if (late) return ['Reprendre les questions du chapitre ' + rank(late.c.id), late.c.title + '.', '#questions--' + late.c.id];
    return ['Faire un sujet blanc', "Aucun chapitre ne dépasse le seuil.", '#sujet'];
  }

  function countdown() {
    const d = daysUntil(EXAM);
    if (d < 0 || (d === 0 && Date.now() > EXAM.getTime() + 7200000)) return ['Terminé', "le final est passé"];
    return [d === 0 ? "Aujourd'hui" : d === 1 ? 'Demain' : d + ' jours', "avant le final, mercredi 13 janvier 2027 à 14\u00a0h"];
  }

  /** Pourquoi un chapitre est à réviser, dans les mots de la matrice. */
  function verdict({ x, y, material }) {
    if (!material) return 'sous le seuil';
    return x >= DD.notation.SEUIL && y >= DD.notation.SEUIL ? 'à savoir et à rédiger' : x >= DD.notation.SEUIL ? 'à savoir' : 'à rédiger';
  }

  function row(c) {
    const a = S.axes(c.id);
    const known = S.of(c.id).filter((q) => ['fragile', 'acquise'].includes(S.level(q.id))).length;
    const done = S.writtenOf(c.id).filter((e) => S.graded(e.id) && S.state.w[e.id].ratio >= S.GOOD).length;
    return h('li', null, h('a', { class: 'ch-row' + (a.material ? ' is-material' : ''), href: '#cours--' + c.id },
      h('span', { class: 'dot-ch', 'aria-hidden': 'true' }, String(rank(c.id))), h('strong', null, c.title),
      h('span', { class: 'ch-n' }, known + '/' + c.qcm.length + ' sues'), h('span', { class: 'ch-n' }, done + '/' + S.writtenOf(c.id).length + ' rédigées'),
      h('span', { class: 'ch-v' }, verdict(a))));
  }

  function reset() {
    let armed = false;
    const b = h('button', { type: 'button', class: 'linkish', onclick: () => {
      if (!armed) { armed = true; b.textContent = 'Confirmer : tout effacer'; return; }
      S.reset();
      DD.app.route();
    } }, 'Effacer ma progression');
    return b;
  }

  DD.modes = DD.modes || {};
  DD.modes.accueil = (view) => {
    const [big, small] = countdown();
    const [title, why, href] = nextStep();
    const material = DD.cours.filter((c) => S.axes(c.id).material).length;
    const last = S.state.exams[S.state.exams.length - 1];
    append(view, [DD.jeu.banniere(),
      h('div', { class: 'hero' },
        h('header', { class: 'hero-text' }, h('h1', null, 'DD01, sur deux axes'),
          h('p', { class: 'count' }, h('strong', null, big), ' ' + small),
          h('div', { class: 'next' }, h('p', { class: 'next-title' }, title), h('p', null, why), h('a', { class: 'btn btn-main', href }, 'Commencer')),
          h('p', { class: 'small' }, "Le final compte pour 50\u00a0% et élimine sous 7/20. Son format n'est pas annoncé : entraîne-toi à répondre et à rédiger.")),
        h('section', { class: 'hero-matrix', 'aria-labelledby': 'mat' }, h('h2', { id: 'mat' }, material ? plural(material, 'chapitre matériel', 'chapitres matériels') : 'Plus aucun chapitre matériel'), matrix(),
          h('p', { class: 'small' }, "La règle du cours 5, appliquée à tes révisions : un chapitre est matériel s'il atteint 3 sur l'un au moins des deux axes. Fais-les tous descendre en bas à gauche."))),
      S.saveFailed ? DD.ui.note('trap', 'Attention', "Ton navigateur n'enregistre pas la progression (navigation privée ou stockage plein).") : null,
      h('section', { class: 'chapters' }, Object.entries(FAM).map(([fam, name]) => h('div', null, h('h2', null, name), h('ol', null, DD.cours.filter((c) => c.fam === fam).map(row))))),
      h('section', { class: 'plan-wrap' }, h('h2', null, 'Programme proposé'), h('ol', { class: 'plan' }, PLAN.map(([d, what, to]) => h('li', null, h('strong', null, d), h('a', { href: to }, what)))),
        last ? h('p', null, 'Dernier sujet blanc : ', h('strong', null, num(last.note, 1) + '/20'), '.') : null),
      h('p', { class: 'foot' }, 'Ta progression reste dans ce navigateur. ', reset())]);
  };
})(window);
