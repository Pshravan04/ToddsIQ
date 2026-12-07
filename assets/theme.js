/**
 * ToddsIQ™ Theme — theme.js
 * Vanilla JS. No jQuery. No external libraries.
 */

/* ── 1. Utility ────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── 2. DOM Ready ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initAnnouncement();
  initMobileMenu();
  initCartDrawer();
  initHeroSlider();
  initBeforeAfterSlider();
  initFAQ();
  initScrollReveal();
  initProductGallery();
  initVariantSelector();
  initQuantitySelectors();
  initStickyAtc();
  initNewsletterForms();
  initProductPageForms();
  initProductRecommendations();
});

/* ── 3. Countdown Timer (announcement bar) ─────────────────── */
function initAnnouncement() {
  const el = $('#AnnCountdown');
  if (!el) return;
  const KEY = 'tiq_cd_end';
  let end = sessionStorage.getItem(KEY);
  if (!end) {
    end = Math.floor(Date.now() / 1000) + 86400;
    sessionStorage.setItem(KEY, end);
  }
  function tick() {
    let r = Math.max(0, end - Math.floor(Date.now() / 1000));
    const h = Math.floor(r / 3600); r %= 3600;
    const m = Math.floor(r / 60); const s = r % 60;
    el.textContent = [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
  }
  tick();
  setInterval(tick, 1000);
}

/* ── 4. Mobile Menu ────────────────────────────────────────── */
function initMobileMenu() {
  const btn    = $('#MobileMenuBtn');
  const drawer = $('#MobileMenuDrawer');
  const close  = $('#MobileMenuClose');
  const overlay = $('#ThemeOverlay');
  if (!btn || !drawer) return;

  function open() {
    drawer.classList.add('is-open');
    overlay.classList.add('is-visible');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', open);
  close?.addEventListener('click', closeMenu);
  overlay.addEventListener('click', () => {
    closeMenu();
    closeCart();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeCart(); } });
}

/* ── 5. Cart Drawer ────────────────────────────────────────── */
function openCart() {
  const drawer  = $('#CartDrawer');
  const overlay = $('#ThemeOverlay');
  if (!drawer) return;
  drawer.classList.add('is-open');
  overlay.classList.add('is-visible');
  document.body.style.overflow = 'hidden';
  drawer.setAttribute('aria-hidden', 'false');
}
function closeCart() {
  const drawer  = $('#CartDrawer');
  const overlay = $('#ThemeOverlay');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  document.body.style.overflow = '';
  drawer.setAttribute('aria-hidden', 'true');
}

function initCartDrawer() {
  $$('[data-cart-open]').forEach(btn => btn.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(btn => btn.addEventListener('click', closeCart));

  // Quantity buttons inside drawer
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-qty-change]');
    if (!btn) return;
    const key   = btn.dataset.lineKey;
    const delta = parseInt(btn.dataset.qtyChange, 10);
    const display = btn.closest('.qty-control, .quantity-control-lg')?.querySelector('[data-qty-display]');
    if (!display) return;
    const newQty = Math.max(0, parseInt(display.textContent, 10) + delta);
    await updateCartLine(key, newQty);
  });

  // Remove button
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-cart-remove]');
    if (!btn) return;
    await updateCartLine(btn.dataset.cartRemove, 0);
  });
}

async function addToCart(variantId, quantity = 1, properties = {}) {
  try {
    const res = await fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: variantId, quantity, properties }),
    });
    if (!res.ok) throw new Error('Add to cart failed');
    await refreshCart();
    openCart();
  } catch (err) {
    console.error('[ToddsIQ] addToCart error:', err);
  }
}

async function updateCartLine(key, quantity) {
  try {
    await fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: key, quantity }),
    });
    await refreshCart();
  } catch (err) {
    console.error('[ToddsIQ] updateCartLine error:', err);
  }
}

async function refreshCart() {
  try {
    const res  = await fetch('/?sections=cart-drawer');
    const data = await res.json();
    const html = data['cart-drawer'];
    if (!html) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = html;

    // Swap cart drawer content
    const newDrawer = tmp.querySelector('#CartDrawer');
    const oldDrawer = document.getElementById('CartDrawer');
    if (newDrawer && oldDrawer) {
      oldDrawer.innerHTML = newDrawer.innerHTML;
    }

    // Update cart count badge
    const cartRes  = await fetch('/cart.js');
    const cartData = await cartRes.json();
    $$('[data-cart-count]').forEach(el => {
      el.textContent = cartData.item_count;
      el.style.display = cartData.item_count > 0 ? '' : 'none';
    });
  } catch (err) {
    console.error('[ToddsIQ] refreshCart error:', err);
  }
}

