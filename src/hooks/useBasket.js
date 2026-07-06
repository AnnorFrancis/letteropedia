// Letteropedia quote basket — services user wants a quote on
import { useEffect, useState } from 'react';

const KEY = 'letteropedia-basket';

const read = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
};

const write = (items) => {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { console.warn(e); }
  window.dispatchEvent(new CustomEvent('basket:change', { detail: items }));
};

export const basketApi = {
  get: read,
  add: (service, opts = {}) => {
    const items = read();
    const key = `${service.id}::${opts.level || 'na'}::${opts.pages || 1}::${opts.urgency || 'na'}`;
    if (items.find(i => i.key === key)) return;
    items.push({
      key,
      id: service.id,
      name: service.name,
      from: service.from,
      unit: service.unit,
      turnaround: service.turnaround,
      level: opts.level || null,
      pages: opts.pages || null,
      urgency: opts.urgency || null,
      notes: opts.notes || '',
    });
    write(items);
  },
  remove: (key) => write(read().filter(i => i.key !== key)),
  clear: () => write([]),
};

export function useBasket() {
  const [items, setItems] = useState(read);
  useEffect(() => {
    const handler = (e) => setItems(e.detail);
    window.addEventListener('basket:change', handler);
    return () => window.removeEventListener('basket:change', handler);
  }, []);
  const count = items.length;
  return {
    items,
    count,
    add: basketApi.add,
    remove: basketApi.remove,
    clear: basketApi.clear,
  };
}
