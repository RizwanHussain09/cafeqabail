export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Starters' | 'BBQ' | 'Drinks' | 'Desserts' | 'Specials';
  image?: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  source: 'Google' | 'Facebook';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
