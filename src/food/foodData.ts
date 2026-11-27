export type FoodCategory =
  | 'All'
  | 'Pizza'
  | 'Burgers'
  | 'Sushi'
  | 'Indian'
  | 'Chinese'
  | 'Desserts';

export interface Restaurant {
  id: string;
  name: string;
  cuisines: string;
  category: Exclude<FoodCategory, 'All'>;
  rating: number;
  deliveryTime: string;
  priceForTwo: number;
  location: string;
  imageKey: string;
  featuredNote: string;
}

export interface MenuItem {
  id: string;
  name: string;
  restaurantId: string;
  restaurantName: string;
  category: Exclude<FoodCategory, 'All'>;
  description: string;
  price: number;
  isVeg: boolean;
  isChefSpecial: boolean;
  imageKey: string;
}

export interface PromoOffer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discountPercent: number;
  minOrder: number;
  freeDelivery?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  initials: string;
}

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  freeDeliveryQualified: boolean;
}

export const CATEGORIES: { id: Exclude<FoodCategory, 'All'>; label: string; tagline: string }[] = [
  { id: 'Pizza', label: 'Pizza', tagline: 'Wood-fired crusts' },
  { id: 'Burgers', label: 'Burgers', tagline: 'Flame-grilled stacks' },
  { id: 'Sushi', label: 'Sushi', tagline: 'Fresh rolled platters' },
  { id: 'Indian', label: 'Indian', tagline: 'Slow-simmered curries' },
  { id: 'Chinese', label: 'Chinese', tagline: 'Wok-tossed classics' },
  { id: 'Desserts', label: 'Desserts', tagline: 'Artisan sweets' },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'pizza-palace',
    name: 'Pizza Palace',
    cuisines: 'Pizza, Italian',
    category: 'Pizza',
    rating: 4.8,
    deliveryTime: '25–30 min',
    priceForTwo: 650,
    location: 'Gurugram',
    imageKey: 'pizza-palace',
    featuredNote: 'Wood-fired Neapolitan dough fermented 48 hours',
  },
  {
    id: 'burger-hub',
    name: 'Burger Hub',
    cuisines: 'Burgers, Fast Food',
    category: 'Burgers',
    rating: 4.6,
    deliveryTime: '20–25 min',
    priceForTwo: 500,
    location: 'Gurugram',
    imageKey: 'burger-hub',
    featuredNote: 'Brioche buns toasted to order with hand-cut fries',
  },
  {
    id: 'sushi-world',
    name: 'Sushi World',
    cuisines: 'Sushi, Japanese',
    category: 'Sushi',
    rating: 4.7,
    deliveryTime: '30–35 min',
    priceForTwo: 950,
    location: 'South Delhi',
    imageKey: 'sushi-world',
    featuredNote: 'Seasoned Koshihikari rice & sashimi-grade rolls',
  },
  {
    id: 'spice-route',
    name: 'Spice Route',
    cuisines: 'Indian, Curry',
    category: 'Indian',
    rating: 4.5,
    deliveryTime: '25–35 min',
    priceForTwo: 600,
    location: 'Sohna Road',
    imageKey: 'spice-route',
    featuredNote: 'Stone-ground masalas & clay-oven garlic naan',
  },
  {
    id: 'wok-and-roll',
    name: 'Wok & Roll',
    cuisines: 'Chinese, Dim Sum',
    category: 'Chinese',
    rating: 4.6,
    deliveryTime: '20–30 min',
    priceForTwo: 550,
    location: 'Gurugram',
    imageKey: 'wok-roll',
    featuredNote: 'High-flame Sichuan wok bowls and handmade dumplings',
  },
  {
    id: 'sweet-cravings',
    name: 'Sweet Cravings',
    cuisines: 'Desserts, Bakery',
    category: 'Desserts',
    rating: 4.9,
    deliveryTime: '15–25 min',
    priceForTwo: 400,
    location: 'DLF Phase 4',
    imageKey: 'sweet-cravings',
    featuredNote: 'Belgian dark chocolate tarts and seasonal cheesecakes',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'margherita-classica',
    name: 'Margherita Classica',
    restaurantId: 'pizza-palace',
    restaurantName: 'Pizza Palace',
    category: 'Pizza',
    description: 'San Marzano tomato sauce, fior di latte mozzarella, fresh basil, cold-pressed olive oil.',
    price: 349,
    isVeg: true,
    isChefSpecial: true,
    imageKey: 'pizza-palace',
  },
  {
    id: 'smoky-bbq-pepperoni',
    name: 'Truffle Mushroom Flatbread',
    restaurantId: 'pizza-palace',
    restaurantName: 'Pizza Palace',
    category: 'Pizza',
    description: 'Roasted cremini mushrooms, caramelized onions, aged parmesan, and wild thyme.',
    price: 389,
    isVeg: true,
    isChefSpecial: false,
    imageKey: 'pizza-palace',
  },
  {
    id: 'double-smash-burger',
    name: 'Classic Double Smash Burger',
    restaurantId: 'burger-hub',
    restaurantName: 'Burger Hub',
    category: 'Burgers',
    description: 'Seared double patty, aged cheddar, house pickles, smoky chipotle mayo on brioche.',
    price: 279,
    isVeg: false,
    isChefSpecial: true,
    imageKey: 'burger-hub',
  },
  {
    id: 'crispy-paneer-burger',
    name: 'Crispy Spiced Paneer Burger',
    restaurantId: 'burger-hub',
    restaurantName: 'Burger Hub',
    category: 'Burgers',
    description: 'Herb-crusted cottage cheese fillet, crunchy slaw, and mint-jalapeno dressing.',
    price: 239,
    isVeg: true,
    isChefSpecial: false,
    imageKey: 'burger-hub',
  },
  {
    id: 'salmon-avocado-maki',
    name: 'Salmon & Avocado Dragon Roll',
    restaurantId: 'sushi-world',
    restaurantName: 'Sushi World',
    category: 'Sushi',
    description: 'Eight-piece maki roll with silky avocado, toasted sesame, pickled ginger, and soy glaze.',
    price: 495,
    isVeg: false,
    isChefSpecial: true,
    imageKey: 'sushi-world',
  },
  {
    id: 'paneer-tikka-masala',
    name: 'Chargrilled Paneer Tikka Bowl',
    restaurantId: 'spice-route',
    restaurantName: 'Spice Route',
    category: 'Indian',
    description: 'Smoky tandoori paneer simmered in velvety spiced tomato gravy with buttered jeera rice.',
    price: 299,
    isVeg: true,
    isChefSpecial: true,
    imageKey: 'spice-route',
  },
  {
    id: 'hakka-chili-noodles',
    name: 'Sichuan Chili Garlic Noodles',
    restaurantId: 'wok-and-roll',
    restaurantName: 'Wok & Roll',
    category: 'Chinese',
    description: 'Wok-tossed hand-pulled noodles with charred bell peppers, scallions, and roasted chili oil.',
    price: 259,
    isVeg: true,
    isChefSpecial: false,
    imageKey: 'wok-roll',
  },
  {
    id: 'belgian-lava-tart',
    name: 'Warm Belgian Chocolate Tart',
    restaurantId: 'sweet-cravings',
    restaurantName: 'Sweet Cravings',
    category: 'Desserts',
    description: 'Crisp cocoa pastry shell filled with 70% dark chocolate ganache and flaky sea salt.',
    price: 219,
    isVeg: true,
    isChefSpecial: true,
    imageKey: 'sweet-cravings',
  },
];

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: 'welcome-30',
    code: 'WELCOME30',
    title: 'Get 30% OFF on your first order!',
    subtitle: 'Valid on orders above ₹250 across all featured kitchens.',
    discountPercent: 30,
    minOrder: 250,
  },
  {
    id: 'free-delivery',
    code: 'FREEDEL',
    title: 'Free delivery on orders above ₹499',
    subtitle: 'Automatically unlocked on qualifying orders—no extra steps.',
    discountPercent: 0,
    minOrder: 499,
    freeDelivery: true,
  },
  {
    id: 'friday-bogo',
    code: 'FRIDAY15',
    title: '15% OFF on Burgers & Combos every Friday',
    subtitle: 'Apply at checkout for instant savings on Burger Hub favorites.',
    discountPercent: 15,
    minOrder: 200,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah M.',
    role: 'Regular Customer · Gurugram',
    rating: 5,
    quote:
      'Foodie makes ordering food so easy and quick! The delivery is always on time and the food arrives piping hot.',
    initials: 'SM',
  },
  {
    id: 't2',
    name: 'James L.',
    role: 'Weekend Foodie · South Delhi',
    rating: 5,
    quote:
      'Great selection of local restaurants and genuinely useful promo offers. Highly recommend to all food lovers!',
    initials: 'JL',
  },
  {
    id: 't3',
    name: 'Priya S.',
    role: 'Student · K.R. Mangalam University',
    rating: 5,
    quote:
      'The interface is super user-friendly, category filtering is instant, and customer support is fantastic. Love Foodie!',
    initials: 'PS',
  },
];

