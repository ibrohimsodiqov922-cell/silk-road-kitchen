export type MenuItem = {
  id: string;
  name: string;
  category: string;
  priceUZS: number;
  prepMinutes: number;
  description: string;
};

export const menu: MenuItem[] = [
  {
    id: 'plov', name: 'Tashkent plov', category: 'Main dishes', priceUZS: 45000, prepMinutes: 60,
    description: 'Rice cooked in a kazan with lamb, yellow carrots, chickpeas, cumin and a whole head of garlic.',
  },
  {
    id: 'manti', name: 'Manti', category: 'Main dishes', priceUZS: 38000, prepMinutes: 45,
    description: 'Hand-folded dumplings filled with minced lamb and onions, steamed and served with yogurt.',
  },
  {
    id: 'achichuk', name: 'Achichuk', category: 'Salads', priceUZS: 15000, prepMinutes: 10,
    description: 'A crisp salad of thinly sliced tomatoes, red onion, basil and a little green chilli.',
  },
  {
    id: 'spring', name: 'Spring salad', category: 'Salads', priceUZS: 22000, prepMinutes: 15,
    description: 'Cucumber, tomato, sweet onion and fresh herbs with a light lemon dressing.',
  },
  {
    id: 'samsa', name: 'Samsa', category: 'From the oven', priceUZS: 16000, prepMinutes: 35,
    description: 'Three small flaky pastries with beef, onions, black pepper and toasted sesame seeds.',
  },
  {
    id: 'tea', name: 'Green tea', category: 'Drinks', priceUZS: 9000, prepMinutes: 5,
    description: 'A pot of loose-leaf green tea with fresh mint to share at the table.',
  },
];

export const categories = [...new Set(menu.map(item => item.category))];

export function findDish(id?: string) {
  return menu.find(item => item.id === id);
}

export function priceFor(item: MenuItem, quantity: number) {
  return item.priceUZS * quantity;
}

export function money(amount: number) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
}
