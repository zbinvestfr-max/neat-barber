import type { ImageMetadata } from 'astro';
import poudre from '../assets/produits/poudre-coiffante.jpg';
import pommade from '../assets/produits/pommade-mate.jpg';
import spray from '../assets/produits/spray-texturant.jpg';
import creme from '../assets/produits/creme-bouclante.jpg';

export type Produit = { slug: string; name: string; format: string; usage: string; detail: string; price: number; img: ImageMetadata };

/** Produits Sapiens vendus au salon. Prix unique, en vente au salon uniquement. */
export const PRODUITS: Produit[] = [
  { slug: 'poudre-coiffante', name: 'Poudre coiffante', format: '25 g', usage: 'Texture et volume, effet mat', detail: "Quelques pincées sur cheveux secs pour donner du volume et de la tenue sans effet gras. Idéale pour les cheveux fins.", price: 18, img: poudre },
  { slug: 'pommade-mate', name: 'Pommade mate', format: '80 ml', usage: 'Fixation forte, effet mat', detail: "Pour coiffer et tenir toute la journée avec un fini naturel. Certifiée bio (Cosmos Organic).", price: 18, img: pommade },
  { slug: 'spray-texturant', name: 'Spray texturant', format: '150 ml', usage: 'Effet texturé, fixation légère', detail: "Spray au sel de mer pour un effet décoiffé et naturel, à appliquer sur cheveux humides avant séchage. Certifié bio.", price: 18, img: spray },
  { slug: 'creme-bouclante', name: 'Crème bouclante', format: '100 ml', usage: 'Boucles définies, finition brillante', detail: "Définit et nourrit les boucles sans les alourdir, sur cheveux bouclés à crépus. Certifiée bio.", price: 18, img: creme },
];
