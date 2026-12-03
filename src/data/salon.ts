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
  { slug: 'clement', name: 'Clément', photo: 'coupe-en-action', published: false },
  { slug: 'adriana', name: 'Adriana', photo: 'soin-visage', published: false },
  { slug: 'steven', name: 'Steven', photo: 'fade-afro', published: false },
  { slug: 'yves', name: 'Yves', photo: 'fade-boucles', published: false },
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
  // Le Mag réapparaît ici dès que les premiers articles sont publiés
  // { href: '/le-mag', label: 'Le Mag' },
];

export const euro = (n: number) => `${n} €`;
