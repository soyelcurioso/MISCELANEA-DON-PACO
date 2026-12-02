// ==========================================
// CATÁLOGO DE MISCELÁNEA DON PACO
// stockStatus: "in-stock" | "low-stock" | "out-stock"
// ==========================================
const STORE_WHATSAPP = "5214425833586"; // Cambia aquí por el número de WhatsApp de la tienda

const STORE_CATEGORIES = [
  {
    id: "abarrotes",
    title: "Abarrotes y Despensa",
    items: [
      { id: "huevo-kg", name: "Huevo blanco (1 kg)", price: 46, stockStatus: "in-stock", stockQty: 20, desc: "Aprox. 15 a 16 piezas" },
      { id: "leche-1l", name: "Leche entera 1 L", price: 29, stockStatus: "in-stock", stockQty: 18, desc: "Caja tetrapak 1 litro" },
      { id: "aceite-900", name: "Aceite vegetal 900 ml", price: 44, stockStatus: "in-stock", stockQty: 12, desc: "Botella 900 ml" },
      { id: "arroz-1kg", name: "Arroz súper extra 1 kg", price: 28, stockStatus: "low-stock", stockQty: 4, desc: "Bolsa de 1 kg" },
      { id: "frijol-1kg", name: "Frijol negro / pinto 1 kg", price: 38, stockStatus: "in-stock", stockQty: 10, desc: "Bolsa de 1 kg" },
      { id: "azucar-1kg", name: "Azúcar estándar 1 kg", price: 32, stockStatus: "out-stock", stockQty: 0, desc: "Bolsa de 1 kg" }
    ]
  },
  {
    id: "bebidas",
    title: "Bebidas y Refrescos",
    items: [
      {
        id: "refresco-600",
        name: "Refresco 600 ml",
        price: 22,
        stockStatus: "in-stock",
        stockQty: 30,
        variants: ["Coca-Cola Original", "Coca-Cola Sin Azúcar", "Sprite", "Fanta", "Mundet"],
        variantLabel: "Sabor:",
        desc: "Botella 600 ml bien fría"
      },
      {
        id: "refresco-2l",
        name: "Refresco familiar 2.5 L",
        price: 44,
        stockStatus: "in-stock",
        stockQty: 10,
        variants: ["Coca-Cola Original", "Coca-Cola Sin Azúcar", "Manzanita", "Fresca"],
        variantLabel: "Sabor:",
        desc: "Botella desechable 2.5 litros"
      },
      { id: "agua-1l", name: "Agua natural 1 L", price: 15, stockStatus: "in-stock", stockQty: 24, desc: "Botella 1 litro" },
      { id: "jugo-caja", name: "Jugo de frutas 250 ml", price: 14, stockStatus: "low-stock", stockQty: 5, variants: ["Mango", "Durazno", "Manzana"], variantLabel: "Sabor:", desc: "Envase individual" }
    ]
  },
  {
    id: "botanas",
    title: "Botanas, Galletas y Pan",
    items: [
      { id: "papas-chicas", name: "Papas fritas bolsa individual", price: 19, stockStatus: "in-stock", stockQty: 25, variants: ["Sal", "Adobadas", "Queso", "Fuego"], variantLabel: "Sabor:", desc: "45 g aprox." },
      { id: "galletas-paq", name: "Galletas surtidas / chocolate", price: 21, stockStatus: "in-stock", stockQty: 15, desc: "Paquete individual" },
      { id: "pan-blanco", name: "Pan de caja blanco grande", price: 48, stockStatus: "low-stock", stockQty: 3, desc: "Paquete grande" },
      { id: "tortillas-paq", name: "Tortillas de harina (10 pzas)", price: 24, stockStatus: "out-stock", stockQty: 0, desc: "Paquete de 10 piezas" }
    ]
  },
  {
    id: "limpieza",
    title: "Higiene y Limpieza",
    items: [
      { id: "papel-4", name: "Papel higiénico (4 rollos)", price: 34, stockStatus: "in-stock", stockQty: 14, desc: "Hoja doble · 4 rollos" },
      { id: "detergente-900", name: "Detergente en polvo 900 g", price: 39, stockStatus: "in-stock", stockQty: 9, desc: "Multi-usos ropa blanca y color" },
      { id: "cloro-1l", name: "Cloro blanqueador 1 L", price: 18, stockStatus: "in-stock", stockQty: 16, desc: "Botella 1 litro" },
      { id: "jabon-trastes", name: "Lavatrastes líquido 750 ml", price: 32, stockStatus: "low-stock", stockQty: 2, desc: "Aroma limón" }
    ]
  }
];

