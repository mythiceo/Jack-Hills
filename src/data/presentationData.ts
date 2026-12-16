export interface SlideBullet {
  label: string;
  text: string;
}

export interface SlideData {
  id: number;
  axeLabel: string;
  shortTitle: string;
  title: string;
  durationSec: number;
  bullets: SlideBullet[];
  visualHint: string;
  speakerScript: string;
}

export interface ZirconPoint {
  id: number;
  ageGa: number;
  d18O: number;
  sample: '21JH-A01' | '21JH-B01';
  thU: number;
  regime: 'supra' | 'mantle' | 'sub';
}

export interface JuryQuestion {
  id: string;
  category: string;
  question: string;
  answer: string;
  referenceSlide: number;
}

export const PRESENTATION_META = {
  articleTitle: "Onset of the Earth’s hydrological cycle four billion years ago or earlier",
  authors: "H. Gamaleldien et al. (Curtin University / Khalifa University)",
  journal: "Nature Geoscience, vol. 17, pp. 560–565 (juin 2024)",
  doi: "10.1038/s41561-024-01450-0",
  presenter: "ABBACHE Massinissa",
  program: "Master 1 Géodynamique de la Lithosphère",
  targetDurationMin: "10–12 min",
};

export const SLIDES: SlideData[] = [
  {
    id: 1,
    axeLabel: "Axe 1 · Page de titre",
    shortTitle: "Page de titre",
    title: "Aux origines de l’eau douce sur Terre : le cycle hydrologique actif dès 4,0 milliards d’années",
    durationSec: 50,
    bullets: [
      {
        label: "Article analysé",
        text: "Onset of the Earth’s hydrological cycle four billion years ago or earlier",
      },
      {
        label: "Auteurs & Revue",
        text: "H. Gamaleldien et al. (Curtin University / Khalifa University) — Nature Geoscience, vol. 17, pp. 560–565 (juin 2024)",
      },
      {
        label: "Objet de l’étude",
        text: "Couplage U-Pb et δ¹⁸O in situ sur zircons détritiques hadéens des Jack Hills (Australie-Occidentale)",
      },
      {
        label: "Présentateur",
        text: "ABBACHE Massinissa — Master 1 Géodynamique de la Lithosphère",
      },
    ],
    visualHint: "Macro-photographie en cathodoluminescence d’un cristal de zircon à zonage oscillatoire sur fond ardoise minéral.",
    speakerScript:
      "Bonjour à toutes et à tous, Messieurs et Mesdames les membres du jury. Je m’appelle Massinissa Abbache, étudiant en Master 1 Géodynamique de la Lithosphère. Aujourd’hui, je vais vous présenter une analyse critique de l’article majeur publié en juin 2024 dans Nature Geoscience par Hamed Gamaleldien et ses collaborateurs. Ce travail s’attaque à une question fondamentale de la géodynamique de la Terre primitive : quand sont apparues les premières terres émergées et les premières pluies d’eau douce ? En analysant des zircons vieux de plus de 4 milliards d’années, les auteurs repoussent le démarrage du cycle hydrologique terrestre d’au moins 500 millions d’années.",
  },
  {
    id: 2,
    axeLabel: "Axe 2 · Contexte & Problématique",
    shortTitle: "Contexte géologique",
    title: "L’Hadéen sous tension : « Monde-Océan » global ou premiers continents émergés ?",
    durationSec: 65,
    bullets: [
      {
        label: "Le verrou hadéen (> 4,0 Ga)",
        text: "Absence de roches intactes ; les zircons détritiques des Jack Hills (Terrane de Narryer, Craton de Yilgarn) constituent nos uniques archives directes (jusqu’à 4,404 Ga).",
      },
      {
        label: "Le paradigme dominant",
        text: "Une Terre primitive potentiellement recouverte d’un océan global (Water World), avec une émergence continentale tardive et des preuves d’eau douce jusqu’ici limitées à ~3,5–3,7 Ga.",
      },
      {
        label: "L’enjeu géodynamique et prébiotique",
        text: "L’interaction eau météorique – croûte continentale émergée est un prérequis clé à l’altération continentale et à l’apparition des premières niches pour la vie.",
      },
      {
        label: "Problématique",
        text: "Le cycle hydrologique (évaporation océanique, précipitations continentales, infiltration) était-il déjà opérationnel dès 4,0 Ga ou avant ?",
      },
    ],
    visualHint: "Localisation du Terrane de Narryer (Craton de Yilgarn) et frise chronologique hadéenne-archéenne.",
    speakerScript:
      "Pour replacer cette étude dans son contexte, rappelons que l’Hadéen — les 500 premiers millions d’années de notre planète — n’a laissé aucune croûte préservée en place, du fait du recyclage tectonique et du bombardement précoce. Notre seule fenêtre sur cette époque provient des zircons détritiques piégés dans des métasédiments plus récents, notamment dans la ceinture des Jack Hills, en Australie-Occidentale. Jusqu’à récemment, de nombreux modèles suggéraient une Terre hadéenne presque entièrement immergée sous un océan global, les premières preuves d’eau douce ne dépassant guère 3,5 milliards d’années. Or, dater l’apparition des terres émergées et de l’eau douce est crucial : sans continents exposés ni cycle hydrologique, pas d’altération subaérienne ni de niches continentales favorables à la chimie prébiotique. La question posée par Gamaleldien et al. est donc directe : les zircons des Jack Hills enregistrent-ils l’empreinte d’eau météorique dès 4,0 milliards d’années ?",
  },
  {
    id: 3,
    axeLabel: "Axe 3a · Matériel d’étude",
    shortTitle: "Matériel & Tri CL",
    title: "Des métasédiments mésoarchéens aux domaines magmatiques : un tri microscopique drastique",
    durationSec: 65,
    bullets: [
      {
        label: "Deux échantillons clés (~3,1 Ga)",
        text: "21JH-A01 (métaconglomérat du site historique W74 Discovery) et 21JH-B01 (quartzite situé à 350 m au nord-est).",
      },
      {
        label: "Tri initial massif",
        text: "Plus de 2 500 grains de zircon (< 0,5 mm) montés et polis par échantillon.",
      },
      {
        label: "Imagerie multi-échelle",
        text: "Microscopie optique (lumière transmise et réfléchie RL) couplée à la cathodoluminescence (CL).",
      },
      {
        label: "Critère de sélection",
        text: "1 371 grains retenus (671 pour A01 ; 700 pour B01) présentant des textures magmatiques primaires (zonage oscillatoire), exempts de fissures ou d’inclusions.",
      },
    ],
    visualHint: "Chaîne de sélection pétrographique et inspecteur interactif de spots SIMS en cathodoluminescence.",
    speakerScript:
      "Pour obtenir un signal statistiquement robuste, les auteurs ont prélevé deux formations métasédimentaires mésoarchéennes âgées d’environ 3,1 Ga dans les Jack Hills : le célèbre métaconglomérat du site W74 — où avait été trouvé le cristal de 4,404 Ga — et un quartzite voisin situé à 350 mètres. Plus de 2 500 grains par échantillon ont été montés et polis. C’est ici qu’intervient une étape cruciale en géochimie du zircon : l’imagerie en lumière réfléchie et en cathodoluminescence, que vous voyez sur cette figure. Elle permet d’observer la zonation interne des cristaux, de rejeter les zones fracturées ou recristallisées lors du métamorphisme, et de ne sélectionner que 1 371 domaines à zonage oscillatoire typiquement magmatique pour placer les faisceaux d’analyse.",
  },
  {
    id: 4,
    axeLabel: "Axe 3b · Méthodologie analytique",
    shortTitle: "Méthodologie LG-SIMS",
    title: "Microanalyse in situ par LG-SIMS : coupler âge, isotopes de l’oxygène et intégrité cristalline",
    durationSec: 70,
    bullets: [
      {
        label: "Instrumentation de pointe",
        text: "Microsondes ioniques à grande géométrie (LG-SIMS : CAMECA IMS 1280-HR à Pékin ; vérification sur 25 grains par IMS 1300-HR³ à Curtin).",
      },
      {
        label: "Datation U-Pb & δ¹⁸O co-localisés",
        text: "Analyses in situ dans le même domaine de croissance magmatique, calibrées vs VSMOW (précision ± 0,1 ‰).",
      },
      {
        label: "Contrôle géochimique (traces & altération)",
        text: "Suivi du rapport Th/U (discrimination magmatique vs métamorphique) et du rapport ¹⁶O¹H/¹⁶O (vérification de l’absence d’hydratation secondaire : Δ¹⁶O¹H/¹⁶O < 10 %).",
      },
      {
        label: "Filtrage rigoureux",
        text: "Conservation exclusive des données présentant une discordance U-Pb < 5 % (n = 1 052 analyses validées pour l’interprétation).",
      },
    ],
    visualHint: "Pipeline instrumental LG-SIMS, traceurs géochimiques et simulateur de filtrage qualité (1 371 → 1 052).",
    speakerScript:
      "Sur ces domaines magmatiques intacts, les analyses ont été menées in situ par spectrométrie de masse à ions secondaires à grande géométrie, ou LG-SIMS, principalement sur un instrument CAMECA IMS 1280-HR, avec réplication sur un IMS 1300-HR³ de dernière génération. L’atout majeur de cette approche est de mesurer dans le même domaine de croissance à la fois l’âge U-Pb et le rapport isotopique de l’oxygène δ¹⁸O avec une précision de l’ordre de 0,1 ‰. En parallèle, pour répondre aux critiques habituelles sur l’altération des zircons anciens, les auteurs ont contrôlé deux paramètres chimiques essentiels : le rapport élémentaire Th/U, qui confirme la nature ignée du zircon, et surtout le rapport ¹⁶O¹H/¹⁶O. Un écart inférieur à 10 % par rapport aux standards cristallins prouve que le réseau n’est ni hydraté ni secondairement altéré. Enfin, toutes les analyses présentant plus de 5 % de discordance U-Pb ont été écartées, laissant 1 052 points d’une fiabilité exceptionnelle.",
  },
  {
    id: 5,
    axeLabel: "Axe 4 · Résultats majeurs",
    shortTitle: "Résultats isotopiques",
    title: "Deux excursions isotopiques anormalement légères identifiées à ~4,0 Ga et ~3,4 Ga",
    durationSec: 70,
    bullets: [
      {
        label: "Spectre d’âges U-Pb",
        text: "De 4,279 Ga à 1,854 Ga (pic majeur autour de 3,4 Ga).",
      },
      {
        label: "Forte hétérogénéité du δ¹⁸O (vs manteau à 5,3 ± 0,6 ‰)",
        text: "67 % supra-mantelliques (> 5,9 ‰), 28 % mantelliques (4,7–5,9 ‰), 5 % sub-mantelliques (< 4,7 ‰).",
      },
      {
        label: "Excursion hadéenne (4,13–3,90 Ga)",
        text: "Le quantile à 5 % plonge jusqu’à 2,0 ‰ vers ~4,0 Ga (baisse progressive depuis 4,2 ‰ à 4,10 Ga jusqu’à 2,1 ‰ à 4,02 Ga).",
      },
      {
        label: "Excursion paléoarchéenne (3,48–3,35 Ga)",
        text: "Second décrochement sub-mantellique atteignant −0,1 ± 0,1 ‰ vers ~3,4 Ga.",
      },
    ],
    visualHint: "Diagramme interactif δ¹⁸O (‰) vs Âge U-Pb (Ga) sur n = 1 052 analyses et courbe du quantile à 5 %.",
    speakerScript:
      "Voici le cœur des résultats obtenus sur les 1 052 analyses filtrées, représenté sur ce diagramme δ¹⁸O en fonction de l’âge U-Pb. La bande grise correspond à la signature des zircons en équilibre avec le manteau terrestre, soit 5,3 ± 0,6 ‰. Sans surprise, la majorité des grains — 67 % — se situe au-dessus du manteau, traduisant le recyclage de roches altérées à basse température. Mais le fait marquant réside dans les 5 % de grains situés sous la bande mantellique. Lorsqu’on trace l’évolution du quantile à 5 %, deux excursions nettes apparaissent. La plus récente, entre 3,48 et 3,35 Ga, descend jusqu’à −0,1 ‰. Mais surtout, une première excursion majeure survient dès l’Hadéen, entre 4,13 et 3,90 Ga, avec une chute progressive du δ¹⁸O jusqu’à 2,0 ‰ autour de 4,0 milliards d’années. Comment un magma peut-il cristalliser des zircons aussi appauvris en oxygène-18 ?",
  },
  {
    id: 6,
    axeLabel: "Axe 5a · Interprétation géochimique",
    shortTitle: "Hydrothermalisme > 300 °C",
    title: "Des valeurs sub-mantelliques (< 4,7 ‰) : la signature d’un hydrothermalisme à haute température (> 300 °C)",
    durationSec: 65,
    bullets: [
      {
        label: "Principe du fractionnement oxygène",
        text: "Le facteur de fractionnement minéral–eau (Δ¹⁸O_roche–eau) dépend de la température et de la composition isotopique du fluide.",
      },
      {
        label: "Basse T (< 200 °C) vs Haute T (> 300 °C)",
        text: "L’altération de surface à basse température enrichit la roche en ¹⁸O (δ¹⁸O > 5,9 ‰) ; seule l’interaction hydrothermale à haute température (> 300 °C) appauvrit la croûte en ¹⁸O (δ¹⁸O < 4,7 ‰).",
      },
      {
        label: "Bilan thermique et profondeur",
        text: "Nécessité de systèmes magmatiques-hydrothermaux peu profonds (quelques kilomètres de profondeur) affectant une protocrûte mafique.",
      },
      {
        label: "Processus pétrogénétique",
        text: "Hydratation hydrothermale prolongée → fusion partielle / assimilation de la croûte altérée → cristallisation de zircons à bas δ¹⁸O.",
      },
    ],
    visualHint: "Comparaison altération basse T vs haute T et courbe interactive Δ¹⁸O_roche–eau en fonction de la température.",
    speakerScript:
      "Pour interpréter ces valeurs sub-mantelliques, il faut revenir aux lois thermodynamiques du fractionnement de l’oxygène. À basse température, en surface, le fractionnement entre l’eau et les minéraux néoformés est grand et positif : la roche s’enrichit en isotope lourd ¹⁸O, ce qui produira plus tard des magmas supra-mantelliques. À l’inverse, pour abaisser le δ¹⁸O d’une roche en dessous de la valeur mantellique de 5,3 ‰, il faut impérativement un échange hydrothermal à haute température — supérieur à 300 °C — dans les premiers kilomètres de la croûte. C’est cette croûte hydratée et isotopiquement légère qui subit ensuite une fusion partielle ou est assimilée par des magmas, donnant naissance à nos zircons sub-mantelliques. Mais reste la question décisive : ce fluide hydrothermal à plus de 300 °C était-il de l’eau de mer ou de l’eau douce météorique ?",
  },
  {
    id: 7,
    axeLabel: "Axe 5b · Preuve de l’eau météorique",
    shortTitle: "Simulations Monte-Carlo",
    title: "L’eau de mer ne suffit pas : les simulations de Monte-Carlo imposent l’eau douce météorique",
    durationSec: 70,
    bullets: [
      {
        label: "Modélisation de mélange (Monte-Carlo)",
        text: "Mélange statistique de magma mantellique, croûte continentale, et de fluides (eau de mer vs eau météorique) selon les gammes archéennes et actuelles.",
      },
      {
        label: "Limite physique de l’eau de mer",
        text: "Avec un δ¹⁸O océanique proche de 0 ‰ (ou négatif dans certains modèles archéens), l’interaction avec l’eau de mer seule ne peut abaisser le δ¹⁸O des zircons sous ~3 ‰.",
      },
      {
        label: "Signature univoque de l’eau douce",
        text: "Les valeurs extrêmes mesurées (2,0 ‰ à 4,0 Ga ; −0,1 ‰ à 3,4 Ga) requièrent un fluide fortement appauvri en ¹⁸O par distillation atmosphérique (eau météorique).",
      },
      {
        label: "Régime mixte",
        text: "L’altération par l’eau de mer domine globalement (pic à 6,0 ‰), mais un apport météorique est indispensable pour reproduire la queue de distribution sub-mantellique.",
      },
    ],
    visualHint: "Comparateur interactif Monte-Carlo : scénario « Eau de mer seule » vs « Eau de mer + Eau météorique ».",
    speakerScript:
      "C’est pour trancher entre eau de mer et eau douce que les auteurs ont réalisé des simulations de Monte-Carlo, présentées sur cette figure. Ils ont modélisé les compositions isotopiques attendues en mélangeant du magma mantellique, de la croûte et différents réservoirs d’eau dans des conditions réalistes de l’Archéen. Le résultat est sans appel : l’altération hydrothermale par de l’eau de mer seule — même à très fort rapport eau/roche — ne permet pas de descendre en dessous d’un seuil d’environ 3 ‰ dans le zircon. Or, 16 % des analyses sub-mantelliques, soit jusqu’à 2,0 ‰ à 4,0 Ga et −0,1 ‰ à 3,4 Ga, franchissent largement ce plancher. Pour atteindre de telles valeurs, le système hydrothermal devait incorporer de l’eau douce météorique, naturellement très appauvrie en ¹⁸O par distillation de Rayleigh lors de l’évaporation et de la condensation des pluies. C’est donc la preuve géochimique directe de précipitations continentales à 4,0 Ga.",
  },
  {
    id: 8,
    axeLabel: "Axe 6 · Modèle géodynamique",
    shortTitle: "Modèle géodynamique",
    title: "Une croûte continentale émergée et un cycle hydrologique complet actifs dès l’Hadéen",
    durationSec: 70,
    bullets: [
      {
        label: "Émersion continentale à ≥ 4,0 Ga",
        text: "La formation de pluie et son infiltration à haute T impliquent une topographie subaérienne (terres émergées) contemporaine des plus anciens vestiges crustaux.",
      },
      {
        label: "Cycle hydrologique complet",
        text: "Couplage fonctionnel Océan → Atmosphère (évaporation) → Continents (précipitation/infiltration) → Croûte profonde (recyclage magmatique) moins de 600 Ma après l’accrétion.",
      },
      {
        label: "Dynamique de proto-croûte",
        text: "L’évolution progressive du δ¹⁸O (de 4,2 ‰ à 4,10 Ga vers 2,1 ‰ à 4,02 Ga) traduit une hydratation crustale prolongée sur des dizaines de millions d’années et des refusions répétées.",
      },
      {
        label: "Contexte géodynamique possible",
        text: "Environnements crustaux peu profonds à fort flux thermique (analogue type Islande, zone de convergence primitive ou cratères d’impacts hydratés).",
      },
    ],
    visualHint: "Coupe lithosphérique hadéenne interactive (~4,0 Ga) reliant océan, pluies météoriques, hydrothermalisme > 300 °C et anatexie.",
    speakerScript:
      "Quelles sont les conséquences géodynamiques majeures de cette découverte ? Comme l’illustre ce modèle conceptuel, si de l’eau météorique s’infiltre dans des systèmes hydrothermaux à plus de 300 °C vers 4,0 Ga, cela implique nécessairement l’existence de reliefs continentaux émergés au-dessus du niveau marin. On abandonne donc l’image d’une Terre hadéenne exclusivement couverte d’un océan global. Dès moins de 600 millions d’années après la formation du Système solaire, notre planète possédait déjà une machine hydrologique complète reliant océans, atmosphère et proto-continents. De plus, la décroissance progressive du δ¹⁸O observée entre 4,10 et 4,02 Ga suggère que cette protocrûte est restée exposée et soumise à des cycles prolongés d’hydratation et de refusion magmatique sur des dizaines de millions d’années, dans un contexte thermique intense — peut-être comparable à une Islande primitive, à des zones de convergence embryonnaires ou à de grands bassins d’impacts.",
  },
  {
    id: 9,
    axeLabel: "Axe 7 · Limites & Critiques",
    shortTitle: "Critique & Limites",
    title: "Approche critique : entre préservation des zircons détritiques et incertitudes des modèles",
    durationSec: 70,
    bullets: [
      {
        label: "Altération métamicte (dommages α)",
        text: "La désintégration de U et Th fragilise le réseau du zircon, facilitant la perte de Pb et l’échange isotopique tardif (mitigé par CL, discordance < 5 % et contrôle ¹⁶O¹H/¹⁶O < 10 %).",
      },
      {
        label: "Perte du contexte pétrogénétique",
        text: "Les zircons sont détritiques (hors roche mère en place) ; le mécanisme tectonique exact de l’anatexie (subduction, heat-pipe, impacts) reste indéterminé.",
      },
      {
        label: "Rareté statistique du signal",
        text: "Seulement 5 % des grains sont sub-mantelliques, et seuls 16 % de ces 5 % (< 1 % du total) portent les valeurs extrêmes (< 2,8 ‰).",
      },
      {
        label: "Hypothèses du modèle océanique hadéen",
        text: "Les simulations dépendent du δ¹⁸O supposé pour l’océan hadéen (encore débattu entre ~0 ‰ et valeurs plus négatives).",
      },
    ],
    visualHint: "Matrice 2×2 Risques méthodologiques vs Garde-fous de l’étude et limites persistantes.",
    speakerScript:
      "En tant que géologues, il est essentiel de porter un regard critique sur ces résultats. La principale menace pesant sur l’interprétation des isotopes de l’oxygène dans des zircons vieux de 4 milliards d’années est la métamictisation : les dommages causés par les radiations alpha de l’uranium et du thorium créent des défauts cristallins qui permettent à des fluides tardifs de modifier le δ¹⁸O originel. Les auteurs ont brillamment verrouillé ce biais grâce à l’imagerie CL, au seuil strict de 5 % de discordance et surtout à la mesure directe du signal ¹⁶O¹H/¹⁶O, qui écarte les domaines hydratés. Néanmoins, trois limites subsistent : d’abord, ces zircons sont détritiques, coupés de leur roche mère, ce qui ne permet pas de trancher définitivement le régime tectonique hadéen (subduction, panache ou impacts). Ensuite, les valeurs extrêmes inférieures à 2,8 ‰ représentent moins de 1 % de l’ensemble des grains analysés. Enfin, les modèles de Monte-Carlo reposent sur des hypothèses concernant la signature δ¹⁸O de l’océan hadéen, qui reste difficile à contraindre directement.",
  },
  {
    id: 10,
    axeLabel: "Axe 8 · Conclusion & Perspectives",
    shortTitle: "Conclusion",
    title: "Vers une Terre primitive précocement habitable : bilan et nouvelles frontières",
    durationSec: 65,
    bullets: [
      {
        label: "Avancée majeure",
        text: "Preuve isotopique la plus ancienne d’eau douce météorique et d’un cycle hydrologique actif dès ≥ 4,0 Ga (+500 Ma d’antériorité).",
      },
      {
        label: "Révolution paléogéographique",
        text: "Coexistence précoce d’océans, d’une atmosphère active et de croûte continentale émergée soumise à l’altération.",
      },
      {
        label: "Impact sur l’origine de la vie",
        text: "Présence des conditions clés (eau douce + continents + énergie hydrothermale) moins de 600 Ma après l’accrétion terrestre.",
      },
      {
        label: "Perspectives scientifiques",
        text: "Coupler ces mesures à la tomographie par sonde atomique (APT), aux éléments traces (REE, Ti-in-zircon), aux isotopes du Si et du Hf, et étendre l’enquête aux autres cratons archéens (Acasta, Nuvvuagittuq).",
      },
    ],
    visualHint: "Frise comparative Avant vs Après Gamaleldien et al. (2024) et perspectives multi-traceurs.",
    speakerScript:
      "En conclusion, l’étude de Gamaleldien et al. (2024) constitue une avancée majeure pour la géodynamique de la Terre primitive. En démontrant, par LG-SIMS et modélisation Monte-Carlo, que des signatures δ¹⁸O aussi légères que 2,0 ‰ à 4,0 Ga exigent l’interaction de roches crustales avec de l’eau douce météorique, les auteurs reculent d’environ 500 millions d’années l’apparition connue du cycle hydrologique et des premières terres émergées. Ainsi, moins de 600 millions d’années après sa formation, la Terre réunissait déjà tous les ingrédients environnementaux nécessaires à la chimie prébiotique : des continents exposés, des pluies d’eau douce et des systèmes hydrothermaux. Pour prolonger ce travail, l’enjeu sera désormais de coupler systématiquement ces analyses δ¹⁸O à la thermométrie au titane, aux isotopes du silicium et de l’hafnium, et à la tomographie par sonde atomique à l’échelle nanométrique, tout en recherchant des signatures similaires dans d’autres terranes hadéens-éoarchéens comme Acasta ou le Groenland. Je vous remercie pour votre attention et je suis à votre disposition pour répondre à vos questions.",
  },
];

