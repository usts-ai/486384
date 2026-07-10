export const navLinks = [
  {
    label: 'Solution',
    href: '#solution',
    children: [
      { label: 'Back-Office', href: '#modules' },
      { label: 'Application Terrain', href: '#modules' },
      { label: 'Module Dépôt', href: '#modules' },
    ],
  },
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Flux de travail', href: '#workflow' },
  { label: 'Tableau de bord', href: '#dashboard' },
];

export const stats = [
  { value: 98, suffix: '%', label: 'Taux de synchronisation' },
  { value: 15000, suffix: '+', label: 'Articles inventoriés' },
  { value: 240, suffix: '', label: 'Sites actifs' },
  { value: 0, suffix: 'ms', label: 'Latence hors ligne' },
];

export const modules = [
  {
    id: 'backoffice',
    title: 'Back-Office Management',
    description:
      "Gestion des portefeuilles de sites par collaborateur avec audit en temps réel et supervision centralisée.",
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    color: '#007BFF',
    features: ['Portefeuilles collaborateurs', 'Audit temps réel', 'Tableaux de bord'],
  },
  {
    id: 'terrain',
    title: 'Application Terrain',
    description:
      "Saisie d'inventaire sur PDA professionnel, justificatifs photo et scan, distinction visuelle des articles.",
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    color: '#40E0D0',
    features: ['Mode 100% hors ligne', 'Photos et scans OCR', 'Codes EAN et SKU'],
  },
  {
    id: 'depot',
    title: 'Module Dépôt',
    description:
      'Interface logistique pour valider les arrivées, réconcilier les volumes et tracer chaque mouvement.',
    image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80',
    color: '#7B1FA2',
    features: ['Validation arrivées', 'Réconciliation volumes', 'Traçabilité complète'],
  },
];

export const workflowSteps = [
  {
    step: 1,
    title: 'Saisie terrain',
    description: "L'utilisateur saisit les données d'inventaire sur l'application hors ligne.",
    icon: 'scan',
  },
  {
    step: 2,
    title: 'Justificatifs',
    description: "Photos et scans de justificatifs sont ajoutés au dossier d'inventaire.",
    icon: 'camera',
  },
  {
    step: 3,
    title: 'Synchronisation',
    description: "Dès qu'une connexion est détectée, les données sont synchronisées automatiquement.",
    icon: 'sync',
  },
  {
    step: 4,
    title: 'Validation dépôt',
    description: 'Le personnel logistique valide les arrivées et réconcilie les volumes.',
    icon: 'check',
  },
];

export const chartData = [
  { month: 'Jan', value: 72 },
  { month: 'Fév', value: 85 },
  { month: 'Mar', value: 78 },
  { month: 'Avr', value: 92 },
  { month: 'Mai', value: 88 },
  { month: 'Jun', value: 96 },
];

export const recentActivity = [
  { site: 'Entrepôt Lyon Nord', action: 'Inventaire synchronisé', time: 'Il y a 2 min', status: 'success' },
  { site: 'Site Marseille Est', action: '12 photos ajoutées', time: 'Il y a 8 min', status: 'info' },
  { site: 'Dépôt Paris Sud', action: 'Réconciliation validée', time: 'Il y a 15 min', status: 'success' },
  { site: 'Site Bordeaux', action: 'Mode hors ligne actif', time: 'Il y a 22 min', status: 'warning' },
];

export const techSpecs = [
  { label: 'Stockage local', value: 'SQLite' },
  { label: 'Base centrale', value: 'PostgreSQL' },
  { label: 'API Backend', value: 'Node.js / Express' },
  { label: 'Mobile', value: 'React Native' },
];
