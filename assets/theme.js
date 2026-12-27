// 27700 Studio — Storefront Interactions (AJAX Cart Drawer, Variants, Mobile Nav, Studio Lume Sync)
const cfg = window.studioConfig || {
  cartUrl: '/cart',
  cartAddUrl: '/cart/add',
  cartChangeUrl: '/cart/change',
  currency: 'GBP',
  enableCartDrawer: true
};

const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const moneyFmt = (cents) => {
  try {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: cfg.currency || 'GBP' }).format((cents || 0) / 100);
  } catch {
    return `£${((cents || 0) / 100).toFixed(2)}`;
  }
};

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Mobile nav toggle & desktop dropdown dismiss (F20, A11)
const menuBtn = document.getElementById('MobileMenuToggle');
const siteNav = document.getElementById('SiteNav');
const closeNavDropdowns = ({ except = null, restoreFocus = false } = {}) => {
  if (!siteNav) return false;
  let closed = false;
  siteNav.querySelectorAll('.site-nav__dropdown[open]').forEach((detailsEl) => {
    if (detailsEl === except) return;
    detailsEl.removeAttribute('open');
    closed = true;
    if (restoreFocus) {
      const summary = detailsEl.querySelector('summary');
      if (summary) summary.focus();
    }
  });
  return closed;
};

const closeMenu = ({ restoreFocus = false } = {}) => {
  closeNavDropdowns();
  if (!menuBtn || !siteNav || !siteNav.classList.contains('is-open')) return;
  siteNav.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  if (menuBtn.dataset.labelOpen) menuBtn.setAttribute('aria-label', menuBtn.dataset.labelOpen);
  if (restoreFocus) menuBtn.focus();
};

if (siteNav) {
  siteNav.querySelectorAll('.site-nav__dropdown').forEach((detailsEl) => {
    detailsEl.addEventListener('toggle', () => {
      if (detailsEl.open) closeNavDropdowns({ except: detailsEl });
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-nav__dropdown')) closeNavDropdowns();
    if (siteNav.classList.contains('is-open') && !e.target.closest('.site-header')) closeMenu();
  });
}

if (menuBtn && siteNav) {
  menuBtn.addEventListener('click', () => {
    const open = siteNav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    const nextLabel = open ? menuBtn.dataset.labelClose : menuBtn.dataset.labelOpen;
    if (nextLabel) menuBtn.setAttribute('aria-label', nextLabel);
    if (!open) closeNavDropdowns();
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });
}

// Studio Quick Bar Lume toggle broadcasts to Watch Studio with live announcement & viewport scroll (F12)
const conciergeLume = document.getElementById('ConciergeLumeBtn');
const lumeStatusEl = document.getElementById('StudioLumeStatus');
const applyLume = (mode, { announce = false, scrollToStudio = false } = {}) => {
  const next = mode === 'night' ? 'night' : 'day';
  document.documentElement.setAttribute('data-lume', next);
  if (conciergeLume) conciergeLume.setAttribute('aria-pressed', String(next === 'night'));
  if (announce && lumeStatusEl) {
    lumeStatusEl.textContent = next === 'night'
      ? 'Super-LumiNova night preview enabled.'
      : 'Daylight studio view enabled.';
  }
  window.dispatchEvent(new CustomEvent('studio:lume', { detail: { mode: next } }));
  if (scrollToStudio) {
    const stageEl = document.getElementById('WatchStage');
    const studioEl = document.getElementById('studio');
    if (stageEl && studioEl) {
      const rect = stageEl.getBoundingClientRect();
      const inView = rect.bottom > 80 && rect.top < window.innerHeight - 80;
      if (!inView) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        studioEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }
};
if (conciergeLume) {
  conciergeLume.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-lume') === 'night' ? 'night' : 'day';
    applyLume(current === 'night' ? 'day' : 'night', { announce: true, scrollToStudio: true });
  });
}

// Variant selector live price/SKU/availability sync
document.querySelectorAll('[data-product-section]').forEach((section) => {
  const select = section.querySelector('[data-variant-select]');
  const priceEl = section.querySelector('[data-product-price]');
  const skuEl = section.querySelector('[data-product-sku]');
  const addBtn = section.querySelector('[data-add-to-cart]');
  if (!select) return;
  select.addEventListener('change', () => {
    const opt = select.options[select.selectedIndex];
    if (!opt) return;
    if (priceEl && opt.dataset.price) priceEl.textContent = opt.dataset.price;
    if (skuEl) skuEl.textContent = opt.dataset.sku ? `SKU: ${opt.dataset.sku}` : '';
    if (addBtn) {
      const avail = opt.dataset.available === 'true';
      addBtn.disabled = !avail;
      addBtn.textContent = avail ? 'Add to bag' : 'Sold out';
    }
  });
});

// Slide-over AJAX Cart Drawer with inert, focus trap, scroll lock, and error recovery (F19)
const drawer = document.getElementById('CartDrawer');
const drawerPanel = drawer ? drawer.querySelector('.cart-drawer__panel') : null;
const drawerBody = document.getElementById('CartDrawerBody');
const drawerSubtotal = document.getElementById('CartDrawerSubtotal');
const cartCountStatus = document.getElementById('CartCountStatus');
let lastDrawerTrigger = null;
let lastCartCount = (() => {
  const firstCount = document.querySelector('[data-cart-count]');
  return firstCount ? Number(firstCount.textContent || 0) : null;
})();

const updateCartCount = (count) => {
  const nextCount = Number(count || 0);
  document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = String(nextCount); });
  if (cartCountStatus && lastCartCount !== null && nextCount !== lastCartCount) {
    cartCountStatus.textContent = `Bag updated: ${nextCount} ${nextCount === 1 ? 'item' : 'items'}.`;
  }
  lastCartCount = nextCount;
};

