/* The ChocoCraze – product catalogue and site behaviour */
const CC_ITEMS = [
  { id: 'dream-tin-cakes', name: 'Dream Tin Cakes', cat: 'Dream Tins', bg: '#486F63', word: 'DREAM TIN', tagline: 'LAYERED. INDULGENT. SCOOPABLE.', desc: 'Layers of chocolate cake, mousse, and ganache packed in a signature dessert tin.', chips: ['CHOCOLATE LAYERS', 'DREAMY', 'GIFT-READY'] },
  { id: 'nutella-cheesecake', name: 'Nutella Cheesecake', cat: 'Cheesecakes', bg: '#7B4A35', word: 'NUTELLA', tagline: 'CREAMY. CHOCOLATY. DECADENT.', desc: 'Smooth cheesecake with a rich Nutella chocolate-hazelnut flavour.', chips: ['CREAMY', 'CHOCOLATE-HAZELNUT', 'CHILLED'] },
  { id: 'oreo-mousse', name: 'Oreo Mousse', cat: 'Mousses', bg: '#3B3440', word: 'OREO', tagline: 'SILKY. CRUNCHY. IRRESISTIBLE.', desc: 'A light chocolate mousse layered with the familiar crunch of Oreo cookies.', chips: ['COOKIE CRUNCH', 'SILKY MOUSSE', 'FRESH BATCH'] },
  { id: 'strawberry-mousse', name: 'Strawberry Mousse', cat: 'Mousses', bg: '#C85A76', word: 'STRAWBERRY', tagline: 'FRUITY. CREAMY. DREAMY.', desc: 'A soft, creamy mousse with a bright strawberry flavour.', chips: ['STRAWBERRY', 'SILKY MOUSSE', 'CHILLED'] },
  { id: 'blueberry-cheesecake', name: 'Blueberry Cheesecake', cat: 'Cheesecakes', bg: '#596A9B', word: 'BLUEBERRY', tagline: 'CREAMY. TANGY. BERRY-LICIOUS.', desc: 'Chilled cheesecake with a crisp biscuit base and blueberry topping.', chips: ['BLUEBERRY', 'CREAMY', 'CHILLED'] },
  { id: 'brownie', name: 'Chocolate Brownie', cat: 'Brownies', bg: '#3B2218', word: 'BROWNIE', tagline: 'FUDGY. RICH. COMFORTING.', desc: 'A rich chocolate brownie with a soft, fudgy centre and crisp top.', chips: ['CHOCOLATE', 'FUDGY CENTRE', 'SMALL BATCH'] },
  { id: 'chocolate-chips-cold-coco', name: 'Chocolate Chips Cold Coco', cat: 'Cold Coco', bg: '#56352B', word: 'CHIP COCO', tagline: 'THICK. CHILLED. EXTRA CHOCOLATEY.', desc: 'Chilled, chocolatey cold coco finished with chocolate chips.', chips: ['CHOCOLATE CHIPS', 'ICE-CHILLED', 'THICK POUR'] },
  { id: 'chocolate-overloaded-jar', name: 'Chocolate Overloaded Jar', cat: 'Dessert Jars', bg: '#9C5A28', word: 'CHOCO JAR', tagline: 'LAYERED. GOOEY. FULL-ON CHOCOLATE.', desc: 'A dessert jar layered with chocolate cake, creamy filling, and chocolate goodness.', chips: ['CHOCOLATE LAYERS', 'DESSERT JAR', 'HOMEMADE'] },
  { id: 'classic-cold-coco', name: 'Classic Cold Coco', cat: 'Cold Coco', bg: '#2F1D17', word: 'COLD COCO', tagline: 'THICK. CHILLED. NOSTALGIC.', desc: 'A classic chilled cocoa drink with a smooth, chocolatey taste.', chips: ['CLASSIC', 'ICE-CHILLED', 'REFRESHING'] }
].map(i => ({ ...i, img: `assets/cutouts/${i.id}.webp`, photo: `assets/images/${i.id}.jpg` }));

const PHOTOS = CC_ITEMS.map(i => ({ src: i.photo, alt: i.name }));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const pad = n => String(n).padStart(2, '0');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const hasGsap = typeof gsap !== 'undefined';

