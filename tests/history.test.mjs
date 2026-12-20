import assert from 'node:assert/strict';
import test from 'node:test';
import { basket, cutoff, friday, memoryStorage } from './fixtures.mjs';
import { checkAvailability, visitTime } from '../src/domain/availability.ts';
import { cancel, emptyHistory, reserve } from '../src/domain/bookings.ts';
import { createStore } from '../src/domain/storage.ts';
import { total } from '../src/domain/orders.ts';

const withFood = history => reserve(history, friday, basket, cutoff);
async function start(storage) {
  const store = createStore(storage);
  await store.load();
  return store;
}

test('L1/L2 • empty local store, two visits newest first, simulated restart', async () => {
  const storage = memoryStorage();
  const store = await start(storage);
  assert.deepEqual(store.getSnapshot().history, emptyHistory());
  assert.equal((await store.save(withFood)).booking.id, 'SRK-0001');
  await store.save(history => reserve(history, friday, {}, cutoff));
  const reloaded = await start(storage);
  const { bookings, tickets } = reloaded.getSnapshot().history;
  assert.deepEqual(bookings.map(b => b.id), ['SRK-0002', 'SRK-0001']);
  assert.deepEqual(bookings.map(b => b.table.number), [3, 2]);
  assert.equal(bookings[0].preOrder, undefined);
  assert.equal(total(bookings[1].preOrder), 75000);
  assert.equal(tickets[0].reference, bookings[1].id);
  assert.equal(reloaded.getSnapshot().state, 'ready');
});

test('L2 • invalid and inconsistent snapshots block writes without overwriting data', async () => {
  const valid = withFood(emptyHistory()).history;
  const mutate = fn => {
    const copy = structuredClone(valid);
    fn(copy);
    return JSON.stringify(copy);
  };
  const bad = [
    'not JSON', 'null', '{}', '{"version":2,"bookings":[],"tickets":[]}',
    mutate(h => h.bookings[0] = null), mutate(h => h.bookings[0].date = '2026-02-30'),
    mutate(h => h.bookings[0].table.seats = 99), mutate(h => h.bookings[0].preOrder.items[0].quantity = 0),
    mutate(h => h.tickets = []), mutate(h => h.bookings[0].id = 'SRK-0002'),
  ];
  for (const text of bad) {
    const storage = memoryStorage(text);
    const store = await start(storage);
    assert.equal(store.getSnapshot().state, 'error');
    assert.equal((await store.save(withFood)).kind, 'invalid');
    assert.equal(storage.writes, 0);
    assert.equal(storage.value, text);
  }
});

test('L2 • loading and read failure block booking until retry succeeds', async () => {
  const storage = memoryStorage();
  const read = storage.getItem;
  storage.getItem = async () => { throw new Error('read failed'); };
  const store = createStore(storage);
  assert.equal((await store.save(withFood)).kind, 'invalid');
  await store.load();
  assert.equal(store.getSnapshot().state, 'error');
  assert.equal((await store.save(withFood)).kind, 'invalid');
  storage.getItem = read;
  await store.load();
  assert.equal((await store.save(withFood)).kind, 'saved');
});

test('L3 • cancellation withdraws a single ticket, frees the seat and keeps the receipt', async () => {
  const storage = memoryStorage();
  const store = await start(storage);
  const first = await store.save(withFood);
  await store.save(withFood);
  await store.save(history => cancel(history, first.booking.id, cutoff));
  const after = await start(storage);
  const { history } = after.getSnapshot();
  assert.equal(history.bookings[1].status, 'cancelled');
  assert.equal(total(history.bookings[1].preOrder), 75000);
  assert.deepEqual(history.tickets.map(t => t.reference), ['SRK-0002']);
  assert.equal(checkAvailability(friday, history.bookings, cutoff).table.number, 2);
  assert.equal(cancel(history, first.booking.id, cutoff).kind, 'invalid');
  assert.equal((await after.save(withFood)).booking.id, 'SRK-0003');
});

test('L3 • past visits, unknown references and failed cancellation writes keep the booking', async () => {
  const storage = memoryStorage();
  const store = await start(storage);
  const { history, booking } = await store.save(withFood);
  assert.equal(cancel(history, booking.id, visitTime(booking)).kind, 'invalid');
  assert.equal(cancel(history, 'SRK-1000', cutoff).kind, 'invalid');
  storage.setItem = async () => { throw new Error('write failed'); };
  assert.equal((await store.save(h => cancel(h, booking.id, cutoff))).kind, 'invalid');
  assert.equal(store.getSnapshot().history, history);
  assert.equal(history.tickets.length, 1);
});

test('L2 • another fully valid record at the same table and time is a corrupt snapshot', async () => {
  const { history, booking } = reserve(emptyHistory(), friday, {}, cutoff);
  history.bookings.unshift({ ...booking, id: 'SRK-0002' });
  const storage = memoryStorage(JSON.stringify(history));
  const store = await start(storage);
  assert.equal(store.getSnapshot().state, 'error');
  assert.equal(storage.writes, 0);
});
