// Filter, sort and "who wins" logic for Store Showdown.
// Pure functions over the deal data — no DOM in here, so the rules stay testable:
// a product's headline numbers always come from its CHEAPEST offer.

export function cheapestOffer(product) {
  return product.offers.reduce((best, o) => (o.price < best.price ? o : best), product.offers[0]);
}

export function priciestOffer(product) {
  return product.offers.reduce((worst, o) => (o.price > worst.price ? o : worst), product.offers[0]);
}

export function discountPct(product, offer) {
  return Math.round((1 - offer.price / product.usual) * 100);
}

export function bestDiscountPct(product) {
  return discountPct(product, cheapestOffer(product));
}

export function bestSaving(product) {
  return product.usual - cheapestOffer(product).price;
}

export function storeGap(product) {
  return priciestOffer(product).price - cheapestOffer(product).price;
}

// The filter state the UI keeps. `stores` empty means "every store".
export function defaultState() {
  return { stores: new Set(), category: 'All', minDiscount: 0, query: '', sort: 'pct' };
}

export function productVisible(product, state) {
  if (state.category !== 'All' && product.category !== state.category) return false;
  if (state.minDiscount > 0 && bestDiscountPct(product) < state.minDiscount) return false;
  if (state.stores.size > 0 && !product.offers.some((o) => state.stores.has(o.store))) return false;
  const q = state.query.trim().toLowerCase();
  if (q) {
    const haystack = [product.name, product.category, ...product.offers.map((o) => o.store)].join(' ').toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

const SORTERS = {
  pct: (a, b) => bestDiscountPct(b) - bestDiscountPct(a) || cheapestOffer(a).price - cheapestOffer(b).price,
  price: (a, b) => cheapestOffer(a).price - cheapestOffer(b).price,
  saving: (a, b) => bestSaving(b) - bestSaving(a) || bestDiscountPct(b) - bestDiscountPct(a),
};

export function applyFilters(products, state) {
  const sort = SORTERS[state.sort] || SORTERS.pct;
  return products.filter((p) => productVisible(p, state)).slice().sort(sort);
}

// One winner per category: the product whose cheapest offer has the deepest
// discount in that category (ties broken by the lower price).
export function categoryWinners(products, categories) {
  return categories.map((category) => {
    const inCategory = products.filter((p) => p.category === category);
    const winner = inCategory.slice().sort(SORTERS.pct)[0];
    return { category, product: winner, offer: cheapestOffer(winner) };
  });
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}
