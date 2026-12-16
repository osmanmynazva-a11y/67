const PRODUCTS = [
  {
    id: "serum-silk",
    name: "Сыворотка для лица «Сияние шёлка»",
    category: "Уход за лицом",
    price: 1450,
    volume: "30 мл",
    popular: true,
    description: "Увлажняющая сыворотка с гиалуроновой кислотой и витамином С для ровного тона кожи."
  },
  {
    id: "cream-ceramide",
    name: "Крем для лица с церамидами и скваланом",
    category: "Уход за лицом",
    price: 1680,
    volume: "50 мл",
    popular: false,
    description: "Питательный крем, который укрепляет защитный барьер кожи и убирает сухость."
  },
  {
    id: "foam-chamomile",
    name: "Нежная пенка для умывания с ромашкой",
    category: "Уход за лицом",
    price: 890,
    volume: "150 мл",
    popular: false,
    description: "Мягко очищает поры и удаляет макияж, не пересушивая чувствительную кожу."
  },
  {
    id: "lipstick-peony",
    name: "Сатиновая помада «Бархатный пион»",
    category: "Декоративная косметика",
    price: 1120,
    volume: "4 г",
    popular: true,
    description: "Кремовая формула с маслом ши дарит нежный пудровый оттенок и комфорт."
  },
  {
    id: "blush-quartz",
    name: "Компактные румяна «Розовый кварц»",
    category: "Декоративная косметика",
    price: 1390,
    volume: "8 г",
    popular: true,
    description: "Шелковистые румяна с мягким сиянием легко растушёвываются и освежают лицо."
  },
  {
    id: "mascara-volume",
    name: "Тушь для ресниц «Шёлковый объём»",
    category: "Декоративная косметика",
    price: 980,
    volume: "10 мл",
    popular: false,
    description: "Придаёт ресницам изгиб и длину без комочков и осыпания в течение дня."
  },
  {
    id: "elixir-camellia",
    name: "Эликсир для волос с маслом камелии",
    category: "Уход за волосами",
    price: 1540,
    volume: "100 мл",
    popular: true,
    description: "Разглаживает кончики, защищает при укладке и придаёт зеркальный блеск."
  },
  {
    id: "mask-argan",
    name: "Восстанавливающая маска «Шёлк и аргана»",
    category: "Уход за волосами",
    price: 1250,
    volume: "200 мл",
    popular: false,
    description: "Интенсивно питает сухие волосы, облегчает расчёсывание и возвращает мягкость."
  },
  {
    id: "perfume-jasmine",
    name: "Парфюмерная вода «Золотой жасмин»",
    category: "Парфюмерия",
    price: 3490,
    volume: "50 мл",
    popular: true,
    description: "Цветочно-мускусный аромат с нотами бергамота, белого жасмина и тёплой амбры."
  },
  {
    id: "perfume-peony",
    name: "Туалетная вода «Утренний пион»",
    category: "Парфюмерия",
    price: 2850,
    volume: "50 мл",
    popular: false,
    description: "Лёгкий весенний шлейф пиона, груши и белого кедра на каждый день."
  },
  {
    id: "body-souffle",
    name: "Крем-суфле для тела «Ваниль и миндаль»",
    category: "Средства для тела",
    price: 1190,
    volume: "200 мл",
    popular: true,
    description: "Воздушное суфле быстро впитывается, смягчает кожу и оставляет тёплый аромат."
  },
  {
    id: "body-oil",
    name: "Мерцающее масло для тела «Золотой закат»",
    category: "Средства для тела",
    price: 1620,
    volume: "100 мл",
    popular: false,
    description: "Сухое масло с деликатным золотистым шиммером питает кожу без липкости."
  }
];

const CART_KEY = "beauty_glow_static_cart";
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
} catch {
  cart = [];
}

let activeCategory = "Все категории";
let searchQuery = "";
let sortOrder = "default";
let promoApplied = false;

function formatPrice(val) {
  return `${val.toLocaleString("ru-RU")} сом`;
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {}
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2400);
}