function ccCard(item, idx) {
  return `<article class="cc-card" tabindex="0" role="button" data-idx="${idx}" data-cat="${item.cat}" data-cursor="VIEW" aria-label="${item.name}">
    <div class="cc-card-media" style="--card-bg:${item.bg}">
      <span class="cc-card-word" aria-hidden="true">${item.word}</span>
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
    </div>
    <div class="cc-card-body">
      <p class="cc-card-cat">${item.cat}</p>
      <h3>${item.name}</h3>
      <p class="cc-card-tag">${item.tagline}</p>
    </div>
  </article>`;
}

/* Click and keyboard picks on a card container; ignores the click that ends a drag */
function bindCards(container, onPick) {
  container.addEventListener('click', e => {
    const card = e.target.closest('.cc-card');
    if (card && !container._moved) onPick(+card.dataset.idx);
  });
  container.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.cc-card');
    if (card) { e.preventDefault(); onPick(+card.dataset.idx); }
  });
}

/* Lightbox for product photos */
let lb = null, lbList = [], lbIdx = 0;
function ensureLightbox() {
  if (lb) return;
  lb = document.createElement('div');
  lb.className = 'cc-lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Product photo');
  lb.innerHTML = `<button class="cc-lb-close" type="button" aria-label="Close">×</button>
    <button class="cc-arrow cc-lb-prev" type="button" aria-label="Previous photo">‹</button>
    <figure><img alt="" /><figcaption></figcaption></figure>
    <button class="cc-arrow cc-lb-next" type="button" aria-label="Next photo">›</button>
    <p class="cc-lb-count"></p>`;
  document.body.appendChild(lb);
  lb.addEventListener('click', e => {
    if (e.target === lb || e.target.closest('.cc-lb-close')) closeLightbox();
    else if (e.target.closest('.cc-lb-prev')) stepLightbox(-1);
    else if (e.target.closest('.cc-lb-next')) stepLightbox(1);
  });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}
function renderLightbox() {
  const it = lbList[lbIdx];
  const img = $('img', lb);
  img.src = it.src;
  img.alt = it.alt;
  $('figcaption', lb).textContent = it.alt;
  $('.cc-lb-count', lb).textContent = `${pad(lbIdx + 1)} / ${pad(lbList.length)}`;
}
function stepLightbox(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; renderLightbox(); }
function openLightbox(list, start) {
  ensureLightbox();
  lbList = list; lbIdx = start; renderLightbox();
  lb.classList.add('is-open');
  document.body.classList.add('lb-open');
  $('.cc-lb-close', lb).focus();
}
function closeLightbox() {
  lb.classList.remove('is-open');
  document.body.classList.remove('lb-open');
}

