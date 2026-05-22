export const GYMS = [
  {
    id: 'gym1',
    name: 'Arkose Nation',
    city: 'Paris 11e',
    address: '211 Rue de Charonne',
    distance: '0.8 km',
    activeBlocs: 10,
    sectors: ['A', 'B', 'C', 'D'],
    levels: '3 → 7b',
    tag: 'Tous niveaux',
    emoji: '🏟',
    openUntil: '23h',
  },
  {
    id: 'gym2',
    name: "Block'Out Croissy",
    city: 'Croissy-Beaubourg',
    address: '10 Rue du Pré Launay',
    distance: '12 km',
    activeBlocs: 8,
    sectors: ['A', 'B', 'C'],
    levels: '4a → 7a',
    tag: 'Intermédiaire',
    emoji: '🧱',
    openUntil: '22h',
  },
  {
    id: 'gym3',
    name: "Vertical'Art Pigalle",
    city: 'Paris 9e',
    address: '151 Rue Lepic',
    distance: '3.2 km',
    activeBlocs: 15,
    sectors: ['A', 'B', 'C', 'D', 'E'],
    levels: '3 → 8a',
    tag: 'Expert',
    emoji: '⛰',
    openUntil: '23h',
  },
  {
    id: 'gym4',
    name: 'Climb Up Bordeaux',
    city: 'Bordeaux',
    address: '8 Rue de la Vieille Tour',
    distance: '580 km',
    activeBlocs: 12,
    sectors: ['A', 'B', 'C', 'D'],
    levels: '3 → 7b+',
    tag: 'Tous niveaux',
    emoji: '🏔',
    openUntil: '22h30',
  },
]

export const USERS = [
  { id: 'u1', name: 'Thomas G.', role: 'climber', avatar: '🧗' },
  { id: 'u2', name: 'Sarah M.', role: 'climber', avatar: '🧗‍♀️' },
  { id: 'staff1', name: 'Julien Staff', role: 'staff', avatar: '🏋️' },
]

export const INITIAL_BLOCS = [
  {
    id: 'b1',
    name: 'Le Toit Rouge',
    color: 'Rouge',
    sector: 'A',
    level: '6b',
    status: 'actif',
    createdAt: '2024-03-01',
    demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'b2',
    name: 'La Traversée Jaune',
    color: 'Jaune',
    sector: 'B',
    level: '5a',
    status: 'actif',
    createdAt: '2024-03-05',
    demoVideo: null,
  },
  {
    id: 'b3',
    name: 'La Dalle Bleue',
    color: 'Bleu',
    sector: 'A',
    level: '4b',
    status: 'actif',
    createdAt: '2024-03-10',
    demoVideo: null,
  },
  {
    id: 'b4',
    name: 'Le Dièdre Vert',
    color: 'Vert',
    sector: 'C',
    level: '6a+',
    status: 'actif',
    createdAt: '2024-03-12',
    demoVideo: null,
  },
  {
    id: 'b5',
    name: "L'Arête Orange",
    color: 'Orange',
    sector: 'D',
    level: '7a',
    status: 'actif',
    createdAt: '2024-03-15',
    demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'b6',
    name: 'La Réglette Violette',
    color: 'Violet',
    sector: 'B',
    level: '6b+',
    status: 'actif',
    createdAt: '2024-03-18',
    demoVideo: null,
  },
  {
    id: 'b7',
    name: 'Le Bombé Blanc',
    color: 'Blanc',
    sector: 'C',
    level: '5b',
    status: 'actif',
    createdAt: '2024-03-20',
    demoVideo: null,
  },
  {
    id: 'b8',
    name: 'La Fissure Noire',
    color: 'Noir',
    sector: 'D',
    level: '7a+',
    status: 'actif',
    createdAt: '2024-03-22',
    demoVideo: null,
  },
  {
    id: 'b9',
    name: 'Le Manteau Rouge',
    color: 'Rouge',
    sector: 'C',
    level: '4a',
    status: 'actif',
    createdAt: '2024-03-25',
    demoVideo: null,
  },
  {
    id: 'b10',
    name: 'La Plaquette Bleue',
    color: 'Bleu',
    sector: 'A',
    level: '6a',
    status: 'actif',
    createdAt: '2024-04-01',
    demoVideo: null,
  },
  {
    id: 'b11',
    name: 'Le Surplomb Vert',
    color: 'Vert',
    sector: 'B',
    level: '7b',
    status: 'retiré',
    createdAt: '2024-02-10',
    demoVideo: null,
  },
  {
    id: 'b12',
    name: "L'Horizontale Orange",
    color: 'Orange',
    sector: 'D',
    level: '3',
    status: 'retiré',
    createdAt: '2024-02-15',
    demoVideo: null,
  },
]

export const DEFAULT_USER_BLOC_STATUSES = {
  u1: {
    b1: 'realise',
    b2: 'projet',
    b3: 'realise',
    b4: 'projet',
    b5: 'a_faire',
    b7: 'realise',
    b9: 'a_faire',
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
    Bleu: '#4895EF',
    Vert: '#52B788',
    Orange: '#FF6B35',
    Violet: '#7B2D8B',
    Blanc: '#F8F8FF',
    Noir: '#2D2D2D',
  }
  return map[colorName] || '#888'
}
