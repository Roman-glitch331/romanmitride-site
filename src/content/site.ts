// Source unique de tous les faits et textes affichés sur le site.
// Règle : rien d'inventé. Une information non fournie par Roman n'est pas affichée.
// Sources : prompt-site-romanmitride_1.md + réponses de Roman (2026-09-25 et 2026-09-28).

export const identite = {
  nom: 'Roman Mitride',
  metier: 'Rider professionnel de BMX Flatland',
  villes: 'Pau et Bordeaux',
  zone: 'Basé à Pau et à Bordeaux, j’interviens dans toute la France.',
  zoneCourte: 'Toute la France, depuis Pau et Bordeaux',
  telephone: '0628783455',
  email: 'contact@romanmitride.fr',
  instagram: 'https://www.instagram.com/romanmitride/',
  tiktok: 'https://www.tiktok.com/@roman_mitride',
};

// Palmarès : uniquement du sourcé. « 17e mondial » serait trompeur (classement général 2025 : 28e sur 33).
export const palmares = [
  { rang: '17e', libelle: 'Coupe du monde UCI – FISE Montpellier', annee: 2025,
    source: 'https://www.uci.org/competition-details/2025/BFR/73825' },
  { rang: '6e', libelle: 'Championnats de France', annee: 2023,
    source: 'https://www.fatbmx.com/bmx-freestyle/item/58777-2023-french-national-flatland-championship-flatland-saint-quentin-en-yvelines-france' },
];

// Phrase factuelle des données structurées et de llms.txt (pas affichée sur les pages).
export const phraseCitable =
  'Roman Mitride est un rider professionnel de BMX Flatland, 17e de la Coupe du monde UCI au FISE Montpellier 2025 ' +
  'et 6e aux Championnats de France 2023, qui propose des shows, des initiations et des tournages partout en France.';

export const tarifs = {
  showAPartirDe: 500,
  initiationAPartirDe: 800,
  mentionDevis:
    'Chaque devis est construit en fonction de la prestation : il est donc discuté au téléphone avant sa rédaction.',
};

// Conditions techniques (confirmées par Roman le 2026-12-23).
export const technique = {
  surface: '8 × 8 m',
  surfaceInitiation: '15 × 15 m',
};

// Section « Dans la presse » de l'accueil (interview BICROSS MAGAZINE n°10, été 2026, rubrique Flatland).
// Extraits mot pour mot, contrôlés sur les photos du magazine (pages 74 à 78) ; ne jamais modifier un mot.
// Pas de lien (aucune version en ligne), pas d'appel à l'action commercial dans cette section.
export const presse = {
  magazine: 'BICROSS MAGAZINE',
  numero: '10',
  periode: 'été 2026',
  rubrique: 'Flatland',
  extraits: [
    {
      question: 'Pourquoi le flat ? Et les autres disciplines du bmx ?',
      reponse: ['En flat, au contraire, je pouvais essayer 500 fois sans la peur de tomber d\'une grosse hauteur. Tu progresses uniquement par la répétition, et ça m\'a plus parlé.'],
    },
    {
      question: 'Qu\'est-ce qui t\'as accroché dans le bmx ?',
      reponse: [
        'Le sentiment de réussir une figure après des semaines à y penser, à galérer, à tomber… c\'est une émotion incroyablement puissante.',
        'Et puis le flat c\'est hyper accessible : j\'ai juste besoin de mon vélo et d\'un sol plat, je peux rouler presque partout.',
      ],
    },
    {
      question: 'C\'est quoi ton style ?',
      reponse: ['Je pense vraiment que le riding ressemble toujours à la personnalité du rider […]. Le mien est assez brut, rapide, instinctif. Et je préfère largement une figure simple mais bien exécutée avec du flow, plutôt qu\'un trick ultra tech.'],
    },
    {
      question: 'Quel est l\'objectif au final ?',
      reponse: ['Aujourd\'hui, mon vrai objectif c\'est simplement de continuer à rouler, découvrir de nouveaux lieux avec mon vélo, rencontrer de nouvelles personnes et garder la passion le plus longtemps possible.'],
    },
  ],
};

export const partenairesDuo = ['Kevin Meyer', 'Anatole Rahain', 'Maxime Luchetti'];

export const credits = {
  weidemann: 'Olivier Weidemann',
};

// Prestations de l'accueil (4 entrées, 3 pages dédiées).
export const cartes = [
  { titre: 'Show solo', href: '/show-bmx', video: 'demonstration-bmx-flatland-contest',
    texte: 'Une démonstration de 5 à 15 minutes, plusieurs passages possibles dans la journée, avec animation au micro.' },
  { titre: 'Show duo', href: '/show-bmx#duo', video: 'show-bmx-flatland-public',
    texte: `Jusqu’à 30 minutes à deux riders pros : ${partenairesDuo.join(', ').replace(/, ([^,]*)$/, ' ou $1')}.` },
  { titre: 'Initiation BMX', href: '/initiation-bmx', video: 'initiation-bmx-gymnase',
    texte: 'Faire essayer le BMX à votre public, 7 vélos fournis.' },
  { titre: 'Tournages & images', href: '/tournage-bmx', video: 'hero-bmx-flatland-coucher-de-soleil',
    texte: 'Vidéo, photo, publicité, clip, contenu de marque : un rider pour vos images.' },
];

