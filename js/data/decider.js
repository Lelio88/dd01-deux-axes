/** decider.js — Chapitres du cours 3 : gouvernance, stratégie, management. Forme : voir comprendre.js. */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const add = (...chapters) => { DD.cours = (DD.cours || []).concat(chapters); };

  add({
    id: 'gouvernance', fam: 'decider', title: "Gouvernance et parties prenantes", src: 'Cours 3, TD 2',
    lead: "Qui décide, dans l'intérêt de qui, et sous le contrôle de qui.",
    blocks: [
      { t: 'p', s: "Le mot a plusieurs sens : une architecture qui organise le pouvoir, un processus de décision et de contrôle, un système de relations, un réseau d'acteurs interdépendants. Cinq mots reviennent toujours : **pouvoir, décision, contrôle, relations, coordination**." },
      { t: 'def', s: "Le gouvernement des entreprises recouvre l'ensemble des mécanismes qui ont pour effet de délimiter les pouvoirs et d'influencer les décisions des dirigeants.", by: "Charreaux, 1997" },
      { t: 'table', head: ['Approche', 'Met en avant'], rows: [
        ['Gouvernance **politique**', "La coordination entre acteurs, les réseaux, les interdépendances (Rhodes)"],
        ['Gouvernance **d\'entreprise**', "L'organisation des relations entre direction, conseil, actionnaires et parties prenantes (G20/OCDE, 2023)"],
        ['Gouvernement **de l\'entreprise**', "Les mécanismes qui encadrent le pouvoir des dirigeants (Charreaux)"]] },
      { t: 'h', s: "Deux structures" },
      { t: 'table', head: ['Modèle moniste', 'Modèle dualiste'], rows: [["Un **conseil d'administration**, puis une direction générale", "Un **directoire** qui dirige, un **conseil de surveillance** qui contrôle"], ["Direction et contrôle peuvent se confondre", "Direction et contrôle sont **séparés**"]] },
      { t: 'h', s: "Quatre pouvoirs (d'après French et Raven, Lukes)" },
      { t: 'table', head: ['Pouvoir', 'Qui, comment'], rows: [
        ['Décision', "Conseil d'administration, direction, assemblée générale"], ['Contrôle', "Conseil de surveillance, actionnaires, régulateurs, auditeurs"],
        ['Influence', "Expertise, information, réputation, lobbying, négociation"], ['Contrainte', "Réglementation, justice, grève, pression d'un financeur, mobilisation"]] },
      { t: 'h', s: "Deux courants" },
      { t: 'table', head: ['', 'Actionnariale', 'Partenariale'], rows: [
        ['Le dirigeant agit pour', "les **actionnaires**", "les **parties prenantes**"], ['Théorie', "Théorie de l'**agence**", "Théorie des **parties prenantes**"], ['Auteurs', "Jensen et Meckling, 1976", "Freeman, 1984"]] },
      { t: 'p', s: "Freeman place l'entreprise au centre, puis deux cercles. **Primaires** : financeurs, clients, salariés, fournisseurs, communautés locales. **Secondaires** : médias, ONG, pouvoirs publics, concurrents, syndicats, associations de consommateurs." },
      { t: 'h', s: "Analyser les parties prenantes" },
      { t: 'p', s: "**Identifier** : qui est affecté, qui peut affecter, qui pèse sur le succès ou l'échec, qui décide des finances ? **Analyser** : rôle, pouvoir, intérêt, attentes, contributions." },
      { t: 'p', s: "**Mitchell, Agle et Wood (1997)** croisent trois attributs, **pouvoir, légitimité, urgence** :" },
      { t: 'table', head: ['Attributs', 'Type'], rows: [
        ['Pouvoir seul', 'inactive (dormante)'], ['Légitimité seule', 'à la discrétion de l\'entreprise'], ['Urgence seule', 'exigeante'],
        ['Pouvoir + légitimité', '**dominante**'], ['Pouvoir + urgence', '**dangereuse**'], ['Légitimité + urgence', '**dépendante**'], ['Les trois', '**décisive**']] },
      { t: 'p', s: "**Mendelow (1981)** croise pouvoir et intérêt :" },
      { t: 'table', head: ['', 'Intérêt faible', 'Intérêt fort'], rows: [['**Pouvoir fort**', "à satisfaire en permanence", "à gérer étroitement"], ['**Pouvoir faible**', "à surveiller", "à tenir informées"]] },
      { t: 'trap', s: "Un riverain pollué a une demande légitime et urgente, mais peu de pouvoir. La matrice de Mendelow le met « à tenir informé ». Une démarche **responsable** ne peut pas s'arrêter à ce classement : il mesure l'influence, pas le préjudice." },
      { t: 'h', s: "Les registres de justification (Boltanski et Thévenot)" },
      { t: 'p', s: "Chacun défend ses choix au nom d'un principe : **industriel** (efficacité, mesure), **marchand** (concurrence, argent), **domestique** (tradition, confiance), **civique** (collectif, loi), **opinion** (réputation), **inspiration** (création), **écologique** (bien commun, sobriété). Un débat bloque souvent parce que les acteurs n'emploient pas le même." },
      { t: 'h', s: "Ce que la RSE peut changer" },
      { t: 'list', items: ["Les **intérêts** considérés", "Les **acteurs** légitimes dans la décision", "Les **critères** d'arbitrage", "Les mécanismes de **contrôle**", "L'**horizon temporel** de la décision"] },
    ],
    qcm: [
      { q: "Quelle théorie fonde la gouvernance actionnariale ?", c: ["La théorie de l'agence", "La théorie des parties prenantes", "La théorie du donut", "La théorie de la robustesse"], why: "Jensen et Meckling, 1976 : le dirigeant est l'agent des actionnaires." },
      { q: "Qui est l'auteur de référence de la théorie des parties prenantes ?", c: ["Freeman", "Chandler", "Jensen", "Porter"], why: "*Strategic Management: A Stakeholder Approach*, 1984." },
      { q: "Qu'est-ce qui caractérise le modèle dualiste ?", c: ["Un directoire dirige, un conseil de surveillance contrôle", "Un conseil d'administration nomme la direction générale", "Deux directeurs généraux se partagent les filiales du groupe", "Les salariés élisent la moitié des membres du directoire"], why: "Le modèle moniste n'a qu'un conseil d'administration." },
      { q: "Une grève relève de quel type de pouvoir, selon le tableau du cours ?", c: ["Contrainte", "Décision", "Contrôle", "Influence"], why: "Comme la réglementation, la justice ou la pression d'un financeur." },
      { q: "Quels sont les trois attributs de Mitchell, Agle et Wood ?", c: ["Pouvoir, légitimité, urgence", "Pouvoir, intérêt, proximité", "Impact, risque, opportunité", "Décision, contrôle, influence"], why: "Pouvoir et intérêt : Mendelow. Impact, risque, opportunité : les IRO de la CSRD." },
      { q: "Une partie prenante a du pouvoir et une demande urgente, mais aucune légitimité. Elle est…", c: ["dangereuse", "dominante", "dépendante", "décisive"], why: "Dominante : pouvoir et légitimité. Dépendante : légitimité et urgence." },
      { q: "Dans la matrice de Mendelow, que faire d'un acteur à fort pouvoir et faible intérêt ?", c: ["Le satisfaire en permanence", "Le gérer étroitement", "Le tenir informé", "Le surveiller seulement"], why: "S'il se met à s'intéresser au dossier, il peut tout bloquer." },
      { q: "Quels acteurs Freeman classe-t-il parmi les parties prenantes secondaires ?", c: ["Les médias", "Les ONG", "Les salariés", "Les clients"], ok: 2, why: "Salariés et clients sont primaires." },
      { q: "« Il faut un indicateur fiable pour prouver l'efficacité. » Quel registre de justification ?", c: ["Industriel", "Marchand", "Civique", "Domestique"], why: "Son principe est l'efficacité, sa forme de jugement est la mesure." },
      { q: "« Nous l'avons toujours fait ainsi, et nos anciens nous font confiance. » Quel registre ?", c: ["Domestique", "Opinion", "Inspiration", "Écologique"], why: "Tradition, hiérarchie, relations humaines." },
      { q: "Qu'est-ce que la RSE peut modifier dans la gouvernance ?", c: ["Les intérêts pris en compte", "L'horizon temporel des décisions", "Les mécanismes de contrôle", "La définition légale du bénéfice comptable"], ok: 3, why: "Et aussi les acteurs légitimes et les critères d'arbitrage." },
      { q: "Quelle limite a la matrice pouvoir/intérêt pour une démarche responsable ?", c: ["Elle classe selon l'influence, pas selon le préjudice subi", "Elle ne peut contenir que quatre parties prenantes", "Elle impose de publier le nom de chaque acteur", "Elle ne s'applique qu'aux entreprises cotées en bourse"], why: "Des personnes très affectées mais sans pouvoir y sont peu visibles." },
    ],
  }, {
    id: 'strategie', fam: 'decider', title: "Stratégie : choisir et renoncer", src: 'Cours 3',
    lead: "La RSE est-elle un programme à côté de la stratégie, ou une façon de la changer ?",
    blocks: [
      { t: 'def', s: "Déterminer des objectifs de long terme, choisir des voies d'action et allouer les ressources nécessaires pour les atteindre.", by: "Chandler, 1962" },
      { t: 'def', s: "Savoir ce qu'il ne faut pas faire.", by: "D'après Porter, 1996" },
      { t: 'p', s: "Une stratégie, c'est donc une **finalité**, des **choix**, une **allocation de ressources**, et des **renoncements**. Avec 10 M€, on peut augmenter la capacité, décarboner l'outil, améliorer les conditions de travail ou lancer un produit ; pas tout au maximum en même temps." },
      { t: 'h', s: "Quatre tensions" },
      { t: 'table', head: ['Arbitrage', 'Exemple'], rows: [["Court terme / long terme", "Investissement coûteux aujourd'hui, bénéfice futur"], ["Volume / sobriété", "Vendre davantage, ou consommer moins de ressources"], ["Coût / conditions sociales", "Prix d'achat, ou rémunération chez le fournisseur"], ["Performance / vulnérabilité", "Optimiser, au prix d'une dépendance à une ressource"]] },
      { t: 'trap', s: "Hahn et al. (2015) : ces tensions n'aboutissent **pas systématiquement** à des solutions gagnant-gagnant. Une copie qui promet que tout le monde gagne passe à côté du cours." },
      { t: 'h', s: "Périphérique ou intégrée" },
      { t: 'table', head: ['RSE périphérique', 'RSE intégrée'], rows: [["Un programme à côté de l'activité", "Les enjeux RSE entrent dans la stratégie"], ["Mise en conformité ; la stratégie ne change pas", "Les **choix fondamentaux** changent"], ["Réduire les déchets, mécénat, sensibilisation, bilan carbone", "Que produire ? Avec quelles ressources ? Pour quels marchés ? Selon quel modèle ?"]] },
      { t: 'h', s: "Le modèle d'affaires régénératif" },
      { t: 'table', head: ['', 'Traditionnel, RSE classique', 'Régénératif'], rows: [["Objectif", "Réduire l'empreinte, « faire moins de mal »", "Empreinte positive nette, « **réparer** »"], ["Logique", "Compensation carbone, efficacité des ressources", "Coopération avec le vivant, renaturation, **sobriété**"], ["Valeur partagée", "Surtout actionnaires et clients", "Élargie : territoires, sols, écosystèmes humains"]] },
      { t: 'h', s: "De la performance à la robustesse (Hamant)" },
      { t: 'table', head: ['Performance', 'Robustesse'], rows: [["« Comment optimiser le modèle actuel ? »", "« De quoi mon modèle dépend-il pour fonctionner ? »"], ["Faire le maximum avec le minimum", "Rester stable malgré les fluctuations"], ["Optimisation, zéro stock, spécialisation", "Marges, **redondance**, polyvalence, lenteur"]] },
      { t: 'p', s: "Le raisonnement du cours : transition socio-écologique → nouvelles contraintes (énergie, eau, matières, justice sociale) → **vulnérabilités** → choix stratégiques → robustesse → **pérennité**." },
    ],
    qcm: [
      { q: "Selon Chandler, que contient une stratégie en plus des objectifs et des voies d'action ?", c: ["Une allocation de ressources", "Une analyse de la concurrence", "Un rapport de durabilité", "Un organigramme détaillé"], why: "Sans ressources affectées, un objectif reste une intention." },
      { q: "Qu'ajoute Porter à la définition de la stratégie ?", c: ["Elle consiste aussi à renoncer", "Elle doit profiter à toutes les parties prenantes", "Elle se décide chaque trimestre", "Elle appartient aux seuls actionnaires"], why: "« Savoir ce qu'il ne faut pas faire », 1996." },
      { q: "Que disent Hahn et ses coauteurs des tensions entre objectifs économiques, sociaux et environnementaux ?", c: ["Elles ne se résolvent pas toujours en gagnant-gagnant", "Elles disparaissent dès que l'entreprise publie un rapport", "Elles ne concernent que les entreprises industrielles", "Elles se règlent en donnant la priorité à l'économie"], why: "*Tensions in Corporate Sustainability*, 2015." },
      { q: "Quelle action illustre une RSE périphérique ?", c: ["Financer une association sans toucher à l'offre", "Abandonner un marché incompatible avec ses engagements", "Remplacer la vente par la location et la réparation", "Changer de matière première pour toute la gamme"], why: "Le mécénat laisse la stratégie inchangée." },
      { q: "« Que produire, avec quelles ressources, pour quels marchés ? » Ces questions relèvent…", c: ["d'une RSE intégrée", "d'une RSE périphérique", "d'un audit de conformité", "d'un plan de communication"], why: "La RSE y transforme les choix fondamentaux." },
      { q: "Quelle question pose la robustesse ?", c: ["De quoi mon modèle dépend-il pour fonctionner ?", "Comment optimiser le modèle actuel ?", "Quel est mon coût de production le plus bas ?", "Quelle part de marché puis-je gagner ?"], why: "Optimiser le modèle actuel, c'est la question de la performance." },
      { q: "Quels choix vont vers la robustesse ?", c: ["Garder un second fournisseur", "Former les équipes à plusieurs postes", "Supprimer tout stock de sécurité", "Spécialiser l'usine sur un seul produit"], ok: 2, why: "Redondance et polyvalence. Le zéro stock et la spécialisation visent la performance." },
      { q: "Quel est l'objectif d'un modèle d'affaires régénératif ?", c: ["Une empreinte positive nette, qui répare", "La neutralité par compensation carbone", "Une efficacité énergétique maximale", "Une croissance découplée des ressources"], why: "Le modèle classique cherche à faire « moins de mal »." },
      { q: "Produire en flux tendu avec un fournisseur unique améliore le résultat mais fragilise l'usine. Quelle tension ?", c: ["Performance / vulnérabilité", "Volume / sobriété", "Coût / conditions sociales", "Court terme / long terme"], why: "L'optimisation crée une dépendance." },
      { q: "Quel auteur du cours défend la robustesse contre le « culte de la performance » ?", c: ["Olivier Hamant", "Alfred Chandler", "Michael Porter", "Robert Kaplan"], why: "*Antidote au culte de la performance*, 2023." },
    ],
  }, {
    id: 'management', fam: 'decider', title: "Management : faire passer dans les pratiques", src: 'Cours 3',
    lead: "Une décision ne devient une pratique que si les conditions de travail changent avec elle.",
    blocks: [
      { t: 'def', s: "L'ensemble des activités par lesquelles une organisation organise, coordonne et pilote l'action collective pour atteindre ses finalités.", by: 'Cours 3' },
      { t: 'table', head: ['Verbe', 'Sens'], rows: [['Organiser', "Répartir les tâches, structurer les rôles, affecter les ressources"], ['Coordonner', "Synchroniser les actions, éviter les doublons"], ['Piloter', "Suivre, comparer aux prévisions, ajuster"]] },
      { t: 'h', s: "De la stratégie à l'action" },
      { t: 'table', head: ['', 'Question', 'Traduction'], rows: [
        ['Objectifs', "Que veut-on obtenir ?", "Critères environnementaux, cibles"], ['Organisation', "Qui doit agir ?", "Responsabilités, processus, coordination"],
        ['Moyens', "Avec quoi ?", "Compétences, outils, budget, temps"], ['Pilotage', "Comment suivre et corriger ?", "Indicateurs, revues, retours"]] },
      { t: 'h', s: "Conduire le changement : cinq leviers" },
      { t: 'table', head: ['Levier', 'Idée', 'Exemples'], rows: [
        ['**Compétences**', "Savoir faire autrement", "Formation, accompagnement"], ['**Règles**', "Être autorisé ou obligé", "Procédures, critères, responsabilités"],
        ['**Ressources**', "Pouvoir faire autrement", "Outils, temps, budget"], ['**Incitations**', "Avoir intérêt à faire autrement", "Objectifs, évaluation, reconnaissance"],
        ['**Management de proximité**', "Faire vivre le changement dans les situations réelles", "Arbitrage, accompagnement, retours"]] },
      { t: 'trap', s: "Sensibiliser ne suffit pas. Un acheteur formé aux achats responsables mais évalué sur le prix choisira le prix : il manque le levier des incitations." },
      { t: 'h', s: "Rendre le changement durable" },
      { t: 'list', items: ["**Rituels** : la pratique entre dans les réunions habituelles", "**Outils** : elle est inscrite dans les logiciels, formulaires, procédures", "**Socialisation** : les nouveaux apprennent directement cette façon de faire", "**Évaluation** : elle compte dans le suivi de l'activité", "**Culture** : elle devient la manière « normale » de travailler"] },
      { t: 'p', s: "D'après Feldman et Pentland (2003). Le changement est **institutionnalisé** quand plus personne n'a besoin de rappeler qu'il faut changer." },
      { t: 'p', s: "**Vue d'ensemble du cours 3** : gouvernance (*qui décide ?*), stratégie (*quels choix ?*), management (*comment agir ?*). Les trois ensemble transforment l'entreprise, dans un environnement, une société, une économie et un territoire." },
    ],
    qcm: [
      { q: "Quels verbes définissent le management dans le cours ?", c: ["Organiser", "Coordonner", "Piloter", "Compenser"], ok: 3, why: "Le tout au service d'une action collective." },
      { q: "Quel levier du changement répond à « avoir intérêt à faire autrement » ?", c: ["Les incitations", "Les compétences", "Les ressources", "Les règles"], why: "Objectifs, évaluation, reconnaissance." },
      { q: "Des acheteurs formés à l'achat responsable restent évalués sur le seul prix. Quel levier manque ?", c: ["Les incitations", "Les compétences", "La communication externe", "La réglementation européenne"], why: "Ils savent faire, mais n'y ont pas intérêt." },
      { q: "Un critère carbone est ajouté au formulaire de commande. Quel mécanisme de stabilisation ?", c: ["Les outils", "Les rituels", "La socialisation", "La culture"], why: "La pratique est inscrite dans les logiciels et formulaires." },
      { q: "Le point RSE figure à l'ordre du jour de chaque réunion de service. Quel mécanisme ?", c: ["Les rituels", "L'évaluation", "Les outils", "La socialisation"], why: "La pratique entre dans les réunions et processus habituels." },
      { q: "Quand un changement est-il institutionnalisé ?", c: ["Quand il n'est plus nécessaire de le rappeler", "Quand il figure dans le rapport annuel", "Quand la direction l'a voté à l'unanimité", "Quand un budget lui est réservé"], why: "Il est devenu une manière ordinaire de travailler." },
      { q: "« Qui doit agir ? » correspond à quelle dimension de la mise en œuvre ?", c: ["L'organisation", "Les objectifs", "Les moyens", "Le pilotage"], why: "Moyens : avec quoi. Pilotage : comment suivre et corriger." },
      { q: "Que fait le management de proximité dans la conduite du changement ?", c: ["Il fait vivre le changement dans les situations réelles", "Il fixe les objectifs de long terme de l'entreprise", "Il rédige les normes européennes de reporting", "Il remplace les quatre autres leviers du changement"], why: "Arbitrage, accompagnement, retours sur le terrain." },
      { q: "Associe : gouvernance, stratégie, management.", c: ["Qui décide, quels choix, comment agir", "Quels choix, qui décide, comment agir", "Comment agir, quels choix, qui décide", "Qui décide, comment agir, quels résultats"], why: "C'est le schéma de synthèse du cours 3." },
      { q: "Qu'exige un changement de pratiques, d'après le cours ?", c: ["De modifier les conditions dans lesquelles on travaille et décide", "De remplacer les équipes en place par des spécialistes de la RSE", "De multiplier les campagnes de sensibilisation internes", "D'attendre que la réglementation l'impose à tout le secteur"], why: "Les cinq leviers agissent sur ces conditions." },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