export const BRISTOL_SUMMARY_PARAGRAPHS = [
  "L’étude publiée dans Nature Geoscience (2024) par Hamed Gamaleldien et ses collaborateurs repousse l’origine du cycle hydrologique terrestre à au moins 4,0 milliards d’années, soit près de 500 millions d’années plus tôt qu’admis jusqu’alors. Jusqu’à présent, les archives géologiques de la Terre primitive laissaient supposer un Hadéen dominé par un océan global sans terres émergées pérennes. Pour tester cette hypothèse, les auteurs ont analysé in situ par spectrométrie de masse à ions secondaires à grande géométrie (LG-SIMS) plus de 1 370 zircons détritiques magmatiques issus de deux roches métasédimentaires mésoarchéennes (~3,1 Ga) de la ceinture des Jack Hills (Craton de Yilgarn, Australie-Occidentale).",
  "Le couplage rigoureux de la datation U-Pb, des isotopes de l’oxygène (δ¹⁸O), des rapports Th/U et du contrôle d’hydratation (¹⁶O¹H/¹⁶O), après filtrage des domaines discordants (> 5 %) ou altérés par métamictisation, révèle une forte hétérogénéité isotopique. Si la majorité des grains présente des valeurs mantelliques (5,3 ± 0,6 ‰) ou supra-mantelliques (> 5,9 ‰), deux excursions majeures vers des signatures anormalement légères (sub-mantelliques) apparaissent à 4,13–3,90 Ga (jusqu’à 2,0 ‰) et à 3,48–3,35 Ga (jusqu’à −0,1 ‰).",
  "La modélisation par simulations de Monte-Carlo démontre qu’une altération hydrothermale à haute température (> 300 °C) par de l’eau de mer seule ne peut produire des δ¹⁸O inférieurs à ~3 ‰. Ces signatures extrêmement légères nécessitent l’infiltration d’eau douce météorique appauvrie en ¹⁸O au sein de systèmes magmatiques crustaux peu profonds, suivie de leur fusion partielle. Ces résultats apportent la preuve directe de l’émersion de protocontinents et du fonctionnement d’un cycle complet océan–atmosphère–continent dès l’Hadéen, réunissant les conditions physico-chimiques favorables à l’émergence précoce de la vie moins de 600 millions d’années après l’accrétion terrestre.",
];

