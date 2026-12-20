import { isValid, tables, times } from './availability.ts';
import { emptyHistory, kitchenTicket, type Booking, type History } from './bookings.ts';
import { maxQuantity, type OrderItem } from './orders.ts';

function validLine({ item, quantity }: OrderItem) {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= maxQuantity
    && typeof item.id === 'string' && item.id.length > 0
    && typeof item.name === 'string' && item.name.length > 0
    && typeof item.category === 'string' && typeof item.description === 'string'
    && Number.isSafeInteger(item.priceUZS) && item.priceUZS > 0
    && Number.isInteger(item.prepMinutes) && item.prepMinutes > 0 && item.prepMinutes <= 120;
}

function validBooking(record: Booking, number: number) {
  const { customer, table, date, guests, preOrder } = record;
  if (record.id !== 'SRK-' + String(number).padStart(4, '0')) return false;
  if (record.status !== 'confirmed' && record.status !== 'cancelled') return false;
  if (typeof customer.name !== 'string' || typeof customer.phone !== 'string' || !isValid(customer)) return false;
  if (!tables.some(t => t.number === table.number && t.seats === table.seats)) return false;
  if (!Number.isInteger(guests) || guests < 1 || guests > table.seats) return false;
  if (!times.includes(record.time) || typeof date !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(date)) return false;
  if (new Date(date + 'T00:00:00Z').toISOString().slice(0, 10) !== date) return false;
  if (preOrder === undefined) return true;
  const lines = preOrder.items;
  return Array.isArray(lines) && lines.length > 0 && lines.every(validLine)
    && new Set(lines.map(line => line.item.id)).size === lines.length;
}

// The store catches any malformed value and offers retry without overwriting it.
export function decode(raw: string | null): History {
  if (raw === null) return emptyHistory();
  const data: History = JSON.parse(raw);
  if (data?.version !== 1 || !Array.isArray(data.bookings) || !Array.isArray(data.tickets)) {
    throw new Error('Unexpected history format');
  }
  const occupied = new Set<string>();
  for (const [index, booking] of data.bookings.entries()) {
    if (!validBooking(booking, data.bookings.length - index)) throw new Error('Invalid booking');
    if (booking.status === 'confirmed') {
      const key = [booking.date, booking.time, booking.table.number].join('/');
      if (occupied.has(key)) throw new Error('Duplicate reservation');
      occupied.add(key);
    }
  }
  const tickets = data.bookings.map(kitchenTicket).filter(Boolean);
  if (JSON.stringify(tickets) !== JSON.stringify(data.tickets)) throw new Error('Kitchen ticket mismatch');
  return data;
}
