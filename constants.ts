import { MenuItem, Testimonial } from './types';

export const CAFE_DETAILS = {
  name: "Cafe Qabail",
  tagline: "Best BBQ & Café Experience in Gulistan‑e‑Johar",
  address: "Main University Rd, Block 1/A, Gulistan‑e‑Johar, Karachi",
  phone: "+92 306 0044999",
  whatsapp: "#",
  hours: "6 PM – 2 AM (Daily)",
  facebook: "#", 
  email: "info@cafeqabail.com",
  mapUrl: "https://maps.google.com/maps?q=Cafe+Qabail+Gulistan-e-Johar+Karachi&t=&z=15&ie=UTF8&iwloc=&output=embed"
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Chapli Kabab',
    description: 'Traditional Peshawari style minced beef patties fried to perfection with aromatic spices.',
    price: 'Rs. 450',
    category: 'Starters',
    popular: true,
    image: 'https://images.unsplash.com/photo-1709299416568-d06429671545?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Chicken Corn Soup',
    description: 'Classic comfort soup with shredded chicken and sweet corn.',
    price: 'Rs. 300',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Mutton Shinwari Karahi',
    description: 'Our signature dish. Tender mutton cooked with tomatoes, green chilies, and black pepper in pure fat.',
    price: 'Rs. 2200',
    category: 'BBQ',
    popular: true,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Chicken Malai Boti',
    description: 'Boneless chicken cubes marinated in fresh cream and mild spices, grilled over charcoal.',
    price: 'Rs. 850',
    category: 'BBQ',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Seekh Kabab Platter',
    description: 'A mix of beef and chicken seekh kababs served with naan and raita.',
    price: 'Rs. 1100',
    category: 'BBQ',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Mint Lemonade',
    description: 'Refreshing blend of fresh mint, lemon juice, and crushed ice.',
    price: 'Rs. 250',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '7',
    name: 'Peshawari Kahwa',
    description: 'Traditional green tea infused with cardamom and cinnamon.',
    price: 'Rs. 150',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '8',
    name: 'Gulab Jamun',
    description: 'Warm milk-solid dumplings dipped in sugar syrup.',
    price: 'Rs. 300',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?q=75&w=800&auto=format&fit=crop'
  },
  {
    id: '9',
    name: 'Ramadan Platter',
    description: 'Includes dates, fruit chat, samosas, and a choice of BBQ main course.',
    price: 'Rs. 1500',
    category: 'Specials',
    popular: true,
    image: 'https://images.unsplash.com/photo-1544025162-d76690b6d012?q=75&w=800&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed K.',
    rating: 5,
    text: "The Shinwari Karahi is hands down the best in Johar. The outdoor seating vibe is amazing for families.",
    source: 'Google'
  },
  {
    id: '2',
    name: 'Sarah M.',
    rating: 4,
    text: "Loved the privacy of the separate family cabins. Service was a bit slow but the food was worth the wait.",
    source: 'Facebook'
  },
  {
    id: '3',
    name: 'Bilal R.',
    rating: 5,
    text: "Great place for late night cravings. Their Chapli Kabab is a must-try!",
    source: 'Google'
  }
];