function getCategorySvg(category) {
  const colors = {
    "Уход за лицом": ["#FBF0F2", "#D8B36A"],
    "Декоративная косметика": ["#F8E5E9", "#C27D88"],
    "Уход за волосами": ["#F5ECE5", "#B58442"],
    "Парфюмерия": ["#F7EDF0", "#A87E34"],
    "Средства для тела": ["#F5EEE6", "#C59B4E"]
  };
  const [bg, accent] = colors[category] || ["#FBF0F2", "#A87E34"];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 240'>
    <rect width='320' height='240' fill='${bg}'/>
    <circle cx='160' cy='115' r='64' fill='#FFFFFF' opacity='0.65'/>
    <rect x='128' y='72' width='64' height='100' rx='12' fill='#FFFFFF' stroke='${accent}' stroke-width='2'/>
    <rect x='142' y='52' width='36' height='20' rx='4' fill='${accent}'/>
    <text x='160' y='124' text-anchor='middle' font-family='Georgia,serif' font-size='11' fill='#241B1A'>Beauty Glow</text>
    <text x='160' y='204' text-anchor='middle' font-family='sans-serif' font-size='10' fill='#635452'>${category}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const img = document.createElement("img");
  img.className = "product-img";
  img.src = getCategorySvg(product.category);
  img.alt = product.name;

  const body = document.createElement("div");
  body.className = "product-body";

  const top = document.createElement("div");
  const meta = document.createElement("div");
  meta.className = "product-meta";
  meta.innerHTML = `<span>${product.category}</span><span>${product.volume}</span>`;

  const title = document.createElement("h3");
  title.className = "product-title";
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "product-desc";
  desc.textContent = product.description;

  top.appendChild(meta);
  top.appendChild(title);
  top.appendChild(desc);

  const foot = document.createElement("div");
  foot.className = "product-foot";

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);

  const buyBtn = document.createElement("button");
  buyBtn.type = "button";
  buyBtn.className = "btn btn-dark btn-sm";
  buyBtn.textContent = "Купить";
  buyBtn.addEventListener("click", () => addToCart(product.id));

  foot.appendChild(price);
  foot.appendChild(buyBtn);

  body.appendChild(top);
  body.appendChild(foot);
  card.appendChild(img);
  card.appendChild(body);
  return card;
}

function renderPopular() {
  const grid = document.getElementById("popular-grid");
  grid.innerHTML = "";
  PRODUCTS.filter((p) => p.popular).forEach((p) => {
    grid.appendChild(createProductCard(p));
  });
}

function renderCatalog() {
  const grid = document.getElementById("catalog-grid");
  grid.innerHTML = "";
  const q = searchQuery.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "Все категории" || p.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  if (sortOrder === "asc") list = [...list].sort((a, b) => a.price - b.price);
  if (sortOrder === "desc") list = [...list].sort((a, b) => b.price - a.price);

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Товары по вашему запросу не найдены.";
    grid.appendChild(empty);
    return;
  }

  list.forEach((p) => grid.appendChild(createProductCard(p)));
}

function addToCart(productId) {
  const found = cart.find((item) => item.id === productId);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  updateCartUI();
  const product = PRODUCTS.find((p) => p.id === productId);
  if (product) showToast(`«${product.name}» добавлен в корзину`);
}

function updateQty(productId, delta) {
  cart = cart
    .map((item) => (item.id === productId ? { ...item, qty: item.qty + delta } : item))
    .filter((item) => item.qty > 0);
  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const totalCount = cart.reduce((s, item) => s + item.qty, 0);
  countEl.textContent = String(totalCount);

  const emptyEl = document.getElementById("cart-empty");
  const itemsEl = document.getElementById("cart-items");
  const promoBox = document.getElementById("promo-form");
  const footerEl = document.getElementById("cart-footer");

  itemsEl.innerHTML = "";

  if (cart.length === 0) {
    emptyEl.classList.remove("hidden");
    promoBox.classList.add("hidden");
    footerEl.classList.add("hidden");
    document.getElementById("checkout-form").classList.add("hidden");
    return;
  }

  emptyEl.classList.add("hidden");
  promoBox.classList.remove("hidden");
  footerEl.classList.remove("hidden");

  let subtotal = 0;

  cart.forEach((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return;
    subtotal += product.price * entry.qty;

    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-item-info";
    info.innerHTML = `<h4>${product.name}</h4><p>${product.volume} · ${formatPrice(product.price)}</p>`;

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "promo-close";
    delBtn.textContent = "✕";
    delBtn.title = "Удалить";
    delBtn.addEventListener("click", () => removeFromCart(product.id));

    const qtyBox = document.createElement("div");
    qtyBox.className = "qty-box";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.textContent = "−";
    minusBtn.addEventListener("click", () => updateQty(product.id, -1));

    const qtySpan = document.createElement("span");
    qtySpan.textContent = String(entry.qty);

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => updateQty(product.id, 1));

    qtyBox.appendChild(minusBtn);
    qtyBox.appendChild(qtySpan);
    qtyBox.appendChild(plusBtn);

    actions.appendChild(delBtn);
    actions.appendChild(qtyBox);

    row.appendChild(info);
    row.appendChild(actions);
    itemsEl.appendChild(row);
  });

  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = subtotal - discount;
  const delivery = afterDiscount >= 2500 ? 0 : 200;
  const grandTotal = afterDiscount + delivery;

  document.getElementById("subtotal-val").textContent = formatPrice(subtotal);
  document.getElementById("discount-row").classList.toggle("hidden", !promoApplied);
  document.getElementById("discount-val").textContent = `−${formatPrice(discount)}`;
  document.getElementById("delivery-val").textContent = delivery === 0 ? "Бесплатно" : formatPrice(delivery);
  document.getElementById("total-val").textContent = formatPrice(grandTotal);
}

