import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Meals
  {
    id: 'meals-veg',
    name: 'Veg Meals',
    price: 70,
    category: 'Meals',
    description: 'Fresh steamed rice, soft chapati, flavorful daal, comforting mix vegetable curry, curd, and pickle. Authentic Indian vegetarian thali.',
    isVeg: true,
  },
  {
    id: 'meals-egg',
    name: 'Egg Meals',
    price: 80,
    category: 'Meals',
    description: 'Standard veg lunch thali accompanied by a rich and delicious egg curry (2 hard-boiled eggs in spiced gravy). Perfect protein balance.',
    isVeg: false,
  },
  {
    id: 'meals-chicken',
    name: 'Chicken Meals',
    price: 85,
    category: 'Meals',
    description: 'Freshly prepared thali featuring aromatic chicken curry cooked in traditional spices, served with steamed rice, chapati, and daal.',
    isVeg: false,
  },
  {
    id: 'meals-fish',
    name: 'Fish Meals',
    price: 85,
    category: 'Meals',
    description: 'Seafood favorite meal including a highly spiced, authentic fish curry, steamed rice, chapati, flavorful sambar, and hot pickle.',
    isVeg: false,
  },

  // Biryani
  {
    id: 'biryani-veg',
    name: 'Veg Biryani',
    price: 35,
    category: 'Biryani',
    description: 'Layered spiced basmati rice slow-cooked with fresh carrots, beans, peas, and authentic biryani masalas. Served with refreshing raita.',
    isVeg: true,
  },
  {
    id: 'biryani-egg',
    name: 'Egg Biryani',
    price: 45,
    category: 'Biryani',
    description: 'Aromatic basmati rice layered with spicy masala and hard-boiled eggs. A delightful and budget-friendly meal choice for the track.',
    isVeg: false,
  },
  {
    id: 'biryani-chicken',
    name: 'Chicken Biryani',
    price: 55,
    category: 'Biryani',
    description: 'Fragrant long-grained basmati rice cooked on slow flame (dum) with juicy chicken pieces, saffron, and rich spices. Unbeatable value!',
    isVeg: false,
  },

  // Snacks
  {
    id: 'snacks-chapati',
    name: 'Chapati (1 Piece)',
    price: 5,
    category: 'Snacks',
    description: 'Soft, hand-rolled, oil-free whole wheat flatbread made fresh on the tawa. Ideal companion for all our curries.',
    isVeg: true,
  },
  {
    id: 'snacks-samosa',
    name: 'Samosa (1 Piece)',
    price: 7,
    category: 'Snacks',
    description: 'Golden-fried, flaky pastry shell stuffed with a savory spiced potato and green peas filling. Served crisp with tang chutney.',
    isVeg: true,
  },

  // Beverages
  {
    id: 'bev-water',
    name: 'Water Case',
    price: 110,
    category: 'Beverages',
    description: 'A case of mineral water bottles, thoroughly purified and securely packed. Crucial hydration during train journeys for the family.',
    isVeg: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ramesh Kumar',
    rating: 5,
    comment: 'Fresh food delivered on time. Excellent service.',
    date: 'June 02, 2026',
    trip: 'Secunderabad to Warangal (Konark Express)',
  },
  {
    id: 't2',
    name: 'Anjali Sharma',
    rating: 5,
    comment: 'Affordable pricing and tasty meals.',
    date: 'May 28, 2026',
    trip: 'Kacheguda to Nizamabad (Rayalaseema Express)',
  },
  {
    id: 't3',
    name: 'Suresh Varma',
    rating: 5,
    comment: 'Best railway catering service in Secunderabad.',
    date: 'June 07, 2026',
    trip: 'Secunderabad Junc. (Station Delivery)',
  },
];

export const DELIVERY_STATIONS = [
  'Secunderabad Junction (SC)',
  'Hyderabad Deccan (HYB)',
  'Kacheguda (KCG)',
  'Kazipet Junction (KZJ)',
  'Warangal (WL)',
  'Khammam (KMT)',
  'Nizamabad Junction (NZB)',
  'Ramagundam (RDM)',
];
