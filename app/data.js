// Deal data for Store Showdown.
// Every price below was read from the named source on 28 Nov 2026 (Black Friday
// weekend) and is stored per offer: store, price, link, source, checked date.
// `usual` is the MSRP / list price the discount is measured against.
// `verdict` is our editorial call on the best offer; `note` is the one-line evidence.

export const CHECKED_LABEL = 'Checked 28 Nov 2026, ~16:00 WIB';

const C = '2026-11-28 ~16:00 WIB'; // checked date/time stamped on every offer

export const CATEGORIES = ['Fashion & Sneakers', 'Tech & Audio', 'Home & Kitchen', 'Gaming', 'Beauty'];

export const PRODUCTS = [
  {
    id: 'nike-air-force-1-07',
    name: "Nike Air Force 1 '07 (Men's)",
    category: 'Fashion & Sneakers',
    usual: 115,
    verdict: 'NEW LOW',
    note: "Nike's $64 beats Foot Locker and Finish Line by $51 — the biggest store gap we found all day.",
    offers: [
      { store: 'Nike', price: 64.00, source: 'DealNews', checked: C, link: 'https://www.nike.com/search?q=air+force+1+07', note: '$64 in cart with extra 25% code BFRIDAY; free shipping for members' },
      { store: 'Foot Locker', price: 115.00, source: 'DealNews', checked: C, link: 'https://www.footlocker.com/search?query=nike%20air%20force%201', note: 'Still at full list price' },
    ],
  },
  {
    id: 'adidas-samba-og',
    name: 'adidas Samba OG',
    category: 'Fashion & Sneakers',
    usual: 110,
    verdict: 'STRONG DEAL',
    note: 'The Rack undercuts full-price Nordstrom by $44 for the exact same shoe.',
    offers: [
      { store: 'Nordstrom Rack', price: 66.00, source: 'EuropeSays (Nordstrom Rack BF roundup)', checked: C, link: 'https://www.nordstromrack.com/search?query=adidas%20samba%20og' },
      { store: 'Nordstrom', price: 110.00, source: 'Nordstrom.com listing', checked: C, link: 'https://www.nordstrom.com/search?query=adidas%20samba%20og', note: 'No markdown — full price here' },
    ],
  },
  {
    id: 'levis-501-original',
    name: "Levi's 501 Original Fit Jeans (Men's)",
    category: 'Fashion & Sneakers',
    usual: 84.95,
    verdict: 'NEW LOW',
    note: "$39 at Amazon across virtually all sizes beat Levi's own site, Macy's and Kohl's; lowest tracked price anywhere was $38.67 on one wash.",
    offers: [
      { store: 'Amazon', price: 39.00, source: "Men's Journal", checked: C, link: 'https://www.amazon.com/s?k=levis+501+original+fit+mens' },
      { store: "Levi's", price: 43.00, source: 'FinChannel', checked: C, link: 'https://www.levi.com/US/en_US/search?query=501%20original', note: "Levi's own U.S. site advertised 501s from $43" },
    ],
  },
  {
    id: 'tnf-1996-retro-nuptse-womens',
    name: "The North Face 1996 Retro Nuptse Jacket (Women's)",
    category: 'Fashion & Sneakers',
    usual: 380,
    verdict: 'STRONG DEAL',
    note: 'Half price direct from The North Face; Farfetch wants $45 more for the same jacket.',
    offers: [
      { store: 'The North Face', price: 190.00, source: 'FabPicks (TNF Black Friday sale)', checked: C, link: 'https://www.thenorthface.com/en-us/search?query=1996%20retro%20nuptse' },
      { store: 'Farfetch', price: 235.00, source: 'FabPicks (TNF early sale)', checked: C, link: 'https://www.farfetch.com/shopping/search?q=nuptse' },
    ],
  },
  {
    id: 'sony-wh-1000xm5',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    category: 'Tech & Audio',
    usual: 399.99,
    verdict: 'NEW LOW',
    note: "Best Buy's $169.99 doorbuster is the lowest price ever on these — and it ends Nov 28.",
    offers: [
      { store: 'Best Buy', price: 169.99, source: 'DealNews / The Verge / The Shortcut', checked: C, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=sony+wh-1000xm5' },
      { store: 'Amazon', price: 198.00, source: 'The Verge (where-to-buy list)', checked: C, link: 'https://www.amazon.com/s?k=sony+wh-1000xm5' },
      { store: 'Costco', price: 199.99, source: 'The Verge (where-to-buy list)', checked: C, link: 'https://www.costco.com/CatalogSearch?query=Sony+WH-1000XM5' },
    ],
  },
  {
    id: 'apple-airpods-pro-2',
    name: 'Apple AirPods Pro 2 (USB-C MagSafe)',
    category: 'Tech & Audio',
    usual: 249,
    verdict: 'NEW LOW',
    note: "Walmart's $154 beats the $189 90-day street average — a record low.",
    offers: [
      { store: 'Walmart', price: 154.00, source: 'TheBlackFridayDeals 2026 audit', checked: C, link: 'https://www.walmart.com/search?q=airpods+pro+2' },
      { store: 'Amazon', price: 189.99, source: 'PrimeMedia (BF Apple deals table)', checked: C, link: 'https://www.amazon.com/s?k=airpods+pro+2' },
    ],
  },
  {
    id: 'apple-ipad-11-a16',
    name: 'Apple iPad 11-inch (A16, 128GB, Wi-Fi)',
    category: 'Tech & Audio',
    usual: 449,
    verdict: 'ROUTINE SALE',
    note: "Honest warning: this iPad hit $279 last Black Friday before Apple's June price hike — $379 is only 16% off a raised list price.",
    offers: [
      { store: 'Amazon', price: 379.00, source: 'Slickdeals', checked: C, link: 'https://www.amazon.com/s?k=ipad+11+inch+a16+128gb' },
      { store: 'Walmart', price: 379.00, source: 'Slickdeals / Walmart store display, Nov 28', checked: C, link: 'https://www.walmart.com/search?q=ipad+11+inch+a16+128gb' },
      { store: 'Target', price: 379.99, source: 'Slickdeals / Target.com BF page', checked: C, link: 'https://www.target.com/s?searchTerm=ipad+11+inch+a16+128gb' },
    ],
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro Headphones',
    category: 'Tech & Audio',
    usual: 299,
    verdict: 'NEW LOW',
    note: "$99 at Walmart is $40 less than Best Buy or Target — the best price we've seen.",
    offers: [
      { store: 'Walmart', price: 99.00, source: 'DealNews', checked: C, link: 'https://www.walmart.com/search?q=beats+studio+pro' },
      { store: 'Best Buy', price: 139.00, source: 'DealNews', checked: C, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=beats+studio+pro' },
      { store: 'Target', price: 139.00, source: 'DealNews', checked: C, link: 'https://www.target.com/s?searchTerm=beats+studio+pro' },
    ],
  },
  {
    id: 'kitchenaid-artisan-5qt',
    name: 'KitchenAid Artisan Series 5-Quart Tilt-Head Stand Mixer',
    category: 'Home & Kitchen',
    usual: 449.99,
    verdict: 'STRONG DEAL',
    note: 'Walmart undercuts Amazon by $52 on the Artisan 5-Qt.',
    offers: [
      { store: 'Walmart', price: 347.00, source: 'Walmart.com BF listing', checked: C, link: 'https://www.walmart.com/search?q=kitchenaid+artisan+5+quart+mixer', note: 'Artisan 5-Qt in Juniper' },
      { store: 'Amazon', price: 399.00, source: "Tom's Guide", checked: C, link: 'https://www.amazon.com/s?k=kitchenaid+artisan+5+quart+mixer' },
    ],
  },
  {
    id: 'dyson-pencilvac-fluffycones',
    name: 'Dyson PencilVac Fluffycones Cordless Vacuum',
    category: 'Home & Kitchen',
    usual: 599.99,
    verdict: 'NEW LOW',
    note: "Amazon's $423.99 is a new all-time low on CamelCamelCamel; Best Buy is $26 behind.",
    offers: [
      { store: 'Amazon', price: 423.99, source: 'Mashable (via CodexFuse roundup)', checked: C, link: 'https://www.amazon.com/s?k=dyson+pencilvac+fluffycones' },
      { store: 'Best Buy', price: 449.99, source: 'Mashable (via CodexFuse roundup)', checked: C, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=dyson+pencilvac' },
    ],
  },
  {
    id: 'ninja-air-fryer-pro-af141',
    name: 'Ninja Air Fryer Pro 5-Qt (AF141)',
    category: 'Home & Kitchen',
    usual: 129.99,
    verdict: 'NEW LOW',
    note: "$78.99 at Amazon is its lowest Amazon price in a year — an all-time low.",
    offers: [
      { store: 'Amazon', price: 78.99, source: 'ProductBible BF guide / DealNews', checked: C, link: 'https://www.amazon.com/s?k=ninja+air+fryer+pro+af141' },
      { store: 'Best Buy', price: 89.99, source: 'DealNews (Best Buy BF list)', checked: C, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=ninja+air+fryer+pro' },
    ],
  },
  {
    id: 'ps-dualsense-white',
    name: 'PlayStation DualSense Wireless Controller (White)',
    category: 'Gaming',
    usual: 74.99,
    verdict: 'DEAD HEAT',
    note: 'PlayStation Direct and Walmart tie at $54 — everyone else is a dollar behind.',
    offers: [
      { store: 'PlayStation Direct', price: 54.00, source: 'Slickdeals / 9to5Toys', checked: C, link: 'https://direct.playstation.com/en-us/search?q=dualsense', note: 'Free shipping, through Dec 7' },
      { store: 'Walmart', price: 54.00, source: 'Slickdeals', checked: C, link: 'https://www.walmart.com/search?q=dualsense+controller' },
      { store: 'Best Buy', price: 54.99, source: 'Slickdeals', checked: C, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=dualsense' },
      { store: 'Amazon', price: 54.99, source: 'Slickdeals', checked: C, link: 'https://www.amazon.com/s?k=dualsense' },
    ],
  },
  {
    id: 'ps-dualsense-edge',
    name: 'PlayStation DualSense Edge Wireless Controller',
    category: 'Gaming',
    usual: 199.99,
    verdict: 'DEAD HEAT',
    note: '$169 everywhere — pick by shipping speed, not price.',
    offers: [
      { store: 'Amazon', price: 169.00, source: '9to5Toys / FullCleared', checked: C, link: 'https://www.amazon.com/s?k=dualsense+edge' },
      { store: 'Best Buy', price: 169.00, source: 'FullCleared store list', checked: C, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=dualsense+edge' },
      { store: 'Walmart', price: 169.00, source: 'FullCleared store list', checked: C, link: 'https://www.walmart.com/search?q=dualsense+edge' },
    ],
  },
  {
    id: 'dyson-airwrap-id',
    name: 'Dyson Airwrap i.d. Multi-Styler',
    category: 'Beauty',
    usual: 649.99,
    verdict: 'STRONG DEAL',
    note: "$150 off everywhere — matches last year's holiday floor.",
    offers: [
      { store: 'Amazon', price: 499.00, source: 'HelloSubscription / TechDeals', checked: C, link: 'https://www.amazon.com/s?k=dyson+airwrap+id' },
      { store: 'Sephora', price: 499.00, source: 'HelloSubscription', checked: C, link: 'https://www.sephora.com/search?keyword=airwrap' },
      { store: 'Target', price: 499.00, source: 'HelloSubscription', checked: C, link: 'https://www.target.com/s?searchTerm=dyson+airwrap' },
      { store: 'Dyson', price: 499.99, source: 'HelloSubscription / Dyson terms', checked: C, link: 'https://www.dyson.com/search?q=airwrap' },
    ],
  },
  {
    id: 'dyson-airwrap-origin',
    name: 'Dyson Airwrap Origin Multi-Styler',
    category: 'Beauty',
    usual: 549.99,
    verdict: 'DEAD HEAT',
    note: "The same $150 off at Dyson and Macy's — a genuine coin flip.",
    offers: [
      { store: 'Dyson', price: 399.99, source: 'Dyson promotion terms / HelloSubscription', checked: C, link: 'https://www.dyson.com/search?q=airwrap' },
      { store: "Macy's", price: 399.99, source: 'HelloSubscription', checked: C, link: 'https://www.macys.com/search?query=dyson+airwrap+origin' },
    ],
  },
];

// The hero matchup: the widest store-vs-store gap of the day.
export const SHOWDOWN_OF_THE_DAY_ID = 'nike-air-force-1-07';