/* ── 6. Hero Slider ────────────────────────────────────────── */
function initHeroSlider() {
  const slider = $('#HeroSlider');
  if (!slider) return;
  const slides = $$('.hero-slide', slider);
  const dots   = $$('.hero-slider__dot', slider);
  const prev   = $('#HeroSliderPrev');
  const next   = $('#HeroSliderNext');
  if (slides.length < 2) return;

  let current = 0;
  let timer;

  function goTo(idx) {
    slides[current].hidden = true;
    slides[current].setAttribute('aria-hidden', 'true');
    dots[current]?.classList.remove('is-active');
    current = (idx + slides.length) % slides.length;
    slides[current].hidden = false;
    slides[current].setAttribute('aria-hidden', 'false');
    dots[current]?.classList.add('is-active');
  }
  function advance() { goTo(current + 1); }
  function startAuto() { timer = setInterval(advance, 5000); }
  function stopAuto()  { clearInterval(timer); }

  // Init
  slides.forEach((s, i) => {
    s.hidden = i !== 0;
    s.setAttribute('aria-hidden', i !== 0 ? 'true' : 'false');
  });
  dots[0]?.classList.add('is-active');

  prev?.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  next?.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); }));

  // Pause on hover / focus
  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);
  slider.addEventListener('focusin',  stopAuto);
  slider.addEventListener('focusout', startAuto);

  // Swipe support
  let startX = 0;
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { stopAuto(); goTo(dx < 0 ? current + 1 : current - 1); startAuto(); }
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) startAuto();
}

/* ── 7. Before / After Slider ──────────────────────────────── */
function initBeforeAfterSlider() {
  $$('.before-after').forEach(el => {
    const afterEl  = el.querySelector('.before-after__after');
    const handle   = el.querySelector('.before-after__handle');
    if (!afterEl || !handle) return;

    function setPosition(pct) {
      pct = Math.min(100, Math.max(0, pct));
      afterEl.style.width = pct + '%';
      handle.style.left   = pct + '%';
    }
    setPosition(50);

    function getPercent(clientX) {
      const rect = el.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    }

    let dragging = false;
    const onMove = e => {
      if (!dragging) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      setPosition(getPercent(x));
    };
    handle.addEventListener('mousedown',  () => { dragging = true; });
    handle.addEventListener('touchstart', () => { dragging = true; }, { passive: true });
    window.addEventListener('mouseup',   () => { dragging = false; });
    window.addEventListener('touchend',  () => { dragging = false; });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });
  });
}

/* ── 8. FAQ Accordion ──────────────────────────────────────── */
function initFAQ() {
  $$('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // Close all
      $$('.faq-question').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        const ans = document.getElementById(b.getAttribute('aria-controls'));
        if (ans) ans.classList.remove('faq-answer--open');
      });
      // Open clicked (toggle)
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        const ans = document.getElementById(btn.getAttribute('aria-controls'));
        if (ans) ans.classList.add('faq-answer--open');
      }
    });
  });
}

