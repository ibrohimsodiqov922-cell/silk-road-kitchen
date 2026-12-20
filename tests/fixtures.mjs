export const friday = {
  date: '2026-12-25', time: '19:00', guests: 4,
  customer: { name: 'Ali', phone: '+998 90 123 45 67' },
};
export const cutoff = Date.parse('2026-12-25T17:00:00+05:00');
export const basket = { plov: 1, achichuk: 2 };

export function memoryStorage(value = null) {
  return {
    value,
    writes: 0,
    async getItem() { return this.value; },
    async setItem(_key, text) { this.value = text; this.writes++; },
  };
}
