export const GYMS = [
  {
    id: 'gym1',
    name: 'CD Batignolles',
    fullName: 'Climbing District Batignolles',
    city: 'Paris 17e',
    address: '69 Rue Mstislav Rostropovitch',
    distance: '1.2 km',
    activeBlocs: 12,
    sectors: ['A', 'B', 'C', 'D'],
    levels: '3 → 7b+',
    tag: 'Tous niveaux',
    emoji: '🏙',
    openUntil: '23h',
  },
  {
    id: 'gym2',
    name: 'CD Pont de Neuilly',
    fullName: 'Climbing District Pont de Neuilly',
    city: 'Neuilly-sur-Seine',
    address: '2 Av. de Madrid',
    distance: '4.5 km',
    activeBlocs: 10,
    sectors: ['A', 'B', 'C'],
    levels: '3 → 7a+',
    tag: 'Débutant & Inter.',
    emoji: '🌉',
    openUntil: '22h30',
  },
  {
    id: 'gym3',
    name: 'CD Canal Saint-Martin',
    fullName: 'Climbing District Canal Saint-Martin',
    city: 'Paris 19e',
    address: '55 Rue de Meaux',
    distance: '3.8 km',
    activeBlocs: 16,
    sectors: ['A', 'B', 'C', 'D', 'E'],
    levels: '3 → 8a+',
    tag: 'Expert',
    emoji: '🌊',
    openUntil: '00h',
  },
  {
    id: 'gym4',
    name: 'CD Bastille',
    fullName: 'Climbing District Bastille',
    city: 'Paris 12e',
    address: '37 Rue de Cîteaux',
    distance: '2.1 km',
    activeBlocs: 12,
    sectors: ['A', 'B', 'C', 'D'],
    levels: '3 → 7c',
    tag: 'Tous niveaux',
    emoji: '⚡',
    openUntil: '23h',
  },
]

export const USERS = [
  { id: 'u1', name: 'Thomas G.', role: 'climber', avatar: '🧗' },
  { id: 'u2', name: 'Sarah M.', role: 'climber', avatar: '🧗‍♀️' },
  { id: 'staff1', name: 'Julien Staff', role: 'staff', avatar: '🏋️' },
]

