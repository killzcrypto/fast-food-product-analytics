/* ============================================================
   BRAND PAGE — Shared Script
   Item rendering · "New Products Only" filter
   ============================================================ */

// Read brand slug from <body data-brand="...">
const BRAND_SLUG = document.body.dataset.brand || "";

document.addEventListener("DOMContentLoaded", () => {
  // Map slug → display name
  const brandNameMap = {
    mcdonalds: "McDonald's",
    kfc: "KFC",
    burgerking: "Burger King",
  };
  const brandName = brandNameMap[BRAND_SLUG] || BRAND_SLUG;

  // Set page title
  document.getElementById("brandTitle").textContent = brandName;

  // Filter products for this brand
  const brandProducts = products.filter((p) => {
    const slug = brandToSlug(p.brand);
    return slug === BRAND_SLUG;
  });

  document.getElementById("brandCount").textContent = `${brandProducts.length} 件商品`;

  // Render initial list
  renderBrandProductCards(brandProducts, "all");

  // Populate category filter
  const catSelect = document.getElementById("brandFilterCategory");
  if (catSelect) {
    const cats = [...new Set(brandProducts.map((p) => p.category))];
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      catSelect.appendChild(opt);
    });
    catSelect.addEventListener("change", () => applyBrandFilters(brandProducts));
  }

  // New Products Only toggle
  const newToggle = document.getElementById("brandFilterNew");
  if (newToggle) {
    newToggle.addEventListener("change", () => applyBrandFilters(brandProducts));
  }

  // Price inputs
  const priceMin = document.getElementById("brandFilterPriceMin");
  const priceMax = document.getElementById("brandFilterPriceMax");
  if (priceMin) priceMin.addEventListener("input", () => applyBrandFilters(brandProducts));
  if (priceMax) priceMax.addEventListener("input", () => applyBrandFilters(brandProducts));
});

function applyBrandFilters(allBrandProducts) {
  const showNewOnly = document.getElementById("brandFilterNew")?.value === "new";
  const cat = document.getElementById("brandFilterCategory")?.value || "";
  const priceMin = parseFloat(document.getElementById("brandFilterPriceMin")?.value);
  const priceMax = parseFloat(document.getElementById("brandFilterPriceMax")?.value);

  let filtered = [...allBrandProducts];

  if (showNewOnly) {
    filtered = filtered.filter((p) => p.isNew === true);
  }
  if (cat) {
    filtered = filtered.filter((p) => p.category === cat);
  }
  if (!Number.isNaN(priceMin)) {
    filtered = filtered.filter((p) => p.price >= priceMin);
  }
  if (!Number.isNaN(priceMax)) {
    filtered = filtered.filter((p) => p.price <= priceMax);
  }

  renderBrandProductCards(filtered, showNewOnly ? "new" : "all");
}

function renderBrandProductCards(list, mode) {
  const grid = document.getElementById("brandProductGrid");
  const countEl = document.getElementById("brandProductCount");
  if (!grid) return;

  grid.innerHTML = "";

  const label = mode === "new" ? "件新品" : "件商品";
  if (countEl) countEl.textContent = `${list.length} ${label}`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="product-card" style="grid-column:1/-1;text-align:center;padding:48px 20px;color:var(--color-text-light);">
        没有匹配的商品，请调整筛选条件。
      </div>
    `;
    return;
  }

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

// ── Shared helpers (also in script.js — duplicated for standalone page use) ──
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function brandToSlug(brand) {
  const s = brand.toLowerCase().replace(/['\s]/g, "");
  if (s.includes("mcdonald")) return "mcdonalds";
  if (s.includes("kfc")) return "kfc";
  if (s.includes("burger") || s.includes("king")) return "burgerking";
  return s;
}