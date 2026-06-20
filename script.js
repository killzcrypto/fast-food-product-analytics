/* ============================================================
   FAST FOOD PRODUCT ANALYTICS — Script
   Data rendering · Filtering · Chart.js charts
   ============================================================ */

// ── Deferred init (runs after DOM + Chart.js + data.js load) ──
document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  renderBrandCards();
  renderLatestProducts();
  renderProductCards(products);
  updateHeroStats();
  initHeroParallax();
});

// ── Filter state ──────────────────────────────────────────
let currentFilters = {
  brand: "",
  category: "",
  priceMin: "",
  priceMax: "",
};

// ── Populate filter dropdowns ─────────────────────────────
function initFilters() {
  const brandSelect = document.getElementById("filterBrand");
  const categorySelect = document.getElementById("filterCategory");

  brands.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandSelect.appendChild(opt);
  });

  categories.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categorySelect.appendChild(opt);
  });

  // Attach event listeners
  brandSelect.addEventListener("change", onFilterChange);
  categorySelect.addEventListener("change", onFilterChange);
  document.getElementById("filterPriceMin").addEventListener("input", debounce(onFilterChange, 300));
  document.getElementById("filterPriceMax").addEventListener("input", debounce(onFilterChange, 300));
}

// ── Debounce helper ───────────────────────────────────────
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ── Filter change handler ────────────────────────────────
function onFilterChange() {
  currentFilters.brand = document.getElementById("filterBrand").value;
  currentFilters.category = document.getElementById("filterCategory").value;
  currentFilters.priceMin = document.getElementById("filterPriceMin").value;
  currentFilters.priceMax = document.getElementById("filterPriceMax").value;

  const filtered = products.filter((p) => {
    if (currentFilters.brand && p.brand !== currentFilters.brand) return false;
    if (currentFilters.category && p.category !== currentFilters.category) return false;
    const min = parseFloat(currentFilters.priceMin);
    if (!Number.isNaN(min) && p.price < min) return false;
    const max = parseFloat(currentFilters.priceMax);
    if (!Number.isNaN(max) && p.price > max) return false;
    return true;
  });

  renderProductCards(filtered);
}

// ── Brand overview cards ──────────────────────────────────
function renderBrandCards() {
  const grid = document.getElementById("brandGrid");
  grid.innerHTML = "";

  const brandInfo = brands.map((brand) => {
    const brandProducts = products.filter((p) => p.brand === brand);
    const avgPrice =
      brandProducts.reduce((sum, p) => sum + p.price, 0) / brandProducts.length;
    const catSet = new Set(brandProducts.map((p) => p.category));
    return {
      brand,
      count: brandProducts.length,
      avgPrice: avgPrice,
      categories: catSet.size,
    };
  });

  brandInfo.forEach((info) => {
    const link = document.createElement("a");
    link.className = "brand-card";

    const slug = brandToSlug(info.brand);
    link.href = `${slug}.html`;

    const dotClass =
      slug.includes("mcdonald") ? "mcdonalds" : slug.includes("kfc") ? "kfc" : "burgerking";

    link.innerHTML = `
      <div class="brand-card__name">
        <span class="brand-card__dot brand-card__dot--${dotClass}"></span>
        ${info.brand}
      </div>
      <div class="brand-card__stats">
        <div class="brand-card__stat">
          <span class="brand-card__stat-value">${info.count}</span>
          <span class="brand-card__stat-label">商品</span>
        </div>
        <div class="brand-card__stat">
          <span class="brand-card__stat-value">¥${info.avgPrice.toFixed(1)}</span>
          <span class="brand-card__stat-label">均价</span>
        </div>
        <div class="brand-card__stat">
          <span class="brand-card__stat-value">${info.categories}</span>
          <span class="brand-card__stat-label">品类</span>
        </div>
      </div>
    `;
    grid.appendChild(link);
  });
}

