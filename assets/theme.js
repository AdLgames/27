// 27700 Studio — Storefront Interactions (AJAX Cart Drawer, Variants, Mobile Nav, Concierge Lume Sync)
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

// Mobile nav toggle
const menuBtn = document.getElementById('MobileMenuToggle');
const siteNav = document.getElementById('SiteNav');
if (menuBtn && siteNav) {
  menuBtn.addEventListener('click', () => {
    const open = siteNav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

// Concierge Lume toggle broadcasts to Watch Studio
const conciergeLume = document.getElementById('ConciergeLumeBtn');
const applyLume = (mode) => {
  const next = mode === 'night' ? 'night' : 'day';
  document.documentElement.setAttribute('data-lume', next);
  if (conciergeLume) conciergeLume.setAttribute('aria-pressed', String(next === 'night'));
  window.dispatchEvent(new CustomEvent('studio:lume', { detail: { mode: next } }));
};
if (conciergeLume) {
  conciergeLume.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-lume') === 'night' ? 'night' : 'day';
    applyLume(current === 'night' ? 'day' : 'night');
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

// Slide-over AJAX Cart Drawer
const drawer = document.getElementById('CartDrawer');
const drawerBody = document.getElementById('CartDrawerBody');
const drawerSubtotal = document.getElementById('CartDrawerSubtotal');
const updateCartCount = (count) => {
  document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = String(count); });
};

const renderDrawer = (cart) => {
  updateCartCount(cart.item_count || 0);
  if (drawerSubtotal) drawerSubtotal.textContent = moneyFmt(cart.total_price || 0);
  if (!drawerBody) return;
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
            <button type="button" class="qty-btn" data-qty-change="${item.key}" data-qty="${item.quantity - 1}" aria-label="Decrease quantity">&minus;</button>
            <span class="mono-meta">${item.quantity}</span>
            <button type="button" class="qty-btn" data-qty-change="${item.key}" data-qty="${item.quantity + 1}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <span class="mono-meta">${moneyFmt(item.final_line_price)}</span>
      </div>`;
  }).join('');

  drawerBody.querySelectorAll('[data-qty-change]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const key = btn.dataset.qtyChange;
      const qty = Math.max(0, Number(btn.dataset.qty || 0));
      const res = await fetch(`${cfg.cartChangeUrl}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ id: key, quantity: qty })
      });
      if (res.ok) renderDrawer(await res.json());
    });
  });
};

const fetchCart = async () => {
  const res = await fetch(`${cfg.cartUrl}.js`, { headers: { Accept: 'application/json' } });
  if (res.ok) renderDrawer(await res.json());
};

const openDrawer = () => {
  if (!drawer) return;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  fetchCart();
};
const closeDrawer = () => {
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('[data-cart-open]').forEach((el) => el.addEventListener('click', openDrawer));
document.querySelectorAll('[data-cart-close]').forEach((el) => el.addEventListener('click', closeDrawer));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

if (cfg.enableCartDrawer && drawer) {
  document.querySelectorAll('.product-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const res = await fetch(`${cfg.cartAddUrl}.js`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd
      });
      if (res.ok) {
        openDrawer();
      } else {
        window.location.href = cfg.cartUrl;
      }
    });
  });
}
