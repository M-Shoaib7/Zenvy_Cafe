export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  badges: Badge[];
  cuisineEmoji: string;
  isAvailable: boolean;
}

export type MenuCategory =
  | 'coffee'
  | 'cold-drinks'
  | 'pakistani'
  | 'chinese'
  | 'italian'
  | 'turkish'
  | 'desserts';

export type Badge = 'halal' | 'spicy' | 'chefs-special' | 'vegetarian' | 'new';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  tableNumber?: string;
  deliveryAddress?: string;
  specialInstructions?: string;
  promoCode?: string;
}

export interface Booking {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: 'indoor' | 'outdoor' | 'private' | 'bar';
  occasion: 'none' | 'birthday' | 'anniversary' | 'business' | 'date-night' | 'family';
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  tableNumber?: string;
  deliveryAddress?: string;
  specialInstructions?: string;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered';
  createdAt: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  review: string;
  cuisine: string;
  date: string;
}
