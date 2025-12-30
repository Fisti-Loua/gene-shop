
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Microphone Shure SM7B',
    price: 4000000,
    category: 'Micro',
    description: 'Le microphone de légende pour le podcasting et le studio professionnel.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    rating: 4.9
  },
  {
    id: 'p2',
    name: 'Hoodie Oversize "Gene"',
    price: 550000,
    category: 'Vetement',
    description: 'Coton premium ultra-doux, coupe moderne et confortable.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    rating: 4.7
  },
  {
    id: 'p3',
    name: 'Perruque Lace Front HD',
    price: 2500000,
    category: 'Perruques',
    description: 'Cheveux naturels vierges, dentelle invisible pour un rendu naturel parfait.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80',
    rating: 4.8
  },
  {
    id: 'p4',
    name: 'Sac Cabas Design',
    price: 850000,
    category: 'Sacs',
    description: 'Élégance et praticité pour vos sorties quotidiennes.',
    image: 'https://images.unsplash.com/photo-1584917033904-4938203f9543?auto=format&fit=crop&w=800&q=80',
    rating: 4.6
  },
  {
    id: 'p5',
    name: 'Kit Éclairage Softbox',
    price: 1300000,
    category: 'Studio',
    description: 'Double éclairage professionnel pour vidéos et photos de haute qualité.',
    image: 'https://images.unsplash.com/photo-1524143986875-3b098d78b363?auto=format&fit=crop&w=800&q=80',
    rating: 4.5
  },
  {
    id: 'p6',
    name: 'Micro RØDE NT1 Gen 5',
    price: 2600000,
    category: 'Micro',
    description: 'Le microphone de studio le plus silencieux au monde avec sortie XLR/USB.',
    image: 'https://images.unsplash.com/photo-1614113489855-66422ad300a4?auto=format&fit=crop&w=800&q=80',
    rating: 4.9
  },
  {
    id: 'p7',
    name: 'Sac à Dos Tech Pro',
    price: 1100000,
    category: 'Sacs',
    description: 'Compartiments rembourrés pour ordinateur et accessoires audio.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    rating: 4.8
  },
  {
    id: 'p8',
    name: 'Veste Bomber GeneShop',
    price: 950000,
    category: 'Vetement',
    description: 'Édition limitée, coupe unisexe avec finitions premium.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    rating: 4.7
  }
];

export const CATEGORIES = ['Tous', 'Micro', 'Vetement', 'Perruques', 'Sacs', 'Studio'];
