/**
 * monde.js — Branche le jeu sur DD01 : deux jauges, des décisions, et six fins possibles.
 *
 * Pendant une épreuve, une erreur coûte sur l'axe le plus haut, et trois justes d'affilée
 * relèvent le plus bas : il faut tenir les deux. Les décisions prises dans les scènes, elles,
 * s'additionnent sur toute l'histoire : elles changent le départ des épreuves et choisissent l'épilogue.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const S = DD.store;
  const { h, p } = DD.util;
  const RANG = { ratee: 0, neuve: 1, fragile: 2, acquise: 3 };
  const NOMS = { impact: 'Impact', finances: 'Finances' };
  const PIQUES = ["Enzo Vernis : « Là, je mettrais une photo de forêt. »", "Enzo Vernis : « Et si on disait juste “engagés” ? »", "Enzo Vernis : « Personne ne vérifiera, vous savez. »", "Enzo Vernis : « Trop long. Il me faut trois mots. »", "Enzo Vernis : « On peut l'arrondir à la hausse ? »", "Enzo Vernis : « Ça manque de vert, non ? »"];
  let tour = -1;
  const signe = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
  const bilan = () => ({ impact: 0, finances: 0, ...DD.partie.bilan(DD.campagne.missions, S.state.camp.choix || {}) });
  const pastilles = (fx) => h('p', { class: 'effets' }, Object.entries(NOMS).map(([k, nom]) => h('span', { class: 'effet f-' + k }, nom + ' ' + signe(fx[k] || 0))));

  /** Un axe qui a beaucoup gagné, ou beaucoup perdu, fait partir l'épreuve avec une case de plus ou de moins. */
  const SEUIL_AXE = 3;
  const DEPART = 3;
  const elan = (n) => (n >= SEUIL_AXE ? 1 : n <= -SEUIL_AXE ? -1 : 0);

  /** Les fins, de la plus particulière à la plus générale : la première qui convient est la bonne. */
  const FINS = [
    { id: 'fermeture', titre: "Les machines à l'arrêt", si: (b, c) => c.soutenabilite === 2, texte: "L'assemblée vote la fermeture. En une saison, la rivière remonte. En une saison aussi, deux cents familles cherchent du travail. Le plafond écologique est respecté, le plancher social est percé : le donut avait deux bords." },
    { id: 'caisse', titre: 'La caisse vide', si: (b) => b.finances <= -5, texte: "Presque chaque choix se défendait, mais personne n'a compté. Un concurrent rachète l'usine, garde les murs et oublie la démarche. Une transformation sans moyens s'arrête avant d'avoir servi." },
    { id: 'modele', titre: 'La rivière et la maison', si: (b) => b.impact >= 8, texte: "L'assemblée vote le nouveau modèle à une large majorité. L'usine vend moins de papier et davantage de services, l'eau remonte, et l'atelier embauche. Rien n'est parfait, tout est publié." },
    { id: 'cap', titre: 'Le bon cap', si: (b) => b.impact >= 3, texte: "L'assemblée approuve, avec des réserves. Certains choix ont coûté d'un côté ou de l'autre, mais le cap est clair et la rivière va mieux. Il reste du travail, et des gens pour le faire." },
    { id: 'record', titre: 'Une excellente année', si: (b) => b.finances >= 5, texte: "Dividende record, applaudissements debout. Au fond de la salle, une chaise vide avec une paire de bottes dessous. L'an prochain, l'eau sera trop basse pour faire tourner la machine 2, et personne ne l'a écrit nulle part." },
    { id: 'brochure', titre: 'Une belle brochure', si: () => true, texte: "L'assemblée applaudit le rapport. En aval, Odile a rangé sa canne. L'entreprise est mieux racontée, pas mieux conduite. Une autre partie est possible, avec d'autres choix." },
  ];
  /** Raconte la fin atteinte, et la retient parmi les fins déjà vues. */
  function epilogue() {
    const b = bilan();
    const choix = S.state.camp.choix || {};
    const fin = FINS.find((f) => f.si(b, choix));
    const vues = S.state.camp.fins || [];
    if (!vues.includes(fin.id)) S.update((s) => { s.camp = { ...s.camp, fins: [...vues, fin.id] }; });
    const n = S.state.camp.fins.length;
    return [h('strong', null, 'Fin : ' + fin.titre), p(fin.texte), pastilles(b), h('p', { class: 'j-petit' }, n + (n > 1 ? ' fins vues' : ' fin vue') + ' sur ' + FINS.length + '. Rejoue une mission où tu as décidé : la suite changera.')];
  }
  function prepa() {
    const b = bilan();
    const mots = Object.keys(NOMS).filter((k) => elan(b[k])).map((k) => NOMS[k] + (elan(b[k]) > 0 ? ' part avec une case de plus' : ' part avec une case de moins'));
    return mots.length ? 'Tes décisions te suivent : ' + mots.join(', ') + '.' : null;
  }

  DD.monde = {
    questions: (ch) => S.of(ch).map((q) => ({ id: q.id, q: q.q, c: q.c, right: DD.notation.rightOnes(q), multi: !!q.ok, why: q.why })),
    connue: (q) => RANG[S.level(q.id)],
    apprendre: (q, verdict) => S.answer(q.id, verdict === 'juste'),
    fiche: (ch) => { S.update((s) => { s.read[ch] = true; }); return h('article', { class: 'dossier' }, DD.ui.blocks(DD.ui.chapter(ch).blocks)); },
    depart: () => { const b = bilan(); return { impact: DEPART + elan(b.impact), finances: DEPART + elan(b.finances) }; },
    prepa,
    jauges: { impact: ['Impact', "Erreur : −N sur l'axe Impact.", "Trois justes d'affilée : l'axe Impact remonte."], finances: ['Finances', "Erreur : −N sur l'axe Finances.", "Trois justes d'affilée : l'axe Finances remonte."] },
    allie: 'samia',
    timbre: { onde: 'sine', ton: 0.89, coup: 'goutte' },
    ambiances: { riviere: 'eau', usine: 'ronron', bureau: 'salle', conseil: 'salle', mer: 'eau', assemblee: 'aube' },
    projectile: '<svg viewBox="0 0 64 64"><path d="M32 4C20 22 12 32 12 42a20 20 0 0 0 40 0C52 32 44 22 32 4z" fill="#5db4c9" stroke="#fff" stroke-width="3"/><path d="M24 40c0 6 3 10 8 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
    defi: 'Enzo Vernis : « On m\'a donné dix minutes de scène. Vous permettez ? »',
    rage: 'Enzo Vernis : « Mais… personne n\'a jamais demandé les chiffres ! »',
    raille: 'Enzo Vernis : « Vous voyez ? Un beau slogan, et tout le monde applaudit. »',
    bravo: ['« Ça passe. À l\'atelier, on dirait : à revoir avant la prochaine équipe. »', '« Bien vu. Encore un point ou deux à serrer. »', '« Rien à redire. Et je suis difficile ! »'],
    joker: "Demander à Samia : deux réponses en moins",
    pique: () => PIQUES[(tour = (tour + 1) % PIQUES.length)],
    retour: 'Odile : « Celle-ci, reprends-la. Doucement. »',
    serie: (n) => 'Juste. ' + n + " d'affilée !",
    defaite: "L'un des deux axes s'est effondré, et l'autre ne tient pas sans lui. Reprends.",
    effet: pastilles, epilogue, fins: FINS,
    enseigne: () => (Object.keys(S.state.camp.choix || {}).length ? h('div', { class: 'enseigne' }, h('span', null, 'Tes décisions'), pastilles(bilan())) : null),
    courbe: true,
    x: (k) => Math.round(42 + 42 * Math.sin(k * 1.15 - 0.9)),
    pion: '<svg viewBox="0 0 64 64"><path d="M6 36h52l-10 16H16z" fill="#c8553d"/><path d="M32 6v28" stroke="#0d2f2a" stroke-width="4"/><path d="M34 8l18 22H34z" fill="#fff" stroke="#0d2f2a" stroke-width="2"/></svg>',
  };
})(window);