export function filterRestaurants(
  restaurants: Restaurant[],
  category: FoodCategory,
  searchQuery: string
): Restaurant[] {
  const q = searchQuery.trim().toLowerCase();
  return restaurants.filter((r) => {
    const matchesCategory = category === 'All' || r.category === category;
    const matchesQuery =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.cuisines.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export function filterMenuItems(
  items: MenuItem[],
  options: {
    category: FoodCategory;
    searchQuery: string;
    vegOnly: boolean;
    under300Only: boolean;
    chefSpecialOnly: boolean;
  }
): MenuItem[] {
  const q = options.searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    if (options.category !== 'All' && item.category !== options.category) return false;
    if (options.vegOnly && !item.isVeg) return false;
    if (options.under300Only && item.price >= 300) return false;
    if (options.chefSpecialOnly && !item.isChefSpecial) return false;
    if (
      q &&
      !item.name.toLowerCase().includes(q) &&
      !item.restaurantName.toLowerCase().includes(q) &&
      !item.description.toLowerCase().includes(q) &&
      !item.category.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });
}

export function calculateCartTotals(
  entries: CartEntry[],
  activePromoCode: string | null
): CartTotals {
  const itemCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      deliveryFee: 0,
      total: 0,
      freeDeliveryQualified: false,
    };
  }

  const promo = PROMO_OFFERS.find(
    (offer) =>
      activePromoCode &&
      offer.code.toUpperCase() === activePromoCode.trim().toUpperCase()
  );

  let discount = 0;
  if (promo && promo.discountPercent > 0 && subtotal >= promo.minOrder) {
    discount = Math.round((subtotal * promo.discountPercent) / 100);
  }

  const freeDeliveryQualified =
    subtotal >= 499 || Boolean(promo?.freeDelivery && subtotal >= promo.minOrder);
  const deliveryFee = freeDeliveryQualified ? 0 : 39;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  return {
    itemCount,
    subtotal,
    discount,
    deliveryFee,
    total,
    freeDeliveryQualified,
  };
}