const STORE_OFFERS = [
  {
    id: "combo-desayuno",
    name: "Combo Desayuno Don Paco",
    price: 72,
    stockStatus: "in-stock",
    stockQty: 10,
    desc: "1 Leche entera 1 L + 1 Pan de caja blanco + 1 Galletas individuales"
  },
  {
    id: "combo-botanero",
    name: "Combo Botanero",
    price: 78,
    stockStatus: "in-stock",
    stockQty: 8,
    desc: "1 Refresco familiar 2.5 L + 2 Papas fritas individuales"
  }
];

// ==========================================
// HELPERS DE STOCK
// ==========================================
function getStockMeta(item) {
  if (item.stockStatus === "out-stock" || item.stockQty <= 0) {
    return { label: "Agotado", css: "out-stock", available: false };
  }
  if (item.stockStatus === "low-stock" || item.stockQty <= 5) {
    return { label: `Pocas piezas (${item.stockQty})`, css: "low-stock", available: true };
  }
  return { label: "En stock", css: "in-stock", available: true };
}

// ==========================================
// NAVEGACIÓN ENTRE VISTAS
// ==========================================
function switchSection(sectionId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${sectionId}`).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === sectionId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// RENDERIZADO DE CATÁLOGO Y OFERTAS
// ==========================================
function renderProductCard(item, categoryTitle, prefix) {
  const stock = getStockMeta(item);
  const safeName = item.name.replace(/'/g, "\'");
  const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
  const selectId = `${prefix}-var-${item.id}`;

  let variantHTML = "";
  if (hasVariants) {
    const opts = item.variants
      .map(v => `<option value="${v.replace(/"/g, "&quot;")}">${v}</option>`)
      .join("");
    variantHTML = `
      <div class="variant-row">
        <label for="${selectId}">${item.variantLabel || "Opción:"}</label>
        <select id="${selectId}" class="styled-select" ${!stock.available ? "disabled" : ""}>${opts}</select>
      </div>
    `;
  }

  const addAction = hasVariants
    ? `addProductWithVariant('${item.id}', '${safeName}', ${item.price}, '${categoryTitle}', '${selectId}', ${item.stockQty})`
    : `addToCart('${item.id}', '${safeName}', ${item.price}, '${categoryTitle}', ${item.stockQty})`;

  return `
    <div class="item-card ${!stock.available ? "out-of-stock" : ""}">
      <div class="item-info">
        <div class="item-title-row">
          <span class="item-title">${item.name}</span>
          <span class="stock-badge ${stock.css}">${stock.label}</span>
        </div>
        ${item.desc ? `<div class="item-meta">${item.desc}</div>` : ""}
        ${variantHTML}
      </div>
      <div class="item-actions">
        <span class="item-price">$${item.price.toFixed(2)}</span>
        <button
          type="button"
          class="btn-add"
          ${!stock.available ? "disabled" : ""}
          onclick="${addAction}"
        >
          ${stock.available ? "+ Agregar" : "Sin stock"}
        </button>
      </div>
    </div>
  `;
}