function switchPage(pageId) {
  document.querySelectorAll(".page").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add("active");

  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  document.getElementById("mobile-menu").classList.add("hidden");
  document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const pageBtn = e.target.closest("[data-page]");
  if (pageBtn) {
    e.preventDefault();
    switchPage(pageBtn.dataset.page);
  }
});

document.getElementById("hero-to-catalog").addEventListener("click", () => switchPage("catalog"));
document.getElementById("close-promo").addEventListener("click", () => {
  document.getElementById("promo-bar").classList.add("hidden");
});

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  const menu = document.getElementById("mobile-menu");
  const isHidden = menu.classList.toggle("hidden");
  document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", String(!isHidden));
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  sortOrder = e.target.value;
  renderCatalog();
});

document.getElementById("category-tabs").addEventListener("click", (e) => {
  const tab = e.target.closest("[data-category]");
  if (!tab) return;
  activeCategory = tab.dataset.category;
  document.querySelectorAll("#category-tabs .tab").forEach((el) => el.classList.remove("active"));
  tab.classList.add("active");
  renderCatalog();
});

const drawer = document.getElementById("cart-drawer");
function openCart() {
  document.getElementById("order-success").classList.add("hidden");
  drawer.classList.remove("hidden");
}
function closeCart() {
  drawer.classList.add("hidden");
}

document.getElementById("cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
document.getElementById("empty-to-catalog").addEventListener("click", () => {
  closeCart();
  switchPage("catalog");
});

document.getElementById("clear-cart-btn").addEventListener("click", () => {
  cart = [];
  promoApplied = false;
  saveCart();
  updateCartUI();
});

document.getElementById("open-checkout-btn").addEventListener("click", () => {
  document.getElementById("checkout-form").classList.remove("hidden");
});

document.getElementById("promo-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = document.getElementById("promo-input").value.trim().toUpperCase();
  const msg = document.getElementById("promo-msg");
  msg.classList.remove("hidden", "error");
  if (code === "GLOW15") {
    promoApplied = true;
    msg.textContent = "Промокод GLOW15 применён: скидка 15%.";
  } else {
    promoApplied = false;
    msg.classList.add("error");
    msg.textContent = "Промокод не найден. Используйте GLOW15.";
  }
  updateCartUI();
});

document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("co-name").value.trim();
  const phone = document.getElementById("co-phone").value.trim();
  const addr = document.getElementById("co-address").value.trim();
  const payment = document.getElementById("co-payment").value;
  const errEl = document.getElementById("co-error");

  if (!name || !phone || !addr) {
    errEl.textContent = "Пожалуйста, заполните имя, телефон и адрес доставки.";
    errEl.classList.remove("hidden");
    return;
  }

  errEl.classList.add("hidden");
  const orderNum = `BG-${Math.floor(1000 + Math.random() * 9000)}`;
  document.getElementById("order-success-text").textContent =
    `Спасибо, ${name}! Заказ ${orderNum} (${payment}) принят в обработку.`;
  document.getElementById("order-success").classList.remove("hidden");
  document.getElementById("checkout-form").classList.add("hidden");
  cart = [];
  promoApplied = false;
  saveCart();
  updateCartUI();
});

document.getElementById("close-success-btn").addEventListener("click", closeCart);

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  const fb = document.getElementById("contact-feedback");
  fb.classList.remove("hidden", "error");

  if (!name || !email || !message) {
    fb.classList.add("error");
    fb.textContent = "Пожалуйста, заполните все поля формы.";
    return;
  }

  fb.textContent = "Спасибо! Ваше сообщение отправлено консультанту Beauty Glow.";
  e.target.reset();
});

renderPopular();
renderCatalog();
updateCartUI();
