export const HERO_IMAGE = '/src/assets/images/hero_neapolitan_pizza_1798116673576.jpg';

export const RESTAURANT_SETTINGS = {
  name: 'Il Forno',
  categoryLabel: 'Italian Restaurant',
  tagline: 'Wood-fired pizzas, handmade pastas and the true taste of Italy.',
  description:
    'An authentic Italian kitchen bringing slow-fermented Neapolitan dough, fresh handmade pasta, and warm hospitality to Pakistan.',
  currency: 'PKR',
  currencySymbol: 'Rs.',
  // Configurable business pricing rules
  taxRate: 0.17, // 17% GST
  deliveryFee: 150, // Rs. 150 flat per order
  // Editable restaurant contact details (replace with your live branch details)
  locationShort: 'Lahore & Karachi, Pakistan',
  address: 'Street 14, Gulberg III, Lahore, Pakistan',
  phoneDisplay: '+92 300 000 0000',
  // International digits only, without '+' or spaces (replace with real WhatsApp number)
  whatsappNumber: '923000000000',
  email: 'ciao@ilforno.pk',
  hours: 'Daily · 12:30 PM – 11:30 PM',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
} as const;
