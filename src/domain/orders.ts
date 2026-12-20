import { findDish, menu, priceFor, type MenuItem } from './menu.ts';
import { visitTime, type Slot } from './availability.ts';

export type Quantities = Record<string, number>;
export type OrderItem = { item: MenuItem; quantity: number };
export type PreOrder = { items: OrderItem[] };
export const maxQuantity = 20;

export function initialQuantities(id?: string): Quantities {
  const dish = findDish(id);
  return dish ? { [dish.id]: 1 } : {};
}

export function makeOrder(quantities: Quantities): PreOrder | undefined {
  for (const [id, count] of Object.entries(quantities)) {
    if (!findDish(id) || !Number.isInteger(count) || count < 0 || count > maxQuantity) {
      throw new Error('Invalid dish or quantity');
    }
  }
  const items = menu.filter(item => quantities[item.id] > 0)
    .map(item => ({ item, quantity: quantities[item.id] }));
  return items.length ? { items } : undefined;
}

export function subtotal(line: OrderItem) {
  return priceFor(line.item, line.quantity);
}

export function total(order: PreOrder) {
  return order.items.reduce((sum, line) => sum + subtotal(line), 0);
}

export function canPreOrder(slot: Slot, now: number) {
  return visitTime(slot) - now >= 120 * 60_000;
}

export function startTime(order: PreOrder, slot: Slot) {
  const longest = Math.max(...order.items.map(line => line.item.prepMinutes));
  const start = visitTime(slot) - longest * 60_000;
  // The earliest sitting is at 11:00 and all dishes take at most an hour.
  return new Date(start + 5 * 3_600_000).toISOString().slice(11, 16);
}