/* ── 9. Scroll Reveal ──────────────────────────────────────── */
function initScrollReveal(ctx = document) {
  const targets = $$('.reveal', ctx);
  if (!targets.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(el => obs.observe(el));
}

/* ── 10. Product Gallery ───────────────────────────────────── */
function initProductGallery() {
  const gallery = $('#ProductGallery');
  if (!gallery) return;
  const mainImg = gallery.querySelector('[data-main-image]');
  if (!mainImg) return;
  $$('[data-thumb-url]', gallery).forEach(thumb => {
    thumb.addEventListener('click', () => {
      mainImg.src = thumb.dataset.thumbUrl;
      mainImg.srcset = thumb.dataset.thumbSrcset || '';
      $$('[data-thumb-url]', gallery).forEach(t => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
    });
  });
}

/* ── 11. Variant Selector ──────────────────────────────────── */
function initVariantSelector() {
  const form = $('#ProductForm');
  if (!form) return;
  const variantInput = form.querySelector('[name="id"]');
  const priceEl      = form.querySelector('[data-product-price]');
  const compareEl    = form.querySelector('[data-compare-price]');
  const saveBadge    = form.querySelector('[data-save-badge]');
  const atcBtn       = form.querySelector('[data-atc-btn]');

  $$('[data-variant-opt]', form).forEach(opt => {
    opt.addEventListener('click', () => {
      // Clear active in same option group
      const group = opt.dataset.optionGroup;
      $$(`[data-option-group="${group}"]`, form).forEach(o => o.classList.remove('is-active'));
      opt.classList.add('is-active');

      // Find matching variant
      const selected = {};
      $$('[data-variant-opt].is-active', form).forEach(o => {
        selected[o.dataset.optionGroup] = o.dataset.optionValue;
      });

      const variants = JSON.parse(form.dataset.variants || '[]');
      const match = variants.find(v => v.options.every((val, i) => selected[`option${i + 1}`] === val));

      if (match) {
        variantInput.value = match.id;
        if (priceEl)   priceEl.textContent   = formatMoney(match.price);
        if (compareEl) compareEl.textContent = match.compare_at_price ? formatMoney(match.compare_at_price) : '';
        if (saveBadge && match.compare_at_price > match.price) {
          const pct = Math.round((1 - match.price / match.compare_at_price) * 100);
          saveBadge.textContent = `Save ${pct}%`;
          saveBadge.hidden = false;
        } else if (saveBadge) { saveBadge.hidden = true; }
        if (atcBtn) atcBtn.disabled = !match.available;
      }
    });
  });
}

/* ── 12. Quantity Selectors ────────────────────────────────── */
function initQuantitySelectors() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-qty-action]');
    if (!btn) return;
    const wrap   = btn.closest('[data-qty-wrapper]');
    const display = wrap?.querySelector('[data-qty-display]');
    const input   = wrap?.querySelector('input[type="number"], [data-qty-input]');
    if (!display) return;
    const val = parseInt(display.textContent || input?.value || 1, 10);
    const newVal = btn.dataset.qtyAction === 'inc' ? val + 1 : Math.max(1, val - 1);
    display.textContent = newVal;
    if (input) input.value = newVal;
  });
}

/* ── 13. Sticky ATC (mobile product page) ──────────────────── */
function initStickyAtc() {
  const sticky = $('#StickyAtc');
  const trigger = $('#ProductFormATC');
  if (!sticky || !trigger) return;
  const obs = new IntersectionObserver(entries => {
    sticky.style.display = entries[0].isIntersecting ? 'none' : 'flex';
  }, { threshold: 0 });
  obs.observe(trigger);
  sticky.querySelector('[data-sticky-atc]')?.addEventListener('click', () => {
    trigger.click();
  });
}

/* ── 14. Product Page Add to Cart ───────────────────────────── */
function initProductPageForms() {
  $$('[data-product-form]').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const id  = form.querySelector('[name="id"]')?.value;
      const qty = parseInt(form.querySelector('[name="quantity"]')?.value || 1, 10);
      if (!id) return;
      const btn = form.querySelector('[data-atc-btn]');
      if (btn) { btn.disabled = true; btn.textContent = 'Adding…'; }
      await addToCart(id, qty);
      if (btn) { btn.disabled = false; btn.textContent = 'Add to Cart'; }
    });
  });
}

/* ── 15. Newsletter / Email Signup ──────────────────────────── */
function initNewsletterForms() {
  $$('[data-newsletter-form]').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email = form.querySelector('[type="email"]')?.value;
      if (!email) return;
      const success = form.querySelector('[data-newsletter-success]');
      try {
        const res = await fetch('/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            form_type: 'customer',
            utf8: '✓',
            'contact[email]': email,
            'contact[tags]': 'newsletter',
          }),
        });
        if (res.ok && success) { success.hidden = false; form.reset(); }
      } catch {}
    });
  });
}

/* ── 16. Product Recommendations ───────────────────────────── */
function initProductRecommendations() {
  $$('[data-product-recommendations]').forEach(container => {
    const url = container.dataset.url;
    if (!url) return;

    const obs = new IntersectionObserver(async entries => {
      if (!entries[0].isIntersecting) return;
      obs.unobserve(container);
      try {
        const res = await fetch(url);
        if (!res.ok) return;
        const html = await res.text();
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        const fresh = tmp.querySelector('[data-product-recommendations]');
        if (fresh && fresh.querySelectorAll('.product-card').length > 0) {
          container.innerHTML = fresh.innerHTML;
          initScrollReveal(container);
        }
      } catch (err) {
        console.error('[ToddsIQ] productRecommendations error:', err);
      }
    }, { rootMargin: '0px 0px 400px 0px' });

    obs.observe(container);
  });
}

/* ── 17. Money formatting ───────────────────────────────────── */
function formatMoney(cents) {
  const amount = (cents / 100).toFixed(2);
  return `$${amount}`;
}
