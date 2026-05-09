export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  badge?: string;
  discount?: number;
};

export type CartItem = Product & {
  quantity: number;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  avatar?: string;
};

export type AuthState = {
  user: UserProfile | null;
  token: string | null;
  status: 'unauthenticated' | 'authenticated';
};

export type Category = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  message: string;
};
