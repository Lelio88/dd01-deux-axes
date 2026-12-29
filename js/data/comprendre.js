/**
 * comprendre.js — Chapitres des cours 1 et 2 : développement durable, RSE, cadre normatif.
 *
 * Forme d'un chapitre : { id, fam, title, src, lead, blocks, qcm }.
 * Forme d'une question : { q, c, ok, why }. Les bonnes réponses sont les `ok` premières
 * de `c` (une seule par défaut) ; elles sont mélangées à l'affichage.
 * Invariant : le rang d'une question sert d'identifiant à la progression, donc on
 * ajoute les nouvelles à la fin de la liste.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const add = (...chapters) => { DD.cours = (DD.cours || []).concat(chapters); };

  add({
    id: 'dd', fam: 'comprendre', title: "Le développement durable", src: 'Cours 1',
    lead: "Une définition de 1987, des représentations qui ne disent pas toutes la même chose, et des limites physiques.",
    blocks: [
      { t: 'def', s: "Un développement qui répond aux besoins des générations présentes sans compromettre la capacité des générations futures à répondre aux leurs.", by: "Rapport Brundtland, 1987, Commission mondiale sur l'environnement et le développement" },
      { t: 'h', s: "Trois façons de dessiner les trois piliers" },
      { t: 'table', head: ['Schéma', 'Ce qu\'il affirme'], rows: [
        ['Trois cercles qui se croisent (*triple bottom line*, Elkington, 1994)', "Économie, société et environnement ont le même poids ; le durable est à l'intersection. Équitable, viable, vivable aux croisements."],
        ['Emboîtés, **économie** à l\'extérieur', "La société et l'environnement sont au service de l'économie."],
        ['Emboîtés, **environnement** à l\'extérieur', "L'économie dépend de la société, qui dépend de la biosphère. C'est la lecture de la **soutenabilité forte**."]] },
      { t: 'p', s: "Le « gâteau de mariage » des ODD reprend cette troisième lecture : la biosphère à la base, la société au milieu, l'économie au sommet, et l'ODD 17 (partenariats) qui traverse le tout." },
      { t: 'h', s: "La frise" },
      { t: 'table', head: ['Année', 'Événement'], rows: [
        ['1972', "Club de Rome, *Les limites à la croissance* ; conférence de Stockholm, début des sommets de la Terre"],
        ['1987', "Rapport Brundtland"], ['1992', "Sommet de Rio : convention-cadre sur les changements climatiques, Agenda 21"],
        ['2000', "8 objectifs du Millénaire (OMD), horizon 2015"], ['2012', "Rio+20 : on décide d'élaborer les ODD"],
        ['2015', "Agenda 2030 et ses **17 ODD** (169 cibles) ; accord de Paris"]] },
      { t: 'h', s: "Limites planétaires et donut" },
      { t: 'p', s: "Les **neuf limites planétaires** (Stockholm Resilience Centre) décrivent un espace de fonctionnement sûr : climat, intégrité de la biosphère, usage des sols, eau douce, flux d'azote et de phosphore, entités nouvelles, acidification des océans, ozone, aérosols. En 2025, **sept sur neuf** sont dépassées ; restent l'ozone et les aérosols." },
      { t: 'p', s: "Le **donut** de Kate Raworth ajoute un **plancher social** (eau, nourriture, santé, éducation, revenu, égalité…) au **plafond écologique**. L'espace sûr et juste est entre les deux : trop bas, c'est un manque ; trop haut, un dépassement." },
      { t: 'h', s: "Penser en système" },
      { t: 'p', s: "La **vision en tunnel carbone** (Konietzko) consiste à ne regarder que les émissions de CO2. On oublie alors la biodiversité, l'eau, la pauvreté, la santé, les inégalités, et l'on peut déplacer le problème au lieu de le résoudre." },
      { t: 'table', head: ['Niveau', 'Concepts de la carte'], rows: [
        ['Diagnostic', "Anthropocène, Capitalocène, polycrises, limites planétaires"], ['Finalités', "Soutenabilité, résilience, robustesse, habitabilité"],
        ['Projet', "Développement durable, transition écologique ou juste, transformation socio-écologique, croissance verte, écodéveloppement, décroissance, écologie politique"],
        ['Moyens', "**RSE**, ODD, écologie industrielle, économie circulaire, éco-efficacité, sobriété, ESS, low-tech"]] },
      { t: 'trap', s: "Dans cette carte, la RSE est un **moyen**, pas une finalité. Le développement durable est un **projet** de société ; la RSE est la contribution des entreprises." },
    ],
    qcm: [
      { q: "Que dit la définition du rapport Brundtland ?", c: ["Répondre aux besoins présents sans compromettre ceux des générations futures", "Concilier la croissance économique et la baisse des émissions de gaz à effet de serre", "Respecter neuf limites physiques au-delà desquelles la Terre devient instable", "Garantir un plancher social à tous sans dépasser un plafond écologique"], why: "Les neuf limites physiques sont les limites planétaires ; le plancher social et le plafond écologique, c'est le donut." },
      { q: "De quand date le rapport Brundtland ?", c: ["1987", "1972", "1992", "2015"], why: "1972 : Club de Rome. 1992 : Rio. 2015 : ODD et accord de Paris." },
      { q: "Qui a proposé la *triple bottom line* ?", c: ["John Elkington", "Kate Raworth", "Archie Carroll", "Edward Freeman"], why: "Elkington, 1994 : l'entreprise rend des comptes sur trois résultats." },
      { q: "Dans la soutenabilité forte, comment les trois sphères sont-elles disposées ?", c: ["L'économie est dans la société, elle-même dans l'environnement", "L'environnement est dans la société, elle-même dans l'économie", "Les trois sphères ont le même poids et se croisent au centre", "La société englobe d'un côté l'économie, de l'autre l'environnement"], why: "L'économie ne peut pas exister sans société, ni la société sans biosphère." },
      { q: "Combien y a-t-il d'objectifs de développement durable ?", c: ["17", "8", "9", "169"], why: "8 : objectifs du Millénaire. 9 : limites planétaires. 169 : cibles des ODD." },
      { q: "Qu'ajoute le donut aux limites planétaires ?", c: ["Un plancher social à ne pas descendre", "Une dixième limite, consacrée au carbone", "Un calendrier de réduction par pays", "Une mesure de la performance financière"], why: "L'espace sûr et juste se situe entre le plancher social et le plafond écologique." },
      { q: "En 2025, combien de limites planétaires sont dépassées ?", c: ["Sept sur neuf", "Quatre sur neuf", "Neuf sur neuf", "Six sur huit"], why: "L'acidification des océans est la septième. L'ozone et les aérosols restent dans la zone sûre." },
      { q: "Qu'est-ce que la vision en tunnel carbone ?", c: ["Ne voir que les émissions de CO2 et oublier les autres enjeux", "Compter les émissions des fournisseurs en plus des siennes", "Fixer une trajectoire de réduction jusqu'en 2050", "Stocker le carbone dans le sous-sol pour compenser"], why: "Une approche systémique relie climat, eau, biodiversité, santé, inégalités." },
      { q: "Dans la carte des concepts, à quel niveau se trouve la RSE ?", c: ["Les moyens", "Le diagnostic", "Les finalités", "Le projet"], why: "Elle sert un projet, le développement durable, qui vise une finalité, la soutenabilité." },
      { q: "Qu'est-ce qui a été adopté à Rio en 1992 ?", c: ["La convention-cadre sur les changements climatiques", "Les huit objectifs du Millénaire pour le développement", "L'accord de Paris sur le climat", "Le rapport sur les limites à la croissance"], why: "Avec l'Agenda 21. Les OMD datent de 2000." },
      { q: "Dans le « gâteau de mariage » des ODD, quel étage porte les autres ?", c: ["La biosphère", "L'économie", "La société", "Les partenariats"], why: "Eau, climat, vie aquatique et vie terrestre sont à la base." },
    ],
  }, {
    id: 'rse', fam: 'comprendre', title: "La RSE : d'où vient-elle, que veut-elle dire", src: 'Cours 1',
    lead: "Une histoire américaine et managériale, deux visions du rôle de la loi, et quatre étages de responsabilité.",
    blocks: [
      { t: 'def', s: "Une démarche dans laquelle les entreprises intègrent les préoccupations sociales, environnementales et économiques dans leurs activités et dans leurs interactions avec les parties prenantes, sur une base volontaire.", by: "D'après la Commission européenne" },
      { t: 'p', s: "Quatre morceaux à retrouver dans ta copie : **intégrer** (pas ajouter à côté), les **trois domaines**, les **parties prenantes**, le **volontariat**." },
      { t: 'h', s: "Cinq périodes" },
      { t: 'table', head: ['Période', 'Idée', 'Auteur'], rows: [
        ['Avant 1950', "RSE **implicite** : le dirigeant se voit comme gérant du bien public (*public service, trusteeship*)", ''],
        ['1950-1965', "**Formalisation** : *Corporate Social Responsibility*, la doctrine", 'Bowen, 1953'],
        ['1965-1980', "**Réactivité** sociétale : *responsiveness*, comment répondre aux attentes", 'Ackerman et Bauer, 1976'],
        ['1980-1995', "**Performance** sociétale : mesurer, et penser en parties prenantes", 'Clarkson, 1995'],
        ['Depuis 1995', "Critiques et transformation des pratiques ; **institutionnalisation**", '']] },
      { t: 'p', s: "L'approche est historiquement très anglo-saxonne et managériale." },
      { t: 'h', s: "Explicite ou implicite (Matten et Moon, 2008)" },
      { t: 'table', head: ['', 'RSE explicite', 'RSE implicite'], rows: [
        ['Contexte', "Économie de libre marché (États-Unis)", "Économie de marché régulée (Europe)"],
        ['Principe', "L'entreprise est supposée se comporter **d'elle-même** de façon responsable", "Les **normes et institutions** de la société dictent le périmètre de la responsabilité"]] },
      { t: 'h', s: "Quelles responsabilités ?" },
      { t: 'def', s: "Plus notre capacité d'action est grande, plus notre responsabilité vis-à-vis des conséquences de cette action devient importante.", by: "D'après Hans Jonas, *Le principe responsabilité*, 1979" },
      { t: 'p', s: "La **pyramide de Carroll** (1991), de la base au sommet :" },
      { t: 'table', head: ['Étage', 'Contenu', 'Pour la société'], rows: [
        ['4. Philanthropique', "Faire du bien à la communauté", '**désiré**'], ['3. Éthique', "Se comporter de façon juste", '**attendu**'],
        ['2. Légale', "Respecter la loi", '**exigé**'], ['1. Économique', "Être profitable", '**exigé**']] },
      { t: 'table', head: ['Responsabilité juridique', 'Responsabilité morale'], rows: [
        ["« Est-ce légal ? »", "« Est-ce acceptable ? »"], ["Fondée sur le droit", "Fondée sur des valeurs et des principes"],
        ["Sanction prévue par la loi", "Jugement social, moral, réputation"], ["Une limite **minimale**", "Peut aller **au-delà** de la loi"]] },
      { t: 'p', s: "**Sociale ou sociétale ?** « Sociale » vise d'abord les salariés et les conditions de travail ; « sociétale » élargit à toute la société : environnement, territoire, consommateurs. Le français emploie les deux pour traduire *social*." },
      { t: 'h', s: "Un dilemme éthique" },
      { t: 'p', s: "Un acheteur doit maintenir des prix bas **et** acheter de façon responsable ; refuser les cadeaux de ses fournisseurs **et** cultiver un réseau de partenaires. Dans un dilemme, les deux options ont une justification : aucune règle ne tranche toute seule." },
      { t: 'h', s: "Pourquoi une entreprise s'engage" },
      { t: 'list', items: ["Conformité et **anticipation** de la réglementation", "Meilleures relations avec les parties prenantes", "Compétitivité, positionnement, **différenciation**", "Moins d'impact environnemental, donc moins de coûts associés", "Réponse aux **exigences des clients**", "Vision stratégique de long terme"] },
      { t: 'trap', s: "Ces raisons sont presque toutes **instrumentales** : elles servent l'entreprise. Une bonne copie le remarque, puis ajoute la raison morale (Jonas) et la limite : que fait-on quand responsabilité et profit s'opposent ?" },
    ],
    qcm: [
      { q: "Quel élément ne figure pas dans la définition de la RSE donnée en cours ?", c: ["L'obligation de certifier la démarche", "L'intégration dans les activités", "Les interactions avec les parties prenantes", "Une base volontaire"], why: "Rien n'est certifié : la définition insiste sur l'intégration et le volontariat." },
      { q: "Quel ouvrage de 1953 marque la formalisation de la RSE ?", c: ["*Social Responsibilities of the Businessman*, de Bowen", "*Strategic Management*, de Freeman", "*Le principe responsabilité*, de Jonas", "*Competitive Advantage*, de Porter"], why: "Howard Bowen est souvent présenté comme le père de la RSE." },
      { q: "Qu'est-ce qui caractérise la RSE implicite selon Matten et Moon ?", c: ["Les normes et institutions fixent le périmètre de la responsabilité", "L'entreprise décide seule de ses engagements et les fait savoir", "La loi interdit aux entreprises de communiquer sur leurs actions", "La RSE est confiée à des fondations financées par le mécénat"], why: "C'est le modèle européen, celui d'une économie de marché régulée." },
      { q: "Quel étage est à la base de la pyramide de Carroll ?", c: ["Économique", "Légale", "Éthique", "Philanthropique"], why: "Puis légale, éthique et philanthropique au sommet." },
      { q: "Dans la pyramide de Carroll, la responsabilité éthique est…", c: ["attendue par la société", "exigée par la société", "désirée par la société", "interdite par la concurrence"], why: "Exigé : économique et légal. Attendu : éthique. Désiré : philanthropique." },
      { q: "« Est-ce acceptable ? » est la question de quelle responsabilité ?", c: ["Morale", "Juridique", "Économique", "Contractuelle"], why: "La question juridique est « est-ce légal ? »." },
      { q: "Qui relie la responsabilité à l'étendue de la capacité d'action ?", c: ["Hans Jonas", "Archie Carroll", "Milton Friedman", "Max Clarkson"], why: "*Le principe responsabilité*, 1979." },
      { q: "Que désigne la « réactivité sociétale » des années 1965-1980 ?", c: ["La capacité de l'entreprise à répondre aux attentes de la société", "La vitesse à laquelle la loi sanctionne une entreprise fautive", "La mesure chiffrée des résultats sociaux de l'entreprise", "La réaction des marchés à une annonce environnementale"], why: "*Corporate Social Responsiveness*, Ackerman et Bauer, 1976. La mesure vient ensuite, avec la performance." },
      { q: "Qu'est-ce qui distingue un dilemme éthique d'une simple infraction ?", c: ["Les deux options peuvent se justifier", "Une des options est interdite par la loi", "Le choix n'a pas de conséquence", "Le choix revient toujours à la direction"], why: "Maintenir des prix bas et acheter responsable sont deux objectifs défendables." },
      { q: "« Responsabilité sociétale » plutôt que « sociale » souligne…", c: ["l'élargissement au-delà des seuls salariés", "le caractère obligatoire de la démarche", "la place centrale des actionnaires", "l'origine syndicale du concept"], why: "Environnement, territoire et consommateurs entrent dans le périmètre." },
      { q: "Parmi ces motifs cités en cours, lesquels sont tournés vers la réglementation ou le marché ?", c: ["Anticiper la loi", "Se différencier des concurrents", "Répondre aux exigences des clients", "Se sentir responsable des générations futures"], ok: 3, why: "La responsabilité envers les générations futures est un motif moral, dans l'esprit de Jonas." },
    ],
  });

  add({
    id: 'cadre', fam: 'comprendre', title: "Droit, norme, engagement", src: 'Cours 2',
    lead: "Trois niveaux d'encadrement, de la contrainte à l'autonomie, et les grands textes internationaux.",
    blocks: [
      { t: 'p', s: "Question du cours : *faut-il laisser les entreprises définir elles-mêmes leur responsabilité ?* La réponse de l'histoire est « de moins en moins »." },
      { t: 'h', s: "Pourquoi la régulation monte" },
      { t: 'list', items: ["**Limites du volontariat** : externalités trop importantes, priorité donnée aux enjeux qui arrangent", "**Pression sociétale** : ONG, associations, consommateurs, salariés, médias, citoyens, investisseurs", "**Mondialisation des chaînes de valeur** : fournisseurs, sous-traitants, production et distribution dans plusieurs pays", "**Enjeux systémiques** : ils dépassent la philanthropie et la réputation"] },
      { t: 'h', s: "Les trois niveaux" },
      { t: 'table', head: ['Niveau', 'Formule', 'Exemples', 'Si l\'on ne respecte pas'], rows: [
        ['**Droit**', "« Je dois le faire »", "Lois nationales, règlements européens, CSRD, loi de vigilance", "Sanctions juridiques, amendes, condamnations"],
        ['**Norme volontaire**', "« Je peux choisir de l'adopter »", "ISO 26000, ODD de l'ONU", "Perte de certification ou de crédibilité sur le marché"],
        ['**Engagement**', "« Je choisis de m'engager »", "Raison d'être, label local, mécénat, innovation interne", "Greenwashing, perte de confiance"]] },
      { t: 'trap', s: "Un engagement volontaire n'est pas sans risque : publié puis non tenu, il coûte la confiance. Et une loi peut rendre obligatoire ce qui était volontaire." },
      { t: 'h', s: "Le cadre international" },
      { t: 'table', head: ['Organisation', 'Texte', 'Date'], rows: [
        ['ONU', "Principes directeurs relatifs aux entreprises et aux droits de l'homme", '2011'], ['ONU', "**Pacte mondial** : dix principes", '2000'], ['ONU', "ODD", '2015'],
        ['OIT', "Déclaration sur les principes et droits fondamentaux au travail", '1998, modifiée en 2022'],
        ['OCDE', "Principes directeurs à l'intention des entreprises multinationales", '1976, révisés en 2011 et 2023']] },
      { t: 'fix', s: "La diapo du cours 2 donne 1976 pour les principes de l'ONU et 2011 pour ceux de l'OCDE. Les dates y semblent inversées : l'OCDE a publié les siens en **1976** (révision en 2011), l'ONU en **2011**. Si l'on t'interroge là-dessus, donne l'organisation et le contenu, et reste prudent sur l'année." },
      { t: 'p', s: "Les **dix principes du Pacte mondial** se rangent en quatre familles : **droits de l'homme** (1-2), **normes du travail** (3-6 : liberté d'association, travail forcé, travail des enfants, discrimination), **environnement** (7-9 : précaution, responsabilité, technologies propres), **lutte contre la corruption** (10)." },
      { t: 'p', s: "Ces textes sont du droit « souple » : ils orientent sans sanctionner directement. Leur contenu passe ensuite dans les lois, comme le devoir de vigilance." },
    ],
    qcm: [
      { q: "Quels sont les trois niveaux d'encadrement de la RSE ?", c: ["Droit, norme volontaire, engagement", "International, européen, français", "Économique, social, environnemental", "Gouvernance, stratégie, management"], why: "Les niveaux international, européen et français sont des échelles, pas des degrés de contrainte." },
      { q: "À quel niveau appartient l'ISO 26000 ?", c: ["Norme volontaire", "Droit", "Engagement", "Sanction pénale"], why: "On peut choisir de l'adopter ; rien n'y oblige." },
      { q: "Une entreprise adopte une raison d'être et ne la respecte pas. Que risque-t-elle d'abord, selon le cours ?", c: ["Une accusation de greenwashing et une perte de confiance", "Une amende fixée par la Commission européenne", "L'exclusion de la certification ISO 26000", "La fermeture administrative de ses sites"], why: "La raison d'être relève de l'engagement : la sanction est sociale avant d'être juridique." },
      { q: "Quels facteurs expliquent la montée de la régulation ?", c: ["Les limites du volontariat", "La mondialisation des chaînes de valeur", "La pression de la société", "La baisse du nombre de multinationales"], ok: 3, why: "Quatrième facteur du cours : des enjeux devenus systémiques." },
      { q: "Combien de principes compte le Pacte mondial de l'ONU ?", c: ["Dix", "Sept", "Dix-sept", "Quatre"], why: "Répartis en quatre familles. Sept : questions centrales de l'ISO 26000." },
      { q: "Quel thème n'est pas une famille du Pacte mondial ?", c: ["La rémunération des dirigeants", "Les droits de l'homme", "Les normes du travail", "La lutte contre la corruption"], why: "La quatrième famille est l'environnement." },
      { q: "Quelle organisation a adopté la déclaration sur les droits fondamentaux au travail ?", c: ["L'OIT", "L'OCDE", "L'ISO", "La GRI"], why: "En 1998, modifiée en 2022." },
      { q: "À qui s'adressent les principes directeurs de l'OCDE vus en cours ?", c: ["Aux entreprises multinationales", "Aux petites entreprises artisanales", "Aux syndicats de salariés", "Aux agences de notation"], why: "Ils portent sur la conduite responsable des entreprises." },
      { q: "Pourquoi la mondialisation des chaînes de valeur rend-elle la régulation plus nécessaire ?", c: ["Les impacts ont lieu chez des sous-traitants de plusieurs pays", "Les entreprises n'ont plus de siège social dans aucun pays", "Les consommateurs achètent seulement des produits locaux", "Les normes comptables interdisent d'avoir des fournisseurs"], why: "Un seul droit national ne suffit pas à couvrir toute la chaîne." },
      { q: "« Je peux choisir de l'adopter » résume…", c: ["la norme volontaire", "le droit", "l'engagement", "la sanction"], why: "Droit : « je dois ». Engagement : « je choisis de m'engager »." },
    ],
  }, {
    id: 'europe', fam: 'comprendre', title: "Le cadre européen et français", src: 'Cours 2 et 8',
    lead: "Agir, publier, financer : trois textes européens, une taxonomie, et vingt-cinq ans de lois françaises.",
    blocks: [
      { t: 'h', s: "Quatre textes européens à ne pas confondre" },
      { t: 'table', head: ['Sigle', 'Verbe', 'Contenu'], rows: [
        ['**CSRD** *Corporate Sustainability Reporting Directive*', 'Publier', "Reporting de durabilité, pour les parties prenantes et les marchés financiers"],
        ['**CSDDD** *Corporate Sustainability Due Diligence Directive*', 'Agir', "**Devoir de vigilance** : prévenir les atteintes à l'environnement et aux droits humains"],
        ['**SFRD** *Sustainable Finance Disclosure Regulation*', 'Informer les investisseurs', "Exposition des portefeuilles aux risques ESG"],
        ['**Taxonomie verte**', 'Classer', "Quelles activités sont durables ? Part du chiffre d'affaires, des Capex et des Opex"]] },
      { t: 'p', s: "La taxonomie alimente les deux autres : la part d'activités durables va dans la CSRD, la part d'investissements durables dans la SFRD." },
      { t: 'h', s: "CSRD et ESRS" },
      { t: 'p', s: "La **CSRD** est le cadre réglementaire ; les **ESRS** (*European Sustainability Reporting Standards*) sont les normes qui disent **quoi publier**. Elles reposent sur la **double matérialité**." },
      { t: 'table', head: ['Bloc', 'Normes'], rows: [
        ['Transversal', "ESRS 1 principes généraux, ESRS 2 exigences générales"],
        ['Environnement', "E1 climat, E2 pollution, E3 eau et ressources marines, E4 biodiversité, E5 économie circulaire"],
        ['Social', "S1 main-d'œuvre, S2 travailleurs de la chaîne de valeur, S3 communautés affectées, S4 consommateurs"],
        ['Gouvernance', "G1 conduite des affaires"]] },
      { t: 'p', s: "Calendrier **d'origine**, montré en cours : premier rapport en 2025 pour les entreprises déjà soumises à la NFRD, 2026 pour les autres grandes, 2027 pour les PME cotées, 2029 pour les internationales." },
      { t: 'fix', s: "Ce calendrier a été bousculé par la réforme **Omnibus 1**, qui allège la charge et relève les seuils : depuis, la CSRD vise les entreprises de **plus de 1 000 salariés et plus de 450 M€ de chiffre d'affaires**. Le cours 8 donne le 10 novembre 2026 comme entrée en vigueur : c'est celle des **ESRS simplifiées**. La directive Omnibus elle-même est en vigueur depuis le 18 mars 2026. À l'examen, la date du cours suffit ; retiens surtout l'effet : **moins d'entreprises concernées, moins de données à publier**." },
      { t: 'h', s: "La France" },
      { t: 'table', head: ['Date', 'Loi', 'Apport'], rows: [
        ['2001', '**NRE**', "Impose un reporting extra-financier"], ['2007 et 2010', '**Grenelle** I et II', "Étend le reporting, avec obligation de **vérification**"],
        ['2015', '**Transition énergétique**', "Lutte contre le dérèglement climatique, réduction des GES"],
        ['2016', '**Sapin II**', "Agence anticorruption, lutte contre la corruption et le trafic d'influence"],
        ['2017', '**Devoir de vigilance**', "Prévenir les atteintes graves aux droits humains et à l'environnement"],
        ['2019', '**Pacte**', "**Raison d'être** ouverte à toutes ; statut d'**entreprise à mission**"],
        ['2023', 'Transposition de la **CSRD**', "Ordonnance et décret"]] },
      { t: 'fix', s: "2007 est l'année du « Grenelle de l'environnement » (la concertation). Les deux lois datent de 2009 et 2010." },
      { t: 'trap', s: "La loi française sur la vigilance (2017) est **antérieure** à la directive européenne CSDDD et l'a inspirée." },
      { t: 'h', s: "Les limites de la réglementation" },
      { t: 'list', items: ["**Expertise** : qui lit et relit vraiment les rapports extra-financiers ?", "**Sanction** : peu ou pas de pénalité juridique", "**Lacunes** : des obligations existent déjà dans les codes de l'environnement, du travail et du commerce"] },
      { t: 'p', s: "Exemple du cours : le benchmark 2023 de Notre Affaire à Tous donne en moyenne **38,5/100** aux multinationales françaises pour leur vigilance climatique." },
    ],
    qcm: [
      { q: "Quel texte européen impose de publier des informations de durabilité ?", c: ["La CSRD", "La CSDDD", "La SFRD", "La loi Sapin II"], why: "R pour *Reporting*. La CSDDD impose d'agir : vigilance." },
      { q: "Que sont les ESRS ?", c: ["Les normes qui précisent quoi publier au titre de la CSRD", "La directive qui impose un devoir de vigilance en Europe", "Le classement des activités économiques durables", "Le règlement qui s'applique aux gestionnaires de portefeuilles"], why: "CSRD : le cadre. ESRS : le contenu." },
      { q: "À quoi sert la taxonomie verte ?", c: ["À classer les activités économiques selon leur durabilité", "À calculer l'impôt sur les émissions de carbone", "À certifier les entreprises à mission", "À sanctionner les entreprises polluantes"], why: "Elle oriente les investissements ; elle s'exprime en % du CA, des Capex et des Opex." },
      { q: "Que demande la CSDDD ?", c: ["De prévenir les atteintes aux droits humains et à l'environnement", "De publier la part de chiffre d'affaires issue d'activités durables", "D'inscrire une raison d'être dans les statuts de l'entreprise", "De créer une agence nationale de lutte contre la corruption"], why: "DD pour *Due Diligence*, la vigilance." },
      { q: "Quelle loi française crée le statut d'entreprise à mission ?", c: ["La loi Pacte, 2019", "La loi NRE, 2001", "La loi Sapin II, 2016", "La loi Grenelle II, 2010"], why: "Elle permet aussi à toute entreprise de se doter d'une raison d'être." },
      { q: "Quelle loi a introduit le reporting extra-financier en France ?", c: ["NRE", "Pacte", "Sapin II", "Transition énergétique"], why: "Loi sur les nouvelles régulations économiques, 2001." },
      { q: "Qu'a apporté le Grenelle au reporting ?", c: ["Une extension, avec obligation de vérification", "Une suppression pour les grandes entreprises", "Une limitation aux seules données financières", "Un transfert de la rédaction à l'État"], why: "Après la NRE de 2001." },
      { q: "Quel est l'effet de la réforme Omnibus 1 ?", c: ["Moins d'entreprises concernées et une charge allégée", "Une extension de la CSRD à toutes les PME", "Des sanctions pénales contre les dirigeants", "La suppression de la double matérialité financière"], why: "Elle relève les seuils et simplifie les normes." },
      { q: "À quel bloc appartient la norme ESRS S2 ?", c: ["Social : travailleurs de la chaîne de valeur", "Environnement : pollution", "Gouvernance : conduite des affaires", "Transversal : exigences générales"], why: "S1 : main-d'œuvre propre. S2 : chaîne de valeur. S3 : communautés. S4 : consommateurs." },
      { q: "Combien d'ESRS thématiques concernent l'environnement ?", c: ["Cinq", "Quatre", "Une", "Douze"], why: "E1 à E5. Quatre pour le social, une pour la gouvernance, deux transversales : douze en tout." },
      { q: "Quelles limites de la réglementation française le cours cite-t-il ?", c: ["Le manque d'expertise pour relire les rapports", "L'absence de pénalité juridique", "Le nombre excessif de procès gagnés par l'État"], ok: 2, why: "Troisième limite : des lacunes, avec des obligations déjà présentes dans d'autres codes." },
      { q: "Quelle loi française a précédé la directive européenne sur la vigilance ?", c: ["Celle de 2017 sur le devoir de vigilance", "Celle de 2001 sur les régulations économiques", "Celle de 2015 sur la transition énergétique", "Celle de 2019 sur la croissance des entreprises"], why: "Elle a servi de modèle à la CSDDD." },
    ],
  }, {
    id: 'normes', fam: 'comprendre', title: "ISO 26000 et GRI : traduire en pratique", src: 'Cours 2',
    lead: "Deux référentiels volontaires : l'un aide à se conduire, l'autre à rendre compte.",
    blocks: [
      { t: 'h', s: "ISO 26000 : sept questions centrales" },
      { t: 'p', s: "Des **lignes directrices** sur la responsabilité sociétale, pour tout type d'organisation, quelle que soit sa taille." },
      { t: 'list', items: ["**Gouvernance de l'organisation** (au centre, elle relie les autres)", "Droits de l'homme", "Relations et conditions de travail", "Environnement", "Loyauté des pratiques", "Questions relatives aux consommateurs", "Communautés et développement local"] },
      { t: 'p', s: "Mots-clés du schéma : démarche **holistique** et **interdépendance** des sept questions. Deux pratiques fondamentales : **identifier** sa responsabilité sociétale, et **identifier ses parties prenantes et dialoguer** avec elles." },
      { t: 'p', s: "Sept principes : redevabilité, transparence, comportement éthique, intérêts des parties prenantes, légalité, normes internationales de comportement, droits de l'homme." },
      { t: 'trap', s: "L'ISO 26000 **ne se certifie pas** : ce sont des recommandations, pas des exigences. Une entreprise qui se dit « certifiée ISO 26000 » se trompe, ou trompe." },
      { t: 'h', s: "GRI : trois familles de normes" },
      { t: 'table', head: ['Famille', 'Rôle', 'Usage'], rows: [
        ['**Universelles** (GRI 1, 2, 3)', "Principes, informations sur l'organisation, thèmes pertinents", "On applique **les trois**"],
        ['**Sectorielles** (GRI 11 à 18…)', "Pétrole et gaz, charbon, agriculture…", "Celles de **son secteur**"],
        ['**Thématiques** (GRI 201, 305, 403…)', "Émissions, santé et sécurité, corruption…", "Celles des **thèmes jugés pertinents**"]] },
      { t: 'p', s: "Quatre concepts clés : **impact** (effet positif ou négatif sur l'économie, l'environnement, la société), **thèmes pertinents** (ceux des impacts les plus significatifs), **diligence raisonnable** (identifier, prévenir, atténuer, rendre compte), **parties prenantes** (affectées, réellement ou potentiellement)." },
      { t: 'h', s: "Faut-il normaliser la RSE ?" },
      { t: 'table', head: ['Bénéfices', 'Risques'], rows: [
        ["Niveau minimal commun", "Bureaucratisation"], ["Transparence, comparabilité", "Multiplication des indicateurs"], ["Responsabilisation", "Logique de conformité"],
        ["Moins de greenwashing", "L'attention va à ce qui se mesure"], ["Des enjeux invisibles deviennent visibles", "Difficile pour les petites entreprises ; confusion entre reporting et transformation"]] },
      { t: 'def', s: "La conformité n'est pas synonyme de responsabilité.", by: "Conclusion du cours 2" },
    ],
    qcm: [
      { q: "Combien de questions centrales compte l'ISO 26000 ?", c: ["Sept", "Dix", "Cinq", "Douze"], why: "Dix : principes du Pacte mondial." },
      { q: "Quelle question centrale occupe le centre du schéma de l'ISO 26000 ?", c: ["La gouvernance de l'organisation", "L'environnement", "La loyauté des pratiques", "Les droits de l'homme"], why: "Elle permet d'agir sur les six autres." },
      { q: "Peut-on être certifié ISO 26000 ?", c: ["Non, ce sont des lignes directrices", "Oui, après un audit externe tous les trois ans", "Oui, mais seulement au-delà de 1 000 salariés", "Non, sauf pour les entreprises à mission"], why: "Contrairement à l'ISO 14001 ou à l'ISO 9001, elle ne contient pas d'exigences." },
      { q: "Quel thème n'est pas une question centrale de l'ISO 26000 ?", c: ["La rentabilité financière", "La loyauté des pratiques", "Les communautés et le développement local", "Les questions relatives aux consommateurs"], why: "La norme traite de responsabilité sociétale, pas de performance économique." },
      { q: "Quelles sont les deux pratiques fondamentales de l'ISO 26000 ?", c: ["Identifier sa responsabilité sociétale", "Identifier ses parties prenantes et dialoguer avec elles", "Publier un rapport vérifié chaque année", "Obtenir l'accord de ses actionnaires"], ok: 2, why: "La norme ne demande ni rapport vérifié, ni accord des actionnaires." },
      { q: "À quoi sert d'abord la GRI ?", c: ["À structurer le reporting d'une organisation", "À certifier ses produits", "À calculer son impôt", "À noter ses fournisseurs"], why: "*Global Reporting Initiative*. L'ISO 26000, elle, guide la conduite." },
      { q: "Quelles normes GRI toute organisation doit-elle appliquer ?", c: ["Les universelles, GRI 1, 2 et 3", "Les sectorielles, GRI 11 à 18", "Les thématiques, de la série 200 à 400", "Celles que choisissent ses clients"], why: "Les sectorielles dépendent du secteur, les thématiques des thèmes pertinents." },
      { q: "Pour la GRI, qu'est-ce qu'un thème pertinent ?", c: ["Un thème lié aux impacts les plus significatifs de l'organisation", "Un thème qui améliore le cours de bourse de l'organisation", "Un thème demandé par la majorité des actionnaires", "Un thème pour lequel les résultats sont positifs"], why: "La GRI raisonne en matérialité **d'impact**." },
      { q: "Quel risque de la normalisation résume « on s'occupe de ce qui se mesure » ?", c: ["Le déplacement de l'attention vers le mesurable", "La hausse du greenwashing dans les rapports", "La perte de comparabilité entre les entreprises", "La disparition d'un niveau minimal commun"], why: "Ce qui ne se chiffre pas, comme la qualité du dialogue, disparaît du radar." },
      { q: "Quels sont des bénéfices de la normalisation cités en cours ?", c: ["La comparabilité", "La transparence", "La réduction du greenwashing", "La bureaucratisation"], ok: 3, why: "La bureaucratisation est un risque." },
      { q: "Pourquoi « conformité » et « responsabilité » ne sont-elles pas synonymes ?", c: ["On peut respecter toutes les règles sans transformer ses pratiques", "La conformité concerne les PME et la responsabilité les grands groupes", "La responsabilité s'arrête exactement là où la loi s'arrête", "La conformité est volontaire alors que la responsabilité est imposée"], why: "La loi fixe un minimum ; la responsabilité peut aller au-delà." },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