/* Home hero slider: directional image swap, letter-by-letter title, staggered text */
function initHero() {
  const hero = $('#ccHero');
  if (!hero) return;
  const img = $('#heroImg'), thumbs = $('#heroThumbs'), wm = $('#heroWatermark');
  const kicker = $('#heroKicker'), title = $('#heroTitle'), tag = $('#heroTagline');
  const desc = $('#heroDesc'), chips = $('#heroChips'), count = $('#heroCount');
  const EASE = 'cubic-bezier(.2,.75,.25,1)';
  let idx = -1, timer = null, token = 0;

  thumbs.innerHTML = CC_ITEMS.map((it, n) =>
    `<button class="cc-thumb" type="button" data-n="${n}" aria-label="Show ${it.name}"><img src="${it.img}" alt="" /></button>`).join('');

  const write = (it, n) => {
    kicker.textContent = `${pad(n + 1)} — ${it.cat}`;
    title.setAttribute('aria-label', it.name);
    title.innerHTML = it.name.split('').map(ch =>
      `<span class="cc-ch" aria-hidden="true">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
    tag.textContent = it.tagline;
    desc.textContent = it.desc;
    chips.innerHTML = it.chips.map(c => `<span class="cc-chip">${c}</span>`).join('');
    count.textContent = `${pad(n + 1)} / ${pad(CC_ITEMS.length)}`;
    wm.textContent = it.word;
    hero.style.setProperty('--hero-bg', it.bg);
    img.alt = it.name;
    $$('.cc-thumb', thumbs).forEach((t, k) => {
      t.classList.toggle('active', k === n);
      t.setAttribute('aria-current', String(k === n));
    });
  };

  const leave = dir => {
    const anims = [
      img.animate([{ opacity: 1, transform: 'none' },
        { opacity: 0, transform: `translateX(${-dir * 90}px) rotate(${-dir * 10}deg) scale(.8)` }],
        { duration: 360, easing: 'ease-in', fill: 'forwards' }),
      wm.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-dir * 160}px)` }],
        { duration: 500, easing: 'ease-in', fill: 'forwards' })
    ];
    [kicker, title, tag, desc, chips, count].forEach(el =>
      anims.push(el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-16px)' }],
        { duration: 260, easing: 'ease-in', fill: 'forwards' })));
    return anims;
  };

  const enter = dir => {
    img.animate([{ opacity: 0, transform: `translateX(${dir * 90}px) rotate(${dir * 10}deg) scale(.8)` },
      { opacity: 1, transform: 'none' }], { duration: 900, easing: EASE });
    wm.animate([{ opacity: 0, transform: `translateX(${dir * 160}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 1100, easing: EASE });
    [kicker, tag, desc, chips, count].forEach((el, i) =>
      el.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }],
        { duration: 650, delay: 180 + i * 90, easing: EASE, fill: 'backwards' }));
    title.querySelectorAll('.cc-ch').forEach((ch, i) =>
      ch.animate([{ opacity: 0, transform: 'translateY(80%) rotateX(-90deg)' }, { opacity: 1, transform: 'none' }],
        { duration: 720, delay: 220 + i * 35, easing: EASE, fill: 'backwards' }));
  };

  const show = async (n, dir = 1) => {
    const my = ++token;
    const target = (n + CC_ITEMS.length) % CC_ITEMS.length;
    const it = CC_ITEMS[target];
    const animate = !reduceMotion && typeof img.animate === 'function';
    if (animate && idx !== -1) {
      const outs = leave(dir);
      await Promise.all(outs.map(a => a.finished.catch(() => {})));
      if (my !== token) return;
      outs.forEach(a => a.cancel());
    }
    write(it, target);
    img.src = it.img;
    idx = target;
    if (animate) {
      try { await img.decode(); } catch (_) { /* show anyway */ }
      if (my !== token) return;
      enter(dir);
    }
  };

  const restart = () => {
    clearInterval(timer);
    if (!reduceMotion) timer = setInterval(() => show(idx + 1, 1), 6500);
  };
  $('#prevSlide').addEventListener('click', () => { show(idx - 1, -1); restart(); });
  $('#nextSlide').addEventListener('click', () => { show(idx + 1, 1); restart(); });
  thumbs.addEventListener('click', e => {
    const b = e.target.closest('.cc-thumb');
    if (b) { const n = +b.dataset.n; show(n, n >= idx ? 1 : -1); restart(); }
  });
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', restart);
  window.ccSelectHero = n => { show(n, n >= idx ? 1 : -1); restart(); };
  show(0, 1);
  restart();
}

/* Home menu track: drag to explore, arrows */
function initTrack() {
  const track = $('#menuTrack');
  if (!track) return;
  track.innerHTML = CC_ITEMS.map(ccCard).join('');
  bindCards(track, n => {
    window.ccSelectHero(n);
    $('#ccHero').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  let down = false, startX = 0, startLeft = 0;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    down = true; track._moved = false;
    startX = e.clientX; startLeft = track.scrollLeft;
    track.classList.add('is-drag');
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) track._moved = true;
    track.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    down = false;
    track.classList.remove('is-drag');
  });
  const step = dir => {
    const card = track.querySelector('.cc-card');
    track.scrollBy({ left: dir * (card.offsetWidth + 22), behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  $('#trackPrev')?.addEventListener('click', () => step(-1));
  $('#trackNext')?.addEventListener('click', () => step(1));
}

/* Counter gallery */
function initGallery() {
  const g = $('#gallery');
  if (!g) return;
  g.innerHTML = CC_ITEMS.map((it, n) =>
    `<button type="button" aria-label="View ${it.name}"><img src="${it.photo}" alt="${it.name}" loading="lazy" /></button>`).join('');
  g.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) openLightbox(PHOTOS, [...g.children].indexOf(b));
  });
}

/* Menu page: filters and grid */
function initMenuPage() {
  const grid = $('#menuGrid');
  if (!grid) return;
  grid.innerHTML = CC_ITEMS.map(ccCard).join('');
  bindCards(grid, n => openLightbox(PHOTOS, n));
  const cats = ['All', ...new Set(CC_ITEMS.map(i => i.cat))];
  const bar = $('#menuFilters');
  bar.innerHTML = cats.map((c, i) =>
    `<button type="button" class="cc-pill${i ? '' : ' active'}" data-cat="${i ? c : 'all'}" aria-pressed="${i === 0}">${c}</button>`).join('');
  bar.addEventListener('click', e => {
    const pill = e.target.closest('.cc-pill');
    if (!pill) return;
    $$('.cc-pill', bar).forEach(p => {
      p.classList.toggle('active', p === pill);
      p.setAttribute('aria-pressed', String(p === pill));
    });
    const cat = pill.dataset.cat;
    $$('.cc-card', grid).forEach(card => {
      card.hidden = cat !== 'all' && card.dataset.cat !== cat;
    });
  });
}

/* Header: shrink on scroll, full-screen mobile menu */
function initHeader() {
  const header = $('#ccHeader');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const btn = $('.cc-menu-toggle');
  const nav = $('#siteNav');
  const setOpen = open => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
}

/* Custom cursor: transparent ring, chocolate bubble trail and click burst */
const BUBBLE_COLORS = ['#6B3E26', '#8B5A3C', '#C17A42', '#F0B5A5', '#FBF5ED', '#4A2A1C'];
function initCursor() {
  if (!finePointer) return;
  document.body.classList.add('has-cursor');
  const cursor = $('#ccCursor'), dot = $('#ccDot');
  const layer = document.createElement('div');
  layer.className = 'cc-bubbles';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  cursor.style.opacity = '0';
  dot.style.opacity = '0';

  let count = 0;
  const bubble = (x, y, o = {}) => {
    if (count > 80 || reduceMotion) return;
    const b = document.createElement('span');
    const size = o.size ?? (4 + Math.random() * 9);
    b.className = 'cc-bubble';
    b.style.left = x + 'px';
    b.style.top = y + 'px';
    b.style.width = b.style.height = size + 'px';
    b.style.setProperty('--bc', BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)]);
    b.style.setProperty('--dx', ((Math.random() - 0.5) * (o.spread ?? 36)) + 'px');
    b.style.setProperty('--rise', ((o.rise ?? 36) + Math.random() * 40) + 'px');
    b.style.setProperty('--dur', ((o.dur ?? 800) + Math.random() * 500) + 'ms');
    layer.appendChild(b);
    count++;
    b.addEventListener('animationend', () => { b.remove(); count--; });
  };

  let mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
  let lastX = -99, lastY = -99, lastT = 0;
  window.addEventListener('pointermove', e => {
    cursor.style.opacity = '';
    dot.style.opacity = '';
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    const now = performance.now();
    if (now - lastT > 45 && Math.hypot(mx - lastX, my - lastY) > 7) {
      bubble(mx + (Math.random() - 0.5) * 10, my + (Math.random() - 0.5) * 6);
      lastT = now; lastX = mx; lastY = my;
    }
  });
  window.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    for (let i = 0; i < 9; i++) bubble(e.clientX, e.clientY, { size: 7 + Math.random() * 13, spread: 130, rise: 60, dur: 1000 });
  });
  (function loop() {
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();

  const hot = 'a, button, .cc-card, .cc-gallery button';
  document.addEventListener('pointerover', e => {
    const t = e.target.closest(hot);
    if (!t) return;
    cursor.classList.add('is-hover');
    if (t.dataset.cursor) { cursor.dataset.label = t.dataset.cursor; cursor.classList.add('is-label'); }
    else cursor.classList.remove('is-label');
  });
  document.addEventListener('pointerout', e => {
    if (e.target.closest(hot)) cursor.classList.remove('is-hover', 'is-label');
  });
}

/* Scroll reveals, stat count-up */
function initMotion() {
  if (!hasGsap || reduceMotion || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  gsap.utils.toArray('.cc-grid .cc-card').forEach((el, i) => {
    gsap.from(el, { y: 30, opacity: 0, duration: 0.7, delay: (i % 3) * 0.08, ease: 'power3.out', clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  gsap.utils.toArray('.cc-stat strong').forEach(el => {
    const raw = el.textContent.trim();
    const num = Number(raw);
    if (raw === '' || Number.isNaN(num) || String(num) !== raw) return;
    const o = { v: 0 };
    gsap.to(o, { v: num, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v); },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initCursor();
  initHero();
  initTrack();
  initGallery();
  initMenuPage();
  initMotion();
});
