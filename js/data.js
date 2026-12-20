/* data.js: helper functions for the offerings (festivals). The data itself is in data/offerings.json. */
const OFFICE_HOURS = { days: [1, 2, 3, 4, 5], open: '08:00', close: '17:00' };   // Monday to Friday, Philippine Time

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });
const formatPrice = value => (value === 0 ? 'Free' : peso.format(value));
const priceOrDetail = item => (typeof item.price === 'number' ? formatPrice(item.price) : item.detail);

const getByCategory = (items, category) => (category === 'All' ? items : items.filter(i => i.category === category));
const search = (items, term) => {
  const t = term.trim().toLowerCase();
  return t ? items.filter(i => [i.name, i.municipality, i.detail, ...i.tags].join(' ').toLowerCase().includes(t)) : items;
};
const sortBy = (items, key) => [...items].sort((a, b) => (key === 'price' ? (a.price ?? 0) - (b.price ?? 0) : String(a[key]).localeCompare(String(b[key]))));
const countByCategory = items => items.reduce((acc, i) => ({ ...acc, [i.category]: (acc[i.category] || 0) + 1 }), {});
const findByName = (items, name) => items.find(i => i.name.toLowerCase() === name.toLowerCase());

const toMinutes = hhmm => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
/** hours is either weekly { days, open, close } or a yearly season { start: 'MM-DD', end: 'MM-DD' }. Uses Philippine time. */
const isOpenNow = (hours, now = new Date()) => {
  const t = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Manila' }));
  if (hours.start) {
    const md = `${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    return hours.start <= hours.end ? md >= hours.start && md <= hours.end : md >= hours.start || md <= hours.end;
  }
  const mins = t.getHours() * 60 + t.getMinutes();
  return hours.days.includes(t.getDay()) && mins >= toMinutes(hours.open) && mins < toMinutes(hours.close);
};
