import { Product, Testimonial, MenuItem } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Espresso Signature',
    description: 'Notre espresso signature, intense et parfumé avec des notes de noisette et de chocolat noir',
    price: '3,50 €',
    image: 'https://images.pexels.com/photos/4109907/pexels-photo-4109907.jpeg',
    category: 'café'
  },
  {
    id: 2,
    name: 'Flat White Crémeux',
    description: 'Double shot d\'espresso avec du lait mousseux pour un équilibre parfait',
    price: '4,20 €',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    category: 'café'
  },
  {
    id: 3,
    name: 'Croissant Artisanal',
    description: 'Croissant pur beurre fait maison, feuilleté à la perfection',
    price: '2,80 €',
    image: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg',
    category: 'pâtisserie'
  },
  {
    id: 4,
    name: 'Infusion Bio Fruits Rouges',
    description: 'Infusion de fruits rouges bio et locaux, légèrement sucrée',
    price: '3,90 €',
    image: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg',
    category: 'boisson'
  },
  {
    id: 5,
    name: 'Cheesecake au Citron Vert',
    description: 'Cheesecake onctueux avec une touche acidulée de citron vert',
    price: '5,50 €',
    image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg',
    category: 'pâtisserie'
  },
  {
    id: 6,
    name: 'Cappuccino Noisette',
    description: 'Cappuccino crémeux avec un sirop de noisette fait maison',
    price: '4,80 €',
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg',
    category: 'café'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sophie Martin',
    comment: 'Le meilleur café de la ville, l\'ambiance est chaleureuse et le personnel adorable !',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg',
    rating: 5
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    comment: 'Leurs pâtisseries sont à tomber par terre. Je recommande vivement le cheesecake !',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    rating: 5
  },
  {
    id: 3,
    name: 'Julie Lefèvre',
    comment: 'Un lieu parfait pour travailler ou se détendre. Leur flat white est exceptionnel.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
    rating: 4
  }
];

export const menuItems: MenuItem[] = [
  { id: 1, title: 'Accueil', href: '#hero' },
  { id: 2, title: 'Notre Menu', href: '#menu' },
  { id: 3, title: 'À Propos', href: '#about' },
  { id: 4, title: 'Témoignages', href: '#testimonials' },
  { id: 5, title: 'Contact', href: '#contact' }
];

export const coffeeStats = [
  { id: 1, value: '5+', label: 'Années d\'expérience' },
  { id: 2, value: '10+', label: 'Variétés de café' },
  { id: 3, value: '1000+', label: 'Clients satisfaits par semaine' },
  { id: 4, value: '20+', label: 'Pâtisseries artisanales' }
];

export const aboutContent = {
  title: "Notre Histoire",
  description: "Fondé en 2020, notre coffee shop est né d'une passion pour le café d'exception et les produits artisanaux. Nous sélectionnons nos grains auprès de producteurs respectueux de l'environnement et torréfions sur place pour garantir fraîcheur et qualité. Notre équipe de baristas passionnés vous accueille dans un cadre chaleureux, où chaque tasse est préparée avec soin et expertise. Nous croyons fermement qu'un bon café va au-delà du simple breuvage — c'est une expérience, un moment de pause dans votre journée.",
  image: "https://images.pexels.com/photos/1727123/pexels-photo-1727123.jpeg"
};

export const contactInfo = {
  address: "12 rue des Cafetiers, 75001 Paris",
  phone: "+33 1 23 45 67 89",
  email: "contact@moncoffeeshop.fr",
  hours: "Lun-Ven: 7h30-19h | Sam-Dim: 9h-20h"
};
