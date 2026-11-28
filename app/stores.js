// Store metadata for Store Showdown: one badge colour per store.
// `bg` paints the badge, `ink` is the text colour that stays readable on it.
// These are our own badge colours for telling stores apart at a glance —
// plain store names only, no store logos or branding.

export const STORES = {
  'Nike':              { bg: '#111111', ink: '#ffffff' },
  'Foot Locker':       { bg: '#f26522', ink: '#ffffff' },
  'Nordstrom Rack':    { bg: '#7c3aed', ink: '#ffffff' },
  'Nordstrom':         { bg: '#5b6770', ink: '#ffffff' },
  'Amazon':            { bg: '#ff9900', ink: '#232f3e' },
  "Levi's":            { bg: '#c41230', ink: '#ffffff' },
  'The North Face':    { bg: '#8a3324', ink: '#ffffff' },
  'Farfetch':          { bg: '#9a7b2d', ink: '#ffffff' },
  'Best Buy':          { bg: '#0033a0', ink: '#ffffff' },
  'Walmart':           { bg: '#0071ce', ink: '#ffffff' },
  'Target':            { bg: '#e4002b', ink: '#ffffff' },
  'Costco':            { bg: '#005da5', ink: '#ffffff' },
  'PlayStation Direct': { bg: '#002a5c', ink: '#ffffff' },
  'Sephora':           { bg: '#f5f0eb', ink: '#cf102d' },
  'Dyson':             { bg: '#3f3f46', ink: '#ffffff' },
  "Macy's":            { bg: '#ffffff', ink: '#e21a23' },
  'Meta':              { bg: '#0082fb', ink: '#ffffff' },
};

// Every store that appears in the deal data, in a stable order for the filter bar.
export const STORE_NAMES = Object.keys(STORES);

export function storeStyle(name) {
  const s = STORES[name] || { bg: '#141414', ink: '#ffffff' };
  return `background:${s.bg};color:${s.ink}`;
}
