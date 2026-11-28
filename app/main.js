// Wiring for Store Showdown: hash routing (#/ home, #/winners category
// winners), filter state, and event delegation for the filter bar.

import { PRODUCTS } from './data.js';
import { defaultState, applyFilters } from './filters.js';
import { homeHtml, winnersPageHtml, footerHtml, productCard } from './render.js';

const app = document.getElementById('app');
const state = defaultState();

function isWinnersView() {
  return window.location.hash.startsWith('#/winners');
}

function render() {
  app.innerHTML = (isWinnersView() ? winnersPageHtml() : homeHtml(state, applyFilters(PRODUCTS, state))) + footerHtml();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('is-on', a.getAttribute('href') === (isWinnersView() ? '#/winners' : '#/'));
  });
}

// Re-render only the card grid + count, so typing in the search box keeps focus.
function renderGrid() {
  const visible = applyFilters(PRODUCTS, state);
  const grid = document.getElementById('grid');
  if (!grid) { render(); return; }
  grid.innerHTML = visible.length
    ? visible.map(productCard).join('')
    : '<p class="empty">No showdowns match those filters — loosen a pill or two and the fight is back on.</p>';
  const count = document.querySelector('.count');
  if (count) count.textContent = `${visible.length} of ${PRODUCTS.length} showdowns shown`;
}

app.addEventListener('click', (event) => {
  const storeBtn = event.target.closest('[data-store]');
  if (storeBtn) {
    const name = storeBtn.dataset.store;
    state.stores.has(name) ? state.stores.delete(name) : state.stores.add(name);
    render();
    return;
  }
  const catBtn = event.target.closest('[data-category]');
  if (catBtn) { state.category = catBtn.dataset.category; render(); return; }
  const discBtn = event.target.closest('[data-discount]');
  if (discBtn) { state.minDiscount = Number(discBtn.dataset.discount); render(); }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'search') { state.query = event.target.value; renderGrid(); }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'sort') { state.sort = event.target.value; renderGrid(); }
});

window.addEventListener('hashchange', render);
render();
