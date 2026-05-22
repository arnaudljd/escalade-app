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
    floorPlan: {
      viewBox: '0 0 100 72',
      zones: [
        { sector: 'A', x: 2,  y: 2,  w: 46, h: 31, name: 'Dalle' },
        { sector: 'B', x: 52, y: 2,  w: 46, h: 31, name: 'Déversant' },
        { sector: 'C', x: 2,  y: 37, w: 46, h: 29, name: 'Dièdre' },
        { sector: 'D', x: 52, y: 37, w: 46, h: 29, name: 'Arête' },
      ],
      entrance: { x: 48, y: 67, label: 'Entrée' },
    },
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
    floorPlan: {
      viewBox: '0 0 100 72',
      zones: [
        { sector: 'A', x: 2,  y: 2, w: 30, h: 64, name: 'Mur Bloc' },
        { sector: 'B', x: 36, y: 2, w: 28, h: 64, name: 'Déversant' },
        { sector: 'C', x: 68, y: 2, w: 30, h: 64, name: 'Toit' },
      ],
      entrance: { x: 15, y: 67, label: 'Entrée' },
    },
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
    floorPlan: {
      viewBox: '0 0 100 72',
      zones: [
        { sector: 'A', x: 2,  y: 2,  w: 28, h: 64, name: 'Cave' },
        { sector: 'B', x: 34, y: 2,  w: 30, h: 30, name: 'Dalle' },
        { sector: 'C', x: 68, y: 2,  w: 30, h: 30, name: 'Arête' },
        { sector: 'D', x: 34, y: 36, w: 30, h: 30, name: 'Déversant' },
        { sector: 'E', x: 68, y: 36, w: 30, h: 30, name: 'Toit Expert' },
      ],
      entrance: { x: 50, y: 67, label: 'Entrée' },
    },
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
    floorPlan: {
      viewBox: '0 0 100 72',
      zones: [
        { sector: 'A', x: 2,  y: 2,  w: 46, h: 31, name: 'Initiation' },
        { sector: 'B', x: 52, y: 2,  w: 46, h: 31, name: 'Compétition' },
        { sector: 'C', x: 2,  y: 37, w: 46, h: 29, name: 'Traverse' },
        { sector: 'D', x: 52, y: 37, w: 46, h: 29, name: 'Bloc Noir' },
      ],
      entrance: { x: 48, y: 67, label: 'Entrée' },
    },
  },
]

export const USERS = [
  { id: 'u1', name: 'Thomas G.', role: 'climber', avatar: '🧗' },
  { id: 'u2', name: 'Sarah M.', role: 'climber', avatar: '🧗‍♀️' },
  { id: 'staff1', name: 'Julien Staff', role: 'staff', avatar: '🏋️' },
]

