// Contenu du site. Tout ce qui est affiché comme un fait doit rester vrai : pas de chiffres clients inventés.

export const contact = {
  email: 'contact@emilienvalain.fr',
  github: 'https://github.com/Emilien-Valain',
};

export const offres = [
  {
    id: 'vitrine', code: 'ZK 0101', teinte: 't-pre', nom: 'Site vitrine', prix: '600 €', delai: '2 à 3 semaines',
    pour: 'Être trouvé et contacté : artisan, commerce, association.',
    inclus: ['1 à 3 pages, design fait pour vous (pas un thème acheté)', 'Parfait sur téléphone', 'Référencement local de base', 'Formulaire de contact', 'Vos textes, que je mets en forme'],
    argument: 'Le prix est fixé avant de commencer. Il ne bouge pas en cours de route.',
  },
  {
    id: 'reservation', code: 'ZK 0102', teinte: 't-bati', nom: 'Réservation ou prise de RDV', prix: '1 500 €', delai: '4 à 6 semaines',
    pour: 'Salon, praticien, location de matériel, cours : vos clients réservent seuls, 24 h/24.',
    inclus: ['Calendrier de disponibilités en temps réel', 'Paiement en ligne par carte', 'Emails de confirmation automatiques', 'Un espace pour gérer vos réservations', 'Sur votre propre nom de domaine'],
    argument: 'Un logiciel en abonnement coûte 24 à 59 € par mois : 860 à 2 100 € sur 3 ans, sans jamais vous appartenir.',
  },
  {
    id: 'boutique', code: 'ZK 0103', teinte: 't-route', nom: 'Boutique en ligne', prix: '3 000 €', delai: '6 à 10 semaines',
    pour: 'Vendre vos produits en ligne, aux particuliers comme aux professionnels.',
    inclus: ['Catalogue, panier, paiement', 'Livraison calculée au poids (Colissimo…)', 'Espace client et suivi des commandes', 'Prix HT pour les pros, TTC pour les particuliers', 'Sans commission sur vos ventes'],
    argument: 'Vous ne payez que les frais bancaires sur vos ventes, pas un pourcentage à une plateforme.',
  },
] as const;

// « Aussi, sur devis » : la porte d'entrée pour tout ce qui ne rentre pas dans les trois offres.
export const aussi = [
  { id: 'mesure', nom: 'Outil sur mesure', texte: 'Gestion interne, espace client, suivi de chantier, appli métier : l’outil taillé pour votre façon de travailler.', avant: true },
  { id: 'auto', nom: 'Automatisations', texte: 'Relances de devis, factures, liens entre vos outils : ce que vous refaites à la main chaque semaine.' },
  { id: 'cloud', nom: 'Cloud privé', texte: 'Vos fichiers, photos et films chez vous, sur votre propre serveur, sans abonnement Google ou Dropbox.' },
  { id: 'local', nom: 'Visibilité locale', texte: 'Fiche Google, référencement local, site plus rapide : être trouvé par les gens du coin.' },
] as const;

export const projets = [
  {
    slug: 'directloc', code: 'ZK 0412', nom: 'DirectLoc', role: 'Mon produit', image: '/projets/directloc.webp', lien: 'https://directloc.app', lienTexte: 'directloc.app',
    probleme: 'Les gîtes et chambres d’hôtes reversent 15 à 18 % de chaque séjour à Booking ou Airbnb.',
    solution: 'Une plateforme de réservation directe : chaque hébergeur a son site, son nom de domaine et son espace de gestion. Paiement en ligne, disponibilités en temps réel, règles de prix et promotions.',
    preuve: 'Un seul logiciel fait tourner plusieurs établissements, chacun avec son apparence.',
    details: ['Chaque établissement sur son propre nom de domaine, avec son modèle de site et ses couleurs', 'Moteur de disponibilités en temps réel : jamais de double réservation', 'Paiement par carte via Stripe, versé directement à l’hébergeur', 'Règles de prix par période, promotions, séjour minimum', 'Calendriers Airbnb et Booking importés pour bloquer les dates déjà prises', 'Emails de confirmation et d’après-séjour, export PDF'],
    technique: 'Next.js, TypeScript, PostgreSQL, Stripe Connect, tests de bout en bout Playwright.',
  },
  {
    slug: 'taran', code: 'ZK 0413', nom: 'Taran Industrie', role: 'Client · boutique B2B', image: '/projets/taran.webp', lien: 'https://taran-industrie.com', lienTexte: 'taran-industrie.com',
    probleme: 'Un fabricant français de produits de nettoyage veut vendre aux professionnels et aux particuliers sur le même site.',
    solution: 'Une boutique qui reconnaît les pros : leur numéro SIRET est vérifié automatiquement auprès de l’INSEE, ils voient les prix HT et leur remise. Livraison Colissimo calculée au poids.',
    preuve: 'Un seul catalogue, deux façons d’afficher les prix, aucune saisie en double.',
    details: ['Vérification automatique du SIRET dans la base Sirene de l’INSEE, ou validation manuelle', 'Prix HT pour les pros validés, TTC pour les particuliers : le montant payé reste le même', 'Liste de prix professionnelle à -20 % appliquée automatiquement', 'Frais de port Colissimo calculés au poids, avec seuil de livraison offerte', 'Espace client, devis et suivi des commandes'],
    technique: 'Medusa 2 (moteur e-commerce open source), Next.js, PostgreSQL, Redis.',
  },
  {
    slug: 'stigey', code: 'ZK 0414', nom: 'Stigey', role: 'Client · réservation', image: '/projets/stigey.webp', lien: null, lienTexte: null,
    probleme: 'Une praticienne en head spa à Angers veut que ses clientes réservent en ligne, sans payer d’abonnement.',
    solution: 'Un moteur de réservation fait pour ses soins : durées, créneaux, disponibilités.',
    preuve: 'Zéro abonnement mensuel pour la réservation.',
    details: ['Un site à l’image du salon, pensé pour le téléphone', 'Chaque soin avec sa durée et son prix', 'Créneaux calculés selon les disponibilités de la praticienne', 'Hébergé sur des offres gratuites : aucun coût mensuel'],
    technique: 'Next.js, TypeScript, Supabase.',
  },
] as const;

