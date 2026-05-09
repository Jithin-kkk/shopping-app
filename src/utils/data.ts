import type { Category, Product, Testimonial } from '../types';

export const categories: Category[] = [
  { id: 'c1', title: 'Smart Devices', subtitle: 'Tech essentials', icon: 'Smartphone' },
  { id: 'c2', title: 'Home & Living', subtitle: 'Premium decor', icon: 'Home' },
  { id: 'c3', title: 'Fitness', subtitle: 'Move with style', icon: 'Activity' },
  { id: 'c4', title: 'Beauty', subtitle: 'Glow essentials', icon: 'Sparkles' }
];

export const trendingProducts: Product[] = [
  {
    id: 'p1',
    title: 'Aurora Smartwatch',
    category: 'Wearables',
    price: 18999,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
    description: 'Luxury fitness tracker with advanced wellness tools.',
    badge: 'Bestseller',
    discount: 15
  },
  {
    id: 'p2',
    title: 'Velvet Luxe Headphones',
    category: 'Audio',
    price: 13999,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=700&q=80',
    description: 'Immersive sound with noise cancellation and leather comfort.',
    discount: 10
  },
  {
    id: 'p3',
    title: 'Canvas Voyager Backpack',
    category: 'Travel',
    price: 9999,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80',
    description: 'Minimalist travel backpack with smart compartments.',
    badge: 'Trending'
  }
];

export const vaultProducts: Product[] = [
  ...trendingProducts,
  {
    id: 'p4',
    title: 'Glacial Air Purifier',
    category: 'Home',
    price: 16499,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=700&q=80',
    description: 'Whisper-quiet purifier with smart climate sync.',
    discount: 20
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Maya T.',
    role: 'Brand Founder',
    message: 'The design feels polished and the UX is intuitive. This store immediately feels premium.'
  },
  {
    id: 't2',
    name: 'Arjun P.',
    role: 'Product Manager',
    message: 'The animations and product details flow create a luxury shopping experience.'
  },
  {
    id: 't3',
    name: 'Leena S.',
    role: 'Shopper',
    message: 'I love the curated storefront and the fast checkout progression.'
  }
];