function renderCatalogAccordions() {
  const container = document.getElementById("catalog-accordions");
  const query = (document.getElementById("catalogSearchInput")?.value || "").trim().toLowerCase();
  const onlyInStock = Boolean(document.getElementById("onlyInStockCheck")?.checked);

  container.innerHTML = "";

  STORE_CATEGORIES.forEach((cat, idx) => {
    const filteredItems = cat.items.filter(item => {
      const stock = getStockMeta(item);
      if (onlyInStock && !stock.available) return false;
      if (!query) return true;
      const haystack = `${item.name} ${item.desc || ""} ${(item.variants || []).join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });

    if (filteredItems.length === 0 && (query || onlyInStock)) return;

    const acc = document.createElement("div");
    acc.className = `accordion-item ${idx === 0 || query ? "open" : ""}`;
    acc.id = `acc-${cat.id}`;

    const bodyHTML = filteredItems
      .map(item => renderProductCard(item, cat.title, cat.id))
      .join("");

    acc.innerHTML = `
      <button class="accordion-header" onclick="toggleAccordion('acc-${cat.id}')">
        <span>${cat.title} (${filteredItems.length})</span>
        <span class="arrow">${idx === 0 || query ? "▲" : "▼"}</span>
      </button>
      <div class="accordion-body">${bodyHTML}</div>
    `;
    container.appendChild(acc);
  });

  if (!container.innerHTML) {
    container.innerHTML = `<p class="empty-cart">No se encontraron productos con ese filtro.</p>`;
  }
}

function renderOffers() {
  const container = document.getElementById("offers-container");
  container.innerHTML = STORE_OFFERS
    .map(offer => renderProductCard(offer, "Ofertas", "offer"))
    .join("");
}

function toggleAccordion(id) {
  const el = document.getElementById(id);
  const isOpen = el.classList.toggle("open");
  const arrow = el.querySelector(".arrow");
  if (arrow) arrow.textContent = isOpen ? "▲" : "▼";
}

// ==========================================
// CARRITO DE COMPRAS (SOLO RECOGER EN TIENDA)
// ==========================================
let cart = JSON.parse(localStorage.getItem("don_paco_cart") || "[]");

function saveCart() {
  localStorage.setItem("don_paco_cart", JSON.stringify(cart));
  renderCart();
}

function addProductWithVariant(itemId, baseName, price, categoryTitle, selectId, maxStock) {
  const sel = document.getElementById(selectId);
  const variant = sel ? sel.value : "";
  const fullName = variant ? `${baseName} — ${variant}` : baseName;
  const detail = variant ? `${categoryTitle} · ${variant}` : categoryTitle;
  addToCart(`${itemId}-${variant}`, fullName, price, detail, maxStock);
}

function addToCart(key, name, price, detail = "", maxStock = 99) {
  if (maxStock <= 0) {
    alert("Este producto está agotado por el momento.");
    return;
  }

  const existing = cart.find(item => item.key === key);
  if (existing) {
    if (existing.qty + 1 > maxStock) {
      alert(`Solo tenemos ${maxStock} pieza(s) disponible(s) en stock de este producto.`);
      return;
    }
    existing.qty += 1;
  } else {
    cart.push({ key, name, price, detail, qty: 1, maxStock });
  }
  saveCart();

  const fab = document.getElementById("cartFab");
  fab.style.transform = "scale(1.08)";
  setTimeout(() => (fab.style.transform = "scale(1)"), 180);
}

function updateQty(index, delta) {
  const target = cart[index];
  const nextQty = target.qty + delta;
  if (nextQty > (target.maxStock || 99)) {
    alert(`Máximo disponible en stock: ${target.maxStock} pieza(s).`);
    return;
  }
  target.qty = nextQty;
  if (target.qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("cartOverlay").classList.toggle("open", open);
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  countEl.textContent = totalItems;
  totalEl.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-cart">Tu lista está vacía. Agrega productos disponibles del catálogo.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">${item.detail} · $${item.price.toFixed(2)} c/u</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function sendOrderWhatsApp() {
  if (cart.length === 0) {
    alert("Tu lista está vacía. Agrega al menos un producto.");
    return;
  }

  const name = document.getElementById("customerName").value.trim() || "Cliente";
  const payment = document.getElementById("paymentMethod").value;
  const notes = document.getElementById("orderNotes").value.trim();

  let total = 0;
  let message = `🏪 *NUEVO PEDIDO — MISCELÁNEA DON PACO*
`;
  message += `👤 *Cliente:* ${name}
`;
  message += `🛍️ *Entrega:* Pasar a recoger en tienda
`;
  message += `💳 *Pago en mostrador:* ${payment}
`;
  message += `
*Productos apartados:*
`;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    message += `• ${item.qty}x ${item.name} ($${subtotal.toFixed(2)})
`;
  });

  message += `
💰 *Total estimado:* $${total.toFixed(2)}`;
  if (notes) {
    message += `
📝 *Notas:* ${notes}`;
  }

  const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ==========================================
// INICIALIZACIÓN Y REGISTRO PWA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderCatalogAccordions();
  renderOffers();
  renderCart();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => console.log("PWA Miscelánea Don Paco lista"))
      .catch((err) => console.error("Error al registrar Service Worker:", err));
  });
}