export const INITIAL_BLOCS = [
  /* ── CD Batignolles (gym1) — 12 blocs, secteurs A/B/C/D ── */
  {
    id: 'b01', gymId: 'gym1', name: 'La Plaque de Rostropovitch', color: 'Blanc',
    sector: 'A', level: '5b', style: 'Dalle', status: 'actif', createdAt: '2025-01-15',
    setter: 'Baptiste',
    tips: ['Friction maximale sur les dalles', 'Regarder les pieds en permanence'],
    communityStats: { realise: 67, projet: 14 }, demoVideo: null,
  },
  {
    id: 'b02', gymId: 'gym1', name: 'Le Toit des Épinettes', color: 'Rouge',
    sector: 'B', level: '6b', style: 'Toit', status: 'actif', createdAt: '2025-01-20',
    setter: 'Alice',
    tips: ['Verrouiller les hanches sous le toit', 'Utiliser les genoux pour reposer'],
    communityStats: { realise: 34, projet: 13 }, demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'b03', gymId: 'gym1', name: 'L\'Arête du Boulevard Berthier', color: 'Jaune',
    sector: 'A', level: '4a', style: 'Arête', status: 'actif', createdAt: '2025-01-22',
    setter: 'Mohamed',
    tips: ['Serrer l\'arête avec les deux mains', 'Pousser avec les pieds en opposition'],
    communityStats: { realise: 112, projet: 18 }, demoVideo: null,
  },
  {
    id: 'b04', gymId: 'gym1', name: 'La Compression du 17e', color: 'Bleu',
    sector: 'C', level: '6c', style: 'Compression', status: 'actif', createdAt: '2025-02-01',
    setter: 'Chloé',
    tips: ['Pousser avec les deux mains simultanement', 'Garder les coudes bas'],
    communityStats: { realise: 12, projet: 8 }, demoVideo: null,
  },
  {
    id: 'b05', gymId: 'gym1', name: 'La Traversée des Batignolles', color: 'Vert',
    sector: 'D', level: '5a', style: 'Traverse', status: 'actif', createdAt: '2025-02-05',
    setter: 'Romain',
    tips: ['Garder le centre de gravité bas', 'Anticiper les prises suivantes'],
    communityStats: { realise: 78, projet: 22 }, demoVideo: null,
  },
  {
    id: 'b06', gymId: 'gym1', name: 'Le Déversant de la Fourche', color: 'Orange',
    sector: 'B', level: '6a+', style: 'Déversant', status: 'actif', createdAt: '2025-02-10',
    setter: 'Baptiste',
    tips: ['Hanche collée au mur', 'Croiser les pieds pour gagner de la hauteur'],
    communityStats: { realise: 28, projet: 11 }, demoVideo: null,
  },
  {
    id: 'b07', gymId: 'gym1', name: 'Le Vol du Moulin Rouge', color: 'Violet',
    sector: 'C', level: '7a', style: 'Dynamique', status: 'actif', createdAt: '2025-02-14',
    setter: 'Alice',
    tips: ['Générer l\'élan avec les jambes', 'Viser la prise haute dès le départ'],
    communityStats: { realise: 9, projet: 7 }, demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'b08', gymId: 'gym1', name: 'La Fricasse du Parc Monceau', color: 'Blanc',
    sector: 'A', level: '3', style: 'Dalle', status: 'actif', createdAt: '2025-02-18',
    setter: 'Romain',
    tips: ['Idéal pour apprendre l\'équilibre'],
    communityStats: { realise: 138, projet: 12 }, demoVideo: null,
  },
  {
    id: 'b09', gymId: 'gym1', name: 'Le Volume Asymétrique', color: 'Noir',
    sector: 'D', level: '6b+', style: 'Volume', status: 'actif', createdAt: '2025-02-22',
    setter: 'Mohamed',
    tips: ['Utiliser tout le volume comme prise', 'La rotation du corps est clé'],
    communityStats: { realise: 25, projet: 10 }, demoVideo: null,
  },
  {
    id: 'b10', gymId: 'gym1', name: 'La Coordination Porte de Clichy', color: 'Rouge',
    sector: 'B', level: '6a', style: 'Coordination', status: 'actif', createdAt: '2025-03-01',
    setter: 'Chloé',
    tips: ['Timing précis entre le pied et la main', 'Ne pas hésiter sur le mouvement'],
    communityStats: { realise: 31, projet: 14 }, demoVideo: null,
  },
  {
    id: 'b11', gymId: 'gym1', name: 'Le Surplomb Léger', color: 'Vert',
    sector: 'C', level: '4c', style: 'Déversant', status: 'actif', createdAt: '2025-03-05',
    setter: 'Baptiste',
    tips: ['Les bras tendus pour économiser les forces'],
    communityStats: { realise: 95, projet: 20 }, demoVideo: null,
  },
  {
    id: 'b12', gymId: 'gym1', name: 'L\'Elbow de Villiers', color: 'Jaune',
    sector: 'D', level: '7b', style: 'Déversant', status: 'actif', createdAt: '2025-03-10',
    setter: 'Alice',
    tips: ['Crux au troisième mouvement', 'Le repos avant le crux est essentiel'],
    communityStats: { realise: 5, projet: 6 }, demoVideo: null,
  },

  /* ── CD Pont de Neuilly (gym2) — 10 blocs, secteurs A/B/C ── */
  {
    id: 'n01', gymId: 'gym2', name: 'La Dalle du Pont', color: 'Bleu',
    sector: 'A', level: '3', style: 'Dalle', status: 'actif', createdAt: '2025-01-10',
    setter: 'Romain',
    tips: ['Premier pas vers la dalle', 'Confiance dans les pieds'],
    communityStats: { realise: 129, projet: 15 }, demoVideo: null,
  },
  {
    id: 'n02', gymId: 'gym2', name: 'Le Bombé de l\'Avenue de Madrid', color: 'Orange',
    sector: 'A', level: '5c', style: 'Déversant', status: 'actif', createdAt: '2025-01-14',
    setter: 'Baptiste',
    tips: ['Hanche au plus proche du mur', 'Utiliser les réglettes avec les doigts'],
    communityStats: { realise: 58, projet: 25 }, demoVideo: null,
  },
  {
    id: 'n03', gymId: 'gym2', name: 'L\'Arête Neuillyssonne', color: 'Blanc',
    sector: 'B', level: '6a', style: 'Arête', status: 'actif', createdAt: '2025-01-18',
    setter: 'Chloé',
    tips: ['Maintenir le contact avec l\'arête', 'Pieds en smear pour adhérence'],
    communityStats: { realise: 42, projet: 16 }, demoVideo: null,
  },
  {
    id: 'n04', gymId: 'gym2', name: 'Le Toit de la Banlieue Chic', color: 'Violet',
    sector: 'B', level: '6c', style: 'Toit', status: 'actif', createdAt: '2025-01-22',
    setter: 'Mohamed',
    tips: ['Rentrer les genoux sous le toit', 'Chercher le pied de sortie tôt'],
    communityStats: { realise: 14, projet: 9 }, demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'n05', gymId: 'gym2', name: 'La Coordination du Château', color: 'Rouge',
    sector: 'C', level: '5a', style: 'Coordination', status: 'actif', createdAt: '2025-01-26',
    setter: 'Alice',
    tips: ['Timing régulier', 'Regarder la prise haute avant de sauter'],
    communityStats: { realise: 82, projet: 20 }, demoVideo: null,
  },
  {
    id: 'n06', gymId: 'gym2', name: 'La Traverse du Parc du Roule', color: 'Jaune',
    sector: 'A', level: '4b', style: 'Traverse', status: 'actif', createdAt: '2025-01-30',
    setter: 'Romain',
    tips: ['Ne jamais croiser les bras', 'Les pieds suivent le déplacement latéral'],
    communityStats: { realise: 101, projet: 17 }, demoVideo: null,
  },
  {
    id: 'n07', gymId: 'gym2', name: 'Le Bloc des Hautes Fréquences', color: 'Vert',
    sector: 'B', level: '6b', style: 'Volume', status: 'actif', createdAt: '2025-02-04',
    setter: 'Baptiste',
    tips: ['Utiliser les angles du volume', 'La transition haute-épaule est clé'],
    communityStats: { realise: 29, projet: 12 }, demoVideo: null,
  },
  {
    id: 'n08', gymId: 'gym2', name: 'Le Déversant Riverside', color: 'Noir',
    sector: 'C', level: '7a+', style: 'Déversant', status: 'actif', createdAt: '2025-02-08',
    setter: 'Chloé',
    tips: ['Prises à plat — gainage fondamental', 'Sortie dynamique au sommet'],
    communityStats: { realise: 6, projet: 5 }, demoVideo: null,
  },
  {
    id: 'n09', gymId: 'gym2', name: 'La Compression Seine', color: 'Bleu',
    sector: 'C', level: '5b', style: 'Compression', status: 'actif', createdAt: '2025-02-12',
    setter: 'Mohamed',
    tips: ['Pousser avec les deux mains latéralement', 'Gainage du bas du dos'],
    communityStats: { realise: 72, projet: 18 }, demoVideo: null,
  },
  {
    id: 'n10', gymId: 'gym2', name: 'Le Crux du Bois de Boulogne', color: 'Rouge',
    sector: 'A', level: '6b+', style: 'Dynamique', status: 'actif', createdAt: '2025-02-16',
    setter: 'Alice',
    tips: ['Élan depuis la hanche', 'La prise est plus grande qu\'elle n\'y paraît'],
    communityStats: { realise: 20, projet: 11 }, demoVideo: null,
  },

  /* ── CD Canal Saint-Martin (gym3) — 16 blocs, secteurs A/B/C/D/E ── */
  {
    id: 'c01', gymId: 'gym3', name: 'Le Miroir du Canal', color: 'Blanc',
    sector: 'A', level: '3', style: 'Dalle', status: 'actif', createdAt: '2025-01-08',
    setter: 'Chloé',
    tips: ['Dalle pure — équilibre total', 'Pieds silencieux'],
    communityStats: { realise: 142, projet: 11 }, demoVideo: null,
  },
  {
    id: 'c02', gymId: 'gym3', name: 'L\'Écluse des Résineux', color: 'Vert',
    sector: 'B', level: '4b', style: 'Volume', status: 'actif', createdAt: '2025-01-12',
    setter: 'Romain',
    tips: ['Volume principal comme prise de pied', 'Rotation naturelle'],
    communityStats: { realise: 103, projet: 16 }, demoVideo: null,
  },
  {
    id: 'c03', gymId: 'gym3', name: 'La Peniche des Prises', color: 'Jaune',
    sector: 'C', level: '5a', style: 'Déversant', status: 'actif', createdAt: '2025-01-16',
    setter: 'Baptiste',
    tips: ['Mouvement fluide de gauche à droite', 'Ne pas bloquer sur la deuxième prise'],
    communityStats: { realise: 88, projet: 19 }, demoVideo: null,
  },
  {
    id: 'c04', gymId: 'gym3', name: 'Le Toit de la Rotonde', color: 'Rouge',
    sector: 'D', level: '6b', style: 'Toit', status: 'actif', createdAt: '2025-01-20',
    setter: 'Alice',
    tips: ['Tirer les genoux sous le plafond', 'Sortir en dynamique'],
    communityStats: { realise: 33, projet: 14 }, demoVideo: null,
  },
  {
    id: 'c05', gymId: 'gym3', name: 'La Coordination du Quai de Valmy', color: 'Bleu',
    sector: 'E', level: '5c', style: 'Coordination', status: 'actif', createdAt: '2025-01-24',
    setter: 'Mohamed',
    tips: ['Pas de saut — déplacement coordonné', 'La synchronisation est tout'],
    communityStats: { realise: 65, projet: 23 }, demoVideo: null,
  },
  {
    id: 'c06', gymId: 'gym3', name: 'La Compression du Faubourg', color: 'Orange',
    sector: 'A', level: '6a+', style: 'Compression', status: 'actif', createdAt: '2025-01-28',
    setter: 'Chloé',
    tips: ['Coudes pointés vers l\'extérieur', 'Corps gainé comme une planche'],
    communityStats: { realise: 38, projet: 15 }, demoVideo: null,
  },
  {
    id: 'c07', gymId: 'gym3', name: 'L\'Arête du Passage Brady', color: 'Violet',
    sector: 'B', level: '6c', style: 'Arête', status: 'actif', createdAt: '2025-02-01',
    setter: 'Romain',
    tips: ['Jambe en opposition côté exterior', 'Mains en pince sur l\'arête'],
    communityStats: { realise: 17, projet: 10 }, demoVideo: null,
  },
  {
    id: 'c08', gymId: 'gym3', name: 'Le Dynamique Hipster', color: 'Noir',
    sector: 'C', level: '7a', style: 'Dynamique', status: 'actif', createdAt: '2025-02-05',
    setter: 'Baptiste',
    tips: ['Générer l\'élan depuis les jambes', 'Lâcher à la pointe du mouvement'],
    communityStats: { realise: 8, projet: 7 }, demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'c09', gymId: 'gym3', name: 'La Traverse du Petit Bain', color: 'Bleu',
    sector: 'D', level: '5b', style: 'Traverse', status: 'actif', createdAt: '2025-02-09',
    setter: 'Alice',
    tips: ['Traversée longue — gérer l\'endurance', 'Ne pas bloquer sur les prises pinces'],
    communityStats: { realise: 75, projet: 20 }, demoVideo: null,
  },
  {
    id: 'c10', gymId: 'gym3', name: 'Le Surplomb Haussmannien', color: 'Vert',
    sector: 'E', level: '6b+', style: 'Déversant', status: 'actif', createdAt: '2025-02-13',
    setter: 'Mohamed',
    tips: ['Repos bras tendu entre les prises', 'La prise finale est un crochet de pied'],
    communityStats: { realise: 22, projet: 9 }, demoVideo: null,
  },
  {
    id: 'c11', gymId: 'gym3', name: 'Le Bloc de l\'Hôpital Saint-Louis', color: 'Blanc',
    sector: 'A', level: '7b', style: 'Déversant', status: 'actif', createdAt: '2025-02-17',
    setter: 'Chloé',
    tips: ['Seules deux betas connues', 'Le crux est la quatrième prise'],
    communityStats: { realise: 4, projet: 5 }, demoVideo: null,
  },
  {
    id: 'c12', gymId: 'gym3', name: 'L\'Overhang de la Grange aux Belles', color: 'Rouge',
    sector: 'B', level: '7a+', style: 'Toit', status: 'actif', createdAt: '2025-02-21',
    setter: 'Baptiste',
    tips: ['Crochet de talon dès le départ', 'Gainage à 90% du temps'],
    communityStats: { realise: 7, projet: 6 }, demoVideo: null,
  },
  {
    id: 'c13', gymId: 'gym3', name: 'La Dalle du Marché Saint-Quentin', color: 'Jaune',
    sector: 'C', level: '4c', style: 'Dalle', status: 'actif', createdAt: '2025-02-25',
    setter: 'Romain',
    tips: ['Confiance dans les pieds', 'Pas de mouvements brusques'],
    communityStats: { realise: 89, projet: 19 }, demoVideo: null,
  },
  {
    id: 'c14', gymId: 'gym3', name: 'La Réglette du Canal de l\'Ourcq', color: 'Orange',
    sector: 'D', level: '6a', style: 'Déversant', status: 'actif', createdAt: '2025-03-01',
    setter: 'Alice',
    tips: ['Réglettes à deux doigts — annulaire fort', 'Pas de repos possible — bloc de vitesse'],
    communityStats: { realise: 44, projet: 15 }, demoVideo: null,
  },
  {
    id: 'c15', gymId: 'gym3', name: 'Le Projet du Centenaire', color: 'Noir',
    sector: 'E', level: '7c', style: 'Dynamique', status: 'actif', createdAt: '2025-03-05',
    setter: 'Chloé',
    tips: ['Bloc le plus dur de la salle', 'Requiert une préparation spécifique'],
    communityStats: { realise: 2, projet: 8 }, demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'c16', gymId: 'gym3', name: 'L\'Ultime du Canal', color: 'Violet',
    sector: 'A', level: '8a+', style: 'Compression', status: 'actif', createdAt: '2025-03-10',
    setter: 'Baptiste',
    tips: ['Beta unique connue seulement du poseur', 'Seuls 2 grimpeurs l\'ont sorti dans le monde'],
    communityStats: { realise: 1, projet: 5 }, demoVideo: null,
  },

  /* ── CD Bastille (gym4) — 12 blocs, secteurs A/B/C/D ── */
  {
    id: 'ba01', gymId: 'gym4', name: 'La Dalle de la Liberté', color: 'Jaune',
    sector: 'A', level: '3', style: 'Dalle', status: 'actif', createdAt: '2025-01-11',
    setter: 'Romain',
    tips: ['Bloc initiation parfait', 'Éduquer les pieds dès le départ'],
    communityStats: { realise: 121, projet: 13 }, demoVideo: null,
  },
  {
    id: 'ba02', gymId: 'gym4', name: 'L\'Arête de Cîteaux', color: 'Blanc',
    sector: 'B', level: '4c', style: 'Arête', status: 'actif', createdAt: '2025-01-15',
    setter: 'Mohamed',
    tips: ['Corpo en opposition à l\'arête', 'Les pieds doivent pousser fort'],
    communityStats: { realise: 91, projet: 21 }, demoVideo: null,
  },
  {
    id: 'ba03', gymId: 'gym4', name: 'Le Volume de la Colonne', color: 'Orange',
    sector: 'C', level: '5c', style: 'Volume', status: 'actif', createdAt: '2025-01-19',
    setter: 'Chloé',
    tips: ['Trois faces du volume utilisables', 'L\'angle est une prise de pied'],
    communityStats: { realise: 63, projet: 24 }, demoVideo: null,
  },
  {
    id: 'ba04', gymId: 'gym4', name: 'Le Toit de la Bastoche', color: 'Rouge',
    sector: 'D', level: '6b+', style: 'Toit', status: 'actif', createdAt: '2025-01-23',
    setter: 'Alice',
    tips: ['Crochet de talon obligatoire', 'Lire le mouvement avant de commencer'],
    communityStats: { realise: 27, projet: 12 }, demoVideo: null,
  },
  {
    id: 'ba05', gymId: 'gym4', name: 'La Traversée de la Place d\'Aligre', color: 'Vert',
    sector: 'A', level: '5a', style: 'Traverse', status: 'actif', createdAt: '2025-01-27',
    setter: 'Baptiste',
    tips: ['Mouvement latéral fluide', 'Les pieds précèdent les mains'],
    communityStats: { realise: 86, projet: 17 }, demoVideo: null,
  },
  {
    id: 'ba06', gymId: 'gym4', name: 'Le Déversant Faubourg Saint-Antoine', color: 'Bleu',
    sector: 'B', level: '6a', style: 'Déversant', status: 'actif', createdAt: '2025-01-31',
    setter: 'Romain',
    tips: ['Hanche en contact avec le mur', 'Gros volume en bas — utiliser comme rest'],
    communityStats: { realise: 47, projet: 16 }, demoVideo: null,
  },
  {
    id: 'ba07', gymId: 'gym4', name: 'La Coordination Opéra Bastille', color: 'Violet',
    sector: 'C', level: '6a+', style: 'Coordination', status: 'actif', createdAt: '2025-02-04',
    setter: 'Chloé',
    tips: ['Le timing doit être parfait', 'Anticiper la réception'],
    communityStats: { realise: 35, projet: 14 }, demoVideo: null,
  },
  {
    id: 'ba08', gymId: 'gym4', name: 'Le Crux du Viaduc', color: 'Noir',
    sector: 'D', level: '7a', style: 'Dynamique', status: 'actif', createdAt: '2025-02-08',
    setter: 'Alice',
    tips: ['La prise clé est une pince', 'Sortie à la main droite seulement'],
    communityStats: { realise: 11, projet: 8 }, demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'ba09', gymId: 'gym4', name: 'La Friction du Marché d\'Aligre', color: 'Orange',
    sector: 'A', level: '4a', style: 'Dalle', status: 'actif', createdAt: '2025-02-12',
    setter: 'Mohamed',
    tips: ['Toute la semelle en contact', 'Progression lente et contrôlée'],
    communityStats: { realise: 108, projet: 16 }, demoVideo: null,
  },
  {
    id: 'ba10', gymId: 'gym4', name: 'La Compression du Canal Bastille', color: 'Vert',
    sector: 'B', level: '6c', style: 'Compression', status: 'actif', createdAt: '2025-02-16',
    setter: 'Baptiste',
    tips: ['Corps en X entre les deux volumes', 'Ne pas relâcher la tension'],
    communityStats: { realise: 15, projet: 9 }, demoVideo: null,
  },
  {
    id: 'ba11', gymId: 'gym4', name: 'Le Surplomb de la Colonne de Juillet', color: 'Blanc',
    sector: 'C', level: '5b', style: 'Déversant', status: 'actif', createdAt: '2025-02-20',
    setter: 'Romain',
    tips: ['Mouvement sur les bras tendus', 'Pieds actifs à chaque instant'],
    communityStats: { realise: 71, projet: 19 }, demoVideo: null,
  },
  {
    id: 'ba12', gymId: 'gym4', name: 'L\'Élite de la Roquette', color: 'Rouge',
    sector: 'D', level: '7c+', style: 'Toit', status: 'actif', createdAt: '2025-02-24',
    setter: 'Alice',
    tips: ['Requiert une technique de toit avancée', 'Le repos se fait en crochet de talon'],
    communityStats: { realise: 3, projet: 7 }, demoVideo: null,
  },
]

