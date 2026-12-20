import assert from 'node:assert/strict';
import test from 'node:test';
import { basket, cutoff, friday, memoryStorage } from './fixtures.mjs';
import { checkAvailability } from '../src/domain/availability.ts';
import { confirm, emptyHistory, reserve } from '../src/domain/bookings.ts';
import { canPreOrder, initialQuantities, makeOrder, startTime, subtotal, total } from '../src/domain/orders.ts';
import { createStore } from '../src/domain/storage.ts';

test('M3 • details seed one portion, independent bookings start empty', () => {
  assert.deepEqual(initialQuantities('plov'), { plov: 1 });
  assert.deepEqual(initialQuantities(), {});
  assert.deepEqual(initialQuantities('missing'), {});
});

test('P1 • adjust portions and remove zero lines before creating a booking', () => {
  const order = makeOrder(basket);
  assert.deepEqual(order.items.map(subtotal), [45000, 30000]);
  assert.equal(total(order), 75000);
  assert.equal(total(makeOrder({ ...basket, achichuk: 1 })), 60000);
  assert.equal(total(makeOrder({ ...basket, plov: 0 })), 30000);
  assert.equal(makeOrder({ achichuk: 0 }), undefined);
  assert.equal(total(makeOrder({ tea: 20 })), 180000);
  for (const counts of [{ tea: -1 }, { tea: 21 }, { plov: 0.1 }, { unknown: 1 }, { tea: NaN }]) {
    assert.equal(reserve(emptyHistory(), friday, counts, cutoff).kind, 'invalid');
  }
});

test('P2 • accept exactly two hours, reject one second late, still allow a table alone', () => {
  assert.equal(canPreOrder(friday, cutoff), true);
  assert.equal(canPreOrder(friday, cutoff + 1000), false);
  assert.equal(reserve(emptyHistory(), friday, basket, cutoff + 1000).kind, 'invalid');
  const alone = reserve(emptyHistory(), friday, {}, cutoff + 1000);
  assert.equal(alone.kind, 'saved');
  assert.equal(alone.booking.preOrder, undefined);
  assert.deepEqual(alone.history.tickets, []);
  assert.equal(reserve(emptyHistory(), friday, {}, cutoff + 7200000).kind, 'invalid');
});

test('P3 • a Friday for four, one plov and two salads, kitchen starts the longest dish at 18:00', () => {
  const history = emptyHistory();
  const quote = checkAvailability(friday, history.bookings, cutoff);
  assert.equal(quote.kind, 'available');
  assert.equal(history.bookings.length, 0);
  const result = reserve(history, friday, basket, cutoff);
  assert.equal(result.kind, 'saved');
  assert.equal(result.booking.table.number, 2);
  assert.equal(result.booking.id, 'SRK-0001');
  assert.equal(result.booking.status, 'confirmed');
  assert.throws(() => confirm(result.booking));
  assert.equal(total(result.booking.preOrder), 75000);
  assert.equal(startTime(makeOrder({ achichuk: 2 }), friday), '18:50');
  assert.deepEqual(result.history.tickets, [{
    reference: 'SRK-0001', table: 2, date: friday.date, time: friday.time, start: '18:00',
    dishes: [{ name: 'Tashkent plov', quantity: 1 }, { name: 'Achichuk', quantity: 2 }],
  }]);
  assert.equal(history.bookings.length, 0);
});

test('P3 • recheck stale quote and refuse to overbook, without creating a ticket', async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  await store.load();
  const eight = { ...friday, guests: 8 };
  assert.equal(checkAvailability(eight, [], cutoff).kind, 'available');
  const book = () => store.save(current => reserve(current, eight, basket, cutoff));
  assert.equal((await book()).kind, 'saved');
  const retry = await book();
  assert.equal(retry.kind, 'full');
  assert.equal(retry.alternative.time, '21:00');
  assert.equal(storage.writes, 1);
  assert.equal(store.getSnapshot().history.tickets.length, 1);
});

test('P3 • pending writes hide confirmation and block concurrent submission', async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  await store.load();
  const book = () => store.save(h => reserve(h, friday, basket, cutoff));
  const first = book();
  const second = book();
  assert.equal(store.getSnapshot().saving, true);
  assert.equal(store.getSnapshot().history.bookings.length, 0);
  assert.equal((await first).kind, 'saved');
  assert.equal((await second).kind, 'invalid');
  assert.equal(storage.writes, 1);
  assert.equal(store.getSnapshot().saving, false);
});

test('P3 • failed persistence publishes neither ticket nor booking, then permits retry', async () => {
  const storage = memoryStorage();
  const write = storage.setItem;
  storage.setItem = async () => { throw new Error('out of space'); };
  const store = createStore(storage);
  await store.load();
  const book = () => store.save(h => reserve(h, friday, basket, cutoff));
  assert.equal((await book()).kind, 'invalid');
  assert.deepEqual(store.getSnapshot().history, emptyHistory());
  storage.setItem = write;
  assert.equal((await book()).booking.id, 'SRK-0001');
});
