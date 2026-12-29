const ZOMATO_URL = 'https://www.zomato.com/';
const INSTAGRAM_URL = 'https://www.instagram.com/choco_craze_2025/';

const CC_ITEMS = [
  { id: 'mousse', name: 'Belgian Choco Mousse', cat: 'Mousses', price: 180, bg: '#7B3345', word: 'MOUSSE', tagline: 'SILKY. NATURAL SUGAR. IRRESISTIBLE.', desc: 'Whipped dark chocolate mousse layered with natural sweetener and cocoa nibs.', img: 'assets/chocolate-mousse.png', chips: ['NATURAL SUGAR', 'BELGIAN COCOA', 'FRESH BATCH'] },
  { id: 'cheesecake', name: 'Berry Cheesecake', cat: 'Cheesecakes', price: 240, bg: '#C85A76', word: 'BERRY', tagline: 'CREAMY. TANGY. DREAMY.', desc: 'Chilled cheesecake set on a crisp biscuit base and topped with berry compote.', img: 'assets/blueberry-cheesecake.png', chips: ['NO-BAKE', 'REAL BERRY', 'CHILLED'] },
  { id: 'jar', name: 'Triple Choco Jar', cat: 'Dessert Jars', price: 220, bg: '#9C5A28', word: 'JAR', tagline: 'LAYERED. GOOEY. UNAPOLOGETIC.', desc: 'Sponge, ganache, and whipped cream stacked in a reusable dessert jar.', img: 'assets/dessert-jar.png', chips: ['3 LAYERS', 'TRAVEL-SAFE', 'HOMEMADE'] },
  { id: 'brownie', name: 'Classic Fudge Brownie', cat: 'Brownies', price: 150, bg: '#3B2218', word: 'FUDGE', tagline: 'CRINKLY. DARK. COMFORTING.', desc: 'Dense, crackly-top brownie baked with toasted walnuts and dark couverture.', img: 'assets/brownie.png', chips: ['WALNUTS', 'DARK CHOCO', 'SMALL BATCH'] },
  { id: 'tin', name: '5-Layer Dream Tin', cat: 'Dream Tin Cakes', price: 350, bg: '#486F63', word: 'DREAM', tagline: 'CRACK. SCOOP. OBSESS.', desc: 'Signature snap-shell dream cake tin packed with cake, mousse, and ganache.', img: 'assets/dream-tin-cake.png', chips: ['SNAP SHELL', 'VIRAL FAV', 'GIFT-READY'] },
  { id: 'coco', name: 'Signature Cold Coco', cat: 'Cold Coco', price: 120, bg: '#2F1D17', word: 'COCO', tagline: 'THICK. CHILLED. NOSTALGIC.', desc: 'Slow-chilled cold coco blended thick with roasted cocoa.', img: 'assets/cold-coco.png', chips: ['ICE CHILLED', 'THICK POUR', 'REFRESHING'] },
  { id: 'hamper', name: 'Celebration Gift Hamper', cat: 'Gift Hampers', price: 599, bg: '#8B5A3C', word: 'GIFT', tagline: 'CURATED. FESTIVE. HANDCRAFTED.', desc: 'Assorted brownies, jar, and custom note box for birthdays and festivals.', img: 'assets/gift-hamper.png', chips: ['CUSTOM NOTE', 'FESTIVE BOX', 'BULK READY'] }
];

let ccCart = JSON.parse(localStorage.getItem('cc_cart') || '[]');

function ccSaveCart() {
  localStorage.setItem('cc_cart', JSON.stringify(ccCart));
  ccRenderCart();
}
function ccAddToCart(title, unitPrice, count = 1) {
  ccCart.push({ title, unitPrice, count });
  ccSaveCart();
  document.getElementById('cartDrawer')?.classList.add('open');
}
window.ccRemoveCart = idx => { ccCart.splice(idx, 1); ccSaveCart(); };

function ccRenderCart() {
  const totalQty = ccCart.reduce((s, i) => s + i.count, 0);
  const totalPrice = ccCart.reduce((s, i) => s + i.unitPrice * i.count, 0);
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');
  const itemsEl = document.getElementById('cartItems');
  if (countEl) countEl.textContent = totalQty;
  if (totalEl) totalEl.textContent = `₹${totalPrice}`;
  if (itemsEl) {
    itemsEl.innerHTML = ccCart.length
      ? ccCart.map((it, idx) => `<div class="cc-cart-item"><div><strong>${it.title}</strong><div style="font-size:0.78rem;opacity:0.75;">x${it.count} · ₹${it.unitPrice * it.count}</div></div><button onclick="ccRemoveCart(${idx})" style="background:none;border:none;color:#E23744;cursor:pointer;">✕</button></div>`).join('')
      : '<p style="opacity:0.65;">Your order bag is empty.</p>';
  }
}

function ccCardHTML(item, idx) {
  return `
    <article class="cc-card" data-cat="${item.cat}" data-cursor="VIEW">
      <div class="cc-card-media" style="background:${item.bg};" onclick="window.ccSelectHero?.(${idx})">
        <span class="cc-card-word">${item.word}</span>
        <img src="${item.img}" alt="${item.name}" />
      </div>
      <div class="cc-card-body">
        <div>
          <div style="font-size:0.7rem;letter-spacing:0.14em;color:var(--caramel);font-weight:700;">${item.cat.toUpperCase()}</div>
          <h3>${item.name}</h3>
          <p style="font-size:0.82rem;color:var(--muted);">${item.tagline}</p>
        </div>
        <div class="cc-card-actions">
          <strong>₹${item.price}</strong>
          <button class="cc-plus" onclick="ccAddToCart('${item.name}', ${item.price}, 1)" title="Add to order">+</button>
        </div>
      </div>
    </article>`;
}

document.addEventListener('DOMContentLoaded', () => {
  // Cursor
  const cursor = document.getElementById('ccCursor');
  const dot = document.getElementById('ccCursorDot');
  if (cursor && dot && typeof gsap !== 'undefined') {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
    gsap.ticker.add(() => { cx += (mx - cx) * 0.16; cy += (my - cy) * 0.16; cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; });
    document.querySelectorAll('button, a, .cc-card, .cc-gallery img').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('is-hover'); if (el.dataset.cursor) { cursor.dataset.cursor = el.dataset.cursor; cursor.classList.add('is-label'); } });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('is-hover', 'is-label'); delete cursor.dataset.cursor; });
    });
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.cc-card, .cc-step, .cc-stat').forEach(el => {
      gsap.from(el, { y: 24, opacity: 0, duration: 0.55, clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
  }

  // Drawer
  document.getElementById('openCartBtn')?.addEventListener('click', () => document.getElementById('cartDrawer')?.classList.add('open'));
  document.getElementById('closeCartBtn')?.addEventListener('click', () => document.getElementById('cartDrawer')?.classList.remove('open'));
  ccRenderCart();
});