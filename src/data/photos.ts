/** Photos du salon (shooting NEAT). Astro les redimensionne et les convertit automatiquement. */
import degradeBarbe from '../assets/photos/a06d68bc-image.jpg';
import fadeAfro from '../assets/photos/81919023-image.jpg';
import fadeBoucles from '../assets/photos/825f004d-image.jpg';
import soinVisage from '../assets/photos/00e5527d-image.jpg';
import facade from '../assets/photos/e41cd94e-image.jpg';
import client from '../assets/photos/0643249a-image.jpg';
import coupeAction from '../assets/photos/bc771db9-image.jpg';
import capes from '../assets/photos/cbbc23cd-image.jpg';
import facadeLarge from '../assets/photos/f9459ad1-image.jpg';
import interieurLarge from '../assets/photos/1b295a53-image.jpg';
import vueRivoli from '../assets/photos/1f995de8-image.jpg';
import rue from '../assets/photos/a38af194-image.jpg';
import interieur from '../assets/photos/6dd0444c-image.jpg';
import sapiensPommade from '../assets/produits/pommade-mate.jpg';

export const PHOTOS = {
  'degrade-barbe': { src: degradeBarbe, alt: 'Dégradé et barbe taillée chez NEAT' },
  'fade-afro': { src: fadeAfro, alt: 'Dégradé sur cheveux afro, vu de profil' },
  'fade-boucles': { src: fadeBoucles, alt: 'Dégradé sur cheveux bouclés, vu de profil' },
  'soin-visage': { src: soinVisage, alt: 'Soin du visage à la serviette chaude' },
  facade: { src: facade, alt: 'Devanture NEAT, 18 rue des Bourdonnais' },
  client: { src: client, alt: 'Client NEAT devant le salon' },
  'coupe-en-action': { src: coupeAction, alt: 'Barbier NEAT en pleine coupe' },
  capes: { src: capes, alt: 'Fauteuils et capes NEAT' },
  'facade-large': { src: facadeLarge, alt: 'La devanture du salon NEAT à Paris 1er' },
  'interieur-large': { src: interieurLarge, alt: "L'intérieur du salon NEAT et ses fauteuils" },
  'vue-rivoli': { src: vueRivoli, alt: 'Vue depuis le salon vers la rue de Rivoli' },
  rue: { src: rue, alt: 'La rue des Bourdonnais devant le salon' },
  interieur: { src: interieur, alt: 'Les fauteuils du salon NEAT' },
  'sapiens-pommade': { src: sapiensPommade, alt: 'Pommade mate Sapiens' },
} as const;

export type PhotoKey = keyof typeof PHOTOS;
