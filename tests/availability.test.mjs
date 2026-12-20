import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkAvailability, dates, dateLabel, findFreeTable, initialRequest, tables, validate, visitTime,
} from '../src/domain/availability.ts';

const now = Date.parse('2026-12-20T14:00:00+05:00');
const guest = { name: 'Ali', phone: '+998 90 123 45 67' };
const friday = { date: '2026-12-25', time: '19:00', guests: 4, customer: guest };
const check = (patch, records = []) => checkAvailability({ ...friday, ...patch }, records, now);

test('B1 • Tashkent boundary, 14 dates across the year, closing time', () => {
  const before = Date.parse('2026-12-31T18:59:59Z');
  assert.equal(dates(before)[0], '2026-12-31');
  assert.equal(dates(before + 1000)[0], '2027-01-01');
  assert.equal(dates(before).length, 14);
  assert.equal(dates(before).at(-1), '2027-01-13');
  assert.equal(dateLabel(friday.date), 'Fri 25 Dec');
  assert.equal(visitTime(friday), Date.parse('2026-12-25T14:00:00Z'));
  assert.equal(initialRequest(before).date, '2027-01-01');
  assert.equal(initialRequest(before).time, '11:00');
  assert.equal(initialRequest(now).time, '15:00');
});

test('B1 • reject malformed customer, time, date, non-integer and oversized groups', () => {
  for (const customer of [
    { ...guest, name: '  ' }, { ...guest, name: 'x'.repeat(61) },
    ...['+998', '1234567890123456', '1234+5678', 'abcd12345678'].map(phone => ({ ...guest, phone })),
  ]) assert.equal(check({ customer }).kind, 'invalid');
  for (const guests of [0, -1, 9, 1.5, NaN]) assert.equal(check({ guests }).kind, 'invalid');
  for (const date of ['2026-12-19', '2026-12-32', '2027-01-03', 'Friday']) {
    assert.equal(check({ date }).kind, 'invalid');
  }
  assert.equal(check({ time: '23:00' }).kind, 'invalid');
  assert.equal(check({ date: '2026-12-20', time: '13:00' }).kind, 'invalid');
  assert.ok(validate(friday, visitTime(friday)));
  assert.equal(validate(friday, visitTime(friday) - 1), null);
});

test('B2 • smallest suitable table, exact slot conflict, cancelled bookings release seats', () => {
  for (let guests = 1; guests <= 8; guests++) {
    assert.equal(check({ guests }).table.number, Math.ceil(guests / 2));
  }
  const filled = tables.slice(1).map(table => ({ ...friday, status: 'confirmed', table }));
  assert.equal(check({}, filled).kind, 'full');
  assert.equal(check({ time: '21:00' }, filled).table.number, 2);
  assert.equal(check({ date: '2026-12-24' }, filled).table.number, 2);
  assert.equal(findFreeTable(friday, filled.slice(0, 1)).number, 3);
  filled[0].status = 'cancelled';
  assert.equal(check({}, filled).table.number, 2);
});

test('B3 • full Saturday suggests 21:00, then next day if busy, without writing history', () => {
  const saturday = { ...friday, date: '2026-12-26' };
  const alternative = { date: saturday.date, time: '21:00', guests: 4 };
  const records = [];
  assert.deepEqual(check(saturday, records), { kind: 'full', alternative });
  assert.equal(records.length, 0);
  const busy = tables.map(table => ({ ...alternative, status: 'confirmed', table }));
  assert.deepEqual(check(saturday, busy).alternative, { date: '2026-12-27', time: '11:00', guests: 4 });
});

test('B3 • full final slot has no later suggestion', () => {
  const last = { ...friday, date: dates(now).at(-1), time: '21:00' };
  const busy = tables.map(table => ({ ...last, status: 'confirmed', table }));
  assert.deepEqual(check(last, busy), { kind: 'full', alternative: undefined });
});

test('B2/B3 • the first sitting on each future date can fill and release a table independently', () => {
  const occupied = [];
  const time = '11:00';
  for (const date of dates(now).slice(1)) {
    const slot = { date, time, guests: 1 };
    for (const table of tables) {
      assert.equal(findFreeTable(slot, occupied).number, table.number);
      occupied.push({ ...slot, table, status: 'confirmed' });
    }
    assert.equal(findFreeTable(slot, occupied), undefined);
    assert.equal(check(slot, occupied).alternative.time, '13:00');
    occupied.at(-1).status = 'cancelled';
    assert.equal(findFreeTable(slot, occupied).number, 4);
  }
});
