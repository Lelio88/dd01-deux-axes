/** depasser.js — Chapitres des cours 8 et 9 : reporting, soutenabilité. Forme : voir comprendre.js. */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const add = (...chapters) => { DD.cours = (DD.cours || []).concat(chapters); };

  add({
    id: 'reporting', fam: 'depasser', title: "Le reporting : que montre-t-on, que cache-t-on ?", src: 'Cours 8, TD 7',
    lead: "Rendre compte n'est pas communiquer. Le problème commence quand le second prend le pas sur le premier.",
    blocks: [
      { t: 'p', s: "Pourquoi publier : **informer** les parties prenantes, **rendre des comptes** sur les engagements, **éclairer les décisions** des investisseurs, clients et fournisseurs, et répondre à une **obligation** pour les entreprises soumises à la CSRD." },
      { t: 'h', s: "Cinq questions, cinq contenus" },
      { t: 'table', head: ['Question', 'On attend'], rows: [["Quels enjeux ?", "Impacts, risques et opportunités significatifs"], ["Comment sont-ils pris en compte ?", "Gouvernance, stratégie, responsabilités"], ["Que fait l'entreprise ?", "Politiques, actions, moyens"], ["Quels objectifs ?", "Cibles et trajectoires"], ["Quels résultats ?", "Indicateurs, évolutions **et écarts**"]] },
      { t: 'h', s: "Trois référentiels" },
      { t: 'table', head: ['', 'GRI', 'IFRS S2', 'ESRS'], rows: [
        ['Porté par', "Organisme indépendant", "ISSB", "Union européenne"], ['Statut', "Volontaire", "Volontaire", "**Obligatoire** (CSRD)"],
        ['Matérialité', "**D'impact**", "**Financière**", "**Double**"], ['Couverture', "Tous les sujets ESG", "Climat seulement", "Tous les sujets ESG"]] },
      { t: 'p', s: "Moyen de retenir : la GRI regarde vers le monde, l'IFRS vers l'investisseur, l'ESRS dans les deux sens." },
      { t: 'p', s: "L'ESRS organise chaque norme en **quatre blocs** : **gouvernance** (qui supervise les IRO), **stratégie** (modèle économique, résultat de la double matérialité), **gestion des IRO** (politiques, plans, ressources), **métriques et cibles**." },
      { t: 'h', s: "La mise en récit" },
      { t: 'list', items: ["**Sélection** : quels enjeux en avant, lesquels absents ?", "**Présentation** : quels indicateurs, quelle période de référence, quelles comparaisons ?", "**Mise en perspective** : comment explique-t-on les difficultés et les échecs ?"] },
      { t: 'p', s: "**L'exemple à savoir refaire.** Émissions par produit : −25 %. Production : +50 %. Total : 0,75 × 1,5 = 1,125, soit **+12,5 %**. « Notre intensité carbone baisse de 25 % » et « nos émissions augmentent » sont vrais tous les deux." },
      { t: 'link', href: '#exercices--intensite', s: "S'exercer sur intensité et total" },
      { t: 'h', s: "Trois risques" },
      { t: 'table', head: ['Risque', 'Manifestation'], rows: [['Reporting **sélectif**', "On montre les résultats positifs, on minimise les impacts négatifs"], ['Reporting **déconnecté**', "On produit des indicateurs sans transformer les pratiques"], ['**Greenwashing**', "On donne une image plus favorable que ne le justifient les faits"]] },
      { t: 'trap', s: "Le greenwashing n'exige pas de mentir. Une information **exacte** peut tromper par ce qu'elle laisse de côté." },
      { t: 'h', s: "La grille pour critiquer un rapport" },
      { t: 'p', s: "Cas du cours, le fabricant de canettes : 100 % d'énergie renouvelable, +10 points de matière recyclée, 90 % de managers formés, parité atteinte. Rien n'est forcément faux. Il manque :" },
      { t: 'list', items: ["les **valeurs absolues** (tonnes, volumes produits) et le **point de départ**", "le **périmètre** : usines seules, ou aussi aluminium, transport, fin de vie ?", "les **enjeux matériels absents** : extraction, eau, sous-traitants", "les indicateurs **d'impact** : former 90 % des managers est un effort, pas un effet", "les **objectifs**, les écarts et les échecs", "la question du **modèle** : produire toujours plus de canettes à usage unique"] },
    ],
    qcm: [
      { q: "Quel référentiel repose sur la double matérialité ?", c: ["ESRS", "GRI", "IFRS S2", "ISO 26000"], why: "GRI : impact. IFRS S2 : financière." },
      { q: "Que couvre l'IFRS S2 ?", c: ["Le climat uniquement", "Tous les sujets ESG", "Le social uniquement", "La gouvernance et l'éthique"], why: "Porté par l'ISSB, volontaire, matérialité financière." },
      { q: "Émissions par produit : −25 %. Production : +50 %. Comment évoluent les émissions totales ?", c: ["+12,5 %", "−25 %", "+25 %", "−12,5 %"], why: "0,75 × 1,5 = 1,125." },
      { q: "Quels sont les quatre blocs des ESRS ?", c: ["Gouvernance, stratégie, gestion des IRO, métriques et cibles", "Diagnostic, plan d'action, mise en œuvre, reporting", "Environnement, social, gouvernance, territoire", "Droit, norme, engagement, contrôle"], why: "À décliner pour chaque norme thématique jugée matérielle." },
      { q: "Qu'est-ce qui distingue le reporting de la communication ?", c: ["Le reporting rend compte, la communication transmet une image", "Le reporting est destiné au public, la communication aux salariés", "Le reporting est volontaire, la communication est obligatoire", "Le reporting porte sur l'avenir, la communication sur le passé"], why: "Le problème naît quand la seconde prend le pas sur le premier." },
      { q: "Une entreprise suit quarante indicateurs, mais rien ne change dans ses pratiques. Quel risque ?", c: ["Un reporting déconnecté de la réalité", "Un reporting sélectif", "Une matérialité financière excessive", "Un défaut de devoir de vigilance"], why: "Produire des chiffres n'est pas transformer." },
      { q: "Une information exacte peut-elle relever du greenwashing ?", c: ["Oui, si elle donne une image plus favorable que les faits", "Non, le greenwashing suppose toujours une donnée fausse", "Oui, mais seulement dans une publicité payante", "Non, si elle figure dans un rapport vérifié"], why: "Tout dépend de ce qui est tu et de la mise en récit." },
      { q: "« 90 % de nos managers sont formés à la RSE. » Quelle est la meilleure critique ?", c: ["C'est un indicateur de suivi, il ne dit rien des effets", "C'est une donnée confidentielle, elle ne devrait pas paraître", "C'est un indicateur financier, il ne concerne pas la RSE", "C'est une obligation légale, elle n'a pas de valeur"], why: "On demande ce qui a changé dans les décisions." },
      { q: "Quels sont les trois leviers de la mise en récit ?", c: ["La sélection", "La présentation", "La mise en perspective", "La certification"], ok: 3, why: "Quels enjeux, quels chiffres, quelles explications." },
      { q: "Quel référentiel est obligatoire pour les entreprises concernées ?", c: ["Les ESRS, par la CSRD", "La GRI, par l'ONU", "L'IFRS S2, par la SFRD", "L'ISO 26000, par la loi Pacte"], why: "Les trois autres sont volontaires." },
      { q: "Que manque-t-il au rapport du fabricant de canettes pour juger sa responsabilité ?", c: ["Les volumes produits et les émissions totales", "Les impacts de l'extraction de l'aluminium", "Le salaire de chaque manager formé"], ok: 2, why: "Valeurs absolues, périmètre et enjeux matériels absents." },
      { q: "Quelle question correspond au contenu « cibles et trajectoires » ?", c: ["Quels objectifs ?", "Quels enjeux ?", "Que fait l'entreprise ?", "Quels résultats ?"], why: "Résultats : indicateurs, évolutions, écarts." },
    ],
  }, {
    id: 'soutenabilite', fam: 'depasser', title: "De la RSE à la soutenabilité", src: 'Cours 9',
    lead: "Une entreprise plus responsable est-elle soutenable ? Pas forcément.",
    blocks: [
      { t: 'p', s: "La RSE **incrémentale** rend l'entreprise *moins insoutenable*. La soutenabilité **forte** demande de transformer ce qu'elle fait et la façon dont elle crée de la valeur." },
      { t: 'h', s: "Trois niveaux de transformation (d'après Dyllick et Muff, 2016)" },
      { t: 'table', head: ['Niveau', 'Idée', 'Exemple'], rows: [
        ['1. Améliorer les **pratiques**', "La même chose avec moins d'impact", "Réduire la consommation d'énergie d'une usine"],
        ['2. Transformer les **produits et activités**', "Produire différemment, faire durer, réparer", "Vêtements réparables en matière recyclée"],
        ['3. Transformer le **modèle économique**', "Changer ce que l'on vend et la création de valeur", "Passer de la vente à la réparation, à la location, au partage"]] },
      { t: 'h', s: "Quatre leviers pour changer de modèle" },
      { t: 'table', head: ['Levier', 'Moyens'], rows: [
        ["**Faire durer** plutôt que renouveler", "Écoconception, réparabilité, maintenance, réemploi, seconde main"],
        ["**Vendre l'usage** plutôt que le produit", "Économie de la **fonctionnalité**, location, mutualisation"],
        ["**Produire autrement**, à une autre échelle", "Sobriété, production à la demande, relocalisation, limitation des volumes"],
        ["**Changer la gouvernance** et la finalité", "Coopérative, propriété collective, limitation du poids du capital, réinvestissement social et écologique"]] },
      { t: 'p', s: "**Suffisance** : ralentir, partager, réparer, réduire. L'efficacité fait autant avec moins ; la suffisance demande **de combien on a besoin**." },
      { t: 'trap', s: "Sans limite de volume, un gain d'efficacité peut être annulé par la hausse des ventes : c'est l'**effet rebond**. D'où le critère des impacts **absolus**." },
      { t: 'h', s: "Quatre obstacles" },
      { t: 'table', head: ['Obstacle', 'Pourquoi'], rows: [['Économique', "Un modèle fondé sur les volumes devient difficilement rentable en vendant moins"], ['Organisationnel', "Compétences, machines et métiers sont construits autour du modèle existant"], ['Culturel', "La réussite est associée à la croissance et aux parts de marché"], ['Institutionnel', "Marché, investisseurs, politiques publiques et habitudes favorisent le modèle dominant"]] },
      { t: 'p', s: "Et un **décalage** entre attentes et pratiques : consommateurs sensibles au prix, salariés sans marge de manœuvre, dirigeants tenus à la rentabilité de court terme, investisseurs qui attendent toujours de la croissance." },
      { t: 'h', s: "Cinq critères d'une entreprise soutenable" },
      { t: 'list', items: ["Répondre à des **besoins réels**, sans stimuler artificiellement la demande", "Respecter les **limites écologiques**, en impacts **absolus**", "**Répartir justement** la valeur, les revenus et le pouvoir de décision", "Réduire les **dépendances et vulnérabilités**", "S'inscrire dans le **temps long**"] },
      { t: 'p', s: "Exemple cité : **NeoLoco**, une boulangerie qui cuit au four solaire et adapte son activité au soleil disponible." },
    ],
    qcm: [
      { q: "Une usine réduit sa consommation d'énergie de 15 %. Quel niveau de transformation ?", c: ["Niveau 1, améliorer les pratiques", "Niveau 2, transformer les produits", "Niveau 3, transformer le modèle économique", "Aucun, c'est du greenwashing"], why: "La même chose, avec moins d'impact." },
      { q: "Un fabricant de perceuses ne les vend plus : il les loue et les entretient. Quel niveau ?", c: ["Niveau 3, transformer le modèle économique", "Niveau 1, améliorer les pratiques", "Niveau 2, transformer les produits et activités", "Niveau 2, améliorer l'efficacité énergétique"], why: "Il change ce qu'il vend et la manière de créer de la valeur." },
      { q: "Dans l'économie de la fonctionnalité, de quoi l'entreprise tire-t-elle son revenu ?", c: ["Du service rendu", "Du volume d'objets vendus", "De la revente de quotas de carbone", "Du renouvellement rapide des gammes"], why: "Elle a donc intérêt à ce que l'objet dure." },
      { q: "Quelles actions relèvent de la suffisance ?", c: ["Ralentir", "Partager", "Réparer", "Accélérer le renouvellement"], ok: 3, why: "Et réduire. La question devient : de combien avons-nous besoin ?" },
      { q: "Pourquoi regarder les impacts absolus plutôt que l'efficacité seule ?", c: ["Une hausse des volumes peut annuler les gains par unité", "Les gains d'efficacité sont interdits par les normes européennes", "Les impacts absolus sont toujours plus faciles à calculer", "L'efficacité ne concerne que les entreprises de services"], why: "C'est l'effet rebond ; les limites planétaires sont des quantités absolues." },
      { q: "« Nos machines et nos métiers sont faits pour produire du neuf. » Quel obstacle ?", c: ["Organisationnel", "Culturel", "Institutionnel", "Économique"], why: "Culturel : la réussite associée à la croissance." },
      { q: "« Les investisseurs attendent toujours de la croissance. » Quel obstacle ?", c: ["Institutionnel", "Organisationnel", "Technologique", "Écologique"], why: "Les règles et attentes du marché favorisent le modèle dominant." },
      { q: "Quel critère ne figure pas parmi les cinq d'une entreprise soutenable ?", c: ["Augmenter ses parts de marché durables", "Répondre à des besoins réels", "S'inscrire dans le temps long", "Réduire ses dépendances"], why: "S'y ajoutent les limites écologiques et la juste répartition." },
      { q: "Quel levier passe par la coopérative ou la propriété collective ?", c: ["Changer la gouvernance et la finalité", "Vendre l'usage plutôt que le produit", "Faire durer plutôt que renouveler", "Produire autrement et à une autre échelle"], why: "Partage du pouvoir et limitation du poids du capital." },
      { q: "Que vise la RSE incrémentale ?", c: ["Rendre l'entreprise moins insoutenable", "Changer le modèle économique de l'entreprise", "Limiter volontairement les volumes produits", "Transférer le pouvoir aux salariés"], why: "Elle améliore l'existant sans le remettre en cause." },
      { q: "Quelle est la différence entre efficacité et suffisance ?", c: ["L'efficacité fait autant avec moins, la suffisance interroge le besoin", "L'efficacité réduit les volumes, la suffisance réduit les prix", "L'efficacité concerne les produits, la suffisance les actionnaires", "L'efficacité est volontaire, la suffisance est obligatoire"], why: "On peut être très efficace dans la production d'objets inutiles." },
      { q: "D'après le cours, que constate-t-on chez les consommateurs ?", c: ["Ils veulent du durable, mais restent sensibles au prix et à la nouveauté", "Ils refusent massivement tout produit qui n'est pas labellisé", "Ils ignorent complètement les questions environnementales", "Ils préfèrent la location à l'achat dans la plupart des cas"], why: "C'est le décalage entre attentes et pratiques." },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