export const DEFAULT_USER_BLOC_STATUSES = {
  u1: {
    /* gym1 — Thomas est à ~6c, il a sorti les 5a-6b facilement */
    b01: 'realise',   // 5b Dalle — sorti
    b02: 'realise',   // 6b Toit — sorti
    b05: 'realise',   // 5a Traverse — sorti
    b06: 'realise',   // 6a+ Déversant — sorti
    b10: 'realise',   // 6a Coordination — sorti
    b04: 'projet',    // 6c Compression — en projet
    b07: 'projet',    // 7a Dynamique — en projet
    b12: 'projet',    // 7b Déversant — en projet
    b09: 'a_faire',   // 6b+ Volume — à tester
    b11: 'a_faire',   // 4c Déversant — à faire
    b08: 'a_faire',   // 3 Dalle — visite rapide
    /* gym2 — quelques visites */
    n02: 'realise',   // 5c Déversant — sorti
    n06: 'realise',   // 4b Traverse — sorti
  },
  u2: {},
}

export function getLevelColor(level) {
  const n = parseFloat(level)
  if (n <= 4)  return '#34c759'  // vert  — facile
  if (n <= 5)  return '#30b0de'  // bleu  — inter
  if (n <= 6)  return '#ff9f0a'  // amber — avancé
  if (n <= 7)  return '#ff6b40'  // coral — expert
  return '#ff453a'               // rouge — élite
}

export function getLevelLabel(level) {
  const n = parseFloat(level)
  if (n <= 4)  return 'Facile'
  if (n <= 5)  return 'Intermédiaire'
  if (n <= 6)  return 'Avancé'
  if (n <= 7)  return 'Expert'
  return 'Élite'
}

export function getColorDot(colorName) {
  const map = {
    Jaune: '#FFD700',
    Rouge: '#E63946',
    Bleu:  '#4895EF',
    Vert:  '#52B788',
    Orange:'#FF6B35',
    Violet:'#7B2D8B',
    Blanc: '#F8F8FF',
    Noir:  '#2D2D2D',
  }
  return map[colorName] || '#888'
}
