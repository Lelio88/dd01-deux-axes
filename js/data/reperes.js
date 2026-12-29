/**
 * reperes.js — Ce qui s'apprend par cœur : auteurs, dates, sigles, listes.
 *
 * Ces tables alimentent la page « Repères » et une partie des exercices (js/data/classer.js) :
 * une erreur corrigée ici l'est partout.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  DD.reperes = {
    /** Auteur, date, idée, chapitre. */
    auteurs: [
      ['Bowen', '1953', "Formalise la responsabilité sociale du dirigeant", 'rse'], ['Chandler', '1962', "Stratégie : objectifs de long terme et allocation de ressources", 'strategie'],
      ['Ackerman et Bauer', '1976', "Réactivité sociétale de l'entreprise", 'rse'], ['Jensen et Meckling', '1976', "Théorie de l'agence, gouvernance actionnariale", 'gouvernance'],
      ['Jonas', '1979', "La responsabilité croît avec la capacité d'action", 'rse'], ['Mendelow', '1981', "Matrice pouvoir / intérêt", 'gouvernance'],
      ['Freeman', '1984', "Théorie des parties prenantes", 'gouvernance'], ['Porter', '1985', "Chaîne de valeur", 'diagnostic'],
      ['Brundtland', '1987', "Définition du développement durable", 'dd'], ['Mayer et Laforest', '1990', "Un enjeu naît de la problématisation d'une situation", 'diagnostic'],
      ['Carroll', '1991', "Pyramide des quatre responsabilités", 'rse'], ['Elkington', '1994', "Triple bottom line", 'dd'],
      ['Clarkson', '1995', "Performance sociétale évaluée par les parties prenantes", 'rse'], ['Kaplan et Norton', '1996', "15 à 25 indicateurs pour une direction", 'plan'],
      ['Charreaux', '1997', "Le gouvernement des entreprises délimite le pouvoir des dirigeants", 'gouvernance'], ['Mitchell, Agle et Wood', '1997', "Pouvoir, légitimité, urgence", 'gouvernance'],
      ['Feldman et Pentland', '2003', "Comment les routines se stabilisent et changent", 'management'], ['Few', '2006', "7 indicateurs au plus par personne", 'plan'],
      ['Matten et Moon', '2008', "RSE explicite et RSE implicite", 'rse'], ['Hahn et al.', '2015', "Les tensions ne se résolvent pas toujours en gagnant-gagnant", 'strategie'],
      ['Dyllick et Muff', '2016', "Degrés de transformation vers une vraie soutenabilité", 'soutenabilite'], ['Raworth', '2021', "Le donut : plancher social et plafond écologique (édition française citée en cours)", 'dd'],
      ['Hamant', '2023', "La robustesse contre le culte de la performance", 'strategie'],
    ],
    dates: [
      ['1972', "Club de Rome, conférence de Stockholm"], ['1987', "Rapport Brundtland"], ['1992', "Sommet de Rio, Agenda 21"], ['2000', "Pacte mondial ; objectifs du Millénaire"], ['2001', "Loi NRE"],
      ['2007 et 2010', "Grenelle I et II (dates du cours)"], ['2012', "Rio+20"], ['2015', "17 ODD, accord de Paris, loi de transition énergétique"], ['2016', "Loi Sapin II"], ['2017', "Loi sur le devoir de vigilance"],
      ['2019', "Loi Pacte"], ['2023', "Transposition française de la CSRD"], ['2026', "Réforme Omnibus 1, ESRS simplifiées"],
    ],
    sigles: [
      ['ACV', "Analyse du cycle de vie", 'diagnostic'], ['CSDDD', "Corporate Sustainability Due Diligence Directive : vigilance", 'europe'], ['CSRD', "Corporate Sustainability Reporting Directive : publier", 'europe'],
      ['EFRAG', "European Financial Reporting Advisory Group : prépare les ESRS", 'materialite'], ['ESG', "Environnement, social, gouvernance", 'europe'], ['ESRS', "European Sustainability Reporting Standards : quoi publier", 'europe'],
      ['ESS', "Économie sociale et solidaire", 'dd'], ['GES', "Gaz à effet de serre", 'diagnostic'], ['GRI', "Global Reporting Initiative", 'normes'], ['IFRS', "International Financial Reporting Standards", 'reporting'],
      ['IRO', "Impacts, risques, opportunités", 'materialite'], ['ISSB', "International Sustainability Standards Board", 'reporting'], ['KPI', "Key Performance Indicator, indicateur clé", 'plan'], ['OCDE', "Organisation de coopération et de développement économiques", 'cadre'],
      ['ODD', "Objectifs de développement durable, 17", 'dd'], ['OIT', "Organisation internationale du travail", 'cadre'], ['PESTEL', "Politique, économique, sociologique, technologique, écologique, légal", 'diagnostic'],
      ['QQOQCP', "Qui, quoi, où, quand, comment, pourquoi", 'plan'], ['RSE', "Responsabilité sociétale des entreprises", 'rse'], ['SFRD', "Sustainable Finance Disclosure Regulation : investisseurs", 'europe'], ['SMART', "Spécifique, mesurable, atteignable, réaliste, temporellement défini", 'plan'],
    ],
    listes: [
      { title: "4 étages de Carroll, de la base au sommet", ch: 'rse', items: ["Économique (exigé)", "Légale (exigé)", "Éthique (attendu)", "Philanthropique (désiré)"] },
      { title: "7 questions centrales de l'ISO 26000", ch: 'normes', items: ["Gouvernance de l'organisation", "Droits de l'homme", "Relations et conditions de travail", "Environnement", "Loyauté des pratiques", "Questions relatives aux consommateurs", "Communautés et développement local"] },
      { title: "4 familles du Pacte mondial", ch: 'cadre', items: ["Droits de l'homme", "Normes du travail", "Environnement", "Lutte contre la corruption"] },
      { title: "4 tensions d'arbitrage", ch: 'strategie', items: ["Court terme / long terme", "Volume / sobriété", "Coût / conditions sociales", "Performance / vulnérabilité"] },
      { title: "5 leviers du changement", ch: 'management', items: ["Compétences", "Règles", "Ressources", "Incitations", "Management de proximité"] },
      { title: "5 mécanismes de stabilisation", ch: 'management', items: ["Rituels", "Outils", "Socialisation", "Évaluation", "Culture"] },
      { title: "5 étapes du diagnostic", ch: 'diagnostic', items: ["Comprendre l'entreprise", "Définir périmètre et méthode", "Évaluer la situation", "Identifier les enjeux", "Hiérarchiser"] },
      { title: "Gravité d'un impact", ch: 'materialite', items: ["Ampleur", "Étendue", "Irréversibilité", "Puis la probabilité"] },
      { title: "4 étapes du plan d'action", ch: 'plan', items: ["Objectifs (SMART)", "Actions (QQOQCP)", "Indicateurs de suivi et d'impact", "Échéances et pilotage"] },
      { title: "4 blocs des ESRS", ch: 'reporting', items: ["Gouvernance", "Stratégie", "Gestion des IRO", "Métriques et cibles"] },
      { title: "3 risques du reporting", ch: 'reporting', items: ["Sélectif", "Déconnecté de la réalité", "Greenwashing"] },
      { title: "3 niveaux de transformation", ch: 'soutenabilite', items: ["Améliorer les pratiques", "Transformer produits et activités", "Transformer le modèle économique"] },
      { title: "4 leviers du modèle économique", ch: 'soutenabilite', items: ["Faire durer", "Vendre l'usage", "Produire autrement", "Changer la gouvernance"] },
      { title: "4 obstacles", ch: 'soutenabilite', items: ["Économique", "Organisationnel", "Culturel", "Institutionnel"] },
      { title: "5 critères d'une entreprise soutenable", ch: 'soutenabilite', items: ["Besoins réels", "Limites écologiques, en absolu", "Juste répartition", "Moins de dépendances", "Temps long"] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