export const INITIAL_BLOCS = [
  /* ── Arkose Nation (gym1) ── */
  { id: 'b1',  gymId: 'gym1', name: 'Le Toit Rouge',         color: 'Rouge',  sector: 'A', level: '6b',  status: 'actif',  createdAt: '2024-03-01', demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 'b2',  gymId: 'gym1', name: 'La Traversée Jaune',    color: 'Jaune',  sector: 'B', level: '5a',  status: 'actif',  createdAt: '2024-03-05', demoVideo: null },
  { id: 'b3',  gymId: 'gym1', name: 'La Dalle Bleue',        color: 'Bleu',   sector: 'A', level: '4b',  status: 'actif',  createdAt: '2024-03-10', demoVideo: null },
  { id: 'b4',  gymId: 'gym1', name: 'Le Dièdre Vert',        color: 'Vert',   sector: 'C', level: '6a+', status: 'actif',  createdAt: '2024-03-12', demoVideo: null },
  { id: 'b5',  gymId: 'gym1', name: "L'Arête Orange",        color: 'Orange', sector: 'D', level: '7a',  status: 'actif',  createdAt: '2024-03-15', demoVideo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 'b6',  gymId: 'gym1', name: 'La Réglette Violette',  color: 'Violet', sector: 'B', level: '6b+', status: 'actif',  createdAt: '2024-03-18', demoVideo: null },
  { id: 'b7',  gymId: 'gym1', name: 'Le Bombé Blanc',        color: 'Blanc',  sector: 'C', level: '5b',  status: 'actif',  createdAt: '2024-03-20', demoVideo: null },
  { id: 'b8',  gymId: 'gym1', name: 'La Fissure Noire',      color: 'Noir',   sector: 'D', level: '7a+', status: 'actif',  createdAt: '2024-03-22', demoVideo: null },
  { id: 'b9',  gymId: 'gym1', name: 'Le Manteau Rouge',      color: 'Rouge',  sector: 'C', level: '4a',  status: 'actif',  createdAt: '2024-03-25', demoVideo: null },
  { id: 'b10', gymId: 'gym1', name: 'La Plaquette Bleue',    color: 'Bleu',   sector: 'A', level: '6a',  status: 'actif',  createdAt: '2024-04-01', demoVideo: null },
  { id: 'b11', gymId: 'gym1', name: 'Le Surplomb Vert',      color: 'Vert',   sector: 'B', level: '7b',  status: 'retiré', createdAt: '2024-02-10', demoVideo: null },
  { id: 'b12', gymId: 'gym1', name: "L'Horizontale Orange",  color: 'Orange', sector: 'D', level: '3',   status: 'retiré', createdAt: '2024-02-15', demoVideo: null },

  /* ── Block'Out Croissy (gym2) ── */
  { id: 'g2b1', gymId: 'gym2', name: 'Le Bombé Orange',      color: 'Orange', sector: 'A', level: '5c',  status: 'actif',  createdAt: '2024-03-02', demoVideo: null },
  { id: 'g2b2', gymId: 'gym2', name: 'La Dalle Verte',       color: 'Vert',   sector: 'A', level: '4a',  status: 'actif',  createdAt: '2024-03-06', demoVideo: null },
  { id: 'g2b3', gymId: 'gym2', name: "L'Overhang Bleu",      color: 'Bleu',   sector: 'B', level: '6c',  status: 'actif',  createdAt: '2024-03-08', demoVideo: null },
  { id: 'g2b4', gymId: 'gym2', name: 'La Réglette Rouge',    color: 'Rouge',  sector: 'B', level: '6a',  status: 'actif',  createdAt: '2024-03-11', demoVideo: null },
  { id: 'g2b5', gymId: 'gym2', name: 'Le Manteau Violet',    color: 'Violet', sector: 'B', level: '5b',  status: 'actif',  createdAt: '2024-03-14', demoVideo: null },
  { id: 'g2b6', gymId: 'gym2', name: 'La Traversée Jaune',   color: 'Jaune',  sector: 'C', level: '7a',  status: 'actif',  createdAt: '2024-03-16', demoVideo: null },
  { id: 'g2b7', gymId: 'gym2', name: 'Le Toit Blanc',        color: 'Blanc',  sector: 'C', level: '7b',  status: 'actif',  createdAt: '2024-03-19', demoVideo: null },
  { id: 'g2b8', gymId: 'gym2', name: 'La Fissure Noire',     color: 'Noir',   sector: 'A', level: '6b+', status: 'actif',  createdAt: '2024-03-21', demoVideo: null },

  /* ── Vertical'Art Pigalle (gym3) ── */
  { id: 'g3b1',  gymId: 'gym3', name: 'Le Dièdre Bleu',      color: 'Bleu',   sector: 'A', level: '4c',  status: 'actif',  createdAt: '2024-03-01', demoVideo: null },
  { id: 'g3b2',  gymId: 'gym3', name: 'La Dalle Jaune',      color: 'Jaune',  sector: 'B', level: '3',   status: 'actif',  createdAt: '2024-03-03', demoVideo: null },
  { id: 'g3b3',  gymId: 'gym3', name: "L'Overhang Violet",   color: 'Violet', sector: 'C', level: '7a+', status: 'actif',  createdAt: '2024-03-05', demoVideo: null },
  { id: 'g3b4',  gymId: 'gym3', name: 'Le Toit Rouge',       color: 'Rouge',  sector: 'D', level: '6b',  status: 'actif',  createdAt: '2024-03-07', demoVideo: null },
  { id: 'g3b5',  gymId: 'gym3', name: 'La Fissure Blanche',  color: 'Blanc',  sector: 'E', level: '5c',  status: 'actif',  createdAt: '2024-03-09', demoVideo: null },
  { id: 'g3b6',  gymId: 'gym3', name: 'Le Bombé Vert',       color: 'Vert',   sector: 'A', level: '6a',  status: 'actif',  createdAt: '2024-03-11', demoVideo: null },
  { id: 'g3b7',  gymId: 'gym3', name: "L'Arête Orange",      color: 'Orange', sector: 'B', level: '5a',  status: 'actif',  createdAt: '2024-03-13', demoVideo: null },
  { id: 'g3b8',  gymId: 'gym3', name: 'La Réglette Noire',   color: 'Noir',   sector: 'C', level: '8a',  status: 'actif',  createdAt: '2024-03-15', demoVideo: null },
  { id: 'g3b9',  gymId: 'gym3', name: 'Le Manteau Bleu',     color: 'Bleu',   sector: 'D', level: '4b',  status: 'actif',  createdAt: '2024-03-17', demoVideo: null },
  { id: 'g3b10', gymId: 'gym3', name: 'La Traversée Rouge',  color: 'Rouge',  sector: 'E', level: '6c',  status: 'actif',  createdAt: '2024-03-19', demoVideo: null },
  { id: 'g3b11', gymId: 'gym3', name: 'Le Surplomb Jaune',   color: 'Jaune',  sector: 'A', level: '7b',  status: 'actif',  createdAt: '2024-03-21', demoVideo: null },
  { id: 'g3b12', gymId: 'gym3', name: 'La Plaquette Verte',  color: 'Vert',   sector: 'B', level: '5b+', status: 'actif',  createdAt: '2024-03-23', demoVideo: null },
  { id: 'g3b13', gymId: 'gym3', name: 'La Dalle Violette',   color: 'Violet', sector: 'C', level: '6b',  status: 'actif',  createdAt: '2024-03-25', demoVideo: null },
  { id: 'g3b14', gymId: 'gym3', name: 'Le Bombé Orange',     color: 'Orange', sector: 'D', level: '5b',  status: 'actif',  createdAt: '2024-03-27', demoVideo: null },
  { id: 'g3b15', gymId: 'gym3', name: "L'Horizontale Noire", color: 'Noir',   sector: 'E', level: '7a',  status: 'actif',  createdAt: '2024-03-29', demoVideo: null },

  /* ── Climb Up Bordeaux (gym4) ── */
  { id: 'g4b1',  gymId: 'gym4', name: 'Le Toit Bleu',        color: 'Bleu',   sector: 'A', level: '6a+', status: 'actif',  createdAt: '2024-03-02', demoVideo: null },
  { id: 'g4b2',  gymId: 'gym4', name: 'La Dalle Orange',     color: 'Orange', sector: 'B', level: '4a',  status: 'actif',  createdAt: '2024-03-04', demoVideo: null },
  { id: 'g4b3',  gymId: 'gym4', name: 'Le Bombé Rouge',      color: 'Rouge',  sector: 'C', level: '5c',  status: 'actif',  createdAt: '2024-03-06', demoVideo: null },
  { id: 'g4b4',  gymId: 'gym4', name: 'La Fissure Verte',    color: 'Vert',   sector: 'D', level: '6b',  status: 'actif',  createdAt: '2024-03-08', demoVideo: null },
  { id: 'g4b5',  gymId: 'gym4', name: "L'Arête Jaune",       color: 'Jaune',  sector: 'A', level: '5b',  status: 'actif',  createdAt: '2024-03-10', demoVideo: null },
  { id: 'g4b6',  gymId: 'gym4', name: 'Le Manteau Violet',   color: 'Violet', sector: 'B', level: '6a',  status: 'actif',  createdAt: '2024-03-12', demoVideo: null },
  { id: 'g4b7',  gymId: 'gym4', name: 'La Réglette Blanche', color: 'Blanc',  sector: 'C', level: '7a',  status: 'actif',  createdAt: '2024-03-14', demoVideo: null },
  { id: 'g4b8',  gymId: 'gym4', name: 'La Traversée Noire',  color: 'Noir',   sector: 'D', level: '6b+', status: 'actif',  createdAt: '2024-03-16', demoVideo: null },
  { id: 'g4b9',  gymId: 'gym4', name: 'Le Dièdre Rouge',     color: 'Rouge',  sector: 'A', level: '4b',  status: 'actif',  createdAt: '2024-03-18', demoVideo: null },
  { id: 'g4b10', gymId: 'gym4', name: 'Le Bombé Bleu',       color: 'Bleu',   sector: 'D', level: '5a',  status: 'actif',  createdAt: '2024-03-20', demoVideo: null },
  { id: 'g4b11', gymId: 'gym4', name: 'La Dalle Jaune',      color: 'Jaune',  sector: 'B', level: '3',   status: 'actif',  createdAt: '2024-03-22', demoVideo: null },
  { id: 'g4b12', gymId: 'gym4', name: "L'Overhang Violet",   color: 'Violet', sector: 'C', level: '6c',  status: 'actif',  createdAt: '2024-03-24', demoVideo: null },
]

export const DEFAULT_USER_BLOC_STATUSES = {
  u1: {
    /* gym1 */
    b1:  'realise',
    b2:  'projet',
    b3:  'realise',
    b4:  'projet',
    b5:  'a_faire',
    b7:  'realise',
    b9:  'a_faire',
    /* gym2 – quelques blocs visités */
    g2b1: 'realise',
    g2b2: 'realise',
    g2b4: 'projet',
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
