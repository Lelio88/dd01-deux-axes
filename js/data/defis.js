/**
 * defis.js — Les défis de la campagne DD01, deux par chapitre du cours.
 *
 * Formes et champs : voir js/engines/defis.js. Tout vient des chapitres du site ; les cas des deux
 * matrices (notes, acteurs) sont inventés pour les Papeteries du Val, avec l'indice qui permet de
 * trancher sur chaque carte.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const ordre = (q, e, why) => ({ f: 'ordre', q, e, why });
  const piles = (q, p, c, why) => ({ f: 'piles', q, p, c, why });
  const ligne = (q, l, faux, bon, why) => ({ f: 'ligne', q, l, faux, bon, why });

  DD.defisDuCours = {
    dd: [
      ordre('Remets la frise dans l\'ordre, du plus ancien au plus récent.', ['*Les limites à la croissance*, Club de Rome', 'Rapport Brundtland', 'Sommet de Rio', 'Objectifs du Millénaire', 'Agenda 2030 et ses 17 ODD'],
        "1972, 1987, 1992, 2000, 2015."),
      piles('Dans la carte des concepts, quel niveau ?', ['Finalité', 'Projet', 'Moyen'], [['Soutenabilité', 0], ['Robustesse', 0], ['Développement durable', 1], ['Décroissance', 1], ['RSE', 2], ['Économie circulaire', 2]],
        "La RSE est un moyen, la contribution des entreprises. Le développement durable est un projet de société."),
    ],
    rse: [
      ordre('Monte la pyramide de Carroll, de la base au sommet.', ['Économique', 'Légale', 'Éthique', 'Philanthropique'],
        "Exigé, exigé, attendu, désiré. Le mécénat est au sommet : il ne remplace aucun des étages du dessous."),
      piles('Responsabilité juridique ou morale ?', ['Juridique', 'Morale'], [['« Est-ce légal ? »', 0], ['Sanction prévue par la loi', 0], ['Une limite minimale', 0], ['« Est-ce acceptable ? »', 1], ['Réputation', 1], ['Peut aller au-delà de la loi', 1]],
        "Le droit fixe le minimum. La morale peut demander davantage, et c'est la société qui juge."),
    ],
    cadre: [
      piles('Je dois, je peux, ou je choisis ?', ['Droit : je dois', 'Norme : je peux adopter', "Engagement : je choisis"], [['CSRD', 0], ['Loi sur le devoir de vigilance', 0], ['ISO 26000', 1], ["ODD de l'ONU", 1], ["Raison d'être", 2], ['Mécénat', 2]],
        "Droit : sanctions. Norme : perte de crédibilité. Engagement non tenu : perte de confiance."),
      ligne('Enzo Vernis a écrit quatre phrases pour la plaquette. Laquelle est fausse ?', ['Le droit oblige : amendes et condamnations à la clé.', "Une norme volontaire s'adopte par choix.", 'Un engagement est volontaire, donc sans aucun risque.', 'Une loi peut rendre obligatoire ce qui était volontaire.'], 2, '« un engagement publié puis non tenu coûte la confiance »',
        "Volontaire ne veut pas dire sans conséquence : le risque s'appelle greenwashing."),
    ],
    europe: [
      piles('Quel texte européen ?', ['CSRD', 'CSDDD', 'SFRD', 'Taxonomie'], [['Le reporting de durabilité', 0], ['Les normes ESRS', 0], ['Le devoir de vigilance', 1], ['Prévenir les atteintes aux droits humains', 1], ['Les risques ESG des portefeuilles', 2], ['Quelles activités sont durables ?', 3]],
        "Publier, agir, informer les investisseurs, classer : un verbe par texte."),
      ordre('Les lois françaises, de la plus ancienne à la plus récente.', ['NRE', 'Lois Grenelle', 'Sapin II', 'Devoir de vigilance', 'Loi Pacte'],
        "2001 ; 2009 et 2010 ; 2016 ; 2017 ; 2019. La vigilance française a inspiré la directive européenne."),
    ],
    normes: [
      piles('ISO 26000 ou GRI ?', ['ISO 26000', 'GRI'], [['Sept questions centrales', 0], ['Lignes directrices pour se conduire', 0], ['Loyauté des pratiques', 0], ['Normes pour rendre compte', 1], ['Normes sectorielles', 1], ['Thèmes pertinents', 1]],
        "L'une aide à bien se conduire, l'autre à rendre compte de ses impacts."),
      ligne('Relis la brochure d\'Enzo avant l\'impression. Quelle phrase faut-il retirer ?', ['Nous suivons les lignes directrices ISO 26000.', 'Notre usine est certifiée ISO 26000.', 'Nous dialoguons avec nos parties prenantes.', 'Notre rapport suit les normes GRI.'], 1, '« nous nous appuyons sur l\'ISO 26000 »',
        "L'ISO 26000 donne des recommandations, pas des exigences : elle ne se certifie pas."),
    ],
    gouvernance: [
      { f: 'matrice', q: 'La matrice de Mendelow : où placer chaque acteur des Papeteries ?', x: ['Intérêt faible', 'Intérêt fort'], y: ['Pouvoir fort', 'Pouvoir faible'], noms: ['Satisfaire', 'Gérer étroitement', 'Surveiller', 'Tenir informé'],
        c: [['La banque', 0, "Elle peut couper le crédit, mais ne suit pas le dossier."], ['Le principal client', 1, "Il achète la moitié du papier et réclame nos chiffres."], ["Les salariés", 1, "Ils peuvent arrêter les machines, et leur emploi en dépend."], ['Odile', 3, "Elle vit de la rivière, et personne ne l'écoute."], ['Le fournisseur de stylos', 2, "Il passe une fois par an."]],
        why: "Odile n'est que « tenue informée » : la matrice mesure l'influence, pas le préjudice. Une démarche responsable ne s'arrête pas à ce classement." },
      piles('Gouvernance actionnariale ou partenariale ?', ['Actionnariale', 'Partenariale'], [['Jensen et Meckling', 0], ["Théorie de l'agence", 0], ['1976', 0], ['Freeman', 1], ['Théorie des parties prenantes', 1], ['1984', 1]],
        "Pour qui le dirigeant agit-il ? Les actionnaires d'un côté, les parties prenantes de l'autre."),
    ],
    strategie: [
      piles('RSE périphérique ou intégrée ?', ['Périphérique', 'Intégrée'], [['Une journée de sensibilisation', 0], ['Un mécénat', 0], ['Un bilan carbone annuel', 0], ['Arrêter les gobelets jetables', 1], ['Changer de marché', 1], ['Choisir ses ressources autrement', 1]],
        "Intégrée : les choix fondamentaux changent. Que produire, avec quoi, pour qui, selon quel modèle ?"),
      piles('Performance ou robustesse ? (Hamant)', ['Performance', 'Robustesse'], [['Zéro stock', 0], ['Spécialisation', 0], ['Faire le maximum avec le minimum', 0], ['Un second fournisseur', 1], ['Polyvalence', 1], ['Des marges', 1]],
        "La robustesse coûte un peu tous les jours, et tient le jour où tout varie."),
    ],
    management: [
      piles('Quel levier du changement ?', ['Compétences', 'Règles', 'Ressources', 'Incitations'], [['Une formation', 0], ["Un critère obligatoire dans les appels d'offres", 1], ['Une nouvelle procédure', 1], ['Du temps réservé', 2], ['Un budget', 2], ["Un objectif dans l'évaluation annuelle", 3]],
        "Le cinquième levier est le management de proximité : faire vivre le changement sur le terrain."),
      ligne('Le plan pour les achats responsables. Quelle ligne le fera échouer ?', ['Former les acheteurs à la nouvelle charte.', "Ajouter un critère environnemental aux appels d'offres.", 'Réserver un budget pour les essais.', 'Évaluer les acheteurs sur le prix obtenu, et rien d\'autre.', 'Accompagner chaque équipe sur le terrain.'], 3, '« évaluer aussi les acheteurs sur les critères responsables »',
        "Formé à la charte mais jugé sur le prix, un acheteur choisira le prix. Le levier des incitations tire dans l'autre sens."),
    ],
    diagnostic: [
      ordre('Les cinq étapes du diagnostic.', ["Comprendre l'entreprise", 'Définir le périmètre et la méthode', 'Évaluer la situation', 'Identifier les enjeux', 'Hiérarchiser'],
        "On ne hiérarchise qu'à la fin : trier trop tôt, c'est choisir avant d'avoir regardé."),
      piles('Impact, risque ou dépendance pour la papeterie ?', ['Impact : ce qu\'elle cause', 'Risque : ce qui peut lui arriver', 'Dépendance : ce dont elle a besoin'], [['Des rejets dans la rivière', 0], ['Le bruit chez les riverains', 0], ["Une nouvelle loi sur l'eau", 1], ['Une tension sociale qui monte', 1], ["L'eau pour fabriquer la pâte", 2], ['Un unique fournisseur de bois', 2]],
        "La question des dépendances : que se passerait-il si cette ressource devenait rare, chère ou indisponible ?"),
    ],
    materialite: [
      { f: 'matrice', q: 'Le seuil est fixé à 3 sur les deux axes. Place chaque enjeu.', x: ['Financier sous 3', 'Financier au-dessus'], y: ['Impact au-dessus', 'Impact sous 3'], noms: ['Matériel par son impact', 'Matériel des deux côtés', 'Non matériel', 'Matériel pour les finances'],
        c: [['Les rejets', 1, 'Impact 4,5. Financier 3,8.'], ['Les accidents du travail', 0, 'Impact 4,2. Financier 1,5.'], ['Les forêts en amont', 0, 'Impact 3,6. Financier 2,4.'], ['Le prix de la pâte', 3, 'Impact 1,5. Financier 4,1.'], ['La couleur du logo', 2, 'Impact 1. Financier 1,2.']],
        why: "Quatre enjeux sur cinq sont matériels : un seul axe suffit. La zone retenue est une équerre, pas un coin." },
      piles('Diagnostic ou audit ?', ['Diagnostic', 'Audit'], [['Aider à décider', 0], ['Démarche ascendante, ouverte', 0], ["Des pistes d'action", 0], ['Vérifier la conformité', 1], ['Grille préétablie', 1], ['Tiers indépendant', 1]],
        "L'audit compare à un référentiel. Le diagnostic cherche à comprendre une situation."),
    ],
    plan: [
      ordre('Du plus large au plus concret.', ["L'eau", 'Devenir une papeterie sobre', "Prélever 30 % d'eau en moins d'ici trois ans", 'Installer un circuit fermé sur la machine 2'],
        "Enjeu, ambition, objectif, action. Seul l'objectif a un chiffre et une date."),
      piles('Indicateur de suivi ou d\'impact ?', ["Suivi : l'action avance", 'Impact : la situation change'], [['Part des sites rénovés', 0], ['Nombre de points de tri', 0], ['Heures de formation', 0], ["Baisse de la consommation d'énergie", 1], ['Taux de recyclage', 1], ["Nombre d'incidents de corruption avérés", 1]],
        "Former mesure un effort, pas un effet. Il faut les deux au tableau de bord."),
    ],
    pilotage: [
      piles('Qui fait quoi dans la démarche ?', ['Direction', 'Responsable RSE', 'Métiers'], [['Arbitre et donne les moyens', 0], ['Fixe le cap', 0], ['Coordonne et alerte', 1], ['Anime et conseille', 1], ['Change ses achats ou sa production', 2], ["Met la démarche en œuvre au quotidien", 2]],
        "Le ou la responsable RSE n'est pas responsable de toute la RSE : son rôle est de la faire vivre par les métiers."),
      ligne('Le tableau de bord du mois. Quelle ligne le rend inutile ?', ['Moyens : 40 % du budget consommé.', 'Avancement : 6 actions sur 10 lancées.', "Résultat : 11 % d'eau prélevée en moins.", 'Écarts : à ne pas montrer, pour rester positif.', 'Décision : renforcer la ligne 2 avant juin.'], 3, '« écarts : la ligne 2 a pris deux mois de retard »',
        "Un tableau de bord sert à décider et à apprendre. Sans les écarts, il ne sert qu'à se féliciter."),
    ],
    reporting: [
      piles('Quel référentiel ?', ['GRI', 'IFRS S2', 'ESRS'], [["Matérialité d'impact", 0], ['Organisme indépendant, volontaire', 0], ['Matérialité financière', 1], ['Climat seulement', 1], ['Double matérialité', 2], ['Obligatoire avec la CSRD', 2]],
        "La GRI regarde vers le monde, l'IFRS vers l'investisseur, l'ESRS dans les deux sens."),
      ligne('Une phrase de ce rapport tire une fausse conclusion. Laquelle ?', ['Eau prélevée : −11 % en volume total.', 'Périmètre : usine, transport et matières premières.', 'Émissions par tonne : −25 %. Nos émissions baissent donc.', 'Deux accidents graves cette année, contre un l\'an dernier.'], 2, '« émissions par tonne : −25 % ; émissions totales : +12,5 % »',
        "Avec 50 % de production en plus, 0,75 × 1,5 = 1,125. L'intensité baisse et le total monte."),
    ],
    soutenabilite: [
      piles('Quel niveau de transformation ? (Dyllick et Muff)', ['1. Pratiques', '2. Produits', '3. Modèle économique'], [["Baisser la consommation d'énergie", 0], ['Trier les déchets', 0], ['Concevoir une gamme réparable', 1], ['Utiliser une matière recyclée', 1], ['Louer au lieu de vendre', 2], ['Vivre de la réparation', 2]],
        "Au troisième niveau, le revenu ne vient plus de la vente d'un objet neuf."),
      piles('Quel obstacle au changement de modèle ?', ['Économique', 'Organisationnel', 'Culturel', 'Institutionnel'], [['Vendre moins rapporte moins', 0], ['Des machines conçues pour le volume', 1], ['Des métiers à réapprendre', 1], ["Réussir, c'est grandir", 2], ['Les investisseurs attendent de la croissance', 3], ['Les politiques publiques aident le modèle dominant', 3]],
        "Quatre obstacles à citer, chacun avec son exemple : c'est une question de cours toute prête."),
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
