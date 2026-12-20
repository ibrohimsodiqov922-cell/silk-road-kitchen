import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { categories, findDish, menu, money, priceFor } from '../src/domain/menu.ts';

test('M1 • categorized menu has unique ids and a real local PNG per dish', () => {
  assert.equal(new Set(menu.map(d => d.id)).size, menu.length);
  assert.ok(categories.length >= 2);
  const art = readFileSync(new URL('../src/art.ts', import.meta.url), 'utf8');
  for (const dish of menu) {
    assert.ok(Number.isSafeInteger(dish.priceUZS) && dish.priceUZS > 0);
    assert.ok(dish.category && dish.name);
    assert.ok(art.includes(dish.id + ": require('../assets/" + dish.id + ".png')"));
    const image = readFileSync(new URL('../assets/' + dish.id + '.png', import.meta.url));
    assert.equal(image.toString('hex', 0, 8), '89504e470d0a1a0a');
  }
});

test('M1 • space-grouped prices and line totals in UZS', () => {
  assert.equal(money(0), '0 UZS');
  assert.equal(money(1234567), '1 234 567 UZS');
  assert.equal(money(findDish('plov').priceUZS), '45 000 UZS');
  assert.equal(money(priceFor(findDish('achichuk'), 2)), '30 000 UZS');
});

test('M2 • details match the chosen id, unknown dish is absent', () => {
  for (const dish of menu) {
    assert.equal(findDish(dish.id), dish);
    assert.ok(dish.description.length && dish.prepMinutes > 0);
  }
  assert.equal(findDish('plov').prepMinutes, 60);
  assert.equal(findDish('other'), undefined);
});
