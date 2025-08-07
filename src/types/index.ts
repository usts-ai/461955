export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'café' | 'pâtisserie' | 'boisson';
}

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  avatar: string;
  rating: number;
}

export interface MenuItem {
  id: number;
  title: string;
  href: string;
}