const renderDrawerError = (message) => {
  if (!drawerBody) return;
  drawerBody.setAttribute('aria-busy', 'false');
  drawerBody.innerHTML = `
    <div class="cart-drawer__error" role="alert">
      <p>${esc(message)}</p>
      <div class="cart-drawer__error-actions">
        <button type="button" class="btn btn--outline" data-cart-retry>Try again</button>
        <a href="${esc(cfg.cartUrl)}" class="link-underline">Open full bag page</a>
      </div>
    </div>`;
  const retryBtn = drawerBody.querySelector('[data-cart-retry]');
  if (retryBtn) retryBtn.addEventListener('click', fetchCart);
};

const renderDrawer = (cart) => {
  updateCartCount(cart.item_count || 0);
  if (drawerSubtotal) drawerSubtotal.textContent = moneyFmt(cart.total_price || 0);
  if (!drawerBody) return;
  drawerBody.setAttribute('aria-busy', 'false');
  if (!cart.items || cart.items.length === 0) {
    drawerBody.innerHTML = '<p class="muted-note">Your bag is currently empty.</p>';
    return;
  }
  drawerBody.innerHTML = cart.items.map((item) => {
    const variantLine = item.variant_title && item.variant_title !== 'Default Title'
      ? `<p class="mono-meta">${esc(item.variant_title)}</p>` : '';
    return `
      <div class="drawer-item">
        <div>
          <p class="drawer-item__title">${esc(item.product_title)}</p>
          ${variantLine}
          <div class="drawer-item__qty">
            <button type="button" class="qty-btn" data-qty-change="${esc(item.key)}" data-qty="${item.quantity - 1}" aria-label="Decrease quantity">&minus;</button>
            <span class="mono-meta">${item.quantity}</span>
            <button type="button" class="qty-btn" data-qty-change="${esc(item.key)}" data-qty="${item.quantity + 1}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <span class="mono-meta">${moneyFmt(item.final_line_price)}</span>
      </div>`;
  }).join('');

  drawerBody.querySelectorAll('[data-qty-change]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const key = btn.dataset.qtyChange;
      const qty = Math.max(0, Number(btn.dataset.qty || 0));
      drawerBody.querySelectorAll('.qty-btn').forEach((b) => { b.disabled = true; });
      drawerBody.setAttribute('aria-busy', 'true');
      try {
        const res = await fetch(`${cfg.cartChangeUrl}.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ id: key, quantity: qty })
        });
        if (!res.ok) throw new Error('Unable to update bag quantity.');
        renderDrawer(await res.json());
      } catch {
        renderDrawerError('Could not update your bag. Check your connection and try again.');
      }
    });
  });
};

const fetchCart = async () => {
  if (drawerBody) {
    drawerBody.setAttribute('aria-busy', 'true');
    drawerBody.innerHTML = '<p class="muted-note">Loading your bag&hellip;</p>';
  }
  try {
    const res = await fetch(`${cfg.cartUrl}.js`, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('Unable to load bag.');
    renderDrawer(await res.json());
  } catch {
    renderDrawerError('Could not load your bag. Please try again or open the full bag page.');
  }
};

const trapDrawerFocus = (e) => {
  if (e.key !== 'Tab' || !drawer || !drawer.classList.contains('is-open') || !drawerPanel) return;
  const focusables = Array.from(drawerPanel.querySelectorAll(FOCUSABLE_SELECTOR));
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && (document.activeElement === first || !drawerPanel.contains(document.activeElement))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
};

const openDrawer = (triggerEl = null) => {
  if (!drawer) return;
  closeMenu();
  lastDrawerTrigger = triggerEl || document.activeElement;
  drawer.removeAttribute('inert');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-drawer-open');
  const initialFocus = drawer.querySelector('[data-cart-initial-focus]') || drawerPanel?.querySelector(FOCUSABLE_SELECTOR);
  if (initialFocus) initialFocus.focus();
  fetchCart();
};

const closeDrawer = () => {
  if (!drawer || !drawer.classList.contains('is-open')) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  document.body.classList.remove('is-drawer-open');
  if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === 'function') {
    lastDrawerTrigger.focus();
  }
  lastDrawerTrigger = null;
};

document.querySelectorAll('[data-cart-open]').forEach((el) => {
  el.addEventListener('click', () => openDrawer(el));
});
document.querySelectorAll('[data-cart-close]').forEach((el) => el.addEventListener('click', closeDrawer));

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    } else if (!closeNavDropdowns({ restoreFocus: true })) {
      closeMenu({ restoreFocus: true });
    }
    return;
  }
  trapDrawerFocus(e);
});

if (cfg.enableCartDrawer && drawer) {
  document.querySelectorAll('.product-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const fd = new FormData(form);
        const res = await fetch(`${cfg.cartAddUrl}.js`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: fd
        });
        if (res.ok) {
          openDrawer(submitBtn);
        } else {
          window.location.href = cfg.cartUrl;
        }
      } catch {
        window.location.href = cfg.cartUrl;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  });
}
