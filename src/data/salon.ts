/**
 * Source unique des informations NEAT.
 * Modifier ici : le pied de page, les tarifs, les données Google (JSON-LD)
 * et toutes les pages se mettent à jour en même temps.
 */

export const SALON = {
  name: 'NEAT Barber Shop',
  tagline: 'Là où tout est gris, notre art est couleur.',
  street: '18 rue des Bourdonnais',
  postalCode: '75001',
  city: 'Paris',
  district: 'Paris 1er',
  phoneDisplay: '09 56 27 43 31',
  phoneHref: 'tel:+33956274331',
  phoneIntl: '+33 9 56 27 43 31',
  whatsappDisplay: '06 28 93 64 22',
  whatsappHref: 'https://wa.me/33628936422',
  email: 'contact@neatparis.fr',
  hoursDisplay: 'Lundi – dimanche · 10h – 20h',
  hoursShort: '7j/7 · 10h – 20h',
  mapsHref: 'https://maps.app.goo.gl/dd8PJrLagtaLNgdj8',
  instagram: 'https://www.instagram.com/neat_paris/',
  tiktok: 'https://www.tiktok.com/@neat_paris',
  planity: 'https://www.planity.com/neat-rivoli-barbershop-75001-paris',
  rating: '4,9',
  reviewsLabel: 'plus de 400 avis Google',
  founded: 2024,
} as const;

export const SITE_URL = 'https://neatparis.fr';

export type Service = {
  name: string;
  detail: string;
  duration: string;
  price: number;
  category: 'Coupe' | 'Barbe' | 'Forfaits';
  featured?: boolean;
};

/** Tarifs alignés sur Planity (déc. 2026) */
export const SERVICES: Service[] = [
  { name: 'Classic NEAT #1', detail: 'Coupe', duration: '30 min', price: 35, category: 'Coupe' },
  { name: 'Classic NEAT #2', detail: 'Coupe & shampoing', duration: '30 min', price: 38, category: 'Coupe' },
  { name: 'Barbe NEAT', detail: 'Taille, contours, serviette chaude, soin visage', duration: '30 min', price: 28, category: 'Barbe' },
  { name: 'Complète NEAT', detail: 'Coupe & barbe', duration: '1 h', price: 55, category: 'Forfaits' },
  { name: 'Complète NEAT + shampoing', detail: 'Coupe, barbe & shampoing', duration: '1 h', price: 60, category: 'Forfaits' },
  { name: 'Signature NEAT', detail: 'Coupe, barbe, shampoing, serviette chaude, soin visage', duration: '1 h', price: 65, category: 'Forfaits', featured: true },
];

export type Barber = {
  slug: string;
  name: string;
  /** Photo de la carte (provisoire : une coupe du salon en attendant les portraits) */
  photo: string;
  specialty?: string;
  bio?: string;
  instagram?: string;
  /** La page profil n'est générée que lorsque la bio et le portrait sont prêts */
  published: boolean;
};

export const TEAM: Barber[] = [
  {
    slug: 'clement', name: 'Clément', photo: 'barbier-clement', published: false,
    specialty: 'Le savoir-faire, de père en fils',
    bio: "Clément a grandi dans un salon : il est coiffeur de père en fils. Avec plus de 15 ans de métier, il maîtrise aussi bien les coupes classiques qui ne vieillissent pas que les styles plus modernes. Il prend le temps d'écouter, regarde comment tes cheveux poussent, puis travaille avec précision. Si tu veux une coupe nette et élégante qui te ressemble, c'est lui.",
  },
  {
    slug: 'adriana', name: 'Adriana', photo: 'barbier-adriana', published: false,
    specialty: 'Le sens du détail',
    bio: "Adriana a appris le métier à l'international, et ça se voit dans son approche : elle s'adapte à chaque tête, chaque texture, chaque envie. Elle fait tous les styles et toutes les coupes, et elle est minutieuse jusqu'au dernier contour. Chaque client repart avec une coupe pensée pour lui, avec sa petite touche à elle.",
  },
  {
    slug: 'steven', name: 'Steven', photo: 'barbier-steven', published: false,
    specialty: 'Le style à part',
    bio: "Steven, c'est la nouvelle génération, celle qui vit avec les tendances. Il est passé par les plus grandes chaînes de coiffure avant de comprendre que ce qu'il cherchait se passait chez NEAT. Il a l'œil pour les looks qui sortent de l'ordinaire, ceux qu'on remarque sans savoir pourquoi. Si tu veux te démarquer, c'est vers lui qu'il faut aller.",
  },
  {
    slug: 'yves-morgan', name: 'Yves-Morgan', photo: 'barbier-yves', published: false,
    specialty: 'Le style urbain',
    bio: "Yves-Morgan apporte la fraîcheur de la nouvelle génération. Lui aussi a fait ses armes dans les grandes enseignes avant de poser ses ciseaux chez NEAT, là où ça se passe. Son terrain, c'est le style urbain : dégradés propres, contours nets, les coupes qu'on voit dans la rue avant de les voir partout. Il est rigoureux et suit les tendances de près.",
  },
];

export const REVIEWS = [
  { text: "Au top comme d'habitude ! De l'écoute, des bons conseils, et de l'efficacité.", author: 'Jim R.' },
  { text: "Coupe super. À l'écoute de mon ado. On reviendra !", author: 'Gaëlle B.' },
];

export const NAV = [
  { href: '/prestations', label: 'Prestations' },
  { href: '/equipe', label: "L'équipe" },
  { href: '/salon', label: 'Le salon' },
  { href: '/produits', label: 'Produits' },
  { href: '/carte-cadeau', label: 'Carte cadeau' },
  { href: '/le-mag', label: 'Le Mag' },
];

export const euro = (n: number) => `${n} €`;