// ── Product cards ────────────────────────────────────────
function renderProductCards(list) {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("productCount");
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="product-card" style="grid-column:1/-1;text-align:center;padding:48px 20px;color:var(--color-text-light);">
        没有匹配的商品，请调整筛选条件。
      </div>
    `;
    countEl.textContent = "0 件商品";
    return;
  }

  countEl.textContent = `${list.length} 件商品`;

  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const badges = [];
    if (p.promotion) badges.push('<span class="product-card__badge">促销</span>');
    if (p.isNew) badges.push('<span class="product-card__badge product-card__badge--new">New</span>');

    card.innerHTML = `
      <div class="product-card__header">
        <span class="product-card__name">${escapeHTML(p.name)}</span>
        <span>${badges.join(" ")}</span>
      </div>
      <div class="product-card__meta">
        <span class="product-card__brand-tag">${escapeHTML(p.brand)}</span>
        <span class="product-card__category-tag">${escapeHTML(p.category)}</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__datum">
          <span class="product-card__datum-label">价格</span>
          <span class="product-card__datum-value">¥${p.price.toFixed(1)}</span>
        </div>
        <div class="product-card__datum">
          <span class="product-card__datum-label">热量</span>
          <span class="product-card__datum-value">${p.calories} kcal</span>
        </div>
        <div class="product-card__datum">
          <span class="product-card__datum-label">蛋白质</span>
          <span class="product-card__datum-value">${p.protein} g</span>
        </div>
      </div>
      <div class="product-card__date">
        <span>📅 上架 ${formatDate(p.releaseDate)}</span>
        <span>🔄 更新 ${formatDate(p.lastUpdated)}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── Basic HTML escaping ──────────────────────────────────
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ── Latest Products ──────────────────────────────────────
function renderLatestProducts() {
  const grid = document.getElementById("latestGrid");
  if (!grid) return;

  const countEl = document.getElementById("latestCount");
  grid.innerHTML = "";

  // newestProducts is defined in data.js — top 6 by releaseDate
  if (typeof newestProducts === "undefined" || newestProducts.length === 0) {
    grid.innerHTML = `
      <div class="latest-card" style="grid-column:1/-1;text-align:center;padding:48px 20px;color:var(--color-text-light);">
        暂无新品数据。
      </div>
    `;
    if (countEl) countEl.textContent = "0 件新品";
    return;
  }

  if (countEl) countEl.textContent = `${newestProducts.length} 件新品`;

  newestProducts.forEach((p) => {
    const card = document.createElement("div");
    card.className = "latest-card";

    card.innerHTML = `
      <div class="latest-card__header">
        <span class="latest-card__name">${escapeHTML(p.name)}</span>
        <span class="latest-card__new-badge">New</span>
      </div>
      <div class="latest-card__meta">
        <span class="latest-card__brand-tag">${escapeHTML(p.brand)}</span>
        <span class="latest-card__category-tag">${escapeHTML(p.category)}</span>
      </div>
      <div class="latest-card__date">
        上架日期 ${formatDate(p.releaseDate)}
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── Hero Stats Update ────────────────────────────────────
function updateHeroStats() {
  const heroBrands = document.getElementById("heroBrands");
  const heroProducts = document.getElementById("heroProducts");
  const heroCategories = document.getElementById("heroCategories");

  if (heroBrands) heroBrands.textContent = brands.length;
  if (heroProducts) heroProducts.textContent = products.length;
  if (heroCategories) heroCategories.textContent = categories.length;
}

// ── Date formatter ─────────────────────────────────────
function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// ── Hero parallax scroll effect ─────────────────────────
function initHeroParallax() {
  const heroBg = document.getElementById("heroBg");
  if (!heroBg) return;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const heroHeight = heroBg.parentElement.offsetHeight;
    const progress = Math.min(scrollY / heroHeight, 1);

    // Fade: opacity goes from 1 → 0.3 as user scrolls down
    heroBg.style.opacity = 1 - progress * 0.7;
    // Move up slightly
    heroBg.style.transform = `translateY(${scrollY * 0.25}px)`;
  }, { passive: true });
}

// ── Brand name to URL slug ──────────────────────────────
function brandToSlug(brand) {
  const s = brand.toLowerCase().replace(/['\s]/g, "");
  if (s.includes("mcdonald")) return "mcdonalds";
  if (s.includes("kfc")) return "kfc";
  if (s.includes("burger") || s.includes("king")) return "burgerking";
  return s;
}
