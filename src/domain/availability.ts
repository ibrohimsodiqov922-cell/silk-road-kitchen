export type Customer = { name: string; phone: string };
export type Table = { number: number; seats: number };
export type Slot = { date: string; time: string; guests: number };
export type Request = Slot & { customer: Customer };
export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type Reservation = Slot & { table: Table; status: BookingStatus };

export const tables: Table[] = [
  { number: 1, seats: 2 }, { number: 2, seats: 4 },
  { number: 3, seats: 6 }, { number: 4, seats: 8 },
];
export const times = ['11:00', '13:00', '15:00', '17:00', '19:00', '21:00'];
const day = 86_400_000;
const offset = 5 * 60 * 60 * 1000;
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Read the shifted clock in UTC so a device outside Tashkent sees the same slots.
export function dates(now: number) {
  return Array.from({ length: 14 }, (_, i) =>
    new Date(now + offset + day * i).toISOString().slice(0, 10));
}

export function dateLabel(date: string) {
  const d = new Date(date + 'T00:00:00Z');
  return weekdays[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + months[d.getUTCMonth()];
}

export function localTime(timestamp: number) {
  return new Date(timestamp + offset).toISOString().slice(11, 16);
}

export function visitTime(slot: Pick<Slot, 'date' | 'time'>) {
  return Date.parse(slot.date + 'T' + slot.time + ':00+05:00');
}

export function initialRequest(now: number): Request {
  const [today, tomorrow] = dates(now);
  const time = times.find(time => visitTime({ date: today, time }) > now);
  return {
    date: time ? today : tomorrow, time: time ?? times[0], guests: 2,
    customer: { name: '', phone: '' },
  };
}

export function isValid(customer: Customer) {
  const name = customer.name.trim();
  const phone = customer.phone.replace(/[\s().-]/g, '');
  return name.length >= 2 && name.length <= 60 && /^\+?\d{7,15}$/.test(phone);
}

export function validate(request: Request, now: number) {
  if (!dates(now).includes(request.date) || !times.includes(request.time) || visitTime(request) <= now) {
    return 'Choose a future time within the next 14 days.';
  }
  if (!Number.isInteger(request.guests) || request.guests < 1 || request.guests > 8) {
    return 'Choose between 1 and 8 guests.';
  }
  if (!isValid(request.customer)) {
    return 'Enter a name (2–60 characters) and a phone number with 7–15 digits.';
  }
  return null;
}

export function fits(table: Table, guests: number) {
  return table.seats >= guests;
}

export function isFree(table: Table, slot: Slot, reservations: Reservation[]) {
  // Mock walk-in demand. No fake bookings are added to the guest's history.
  const saturday = new Date(slot.date + 'T00:00:00Z').getUTCDay() === 6;
  if (saturday && slot.time === '19:00') return false;
  return !reservations.some(b => b.status !== 'cancelled' && b.table.number === table.number
    && b.date === slot.date && b.time === slot.time);
}

export function findFreeTable(slot: Slot, reservations: Reservation[]) {
  return tables.find(table => fits(table, slot.guests) && isFree(table, slot, reservations));
}

export function nextFreeSlot(slot: Slot, reservations: Reservation[], now: number): Slot | undefined {
  for (const date of dates(now)) {
    for (const time of times) {
      const next = { date, time, guests: slot.guests };
      if (visitTime(next) > visitTime(slot) && findFreeTable(next, reservations)) return next;
    }
  }
}

export type Availability =
  | { kind: 'invalid'; message: string }
  | { kind: 'full'; alternative?: Slot }
  | { kind: 'available'; table: Table };

export function checkAvailability(request: Request, reservations: Reservation[], now: number): Availability {
  const message = validate(request, now);
  if (message) return { kind: 'invalid', message };
  const table = findFreeTable(request, reservations);
  if (!table) return { kind: 'full', alternative: nextFreeSlot(request, reservations, now) };
  return { kind: 'available', table };
}