export const JURY_QUESTIONS: JuryQuestion[] = [
  {
    id: "q1",
    category: "Méthodologie & Altération",
    question:
      "Comment les auteurs écartent-ils l’hypothèse d’un abaissement tardif du δ¹⁸O par altération métamicte ou circulation de fluides récents ?",
    answer:
      "Trois verrous analytiques sont combinés : (1) sélection préalable en cathodoluminescence (CL) et lumière réfléchie (RL) ciblant uniquement des domaines à zonage oscillatoire magmatique intacts, sans fissures ni inclusions ; (2) rejet de toute analyse avec discordance U-Pb > 5 % (réduisant 1 371 cibles à n = 1 052) ; (3) mesure directe in situ du rapport ¹⁶O¹H/¹⁶O lors du LG-SIMS : toute déviation Δ¹⁶O¹H/¹⁶O ≥ 10 % par rapport aux standards anhydres est écartée, prouvant l’absence d’hydratation secondaire du réseau.",
    referenceSlide: 4,
  },
  {
    id: "q2",
    category: "Géochimie isotopique",
    question:
      "Pourquoi une altération hydrothermale par l’eau de mer à haute température (> 300 °C) ne suffit-elle pas à expliquer les valeurs de 2,0 ‰ à 4,0 Ga et −0,1 ‰ à 3,4 Ga ?",
    answer:
      "L’eau de mer possède un δ¹⁸O proche de 0 ‰ (ou faiblement négatif selon certains modèles archéens). Même à très fort rapport eau/roche et au-dessus de 300 °C, le fractionnement thermodynamique Δ¹⁸O_roche–eau et la dilution lors de l’anatexie/assimilation magmatique imposent un plancher simulé par Monte-Carlo autour de ~3,0 ‰ dans le zircon. Pour descendre à 2,0 ‰ (4,0 Ga) et −0,1 ‰ (3,4 Ga), il faut un fluide initialement beaucoup plus appauvri en ¹⁸O, caractéristique de l’eau douce météorique issue de la distillation atmosphérique (Rayleigh).",
    referenceSlide: 7,
  },
  {
    id: "q3",
    category: "Thermodynamique",
    question:
      "Pourquoi l’altération continentale de surface enrichit-elle les roches en ¹⁸O (> 5,9 ‰) alors que l’hydrothermalisme profond les appauvrit (< 4,7 ‰) ?",
    answer:
      "Le facteur de fractionnement minéral–eau (1000 ln α) est inversement proportionnel à T². À basse température (< 200 °C, météorisation, formation d’argiles), le fractionnement est très positif (+15 à +25 ‰), ce qui enrichit fortement la roche altérée en ¹⁸O et produit des granitoïdes supra-mantelliques lors de la fusion. À haute température (> 300 °C), le fractionnement devient très faible (+1 à +3 ‰) : la roche s’équilibre vers la valeur basse du fluide hydrothermal (proche ou inférieure à 0 ‰), abaissant son δ¹⁸O sous le niveau mantellique (5,3 ‰).",
    referenceSlide: 6,
  },
  {
    id: "q4",
    category: "Géodynamique hadéenne",
    question:
      "Cette étude permet-elle de prouver l’existence d’une tectonique des plaques moderne (subduction) dès 4,0 Ga ?",
    answer:
      "Non, et c’est une limite explicitement reconnue. Les zircons des Jack Hills étant détritiques et séparés de leur roche mère, ils contraignent la présence de croûte émergée et de systèmes hydrothermaux-magmatiques peu profonds, mais ne permettent pas de trancher univoquement le moteur géodynamique : proto-subduction, régime de panaches/heat-pipe de type Islande primitive, ou grands systèmes hydrothermaux induits par impacts météoritiques.",
    referenceSlide: 9,
  },
  {
    id: "q5",
    category: "Biais & Représentativité",
    question:
      "Les valeurs sub-mantelliques extrêmes (< 2,8 ‰) ne représentent qu’une fraction infime (< 1 %) des grains analysés. Ce signal est-il statistiquement significatif ?",
    answer:
      "Oui, car l’étude porte sur une cohorte exceptionnelle (n = 1 052 analyses filtrées sur deux lithologies distinctes, 21JH-A01 et 21JH-B01), et les valeurs légères se regroupent de façon cohérente sur deux fenêtres temporelles précises (4,13–3,90 Ga et 3,48–3,35 Ga) — incluant une tendance continue de 4,2 ‰ à 4,10 Ga jusqu’à 2,1 ‰ à 4,02 Ga, répliquée sur deux instruments (IMS 1280-HR et 1300-HR³). Leur rareté s’explique aussi par le faible volume de croûte émergée par rapport à l’altération marine dominante et par la faible probabilité de préservation.",
    referenceSlide: 5,
  },
];

