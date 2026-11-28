// Rendering for Store Showdown: hero matchup, filter bar, versus cards,
// category winners and footer. Builds HTML strings; main.js wires the events.

import { PRODUCTS, CATEGORIES, CHECKED_LABEL, CHECKED_LABELS, SHOWDOWN_OF_THE_DAY_ID } from './data.js';
import { STORE_NAMES, storeStyle } from './stores.js';
import { cheapestOffer, priciestOffer, discountPct, bestDiscountPct, storeGap, categoryWinners, money } from './filters.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function verdictClass(verdict) {
  return 'verdict-' + verdict.toLowerCase().replace(/\s+/g, '-');
}

function storeBadge(store) {
  return `<span class="store-badge" style="${storeStyle(store)}">${esc(store)}</span>`;
}

function offerRow(product, offer) {
  const isCheapest = offer.price === cheapestOffer(product).price;
  const pct = discountPct(product, offer);
  return `
  <li class="offer ${isCheapest ? 'offer-cheapest' : ''}">
    <div class="offer-store">${storeBadge(offer.store)}</div>
    <div class="offer-price">
      <span class="price">${money(offer.price)}</span>
      ${pct > 0 ? `<span class="off">−${pct}%</span>` : '<span class="off off-none">full price</span>'}
      ${isCheapest ? '<span class="crown">👑 TERMURAH · CHEAPEST</span>' : ''}
    </div>
    <div class="offer-meta">
      <a class="offer-link" href="${esc(offer.link)}" target="_blank" rel="noopener">View at ${esc(offer.store)} →</a>
      <span class="offer-source">Source: ${esc(offer.source)} · ${CHECKED_LABELS[offer.checked] ?? CHECKED_LABEL}</span>
      ${offer.note ? `<span class="offer-note">${esc(offer.note)}</span>` : ''}
    </div>
  </li>`;
}

export function productCard(product) {
  const best = cheapestOffer(product);
  const gap = storeGap(product);
  return `
  <article class="card">
    <header class="card-head">
      <h3>${esc(product.name)}</h3>
      <span class="verdict ${verdictClass(product.verdict)}">${esc(product.verdict)}</span>
    </header>
    <p class="card-note">${esc(product.note)}</p>
    <p class="usual">Usual price <s>${money(product.usual)}</s> · best is <strong>${bestDiscountPct(product)}% off</strong>${gap > 0 ? ` · stores disagree by <strong>${money(gap)}</strong>` : ''}</p>
    <ul class="offers">${product.offers.map((o) => offerRow(product, o)).join('')}</ul>
  </article>`;
}

export function heroHtml() {
  const p = PRODUCTS.find((x) => x.id === SHOWDOWN_OF_THE_DAY_ID);
  const low = cheapestOffer(p);
  const high = priciestOffer(p);
  return `
  <section class="hero">
    <p class="hero-kicker">⚔️ SHOWDOWN OF THE DAY</p>
    <h2>${esc(p.name)}</h2>
    <div class="versus">
      <div class="versus-side versus-winner">
        ${storeBadge(low.store)}
        <span class="versus-price">${money(low.price)}</span>
        <span class="versus-off">${discountPct(p, low)}% off the ${money(p.usual)} list price</span>
      </div>
      <div class="versus-vs">VS</div>
      <div class="versus-side">
        ${storeBadge(high.store)}
        <span class="versus-price">${money(high.price)}</span>
        <span class="versus-off">full list price — no discount</span>
      </div>
    </div>
    <p class="winner-banner">🏆 WINNER: ${esc(low.store.toUpperCase())} — same shoe, ${money(storeGap(p))} cheaper than ${esc(high.store)}</p>
    <p class="hero-note">${esc(p.note)} <a href="${esc(low.link)}" target="_blank" rel="noopener">See it at ${esc(low.store)} →</a></p>
  </section>`;
}