// Vitrine « Instagram » : vidéos hébergées sur le site (aucun cookie), avec la bande-son de chaque publication.
// Correspondance vérifiée par corrélation d'images (2026-09-29). Pour changer : scripts/media.sh, section REELS.
export const reels = [
  { video: 'reel-roman-mitride-1', post: 'https://www.instagram.com/reel/DWW8KA3jKem/' },
  { video: 'reel-roman-mitride-2', post: 'https://www.instagram.com/reel/DJ6vlHuMd2u/' },
  { video: 'reel-roman-mitride-3', post: 'https://www.instagram.com/reel/DDH2P0vNPvK/' },
];

export const editeur = {
  association: 'BMX Flatland Pau',
  forme: 'Association loi 1901',
  siret: '932 184 278 00012',
  siege: '372 avenue Thiers, 33000 Bordeaux',
  directeurPublication: 'Roman Mitride',
};

export const hebergeur = {
  nom: 'OVH SAS',
  adresse: '2 rue Kellermann, 59100 Roubaix, France',
  telephone: '+33 9 72 10 10 07',
};

// ─────────────────────────────────────────────────────────────────────────────
// MÉDIAS : quelle photo / vidéo va où. Photos dans src/assets/photos/, vidéos dans public/media/
// (nom sans extension). Pour ajouter une vidéo : la déclarer dans scripts/media.sh puis lancer le script.
// ─────────────────────────────────────────────────────────────────────────────
export const medias = {
  hero: {
    ordinateur: 'hero-bmx-flatland-mur-raye.jpg',
    mobile: 'bmx-flatland-mur-raye-face.jpg',
    alt: 'Roman Mitride en figure de BMX Flatland, roue avant levée, devant un mur à rayures noires et blanches',
  },
  portrait: {
    photo: 'portrait-roman-mitride.webp',
    alt: 'Portrait de Roman Mitride, casquette noire, tenant son BMX devant un bâtiment moderne',
  },
  pages: {
    show: { photo: 'show-bmx-flatland-public.jpg', video: 'show-bmx-flatland-public',
      alt: 'Roman Mitride pendant un show de BMX Flatland, devant un public souriant' },
    // TODO(Roman) : vidéo d'initiation plus représentative à fournir (l'actuelle ne colle pas).
    initiation: { photo: 'bmx-flatland-manege-heure-doree.jpg', video: 'initiation-bmx-gymnase',
      alt: 'Roman Mitride en équilibre sur la roue avant de son BMX, sur un miroir d’eau à l’heure dorée' },
    tournage: { photo: 'bmx-flatland-eclaboussure.jpg', video: 'bmx-flatland-esplanade',
      alt: 'Roman Mitride en figure de BMX Flatland dans un miroir d’eau, gerbe d’éclaboussures sous un ciel d’orage' },
  },
  // Galerie de l'accueil : [fichier, texte alternatif (décrire la figure et le lieu), photographe]. Les 6 premières s'affichent sur mobile.
  galerie: [
    ['bmx-flatland-manege-heure-doree.jpg', 'Roman Mitride en équilibre sur la roue avant, sur un miroir d’eau devant un manège à l’heure dorée', credits.weidemann],
    ['show-bmx-flatland-public.jpg', 'Roman Mitride pendant un show de BMX Flatland, le public souriant derrière les barrières', undefined],
    ['bmx-flatland-eclaboussure.jpg', 'Figure de BMX Flatland dans un miroir d’eau, gerbe d’éclaboussures sous un ciel d’orage', credits.weidemann],
    ['bmx-flatland-statue-vertical.jpg', 'Rotation du BMX au crépuscule, devant une statue et des grilles en fer forgé', credits.weidemann],
    ['bmx-flatland-vue-plongee-ombre.jpg', 'Vue en plongée d’une figure de BMX Flatland, l’ombre du rider projetée sur un sol rayé', credits.weidemann],
    ['bmx-flatland-mur-raye-dos.jpg', 'Roman Mitride de dos, pied levé, devant un mur à rayures noires et blanches', credits.weidemann],
    ['roman-mitride-reflet.jpg', 'Roman Mitride tenant son BMX, son reflet dans une vitre en ville', credits.weidemann],
    ['roman-mitride-marche-ombre.jpg', 'Roman Mitride marchant à côté de son BMX, longues ombres sur un sol rayé', credits.weidemann],
    ['bmx-flatland-tailwhip.webp', 'Roman Mitride fait tourner son BMX en appui sur une jambe, devant un escalier', undefined],
  ] as [string, string, string | undefined][],
};