// Deterministic pseudo-random generator for reproducible scientific scatter points (n = 280 representative points representing the 1,052 filtered dataset distribution: 67% supra, 28% mantle, 5% sub)
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateRepresentativeDataset(): ZirconPoint[] {
  const rand = mulberry32(20240617);
  const points: ZirconPoint[] = [];
  const total = 280;

  for (let i = 0; i < total; i++) {
    const rAge = rand();
    let ageGa: number;
    // Major peak around 3.4 Ga, secondary cluster 4.0-4.2 Ga, tail down to 1.854 Ga
    if (rAge < 0.48) {
      ageGa = 3.25 + rand() * 0.35; // 3.25 - 3.60 Ga
    } else if (rAge < 0.72) {
      ageGa = 3.88 + rand() * 0.36; // 3.88 - 4.24 Ga
    } else if (rAge < 0.9) {
      ageGa = 2.8 + rand() * 0.45;
    } else {
      ageGa = 1.86 + rand() * 0.94;
    }

    const rRegime = rand();
    let d18O: number;
    let regime: 'supra' | 'mantle' | 'sub';

    if (rRegime < 0.67) {
      // Supra-mantle (> 5.9 to ~9.4)
      regime = 'supra';
      d18O = 5.92 + Math.pow(rand(), 1.35) * 3.45;
    } else if (rRegime < 0.95) {
      // Mantle (4.7 to 5.9)
      regime = 'mantle';
      d18O = 4.72 + rand() * 1.16;
    } else {
      // Sub-mantle (< 4.7)
      regime = 'sub';
      if (ageGa >= 3.9 && ageGa <= 4.13) {
        d18O = 2.0 + rand() * 2.55;
      } else if (ageGa >= 3.35 && ageGa <= 3.48) {
        d18O = -0.1 + rand() * 4.5;
      } else {
        d18O = 3.2 + rand() * 1.45;
      }
    }

    points.push({
      id: i + 1,
      ageGa: Number(ageGa.toFixed(3)),
      d18O: Number(d18O.toFixed(2)),
      sample: rand() > 0.49 ? '21JH-A01' : '21JH-B01',
      thU: Number((0.28 + rand() * 0.65).toFixed(2)),
      regime,
    });
  }

  // Ensure exact anchor excursion points from Gamaleldien et al. (2024) are explicitly present
  const anchors: Omit<ZirconPoint, 'id'>[] = [
    { ageGa: 4.279, d18O: 6.45, sample: '21JH-A01', thU: 0.54, regime: 'supra' },
    { ageGa: 4.102, d18O: 4.2, sample: '21JH-A01', thU: 0.51, regime: 'sub' },
    { ageGa: 4.055, d18O: 3.1, sample: '21JH-B01', thU: 0.44, regime: 'sub' },
    { ageGa: 4.018, d18O: 2.1, sample: '21JH-A01', thU: 0.48, regime: 'sub' },
    { ageGa: 4.002, d18O: 2.0, sample: '21JH-A01', thU: 0.46, regime: 'sub' },
    { ageGa: 3.945, d18O: 2.7, sample: '21JH-B01', thU: 0.39, regime: 'sub' },
    { ageGa: 3.442, d18O: 1.4, sample: '21JH-B01', thU: 0.58, regime: 'sub' },
    { ageGa: 3.401, d18O: -0.1, sample: '21JH-B01', thU: 0.52, regime: 'sub' },
    { ageGa: 3.368, d18O: 1.9, sample: '21JH-A01', thU: 0.49, regime: 'sub' },
    { ageGa: 1.854, d18O: 6.1, sample: '21JH-B01', thU: 0.42, regime: 'supra' },
  ];

  anchors.forEach((a, idx) => {
    points.push({ id: total + idx + 1, ...a });
  });

  return points;
}

export const QUANTILE_5_CURVE: { ageGa: number; d18O: number }[] = [
  { ageGa: 4.25, d18O: 4.8 },
  { ageGa: 4.13, d18O: 4.5 },
  { ageGa: 4.1, d18O: 4.2 },
  { ageGa: 4.02, d18O: 2.1 },
  { ageGa: 4.0, d18O: 2.0 },
  { ageGa: 3.9, d18O: 3.4 },
  { ageGa: 3.75, d18O: 4.7 },
  { ageGa: 3.55, d18O: 4.5 },
  { ageGa: 3.48, d18O: 3.6 },
  { ageGa: 3.4, d18O: -0.1 },
  { ageGa: 3.35, d18O: 2.4 },
  { ageGa: 3.2, d18O: 4.6 },
  { ageGa: 2.9, d18O: 4.9 },
  { ageGa: 2.4, d18O: 5.0 },
  { ageGa: 1.9, d18O: 4.9 },
];