export function filterBarHtml(state) {
  const storePills = STORE_NAMES.map((name) => {
    const active = state.stores.has(name);
    return `<button type="button" class="store-pill ${active ? 'is-on' : ''}" data-store="${esc(name)}" aria-pressed="${active}" style="${active ? storeStyle(name) : ''}">${esc(name)}</button>`;
  }).join('');
  const catPills = ['All', ...CATEGORIES].map((c) =>
    `<button type="button" class="pill ${state.category === c ? 'is-on' : ''}" data-category="${esc(c)}">${esc(c)}</button>`).join('');
  const discPills = [[0, 'All deals'], [20, '20%+ off'], [40, '40%+ off'], [50, '50%+ off']].map(([v, label]) =>
    `<button type="button" class="pill ${state.minDiscount === v ? 'is-on' : ''}" data-discount="${v}">${label}</button>`).join('');
  return `
  <section class="filterbar" aria-label="Filters">
    <div class="filter-row">
      <span class="filter-label">Stores</span>
      <div class="pill-group store-pills">${storePills}</div>
    </div>
    <div class="filter-row">
      <span class="filter-label">Category</span>
      <div class="pill-group">${catPills}</div>
    </div>
    <div class="filter-row">
      <span class="filter-label">Discount</span>
      <div class="pill-group">${discPills}</div>
      <label class="search-box">🔎 <input id="search" type="search" placeholder="Search products or stores…" value="${esc(state.query)}"></label>
      <label class="sort-box">Sort
        <select id="sort">
          <option value="pct" ${state.sort === 'pct' ? 'selected' : ''}>Biggest saving %</option>
          <option value="price" ${state.sort === 'price' ? 'selected' : ''}>Lowest price</option>
          <option value="saving" ${state.sort === 'saving' ? 'selected' : ''}>Biggest $ saving</option>
        </select>
      </label>
    </div>
  </section>`;
}

export function winnersHtml() {
  const rows = categoryWinners(PRODUCTS, CATEGORIES).map(({ category, product, offer }) => `
    <li class="winner-row">
      <span class="winner-cat">${esc(category)}</span>
      <span class="winner-product">${esc(product.name)}</span>
      ${storeBadge(offer.store)}
      <span class="winner-price">${money(offer.price)} <span class="off">−${discountPct(product, offer)}%</span></span>
      <a class="offer-link" href="${esc(offer.link)}" target="_blank" rel="noopener">View →</a>
    </li>`).join('');
  return `
  <section class="winners">
    <h2>🏆 Category Winners</h2>
    <p class="winners-sub">The deepest discount in each category, settled store vs store.</p>
    <ul class="winner-list">${rows}</ul>
  </section>`;
}

export function homeHtml(state, visible) {
  return `
  ${heroHtml()}
  ${filterBarHtml(state)}
  <section class="grid" id="grid">
    ${visible.length ? visible.map(productCard).join('') : '<p class="empty">No showdowns match those filters — loosen a pill or two and the fight is back on.</p>'}
  </section>
  <p class="count">${visible.length} of ${PRODUCTS.length} showdowns shown</p>
  ${winnersHtml()}`;
}

export function winnersPageHtml() {
  const blocks = categoryWinners(PRODUCTS, CATEGORIES).map(({ category, product, offer }) => `
    <div class="winner-block">
      <h3>${esc(category)}</h3>
      ${productCard(product)}
      <p class="winner-line">🏆 Category winner: <strong>${esc(product.name)}</strong> at ${esc(offer.store)} for <strong>${money(offer.price)}</strong></p>
    </div>`).join('');
  return `
  <section class="winners-page">
    <h2>🏆 Category Winners</h2>
    <p class="winners-sub">One champion per category — the full winning card for each, with every store it beat.</p>
    ${blocks}
    <p><a class="back-link" href="#/">← Back to all showdowns</a></p>
  </section>`;
}

export function footerHtml() {
  return `
  <footer>
    <p><strong>Store Showdown</strong> — the same product, priced store against store, so the cheapest badge is earned, not claimed.</p>
    <p>Prices checked 28 Nov 2026 from the named stores and deals sources shown on each offer. Prices and stock can change at any time — the store's own page is the final word. Store names are used only to identify where each price was found.</p>
  </footer>`;
}
