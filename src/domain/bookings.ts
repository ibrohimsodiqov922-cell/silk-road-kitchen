import { checkAvailability, visitTime, type Request, type Reservation, type Slot } from './availability.ts';
import { canPreOrder, makeOrder, startTime, type PreOrder, type Quantities } from './orders.ts';

export type Booking = Request & Reservation & { id: string; preOrder?: PreOrder };
export type KitchenTicket = {
  reference: string;
  table: number;
  date: string;
  time: string;
  start: string;
  dishes: { name: string; quantity: number }[];
};

export type History = { version: 1; bookings: Booking[]; tickets: KitchenTicket[] };
export function emptyHistory(): History {
  return { version: 1, bookings: [], tickets: [] };
}

export function confirm(booking: Booking): Booking {
  if (booking.status !== 'requested') throw new Error('Expected a new request');
  return { ...booking, status: 'confirmed' };
}

export function kitchenTicket(booking: Booking): KitchenTicket | undefined {
  if (!booking.preOrder || booking.status !== 'confirmed') return undefined;
  return {
    reference: booking.id, table: booking.table.number, date: booking.date, time: booking.time,
    start: startTime(booking.preOrder, booking),
    dishes: booking.preOrder.items.map(line => ({ name: line.item.name, quantity: line.quantity })),
  };
}

export type Result =
  | { kind: 'invalid'; message: string }
  | { kind: 'full'; alternative?: Slot }
  | { kind: 'saved'; booking: Booking; history: History };

// Prepare the booking and the local kitchen queue as one change. The caller
// must persist the whole snapshot before handing out the reference.
export function reserve(history: History, request: Request, quantities: Quantities, now: number): Result {
  const quote = checkAvailability(request, history.bookings, now);
  if (quote.kind !== 'available') return quote;

  let preOrder: PreOrder | undefined;
  try {
    preOrder = makeOrder(quantities);
  } catch {
    return { kind: 'invalid', message: 'Check the dishes and quantities.' };
  }
  if (preOrder && !canPreOrder(request, now)) {
    return { kind: 'invalid', message: 'Pre-orders need two hours. Choose a later time or remove the food.' };
  }

  // Records are never deleted, even when a guest cancels.
  const id = 'SRK-' + String(history.bookings.length + 1).padStart(4, '0');
  const booking = confirm({
    ...request, id, table: quote.table, status: 'requested', preOrder,
    customer: { name: request.customer.name.trim(), phone: request.customer.phone.trim() },
  });
  const ticket = kitchenTicket(booking);
  return {
    kind: 'saved', booking,
    history: {
      version: 1, bookings: [booking, ...history.bookings],
      tickets: ticket ? [ticket, ...history.tickets] : history.tickets,
    },
  };
}

export function canCancel(booking: Booking, now: number) {
  return booking.status === 'confirmed' && visitTime(booking) > now;
}

export function cancel(history: History, id: string, now: number): Result {
  const current = history.bookings.find(record => record.id === id);
  if (!current || !canCancel(current, now)) {
    return { kind: 'invalid', message: 'Only upcoming confirmed visits can be cancelled.' };
  }
  const booking: Booking = { ...current, status: 'cancelled' };
  return {
    kind: 'saved', booking,
    history: {
      version: 1,
      bookings: history.bookings.map(record => record.id === id ? booking : record),
      tickets: history.tickets.filter(ticket => ticket.reference !== id),
    },
  };
}