export const lab = [
  { nom: 'MarchyBar', texte: 'La Touch Bar des Mac Intel, sous Linux', lien: 'https://github.com/Emilien-Valain/MarchyBar' },
  { nom: 'T2 Fan Control', texte: 'Piloter les ventilateurs des Mac T2', lien: 'https://github.com/Emilien-Valain/omarchy-t2-fan-control' },
  { nom: 'ResolveVoxtral', texte: 'Sous-titres automatiques dans DaVinci Resolve', lien: 'https://github.com/Emilien-Valain/ResolveVoxtral' },
  { nom: 'ScreenTutorial', texte: 'Un tutoriel pas à pas, capturé en naviguant', lien: 'https://github.com/Emilien-Valain/ScreenTutorial' },
];

export const etapes = [
  { titre: 'Appel de 30 minutes', texte: 'Gratuit et sans engagement. Vous m’expliquez votre activité, je vous dis ce qui est utile, et ce qui ne l’est pas.' },
  { titre: 'Devis à prix fixe sous 48 h', texte: 'Ce qui est inclus, le délai, le prix. Écrit noir sur blanc.' },
  { titre: 'Une démo chaque semaine', texte: 'Vous voyez votre outil avancer sur une adresse de test, et vous donnez votre avis au fil de l’eau.' },
  { titre: 'Mise en ligne', texte: 'Puis 30 jours de corrections offertes. Le code, le nom de domaine et les données sont à vous.' },
  { titre: 'Maintenance, si vous voulez', texte: 'Hébergement, mises à jour, sauvegardes : 30 € par mois, 50 € pour une boutique.' },
];

export const faq = [
  { q: 'Pourquoi pas Wix ou un logiciel en abonnement ?', r: 'Pour un site simple, ça peut suffire. Mais vous payez tous les mois, à vie, pour un outil qui ne vous appartient pas et qui ne colle jamais tout à fait à votre façon de travailler. Ici, vous payez une fois, et l’outil est fait pour vous.' },
  { q: 'Est-ce que le site m’appartient vraiment ?', r: 'Oui. Le code, le nom de domaine et les données sont à vous. Si un jour vous voulez changer de prestataire, vous partez avec tout.' },
  { q: 'Comment se passe le paiement ?', r: 'En trois fois : 30 % à la commande, 40 % à mi-parcours, 30 % à la livraison. Micro-entreprise : TVA non applicable, le prix annoncé est le prix payé.' },
  { q: 'Et si j’ai un souci après la mise en ligne ?', r: 'Les 30 premiers jours, toutes les corrections sont offertes. Ensuite, la maintenance à 30 € par mois couvre l’hébergement, les mises à jour, les sauvegardes et les petites corrections.' },
  { q: 'Je n’y connais rien en informatique, c’est un problème ?', r: 'Non, c’est mon travail. Je vous parle de votre activité, pas de technique, et je vous montre comment utiliser votre outil avant de vous le confier.' },
  { q: 'Vous travaillez seulement en Vendée ?', r: 'Je suis aux Herbiers, mais tout peut se faire par téléphone ou en visio, où que vous soyez.' },
];

// Hébergeur du VPS (obligation légale LCEN : nom, adresse, téléphone).
export const hebergeur = {
  nom: 'OVH SAS',
  adresse: '2 rue Kellermann, 59100 Roubaix, France',
  telephone: '1007',
};
