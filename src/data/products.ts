import type { Product } from '../types';

/**
 * Editable restaurant menu catalog.
 * Prices are listed in Pakistani Rupees (PKR) as editable placeholders
 * until final branch pricing is confirmed by the owner.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti Carbonara',
    shortName: 'Carbonara',
    category: 'Pasta',
    description:
      'Silky handmade spaghetti tossed in a velvety egg yolk and aged pecorino emulsion with crisp cured cuts and freshly cracked black pepper.',
    details: 'House-rolled pasta · Pecorino Romano · Black pepper',
    price: 1650,
    image: '/src/assets/images/dish_carbonara_1798116675718.jpg',
    featuredNote: 'House Classic',
  },
  {
    id: 'cacio-e-pepe',
    name: 'Cacio e Pepe',
    shortName: 'Cacio e Pepe',
    category: 'Pasta',
    description:
      'Roman simplicity perfected: fresh pasta coated in a glossy cream of sharp Pecorino Romano and fragrant toasted Tellicherry black peppercorns.',
    details: 'Vegetarian · Aged Pecorino · Toasted pepper',
    price: 1450,
    image: '/src/assets/images/dish_cacio_pepe_1798116673972.jpg',
  },
  {
    id: 'seafood-pasta',
    name: 'Seafood Pasta',
    shortName: 'Seafood Pasta',
    category: 'Pasta',
    description:
      'Al dente linguine folded with char-grilled tiger prawns, tender clams, blistered cherry tomatoes, flat-leaf parsley, and extra virgin olive oil.',
    details: 'Tiger prawns · Fresh clams · Cherry tomatoes',
    price: 2150,
    image: '/src/assets/images/dish_seafood_pasta_1798116675080.jpg',
    featuredNote: 'Chef Selection',
  },
  {
    id: 'pizza-napoletana-marinara',
    name: 'Pizza Napoletana – Marinara',
    shortName: 'Marinara',
    category: 'Pizza',
    description:
      'Airy 48-hour fermented sourdough crust baked in our brick oven with crushed San Marzano tomatoes, shaved garlic, wild oregano, and olive oil.',
    details: 'Wood-fired · Dairy-free · San Marzano tomato',
    price: 1350,
    image: '/src/assets/images/dish_marinara_1798116676490.jpg',
  },
  {
    id: 'pizza-napoletana-margherita',
    name: 'Pizza Napoletana – Margherita',
    shortName: 'Margherita',
    category: 'Pizza',
    description:
      'Our iconic blistered Neapolitan crust topped with bright San Marzano tomato sauce, melted fior di latte mozzarella, fresh basil, and olive oil.',
    details: 'Wood-fired · Fior di latte · Fresh basil',
    price: 1550,
    image: '/src/assets/images/dish_margherita_1798116675143.jpg',
    featuredNote: 'Signature Pie',
  },
];

export const MENU_CATEGORIES = ['All Items', 'Pasta', 'Pizza'] as const;
export type MenuFilter = (typeof MENU_CATEGORIES)[number];
