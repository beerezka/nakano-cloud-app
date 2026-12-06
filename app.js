/* ==========================================================================
   Vape Shop Telegram Mini App — Customer Store + Built-in Admin Panel
   Works with GitHub Pages + Supabase Edge Functions (plus ?demo=1 preview)
   ========================================================================== */

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  try {
    tg.setHeaderColor("#fff0f6");
    tg.setBackgroundColor("#fff4f8");
  } catch (_) {}
}

const URL_PARAMS = new URLSearchParams(window.location.search);
const IS_DEMO = URL_PARAMS.get("demo") === "1";
const START_IN_ADMIN = URL_PARAMS.get("admin") === "1";

const I18N = {
  ru: {
    all: "Все",
    favs: "Избранное",
    search_ph: "Поиск вкуса или линейки…",
    add: "В корзину",
    cart: "Корзина",
    view_cart: "Корзина",
    empty: "Корзина пока пустая~",
    no_favs: "В избранном пока пусто ♡",
    back: "← Назад к витрине",
    my_orders: "📦 Заказы",
    my_orders_title: "Мои заказы",
    no_orders: "У вас пока нет заказов.",
    checkout: "Способ получения",
    pickup: "🏪 Самовывоз",
    delivery: "🚚 Доставка",
    phone: "Телефон для связи",
    address: "Адрес доставки",
    comment: "Комментарий к заказу (необязательно)",
    subtotal: "Товары",
    fee: "Доставка",
    total: "Итого",
    place: "Оформить заказ 💖",
    pay_note: "Оплата наличными при получении",
    pickup_at: "Самовывоз:",
    free: "Бесплатно",
    free_more: "🚚 До бесплатной доставки ещё {amount}",
    free_unlocked: "🎉 Бесплатная доставка активирована!",
    age_title: "Подтверждение возраста",
    age_text: "В магазине представлены товары с возрастным ограничением. Вам уже исполнилось {age} лет?",
    age_yes: "Да, мне {age}+",
    age_no: "Нет",
    age_denied: "Извините, доступ разрешён только с {age} лет.",
    done_title: "Заказ оформлен!",
    done_text: "Заказ №{id} на сумму {total} принят. Мы скоро свяжемся с вами ✿",
    close: "Закрыть",
    to_shop: "Вернуться к витрине",
    no_products: "По вашему запросу ничего не найдено…",
    err_phone: "Введите корректный номер телефона",
    err_addr: "Укажите полный адрес доставки",
    open_in_tg: "Откройте магазин через Telegram-бота 🌸",
    left: "осталось {n}",
    last: "последний!",
    pcs: "шт",
    flavours: "{n} вкус.",
    max: "Больше нет в наличии",
    added_fav: "Добавлено в избранное ♥",
    removed_fav: "Убрано из избранного",
    st_new: "🆕 Получен",
    st_confirmed: "✅ Подтверждён",
    st_done: "🎉 Выполнен",
    st_cancelled: "❌ Отменён",
  },
  en: {
    all: "All",
    favs: "Saved",
    search_ph: "Search flavour or line…",
    add: "Add to cart",
    cart: "Cart",
    view_cart: "Cart",
    empty: "Your cart is empty~",
    no_favs: "No favourites yet ♡",
    back: "← Back to shop",
    my_orders: "📦 Orders",
    my_orders_title: "My Orders",
    no_orders: "You have no orders yet.",
    checkout: "Receiving method",
    pickup: "🏪 Pickup",
    delivery: "🚚 Delivery",
    phone: "Phone number",
    address: "Delivery address",
    comment: "Order comment (optional)",
    subtotal: "Subtotal",
    fee: "Delivery",
    total: "Total",
    place: "Place order 💖",
    pay_note: "Payment: cash on pickup / delivery",
    pickup_at: "Pickup at:",
    free: "Free",
    free_more: "🚚 Add {amount} more for free delivery",
    free_unlocked: "🎉 You unlocked free delivery!",
    age_title: "Age verification",
    age_text: "This shop sells age-restricted products. Are you {age}+ years old?",
    age_yes: "Yes, I'm {age}+",
    age_no: "No",
    age_denied: "Sorry, access is restricted to {age}+.",
    done_title: "Order placed!",
    done_text: "Order #{id} ({total}) received. We'll contact you shortly ✿",
    close: "Close",
    to_shop: "Back to catalog",
    no_products: "Nothing found…",
    err_phone: "Enter a valid phone number",
    err_addr: "Enter your delivery address",
    open_in_tg: "Please open this shop from the Telegram bot 🌸",
    left: "{n} left",
    last: "last one!",
    pcs: "pcs",
    flavours: "{n} items",
    max: "No more in stock",
    added_fav: "Saved to favourites ♥",
    removed_fav: "Removed from favourites",
    st_new: "🆕 Received",
    st_confirmed: "✅ Confirmed",
    st_done: "🎉 Completed",
    st_cancelled: "❌ Cancelled",
  },
};

let uLang = localStorage.getItem("shop_lang") || "ru";
const T = (k, v = {}) => (I18N[uLang]?.[k] || I18N.ru[k] || k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");

const TONES = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const view = $("#view");
const chips = $("#chips");
const catalogControls = $("#catalogControls");
const searchInput = $("#searchInput");
const searchClear = $("#searchClear");
const cartBar = $("#cartBar");
const cartBtn = $("#cartBtn");
const langBtn = $("#langBtn");
const myOrdersBtn = $("#myOrdersBtn");
const adminBtn = $("#adminBtn");
const adminBadge = $("#adminBadge");
const modalRoot = $("#modalRoot");
const toastEl = $("#toast");

// ---------------- State ----------------
let cfg = {
  shop_name: "My Vape Shop",
  currency: "BYN",
  min_age: 21,
  pickup_address: "",
  delivery_fee: 500,
  free_delivery_from: 5000,
};
let isAdmin = false;
let cats = [];
let prods = [];
let activeCat = 0; // 0 = all, -1 = favourites, >0 = category id
let searchQuery = "";
let currentView = "catalog";

let cart = JSON.parse(localStorage.getItem("vshop_cart") || "{}");
let favs = new Set(JSON.parse(localStorage.getItem("vshop_favs") || "[]"));
let checkout = {
  delivery_type: "pickup",
  phone: localStorage.getItem("vshop_phone") || "",
  address: localStorage.getItem("vshop_address") || "",
  comment: "",
};

// Admin state
let adm = {
  tab: "orders", // orders | products | categories | stats | settings
  orderFilter: "active", // active | all
  orderPage: 0,
  orders: [],
  ordersTotal: 0,
  categories: [],
  products: [],
  prodCatFilter: 0,
  prodSearch: "",
  stats: null,
};

// ---------------- "Пять невест" (Gotoubun no Hanayome) Visual FX ----------------
const BRIDES = {
  ichika: { num: "①", icon: "🌸", toast: "🌸 Ичика Накано · Нежное весеннее очарование", sparks: ["🌸", "✦", "💖", "✨"] },
  nino:   { num: "②", icon: "🦋", toast: "🦋 Нино Накано · Дерзкий ягодный характер", sparks: ["🦋", "🎀", "✦", "💗"] },
  miku:   { num: "③", icon: "🎧", toast: "🎧 Мику Накано · Глубокая ледяная прохлада", sparks: ["🎧", "❄️", "✦", "💙"] },
  yotsuba:{ num: "④", icon: "🍀", toast: "🍀 Ёцуба Накано · Взрывная фруктовая энергия", sparks: ["🍀", "🎀", "✦", "💚"] },
  itsuki: { num: "⑤", icon: "⭐", toast: "⭐ Ицуки Накано · Сладкое звёздное удовольствие", sparks: ["⭐", "🍓", "✦", "🧡"] },
};
const SISTER_ICONS = ["🌸", "🦋", "🎧", "🍀", "⭐"];
let activeBride = localStorage.getItem("nakano_bride") || "nino";

function applyBrideTheme(brideKey, withToast = false, burstEl = null) {
  if (!BRIDES[brideKey]) brideKey = "nino";
  activeBride = brideKey;
  document.body.setAttribute("data-bride", brideKey);
  localStorage.setItem("nakano_bride", brideKey);
  document.querySelectorAll(".bride-chip").forEach((b) => {
    b.classList.toggle("active", b.dataset.bride === brideKey);
  });
  if (burstEl) {
    const rect = burstEl.getBoundingClientRect();
    spawnSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, BRIDES[brideKey].sparks);
  }
  if (withToast) {
    haptic("medium");
    showToast(BRIDES[brideKey].toast);
  }
}

function spawnSparkleBurst(x, y, customSymbols = null) {
  const layer = $("#fxLayer");
  if (!layer || !x || !y) return;
  const symbols = customSymbols || BRIDES[activeBride]?.sparks || ["✦", "🌸", "🎀"];
  const count = 8;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "spark-p";
    el.textContent = symbols[i % symbols.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const dist = 34 + Math.random() * 44;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--dx", `${Math.round(Math.cos(angle) * dist)}px`);
    el.style.setProperty("--dy", `${Math.round(Math.sin(angle) * dist - 14)}px`);
    el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 180)}deg`);
    layer.appendChild(el);
    setTimeout(() => el.remove(), 760);
  }
}

(function initAnimeSky() {
  const box = $("#petals");
  if (!box) return;
  // 18 3D-tumbling sakura petals
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("i");
    p.className = i % 3 === 0 ? "petal alt" : "petal";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 8 + Math.random() * 11 + "s";
    p.style.animationDelay = -Math.random() * 16 + "s";
    p.style.transform = `scale(${0.55 + Math.random() * 0.85})`;
    box.appendChild(p);
  }
  // 10 rising Quintuplet motifs (ribbons, stars, butterflies, clovers)
  const motifs = ["🎀", "✦", "🦋", "🍀", "⭐", "🌸"];
  for (let i = 0; i < 10; i++) {
    const m = document.createElement("span");
    m.className = "anime-mote";
    m.textContent = motifs[i % motifs.length];
    m.style.left = 4 + Math.random() * 92 + "vw";
    m.style.animationDuration = 12 + Math.random() * 12 + "s";
    m.style.animationDelay = -Math.random() * 20 + "s";
    box.appendChild(m);
  }
  applyBrideTheme(activeBride, false);
  document.querySelectorAll(".bride-chip").forEach((btn) => {
    btn.onclick = () => applyBrideTheme(btn.dataset.bride, true, btn);
  });
})();

// ---------------- Helpers ----------------
const haptic = (type = "light") => {
  try { tg?.HapticFeedback?.impactOccurred(type); } catch (_) {}
};

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function money(cents) {
  const cur = cfg.currency || "BYN";
  const amount = (cents / 100).toFixed(2).replace(/\.00$/, "");
  return /^[A-Za-zА-Яа-яЁё]+$/.test(cur) ? `${amount} ${cur}` : `${cur}${(cents / 100).toFixed(2)}`;
}

function fmtDate(epochSec) {
  const d = new Date(Number(epochSec) * 1000);
  return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(",", "");
}

const saveCart = () => localStorage.setItem("vshop_cart", JSON.stringify(cart));
const saveFavs = () => localStorage.setItem("vshop_favs", JSON.stringify(Array.from(favs)));
const toneOf = (catId) => TONES[Math.max(0, cats.findIndex((c) => c.id === catId)) % TONES.length];
const catName = (catId, list = cats) => (list.find((c) => c.id === catId) || {}).name || "";
const maxQty = (p) => Math.min(99, p.stock == null ? 99 : p.stock);

function openModal(title, bodyHtml, onMount) {
  modalRoot.innerHTML = `
    <div class="modal-sheet" role="dialog" aria-modal="true">
      <div class="modal-head">
        <h3>${esc(title)}</h3>
        <button class="modal-close" id="modalCloseBtn" type="button">✕</button>
      </div>
      <div id="modalBody">${bodyHtml}</div>
    </div>`;
  modalRoot.classList.remove("hidden");
  $("#modalCloseBtn").onclick = closeModal;
  modalRoot.onclick = (e) => {
    if (e.target === modalRoot) closeModal();
  };
  if (onMount) onMount($("#modalBody"));
}

function closeModal() {
  modalRoot.classList.add("hidden");
  modalRoot.innerHTML = "";
}

// Client-side image resize/compress so phone camera photos upload in <1s
function compressImageToBase64(file, maxSide = 900, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Не удалось прочитать файл"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Некорректное изображение"));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve({ content_type: "image/jpeg", data_base64: dataUrl });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ---------------- Demo Mode Backend (for local ?demo=1 preview) ----------------
const DEMO_DB = {
  age_confirmed: true,
  categories: [
    { id: 1, name: "Catswill Malasian 50mg" },
    { id: 2, name: "Злая Монашка 70mg" },
    { id: 3, name: "Podonki Анархия 70mg" },
    { id: 4, name: "Картриджи" },
  ],
  products: [
    { id: 1, category_id: 1, name: "Манго Маракуйя Лёд", description: "Сочный тропический микс с холодком", price: 1700, photo: null, stock: 5, in_stock: true },
    { id: 2, category_id: 1, name: "Клубничный Мохито", description: "Свежая мята, лайм и спелая клубника", price: 1700, photo: null, stock: 2, in_stock: true },
    { id: 3, category_id: 2, name: "Дикая Малина с Черникой", description: "Насыщенные лесные ягоды", price: 2000, photo: null, stock: 8, in_stock: true },
    { id: 4, category_id: 3, name: "Вишнёвый Энергетик", description: "Яркий вкус с кислинкой", price: 1800, photo: null, stock: 1, in_stock: true },
    { id: 5, category_id: 4, name: "Картридж XROS 0.4 Ом 3 мл CorEX 3.0", description: "Подходит к XROS 3/4/5, Mini, Nano, Pro", price: 1200, photo: null, stock: 15, in_stock: true },
  ],
  orders: [
    {
      id: 101, user_id: 1, username: "beerezka0", name: "Алексей", phone: "+375 29 123-45-67",
      delivery_type: "pickup", address: "", comment: "Заберу после 18:00",
      subtotal: 3700, delivery_fee: 0, total: 3700, status: "new",
      created_at: Math.floor(Date.now() / 1000) - 900,
      items: [
        { name: "Catswill Malasian 50mg · Манго Маракуйя Лёд", price: 1700, qty: 1 },
        { name: "Злая Монашка 70mg · Дикая Малина с Черникой", price: 2000, qty: 1 },
      ],
    },
  ],
};

async function demoApi(route, opts = {}) {
  const method = (opts.method || "GET").toUpperCase();
  const body = opts.body ? JSON.parse(opts.body) : {};
  const [path, qs] = route.split("?");
  const params = new URLSearchParams(qs || "");

  if (path === "/config") return { ...cfg, pickup_address: cfg.pickup_address || "г. Минск, ст. м. Каменная Горка" };
  if (path === "/me") return { user_id: 1, age_confirmed: DEMO_DB.age_confirmed, lang: uLang, is_admin: true };
  if (path === "/confirm-age") { DEMO_DB.age_confirmed = true; return { ok: true }; }
  if (path === "/lang") return { ok: true, lang: body.lang };
  if (path === "/catalog") {
    return {
      categories: [...DEMO_DB.categories],
      products: DEMO_DB.products.filter((p) => p.in_stock && (p.stock == null || p.stock > 0)),
    };
  }
  if (path === "/my-orders") return { orders: [...DEMO_DB.orders] };
  if (path === "/order") {
    let sub = 0;
    const items = body.items.map((it) => {
      const p = DEMO_DB.products.find((x) => x.id === it.id);
      if (p.stock != null) p.stock = Math.max(0, p.stock - it.qty);
      sub += p.price * it.qty;
      return { name: `${catName(p.category_id, DEMO_DB.categories)} · ${p.name}`, price: p.price, qty: it.qty };
    });
    const fee = body.delivery_type === "delivery" ? (cfg.free_delivery_from && sub >= cfg.free_delivery_from ? 0 : cfg.delivery_fee) : 0;
    const id = (DEMO_DB.orders[0]?.id || 100) + 1;
    DEMO_DB.orders.unshift({
      id, user_id: 1, username: "demo_user", name: "Демо Клиент", phone: body.phone,
      delivery_type: body.delivery_type, address: body.address || "", comment: body.comment || "",
      subtotal: sub, delivery_fee: fee, total: sub + fee, status: "new",
      created_at: Math.floor(Date.now() / 1000), items,
    });
    return { ok: true, order_id: id, total: money(sub + fee) };
  }
  if (path === "/admin/bootstrap") {
    return {
      settings: cfg,
      categories: [...DEMO_DB.categories],
      products: [...DEMO_DB.products],
      new_orders_count: DEMO_DB.orders.filter((o) => o.status === "new").length,
    };
  }
  if (path === "/admin/orders") {
    const f = params.get("filter");
    const list = f === "active" ? DEMO_DB.orders.filter((o) => o.status === "new" || o.status === "confirmed") : DEMO_DB.orders;
    return { orders: list, total: list.length, page: 0, page_size: 20 };
  }
  if (path === "/admin/order-status") {
    const o = DEMO_DB.orders.find((x) => x.id === body.order_id);
    if (o) o.status = body.status;
    return { ok: true, order: o };
  }
  if (path === "/admin/orders-export") return { orders: DEMO_DB.orders };
  if (path === "/admin/stats") {
    const rev = DEMO_DB.orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
    const n = DEMO_DB.orders.filter((o) => o.status !== "cancelled").length;
    return {
      periods: { today: { n, revenue: rev }, d7: { n, revenue: rev }, d30: { n, revenue: rev }, all: { n, revenue: rev } },
      avg_check_30d: n ? Math.round(rev / n) : 0,
      pending_orders: DEMO_DB.orders.filter((o) => o.status === "new").length,
      users: { total: 18, adults: 17 },
      top_products: [{ name: "Злая Монашка 70mg · Дикая Малина с Черникой", qty: 9, revenue: 18000 }],
    };
  }
  if (path === "/admin/category") {
    if (method === "POST") {
      const id = Date.now();
      DEMO_DB.categories.push({ id, name: body.name });
      return { ok: true };
    }
    if (method === "PUT") {
      const c = DEMO_DB.categories.find((x) => x.id === body.id);
      if (c) c.name = body.name;
      return { ok: true };
    }
    if (method === "DELETE") {
      const id = Number(params.get("id"));
      DEMO_DB.categories = DEMO_DB.categories.filter((x) => x.id !== id);
      DEMO_DB.products = DEMO_DB.products.filter((x) => x.category_id !== id);
      return { ok: true };
    }
  }
  if (path === "/admin/category-price") {
    let updated = 0;
    DEMO_DB.products.forEach((p) => { if (p.category_id === body.category_id) { p.price = body.price; updated++; } });
    return { ok: true, updated };
  }
  if (path === "/admin/product") {
    if (method === "POST") {
      DEMO_DB.products.push({ id: Date.now(), ...body, photo: body.photo_url || null, in_stock: true });
      return { ok: true };
    }
    if (method === "PUT") {
      const p = DEMO_DB.products.find((x) => x.id === body.id);
      if (p) Object.assign(p, body, { photo: body.photo_url !== undefined ? body.photo_url : p.photo });
      return { ok: true };
    }
    if (method === "DELETE") {
      const id = Number(params.get("id"));
      DEMO_DB.products = DEMO_DB.products.filter((x) => x.id !== id);
      return { ok: true };
    }
  }
  if (path === "/admin/product-stock-delta") {
    const p = DEMO_DB.products.find((x) => x.id === body.id);
    if (p) p.stock = Math.max(0, (p.stock || 0) + body.delta);
    return { ok: true, product: p };
  }
  if (path === "/admin/product-toggle") {
    const p = DEMO_DB.products.find((x) => x.id === body.id);
    if (p) p.in_stock = !p.in_stock;
    return { ok: true, product: p };
  }
  if (path === "/admin/upload-photo") return { ok: true, url: body.data_base64 };
  if (path === "/admin/settings") { Object.assign(cfg, body, { delivery_fee: Number(body.delivery_fee), free_delivery_from: Number(body.free_delivery_from), min_age: Number(body.min_age) }); return { ok: true, settings: cfg }; }
  if (path === "/admin/broadcast") return { ok: true, total: 17, delivered: 17, failed: 0 };
  if (path === "/admin/import-csv") return { ok: true, added: 5 };
  return { ok: true };
}

// ---------------- Live Supabase API Client ----------------
function getApiBase() {
  const raw = (window.SHOP_CONFIG?.SUPABASE_URL || "").trim().replace(/\/+$/, "");
  return raw ? `${raw}/functions/v1/shop-api` : "";
}

async function api(route, opts = {}) {
  if (IS_DEMO) return demoApi(route, opts);
  const base = getApiBase();
  if (!base) throw new Error("NOT_CONFIGURED");

  const headers = {
    "Content-Type": "application/json",
    "X-Init-Data": tg?.initData || "",
    ...(opts.headers || {}),
  };
  const anon = (window.SHOP_CONFIG?.SUPABASE_ANON_KEY || "").trim();
  if (anon) {
    headers.apikey = anon;
    headers.Authorization = `Bearer ${anon}`;
  }

  const res = await fetch(`${base}${route}`, { ...opts, headers });
  if (!res.ok) {
    const err = new Error((await res.text()) || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// ---------------- Cart & Favourites Logic ----------------
function cartCount() {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

function subtotal() {
  return Object.entries(cart).reduce((sum, [id, q]) => {
    const p = prods.find((x) => x.id == id);
    return sum + (p ? p.price * q : 0);
  }, 0);
}

function deliveryFee(sub) {
  if (checkout.delivery_type !== "delivery") return 0;
  return cfg.free_delivery_from && sub >= cfg.free_delivery_from ? 0 : cfg.delivery_fee;
}

function setQty(id, delta) {
  const p = prods.find((x) => x.id == id);
  if (!p) return;
  const cur = cart[id] || 0;
  const next = Math.max(0, Math.min(maxQty(p), cur + delta));
  if (delta > 0 && next === cur) {
    showToast(T("max"));
    return;
  }
  if (next === 0) delete cart[id];
  else cart[id] = next;
  haptic();
  saveCart();
}

function toggleFav(pid) {
  const id = Number(pid);
  if (favs.has(id)) {
    favs.delete(id);
    showToast(T("removed_fav"));
  } else {
    favs.add(id);
    showToast(T("added_fav"));
  }
  haptic();
  saveFavs();
}

function updateHeaderUI() {
  $("#shopName").textContent = cfg.shop_name;
  document.title = cfg.shop_name;
  langBtn.textContent = uLang.toUpperCase();
  myOrdersBtn.textContent = T("my_orders");
  searchInput.placeholder = T("search_ph");
}

function updateCartBar() {
  const n = cartCount();
  cartBar.classList.toggle("hidden", n === 0 || currentView !== "catalog");
  cartBtn.className = "primary";
  cartBtn.textContent = `🛒 ${T("view_cart")} · ${n} ${T("pcs")} · ${money(subtotal())}`;
}

function setBackHandler(fn) {
  if (!tg?.BackButton) return;
  tg.BackButton.offClick(backToCatalog);
  if (fn) {
    tg.BackButton.show();
    tg.BackButton.onClick(fn);
  } else {
    tg.BackButton.hide();
  }
}

function backToCatalog() {
  setBackHandler(null);
  renderCatalogView();
}

// ---------------- Customer Views ----------------
function renderChips() {
  const favChip = favs.size
    ? [{ id: -1, name: `♥ ${T("favs")} (${favs.size})`, tone: "#ff6b98" }]
    : [];
  const items = [
    { id: 0, name: `✿ ${T("all")}`, tone: "var(--c1)" },
    ...favChip,
    ...cats.map((c) => ({ id: c.id, name: c.name, tone: toneOf(c.id) })),
  ];
  chips.innerHTML = items
    .map(
      (c) =>
        `<button class="chip ${c.id === activeCat ? "active" : ""}" style="--chip:${c.tone}" data-c="${c.id}" type="button">${esc(c.name)}</button>`,
    )
    .join("");
  chips.querySelectorAll(".chip").forEach((b) => {
    b.onclick = () => {
      activeCat = Number(b.dataset.c);
      haptic();
      renderChips();
      renderCatalogGrid();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });
}

const sisterIconOf = (catId) => SISTER_ICONS[Math.max(0, cats.findIndex((c) => c.id === catId)) % SISTER_ICONS.length];

function cardHtml(p, idx = 0) {
  const tone = toneOf(p.category_id);
  const sIcon = sisterIconOf(p.category_id);
  const badge =
    p.stock == null
      ? ""
      : p.stock === 1
      ? `<span class="badge low">🔥 ${T("last")}</span>`
      : p.stock <= 3
      ? `<span class="badge low">${T("left", { n: p.stock })}</span>`
      : `<span class="badge">${T("left", { n: p.stock })}</span>`;
  const q = cart[p.id] || 0;
  const isFav = favs.has(Number(p.id));
  const delay = Math.min(idx, 10) * 28;
  return `
    <div class="card" style="--tone:${tone};--d:${delay}ms">
      <div class="card-media" data-detail="${p.id}">
        ${badge}
        <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${p.id}" type="button" aria-label="Избранное">${isFav ? "♥" : "♡"}</button>
        ${p.photo ? `<img loading="lazy" src="${esc(p.photo)}" alt="" onerror="this.outerHTML='<div class=\\'ph\\'>${sIcon}</div>'">` : `<div class="ph">${sIcon}</div>`}
      </div>
      <div class="b">
        <div class="line">${sIcon} ${esc(catName(p.category_id))}</div>
        <div class="name" data-detail="${p.id}">${esc(p.name)}</div>
        <div class="desc">${esc(p.description || "")}</div>
        <div class="price">${money(p.price)}</div>
        ${
          q
            ? `<div class="qty">
                <button data-m="${p.id}" type="button">−</button>
                <b>${q}</b>
                <button data-p="${p.id}" type="button" ${q >= maxQty(p) ? "disabled" : ""}>+</button>
              </div>`
            : `<button class="primary" data-p="${p.id}" type="button">${T("add")}</button>`
        }
      </div>
    </div>`;
}

function openProductModal(pid) {
  const p = prods.find((x) => x.id == pid);
  if (!p) return;
  const renderSheet = () => {
    const q = cart[p.id] || 0;
    openModal(
      p.name,
      `
      ${p.photo ? `<img class="detail-img" src="${esc(p.photo)}" alt="">` : `<div class="ph detail-img">🎀</div>`}
      <div class="line" style="color:${toneOf(p.category_id)};font-size:12px">${esc(catName(p.category_id))}</div>
      ${p.description ? `<p style="margin:6px 0 10px;color:var(--ink-soft);font-size:14px">${esc(p.description)}</p>` : ""}
      <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 14px">
        <span style="font-size:22px;font-weight:800">${money(p.price)}</span>
        ${p.stock != null ? `<span class="status-pill status-confirmed">${T("left", { n: p.stock })}</span>` : ""}
      </div>
      ${
        q
          ? `<div class="qty" style="max-width:180px;margin:0 auto">
              <button id="mdMinus" type="button">−</button>
              <b>${q}</b>
              <button id="mdPlus" type="button" ${q >= maxQty(p) ? "disabled" : ""}>+</button>
            </div>`
          : `<button class="primary" id="mdAdd" type="button">${T("add")} · ${money(p.price)}</button>`
      }
      `,
      (root) => {
        const add = root.querySelector("#mdAdd");
        const plus = root.querySelector("#mdPlus");
        const minus = root.querySelector("#mdMinus");
        if (add) add.onclick = () => { setQty(p.id, 1); renderCatalogKeepScroll(); renderSheet(); };
        if (plus) plus.onclick = () => { setQty(p.id, 1); renderCatalogKeepScroll(); renderSheet(); };
        if (minus) minus.onclick = () => { setQty(p.id, -1); renderCatalogKeepScroll(); renderSheet(); };
      },
    );
  };
  renderSheet();
}

function renderCatalogView() {
  currentView = "catalog";
  catalogControls.classList.remove("hidden");
  setBackHandler(null);
  renderChips();
  renderCatalogGrid();
}

function renderCatalogGrid() {
  const q = searchQuery.trim().toLowerCase();
  let filteredProds = prods;
  if (activeCat === -1) {
    filteredProds = filteredProds.filter((p) => favs.has(Number(p.id)));
  } else if (activeCat > 0) {
    filteredProds = filteredProds.filter((p) => p.category_id === activeCat);
  }
  if (q) {
    filteredProds = filteredProds.filter((p) => {
      const cName = catName(p.category_id).toLowerCase();
      return p.name.toLowerCase().includes(q) || cName.includes(q) || (p.description || "").toLowerCase().includes(q);
    });
  }

  const groups = cats
    .map((c) => ({ c, list: filteredProds.filter((p) => p.category_id === c.id) }))
    .filter((g) => g.list.length > 0);

  if (!groups.length) {
    view.innerHTML = `<div class="center"><div class="big">${activeCat === -1 ? "♡" : "🌸"}</div><div class="bubble">${activeCat === -1 ? T("no_favs") : T("no_products")}</div></div>`;
    updateCartBar();
    return;
  }

  view.innerHTML = groups
    .map(
      ({ c, list }) => `
      <div class="section" style="--tone:${toneOf(c.id)}">
        <div class="section-title">
          <span class="sister-crest">${sisterIconOf(c.id)}</span>
          <span>${esc(c.name)}</span>
        </div>
        <small>${money(list[0].price)} · ${T("flavours", { n: list.length })}</small>
      </div>
      <div class="grid">${list.map((p, idx) => cardHtml(p, idx)).join("")}</div>`,
    )
    .join("");

  view.querySelectorAll("[data-p]").forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      spawnSparkleBurst(e.clientX, e.clientY);
      setQty(b.dataset.p, 1);
      renderCatalogKeepScroll();
    };
  });
  view.querySelectorAll("[data-m]").forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      setQty(b.dataset.m, -1);
      renderCatalogKeepScroll();
    };
  });
  view.querySelectorAll("[data-fav]").forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      spawnSparkleBurst(e.clientX, e.clientY, ["♥", "🌸", "✦"]);
      toggleFav(b.dataset.fav);
      if (activeCat === -1 && !favs.size) activeCat = 0;
      renderChips();
      renderCatalogKeepScroll();
    };
  });
  view.querySelectorAll("[data-detail]").forEach((el) => {
    el.onclick = (e) => {
      if (e.target.closest("[data-fav]")) return;
      openProductModal(el.dataset.detail);
    };
  });

  updateCartBar();
}

function renderCatalogKeepScroll() {
  const y = window.scrollY;
  renderCatalogGrid();
  window.scrollTo(0, y);
}

// ---------------- Customer Cart & Checkout ----------------
function renderCart() {
  currentView = "cart";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(backToCatalog);
  window.scrollTo(0, 0);

  const entries = Object.entries(cart)
    .map(([id, q]) => ({ p: prods.find((x) => x.id == id), q }))
    .filter((e) => e.p);

  if (!entries.length) {
    view.innerHTML = `
      <div class="center">
        <div class="big">🛒</div>
        <div class="bubble">${T("empty")}</div>
        <button class="link" id="backBtn" type="button">${T("back")}</button>
      </div>`;
    $("#backBtn").onclick = backToCatalog;
    return;
  }

  const sub = subtotal();
  const fee = deliveryFee(sub);
  let freeHintHtml = "";
  if (checkout.delivery_type === "delivery" && cfg.free_delivery_from > 0) {
    const diff = cfg.free_delivery_from - sub;
    freeHintHtml = `<div class="free-hint">${
      diff > 0 ? T("free_more", { amount: money(diff) }) : T("free_unlocked")
    }</div>`;
  }

  view.innerHTML = `
    <div class="panel">
      <h2><span>🛒 ${T("cart")}</span></h2>
      ${entries
        .map(
          ({ p, q }) => `
        <div class="row">
          <div>
            <div class="line" style="color:${toneOf(p.category_id)}">${esc(catName(p.category_id))}</div>
            <div class="name">${esc(p.name)}</div>
            <div class="desc">${money(p.price)} × ${q} = <b>${money(p.price * q)}</b></div>
          </div>
          <div class="qty">
            <button data-m="${p.id}" type="button">−</button>
            <b>${q}</b>
            <button data-p="${p.id}" type="button" ${q >= maxQty(p) ? "disabled" : ""}>+</button>
          </div>
        </div>`,
        )
        .join("")}
    </div>

    <div class="panel">
      <label style="margin-top:0">${T("checkout")}</label>
      <div class="seg">
        <button data-d="pickup" class="${checkout.delivery_type === "pickup" ? "active" : ""}" type="button">${T("pickup")}</button>
        <button data-d="delivery" class="${checkout.delivery_type === "delivery" ? "active" : ""}" type="button">${T("delivery")}</button>
      </div>
      ${
        checkout.delivery_type === "pickup" && cfg.pickup_address
          ? `<p style="margin:8px 0 0;font-size:13px;color:var(--ink)">📍 <b>${T("pickup_at")}</b> ${esc(cfg.pickup_address)}</p>`
          : ""
      }
      ${freeHintHtml}
      <label>${T("phone")}</label>
      <input id="phone" type="tel" inputmode="tel" value="${esc(checkout.phone)}" placeholder="+375 29 123-45-67">
      ${
        checkout.delivery_type === "delivery"
          ? `<label>${T("address")}</label><input id="address" value="${esc(checkout.address)}" placeholder="Улица, дом, подъезд, квартира">`
          : ""
      }
      <label>${T("comment")}</label>
      <textarea id="comment" rows="2">${esc(checkout.comment)}</textarea>
    </div>

    <div class="panel">
      <div class="sum"><span>${T("subtotal")}</span><span>${money(sub)}</span></div>
      ${
        checkout.delivery_type === "delivery"
          ? `<div class="sum"><span>${T("fee")}</span><span>${fee ? money(fee) : T("free")}</span></div>`
          : ""
      }
      <div class="sum total"><span>${T("total")}</span><span>${money(sub + fee)}</span></div>
      <p style="margin:6px 0 0;font-size:12.5px;color:var(--ink-soft)">💵 ${T("pay_note")}</p>
      <div id="err" class="err"></div>
      <button id="placeBtn" class="primary" style="margin-top:10px;padding:14px" type="button">${T("place")}</button>
      <button class="link" id="backBtn" type="button">${T("back")}</button>
    </div>`;

  const syncFields = () => {
    for (const k of ["phone", "address", "comment"]) {
      const el = $("#" + k);
      if (el) checkout[k] = el.value;
    }
  };

  view.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { syncFields(); setQty(b.dataset.p, 1); renderCart(); }));
  view.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { syncFields(); setQty(b.dataset.m, -1); renderCart(); }));
  view.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { syncFields(); checkout.delivery_type = b.dataset.d; renderCart(); }));
  $("#backBtn").onclick = backToCatalog;

  $("#placeBtn").onclick = async () => {
    syncFields();
    const err = $("#err");
    err.textContent = "";
    if (!/^\+?[\d\s\-()]{6,20}$/.test(checkout.phone.trim())) {
      err.textContent = T("err_phone");
      return;
    }
    if (checkout.delivery_type === "delivery" && checkout.address.trim().length < 5) {
      err.textContent = T("err_addr");
      return;
    }

    $("#placeBtn").disabled = true;
    try {
      const res = await api("/order", {
        method: "POST",
        body: JSON.stringify({
          ...checkout,
          items: Object.entries(cart).map(([id, qty]) => ({ id: Number(id), qty })),
        }),
      });
      localStorage.setItem("vshop_phone", checkout.phone);
      if (checkout.address) localStorage.setItem("vshop_address", checkout.address);
      cart = {};
      saveCart();
      await refreshCatalog();
      try { tg?.HapticFeedback?.notificationOccurred("success"); } catch (_) {}
      renderDone(res);
    } catch (e) {
      err.textContent = e.message;
      $("#placeBtn").disabled = false;
      await refreshCatalog();
    }
  };
}

function renderDone(res) {
  currentView = "done";
  setBackHandler(null);
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  view.innerHTML = `
    <div class="center">
      <div class="big">💌</div>
      <h2>${T("done_title")}</h2>
      <div class="bubble">${T("done_text", { id: res.order_id, total: res.total })}</div>
      <div style="max-width:280px;margin:0 auto;display:flex;flex-direction:column;gap:8px">
        <button class="primary" id="toShopBtn" type="button">${T("to_shop")}</button>
        ${tg?.initData ? `<button class="link" id="closeTgBtn" type="button">${T("close")}</button>` : ""}
      </div>
    </div>`;
  $("#toShopBtn").onclick = backToCatalog;
  const cl = $("#closeTgBtn");
  if (cl) cl.onclick = () => tg.close();
}

// ---------------- Customer Order History ----------------
async function renderMyOrders() {
  currentView = "my_orders";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(backToCatalog);
  view.innerHTML = `<div class="center"><div class="big">⏳</div></div>`;

  try {
    const { orders } = await api("/my-orders");
    if (!orders.length) {
      view.innerHTML = `
        <div class="center">
          <div class="big">📦</div>
          <div class="bubble">${T("no_orders")}</div>
          <button class="link" id="backBtn" type="button">${T("back")}</button>
        </div>`;
      $("#backBtn").onclick = backToCatalog;
      return;
    }

    view.innerHTML = `
      <div class="panel" style="margin-bottom:4px">
        <h2><span>📦 ${T("my_orders_title")}</span></h2>
      </div>
      ${orders
        .map(
          (o) => `
        <div class="order-card">
          <div class="order-head">
            <b>№${o.id} · ${fmtDate(o.created_at)}</b>
            <span class="status-pill status-${esc(o.status)}">${T("st_" + o.status)}</span>
          </div>
          <div class="order-items">
            ${(o.items || []).map((i) => `<div>• ${esc(i.name)} × ${i.qty} — <b>${money(i.price * i.qty)}</b></div>`).join("")}
          </div>
          <div class="sum total" style="font-size:15px">
            <span>${o.delivery_type === "pickup" ? T("pickup") : T("delivery")}</span>
            <span>${money(o.total)}</span>
          </div>
        </div>`,
        )
        .join("")}
      <div style="padding:0 12px"><button class="link" id="backBtn" type="button">${T("back")}</button></div>`;
    $("#backBtn").onclick = backToCatalog;
  } catch (e) {
    view.innerHTML = `<div class="center"><div class="err">${esc(e.message)}</div><button class="link" id="backBtn">${T("back")}</button></div>`;
    $("#backBtn").onclick = backToCatalog;
  }
}

// ---------------- Age Verification ----------------
function renderAge() {
  currentView = "age";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  view.innerHTML = `
    <div class="center">
      <div class="big">🔞</div>
      <h2>${T("age_title")}</h2>
      <div class="bubble">${T("age_text", { age: cfg.min_age })}</div>
      <div style="max-width:280px;margin:0 auto">
        <button class="primary" id="ageYes" type="button">${T("age_yes", { age: cfg.min_age })}</button>
        <button class="link" id="ageNo" type="button">${T("age_no")}</button>
      </div>
    </div>`;
  $("#ageYes").onclick = async () => {
    await api("/confirm-age", { method: "POST" });
    init();
  };
  $("#ageNo").onclick = () => {
    view.innerHTML = `<div class="center"><div class="big">🌸</div><div class="bubble">${T("age_denied", { age: cfg.min_age })}</div></div>`;
  };
}

// ==========================================================================
// BUILT-IN ADMIN PANEL (Option A)
// ==========================================================================

async function openAdminPanel() {
  currentView = "admin";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(backToCatalog);
  view.innerHTML = `<div class="center"><div class="big">🔧</div><div>Загрузка админ-панели…</div></div>`;

  try {
    const boot = await api("/admin/bootstrap");
    cfg = boot.settings;
    adm.categories = boot.categories;
    adm.products = boot.products;
    updateAdminBadge(boot.new_orders_count);
    updateHeaderUI();
    renderAdminShell();
  } catch (e) {
    view.innerHTML = `<div class="center"><div class="err">${esc(e.message)}</div><button class="link" id="admExit">← На витрину</button></div>`;
    $("#admExit").onclick = backToCatalog;
  }
}

function updateAdminBadge(count) {
  adminBadge.textContent = String(count || 0);
  adminBadge.classList.toggle("hidden", !(count > 0));
}

function renderAdminShell() {
  const tabs = [
    { id: "orders", label: "📦 Заказы" },
    { id: "products", label: "🛠 Товары" },
    { id: "categories", label: "🗂 Линейки" },
    { id: "stats", label: "📊 Стата" },
    { id: "settings", label: "⚙️ Опции" },
  ];

  view.innerHTML = `
    <div class="admin-nav">
      <button id="admBackStore" type="button">← Витрина</button>
      ${tabs
        .map((t) => `<button data-atab="${t.id}" class="${adm.tab === t.id ? "active" : ""}" type="button">${t.label}</button>`)
        .join("")}
    </div>
    <div id="admContent"></div>`;

  $("#admBackStore").onclick = async () => {
    await refreshCatalog();
    backToCatalog();
  };
  view.querySelectorAll("[data-atab]").forEach((b) => {
    b.onclick = () => {
      adm.tab = b.dataset.atab;
      haptic();
      renderAdminShell();
    };
  });

  const box = $("#admContent");
  if (adm.tab === "orders") renderAdminOrders(box);
  else if (adm.tab === "products") renderAdminProducts(box);
  else if (adm.tab === "categories") renderAdminCategories(box);
  else if (adm.tab === "stats") renderAdminStats(box);
  else if (adm.tab === "settings") renderAdminSettings(box);
}

// ---- Admin Tab 1: Orders & CSV Export ----
async function renderAdminOrders(box) {
  box.innerHTML = `
    <div class="panel">
      <div class="seg" style="margin-bottom:8px">
        <button data-of="active" class="${adm.orderFilter === "active" ? "active" : ""}" type="button">🔥 Активные</button>
        <button data-of="all" class="${adm.orderFilter === "all" ? "active" : ""}" type="button">🗃 Все заказы</button>
      </div>
      <div style="display:flex;gap:8px">
        <button id="admReloadOrders" class="secondary" style="flex:1" type="button">🔄 Обновить</button>
        <button id="admExportCsv" class="secondary" style="flex:1" type="button">📥 Скачать CSV</button>
      </div>
    </div>
    <div id="admOrdersList"><div class="center">Загрузка…</div></div>`;

  box.querySelectorAll("[data-of]").forEach((b) => {
    b.onclick = () => {
      adm.orderFilter = b.dataset.of;
      adm.orderPage = 0;
      renderAdminOrders(box);
    };
  });
  $("#admReloadOrders").onclick = () => renderAdminOrders(box);
  $("#admExportCsv").onclick = exportOrdersCsv;

  try {
    const res = await api(`/admin/orders?filter=${adm.orderFilter}&page=${adm.orderPage}`);
    const listBox = $("#admOrdersList");
    if (!res.orders.length) {
      listBox.innerHTML = `<div class="center"><div class="big">✨</div><div class="bubble">Заказов в этом разделе нет</div></div>`;
      if (adm.orderFilter === "active") updateAdminBadge(0);
      return;
    }

    const statusName = { new: "🆕 Новый", confirmed: "✅ Подтверждён", done: "🎉 Выполнен", cancelled: "❌ Отменён" };

    listBox.innerHTML = res.orders
      .map((o) => {
        const tgLink = o.username ? `<a href="https://t.me/${esc(o.username)}" target="_blank">@${esc(o.username)}</a>` : "";
        return `
        <div class="order-card">
          <div class="order-head">
            <b>Заказ №${o.id} · ${fmtDate(o.created_at)}</b>
            <span class="status-pill status-${esc(o.status)}">${statusName[o.status] || o.status}</span>
          </div>
          <div class="order-meta">
            <div>👤 <b>${esc(o.name || "Клиент")}</b> ${tgLink}</div>
            <div>📞 <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></div>
            <div>${o.delivery_type === "pickup" ? "🏪 Самовывоз" : `🚚 Доставка: <b>${esc(o.address)}</b>`}</div>
            ${o.comment ? `<div>💬 ${esc(o.comment)}</div>` : ""}
          </div>
          <div class="order-items">
            ${(o.items || []).map((i) => `<div>• ${esc(i.name)} × ${i.qty} = <b>${money(i.price * i.qty)}</b></div>`).join("")}
            <div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--line);display:flex;justify-content:space-between">
              <span>Доставка: ${money(o.delivery_fee)}</span>
              <b>Итого: ${money(o.total)}</b>
            </div>
          </div>
          ${
            o.status === "new" || o.status === "confirmed"
              ? `<div class="order-actions">
                  ${o.status === "new" ? `<button class="ok-btn" data-ost="${o.id}:confirmed" type="button">✅ Подтвердить</button>` : ""}
                  <button class="primary" style="width:auto" data-ost="${o.id}:done" type="button">🎉 Выполнен</button>
                  <button class="danger-btn" data-ost="${o.id}:cancelled" type="button">❌ Отменить</button>
                </div>`
              : ""
          }
        </div>`;
      })
      .join("");

    listBox.querySelectorAll("[data-ost]").forEach((btn) => {
      btn.onclick = async () => {
        const [oid, st] = btn.dataset.ost.split(":");
        btn.disabled = true;
        try {
          await api("/admin/order-status", {
            method: "POST",
            body: JSON.stringify({ order_id: Number(oid), status: st }),
          });
          showToast("Статус заказа обновлён ✨");
          const boot = await api("/admin/bootstrap");
          adm.products = boot.products;
          updateAdminBadge(boot.new_orders_count);
          renderAdminOrders(box);
        } catch (e) {
          showToast(e.message);
          btn.disabled = false;
        }
      };
    });
  } catch (e) {
    $("#admOrdersList").innerHTML = `<div class="center err">${esc(e.message)}</div>`;
  }
}

async function exportOrdersCsv() {
  try {
    showToast("Готовлю CSV…");
    const { orders } = await api("/admin/orders-export");
    if (!orders.length) {
      showToast("Заказов пока нет");
      return;
    }
    const qCsv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["№", "Дата", "Статус", "Имя", "Username", "Телефон", "Получение", "Адрес", "Товары", "Сумма", "Доставка", "Итого", "Комментарий"].join(";");
    const lines = orders.map((o) =>
      [
        o.id,
        qCsv(fmtDate(o.created_at)),
        o.status,
        qCsv(o.name),
        qCsv(o.username || ""),
        qCsv(o.phone),
        o.delivery_type,
        qCsv(o.address),
        qCsv((o.items || []).map((i) => `${i.name} x${i.qty}`).join("; ")),
        (o.subtotal / 100).toFixed(2),
        (o.delivery_fee / 100).toFixed(2),
        (o.total / 100).toFixed(2),
        qCsv(o.comment || ""),
      ].join(";"),
    );
    const blob = new Blob(["\uFEFF" + [header, ...lines].join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `orders_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("CSV скачан 📥");
  } catch (e) {
    showToast(e.message);
  }
}

// ---- Admin Tab 2: Products & Stock ----
function renderAdminProducts(box) {
  const filtered = adm.products.filter((p) => {
    if (adm.prodCatFilter && p.category_id !== adm.prodCatFilter) return false;
    if (adm.prodSearch && !p.name.toLowerCase().includes(adm.prodSearch.toLowerCase())) return false;
    return true;
  });

  box.innerHTML = `
    <div class="panel">
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <button id="admAddProd" class="primary" style="flex:1" type="button">➕ Добавить товар</button>
        ${adm.prodCatFilter ? `<button id="admBulkPrice" class="secondary" type="button">💰 Цена линейки</button>` : ""}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <select id="admCatSelect">
          <option value="0">Все линейки (${adm.products.length})</option>
          ${adm.categories
            .map((c) => {
              const cnt = adm.products.filter((p) => p.category_id === c.id).length;
              return `<option value="${c.id}" ${adm.prodCatFilter === c.id ? "selected" : ""}>${esc(c.name)} (${cnt})</option>`;
            })
            .join("")}
        </select>
        <input id="admProdSearch" placeholder="Фильтр по вкусу…" value="${esc(adm.prodSearch)}">
      </div>
    </div>

    <div class="panel">
      ${
        !filtered.length
          ? `<div style="text-align:center;color:var(--ink-soft);padding:18px">Товаров нет. Добавьте вручную или загрузите CSV во вкладке «Линейки».</div>`
          : filtered
              .map((p) => {
                const stockBadge = !p.in_stock
                  ? `<span class="status-pill status-cancelled">🔴 Скрыт</span>`
                  : p.stock == null
                  ? `<span class="status-pill status-done">🟢 ∞</span>`
                  : p.stock > 0
                  ? `<span class="status-pill status-done">🟢 ${p.stock} шт.</span>`
                  : `<span class="status-pill status-new">🟠 0 шт.</span>`;
                return `
                <div class="adm-prod-row">
                  ${p.photo ? `<img class="adm-thumb" src="${esc(p.photo)}" alt="">` : `<div class="adm-thumb">🎀</div>`}
                  <div class="adm-prod-info">
                    <div class="name">${esc(p.name)}</div>
                    <div class="adm-prod-sub">
                      <span>${esc(catName(p.category_id, adm.categories))}</span>
                      <b>· ${money(p.price)}</b>
                      ${stockBadge}
                    </div>
                  </div>
                  <div class="adm-controls">
                    <button class="icon-btn" data-sdelta="${p.id}:-1" title="-1 со склада" type="button">−</button>
                    <button class="icon-btn" data-sdelta="${p.id}:1" title="+1 на склад" type="button">+</button>
                    <button class="icon-btn" data-ptoggle="${p.id}" title="Скрыть / Показать" type="button">${p.in_stock ? "👁" : "🙈"}</button>
                    <button class="icon-btn" data-pedit="${p.id}" title="Редактировать" type="button">✏️</button>
                  </div>
                </div>`;
              })
              .join("")
      }
    </div>`;

  $("#admCatSelect").onchange = (e) => {
    adm.prodCatFilter = Number(e.target.value);
    renderAdminProducts(box);
  };
  $("#admProdSearch").oninput = (e) => {
    adm.prodSearch = e.target.value;
    const pos = e.target.selectionStart;
    renderAdminProducts(box);
    const inp = $("#admProdSearch");
    inp.focus();
    inp.setSelectionRange(pos, pos);
  };
  $("#admAddProd").onclick = () => {
    if (!adm.categories.length) {
      showToast("Сначала создайте категорию во вкладке «Линейки»");
      adm.tab = "categories";
      renderAdminShell();
      return;
    }
    openProductEditorModal(null, box);
  };

  const bulkBtn = $("#admBulkPrice");
  if (bulkBtn) {
    bulkBtn.onclick = () => {
      const cat = adm.categories.find((c) => c.id === adm.prodCatFilter);
      openModal(
        `Цена линейки: ${cat?.name || ""}`,
        `
        <label>Новая розничная цена (${esc(cfg.currency)}) для всех товаров этой линейки</label>
        <input id="bulkPriceInp" type="number" step="0.01" placeholder="20">
        <button id="bulkPriceSave" class="primary" style="margin-top:12px" type="button">Установить цену</button>
        `,
        (m) => {
          m.querySelector("#bulkPriceSave").onclick = async () => {
            const val = Math.round(Number(m.querySelector("#bulkPriceInp").value) * 100);
            if (!(val > 0)) return showToast("Введите корректную цену");
            const res = await api("/admin/category-price", {
              method: "POST",
              body: JSON.stringify({ category_id: adm.prodCatFilter, price: val }),
            });
            const boot = await api("/admin/bootstrap");
            adm.products = boot.products;
            closeModal();
            showToast(`Обновлено товаров: ${res.updated}`);
            renderAdminProducts(box);
          };
        },
      );
    };
  }

  box.querySelectorAll("[data-sdelta]").forEach((b) => {
    b.onclick = async () => {
      const [id, delta] = b.dataset.sdelta.split(":").map(Number);
      const res = await api("/admin/product-stock-delta", { method: "POST", body: JSON.stringify({ id, delta }) });
      const idx = adm.products.findIndex((x) => x.id === id);
      if (idx >= 0 && res.product) adm.products[idx] = res.product;
      haptic();
      renderAdminProducts(box);
    };
  });

  box.querySelectorAll("[data-ptoggle]").forEach((b) => {
    b.onclick = async () => {
      const id = Number(b.dataset.ptoggle);
      const res = await api("/admin/product-toggle", { method: "POST", body: JSON.stringify({ id }) });
      const idx = adm.products.findIndex((x) => x.id === id);
      if (idx >= 0 && res.product) adm.products[idx] = res.product;
      showToast(res.product?.in_stock ? "Товар показан на витрине" : "Товар скрыт с витрины");
      renderAdminProducts(box);
    };
  });

  box.querySelectorAll("[data-pedit]").forEach((b) => {
    b.onclick = () => {
      const prod = adm.products.find((x) => x.id === Number(b.dataset.pedit));
      if (prod) openProductEditorModal(prod, box);
    };
  });
}

function openProductEditorModal(prod, parentBox) {
  const isEdit = Boolean(prod);
  const defCat = prod?.category_id || adm.prodCatFilter || adm.categories[0]?.id;

  openModal(
    isEdit ? "Редактировать товар" : "Новый товар",
    `
    <label>Линейка (категория)</label>
    <select id="peCat">
      ${adm.categories.map((c) => `<option value="${c.id}" ${c.id === defCat ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
    </select>
    <label>Название / Вкус</label>
    <input id="peName" value="${esc(prod?.name || "")}" placeholder="Например: Дикая Малина с Черникой">
    <label>Цена (${esc(cfg.currency)})</label>
    <input id="pePrice" type="number" step="0.01" value="${prod ? (prod.price / 100).toFixed(2).replace(/\.00$/, "") : ""}" placeholder="20">
    <label>Остаток в штуках (оставьте пустым, если не считать)</label>
    <input id="peStock" type="number" min="0" value="${prod?.stock ?? ""}" placeholder="Например: 10">
    <label>Описание (необязательно)</label>
    <textarea id="peDesc" rows="2">${esc(prod?.description || "")}</textarea>
    <label>Фото товара (загрузить с устройства или вставить URL)</label>
    <input id="pePhotoUrl" value="${esc(prod?.photo || prod?.photo_url || "")}" placeholder="https://...">
    <input id="pePhotoFile" type="file" accept="image/*" style="margin-top:6px">
    <div id="peStatus" style="font-size:12.5px;color:var(--c2);margin-top:4px"></div>
    <div style="display:flex;gap:8px;margin-top:14px">
      <button id="peSave" class="primary" style="flex:2" type="button">💾 Сохранить</button>
      ${isEdit ? `<button id="peDelete" class="danger-btn" style="flex:1" type="button">🗑 Удалить</button>` : ""}
    </div>
    `,
    (m) => {
      const fileInp = m.querySelector("#pePhotoFile");
      const urlInp = m.querySelector("#pePhotoUrl");
      const statusEl = m.querySelector("#peStatus");

      fileInp.onchange = async () => {
        const file = fileInp.files?.[0];
        if (!file) return;
        statusEl.textContent = "⏳ Сжимаю и загружаю фото…";
        try {
          const compressed = await compressImageToBase64(file);
          const up = await api("/admin/upload-photo", { method: "POST", body: JSON.stringify(compressed) });
          urlInp.value = up.url;
          statusEl.textContent = "✅ Фото загружено!";
        } catch (e) {
          statusEl.textContent = "❌ " + e.message;
        }
      };

      m.querySelector("#peSave").onclick = async () => {
        const name = m.querySelector("#peName").value.trim();
        const priceNum = Number(m.querySelector("#pePrice").value.replace(",", "."));
        const stockRaw = m.querySelector("#peStock").value.trim();
        if (!name || !(priceNum > 0)) return showToast("Укажите название и цену");

        const payload = {
          id: prod?.id,
          category_id: Number(m.querySelector("#peCat").value),
          name,
          price: Math.round(priceNum * 100),
          stock: stockRaw === "" ? null : Math.max(0, Math.floor(Number(stockRaw))),
          description: m.querySelector("#peDesc").value.trim(),
          photo_url: urlInp.value.trim() || null,
        };

        await api("/admin/product", { method: isEdit ? "PUT" : "POST", body: JSON.stringify(payload) });
        const boot = await api("/admin/bootstrap");
        adm.products = boot.products;
        closeModal();
        showToast(isEdit ? "Товар сохранён ✨" : "Товар добавлен ✨");
        renderAdminProducts(parentBox);
      };

      const delBtn = m.querySelector("#peDelete");
      if (delBtn) {
        delBtn.onclick = async () => {
          if (!confirm(`Удалить «${prod.name}» безвозвратно?`)) return;
          await api(`/admin/product?id=${prod.id}`, { method: "DELETE" });
          adm.products = adm.products.filter((x) => x.id !== prod.id);
          closeModal();
          showToast("Товар удалён");
          renderAdminProducts(parentBox);
        };
      }
    },
  );
}

// ---- Admin Tab 3: Categories & Supplier CSV Import ----
function renderAdminCategories(box) {
  box.innerHTML = `
    <div class="panel">
      <h2><span>🗂 Линейки товаров</span></h2>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <input id="newCatInp" placeholder="Название новой линейки…">
        <button id="addCatBtn" class="primary" style="width:auto;white-space:nowrap" type="button">➕ Создать</button>
      </div>
      ${
        !adm.categories.length
          ? `<div style="color:var(--ink-soft);text-align:center;padding:12px">Категорий пока нет</div>`
          : adm.categories
              .map((c) => {
                const count = adm.products.filter((p) => p.category_id === c.id).length;
                return `
                <div class="row">
                  <div>
                    <div class="name">${esc(c.name)}</div>
                    <div class="desc">${count} поз.</div>
                  </div>
                  <div style="display:flex;gap:6px">
                    <button class="icon-btn" data-cedit="${c.id}" type="button">✏️</button>
                    <button class="icon-btn" data-cdel="${c.id}" type="button">🗑</button>
                  </div>
                </div>`;
              })
              .join("")
      }
    </div>

    <div class="panel">
      <h3>📄 Импорт каталога из CSV</h3>
      <p style="margin:4px 0 8px;font-size:12.5px;color:var(--ink-soft)">
        Поддерживается как CSV-накладная поставщика («Категория / Линейка», «Наименование товара», «Количество»), так и таблица <code>category;name;price;stock</code>.
      </p>
      <input id="csvFileInp" type="file" accept=".csv,text/csv">
      <label style="display:flex;align-items:center;gap:8px;margin-top:10px;color:var(--ink)">
        <input id="csvReplaceAll" type="checkbox" style="width:18px;height:18px">
        Очистить текущие категории и товары перед импортом
      </label>
      <button id="csvImportBtn" class="secondary" style="width:100%;margin-top:10px" type="button">📥 Загрузить товары из CSV</button>
    </div>`;

  $("#addCatBtn").onclick = async () => {
    const name = $("#newCatInp").value.trim();
    if (!name) return showToast("Введите название категории");
    await api("/admin/category", { method: "POST", body: JSON.stringify({ name }) });
    const boot = await api("/admin/bootstrap");
    adm.categories = boot.categories;
    showToast("Линейка добавлена ✨");
    renderAdminCategories(box);
  };

  box.querySelectorAll("[data-cedit]").forEach((b) => {
    b.onclick = () => {
      const cat = adm.categories.find((x) => x.id === Number(b.dataset.cedit));
      if (!cat) return;
      openModal(
        "Переименовать линейку",
        `
        <input id="renCatInp" value="${esc(cat.name)}">
        <button id="renCatSave" class="primary" style="margin-top:12px" type="button">Сохранить</button>
        `,
        (m) => {
          m.querySelector("#renCatSave").onclick = async () => {
            const name = m.querySelector("#renCatInp").value.trim();
            if (!name) return;
            await api("/admin/category", { method: "PUT", body: JSON.stringify({ id: cat.id, name }) });
            const boot = await api("/admin/bootstrap");
            adm.categories = boot.categories;
            closeModal();
            renderAdminCategories(box);
          };
        },
      );
    };
  });

  box.querySelectorAll("[data-cdel]").forEach((b) => {
    b.onclick = async () => {
      const cat = adm.categories.find((x) => x.id === Number(b.dataset.cdel));
      if (!cat) return;
      if (!confirm(`Удалить линейку «${cat.name}» вместе со всеми её товарами?`)) return;
      await api(`/admin/category?id=${cat.id}`, { method: "DELETE" });
      const boot = await api("/admin/bootstrap");
      adm.categories = boot.categories;
      adm.products = boot.products;
      showToast("Линейка удалена");
      renderAdminCategories(box);
    };
  });

  $("#csvImportBtn").onclick = async () => {
    const file = $("#csvFileInp").files?.[0];
    if (!file) return showToast("Выберите CSV-файл");
    const csv = await file.text();
    const replace_all = $("#csvReplaceAll").checked;
    $("#csvImportBtn").disabled = true;
    try {
      const res = await api("/admin/import-csv", { method: "POST", body: JSON.stringify({ csv, replace_all }) });
      const boot = await api("/admin/bootstrap");
      adm.categories = boot.categories;
      adm.products = boot.products;
      showToast(`Импортировано позиций: ${res.added} 🎉`);
      renderAdminCategories(box);
    } catch (e) {
      showToast(e.message);
      $("#csvImportBtn").disabled = false;
    }
  };
}

// ---- Admin Tab 4: Statistics ----
async function renderAdminStats(box) {
  box.innerHTML = `<div class="center">Считаю статистику…</div>`;
  try {
    const st = await api("/admin/stats");
    const p = st.periods;
    box.innerHTML = `
      <div class="panel">
        <h2><span>📊 Выручка (без отменённых)</span></h2>
        <div class="stats-grid">
          <div class="stat-box"><div class="lbl">Сегодня</div><div class="val">${money(p.today.revenue)}</div><div class="sub">${p.today.n} зак.</div></div>
          <div class="stat-box"><div class="lbl">За 7 дней</div><div class="val">${money(p.d7.revenue)}</div><div class="sub">${p.d7.n} зак.</div></div>
          <div class="stat-box"><div class="lbl">За 30 дней</div><div class="val">${money(p.d30.revenue)}</div><div class="sub">${p.d30.n} зак.</div></div>
          <div class="stat-box"><div class="lbl">Всё время</div><div class="val">${money(p.all.revenue)}</div><div class="sub">${p.all.n} зак.</div></div>
        </div>
        <div class="row"><span>Средний чек (30 дн.)</span><b>${money(st.avg_check_30d)}</b></div>
        <div class="row"><span>Ждут обработки (новые)</span><b>${st.pending_orders}</b></div>
        <div class="row"><span>Клиентов в боте (подтв. возраст)</span><b>${st.users.total} (${st.users.adults})</b></div>
      </div>

      <div class="panel">
        <h3>🏆 Топ вкусов за 30 дней</h3>
        ${
          !st.top_products.length
            ? `<div style="color:var(--ink-soft);font-size:13px">Пока нет завершённых продаж за 30 дней</div>`
            : st.top_products
                .map(
                  (tp, i) => `
                  <div class="row">
                    <div><b>${i + 1}.</b> ${esc(tp.name)}</div>
                    <div style="white-space:nowrap"><b>${tp.qty} шт</b> · ${money(tp.revenue)}</div>
                  </div>`,
                )
                .join("")
        }
      </div>`;
  } catch (e) {
    box.innerHTML = `<div class="center err">${esc(e.message)}</div>`;
  }
}

// ---- Admin Tab 5: Settings & Broadcast ----
function renderAdminSettings(box) {
  box.innerHTML = `
    <div class="panel">
      <h2><span>⚙️ Настройки магазина</span></h2>
      <label>Название магазина</label>
      <input id="stShopName" value="${esc(cfg.shop_name)}">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div>
          <label>Валюта</label>
          <input id="stCurrency" value="${esc(cfg.currency)}" placeholder="BYN">
        </div>
        <div>
          <label>Мин. возраст</label>
          <input id="stMinAge" type="number" value="${cfg.min_age}" placeholder="21">
        </div>
      </div>
      <label>Адрес самовывоза</label>
      <input id="stPickup" value="${esc(cfg.pickup_address)}" placeholder="г. Минск, ул. …">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div>
          <label>Доставка (${esc(cfg.currency)})</label>
          <input id="stDelFee" type="number" step="0.01" value="${(cfg.delivery_fee / 100).toFixed(2).replace(/\.00$/, "")}">
        </div>
        <div>
          <label>Бесплатно от (${esc(cfg.currency)})</label>
          <input id="stFreeFrom" type="number" step="0.01" value="${(cfg.free_delivery_from / 100).toFixed(2).replace(/\.00$/, "")}">
        </div>
      </div>
      <button id="saveSettingsBtn" class="primary" style="margin-top:12px" type="button">💾 Сохранить настройки</button>
    </div>

    <div class="panel">
      <h2><span>📢 Рассылка клиентам в бот</span></h2>
      <p style="margin:0 0 8px;font-size:12.5px;color:var(--ink-soft)">
        Сообщение придёт от имени бота всем пользователям, подтвердившим возраст.
      </p>
      <label>Текст рассылки</label>
      <textarea id="bcText" rows="3" placeholder="🌸 Свежий завоз вкусов! Заглядывай на витрину…"></textarea>
      <label>Фото к рассылке (необязательно)</label>
      <input id="bcPhotoUrl" placeholder="URL картинки или загрузите ниже">
      <input id="bcPhotoFile" type="file" accept="image/*" style="margin-top:6px">
      <div id="bcStatus" style="font-size:12.5px;color:var(--c2);margin-top:4px"></div>
      <button id="sendBcBtn" class="secondary" style="width:100%;margin-top:10px" type="button">🚀 Отправить рассылку</button>
    </div>`;

  $("#saveSettingsBtn").onclick = async () => {
    const payload = {
      shop_name: $("#stShopName").value.trim(),
      currency: $("#stCurrency").value.trim() || "BYN",
      min_age: String(Math.max(18, Number($("#stMinAge").value || 21))),
      pickup_address: $("#stPickup").value.trim(),
      delivery_fee: String(Math.max(0, Math.round(Number($("#stDelFee").value.replace(",", ".")) * 100))),
      free_delivery_from: String(Math.max(0, Math.round(Number($("#stFreeFrom").value.replace(",", ".")) * 100))),
    };
    const res = await api("/admin/settings", { method: "POST", body: JSON.stringify(payload) });
    cfg = res.settings;
    updateHeaderUI();
    showToast("Настройки сохранены ✨");
  };

  const bcFile = $("#bcPhotoFile");
  bcFile.onchange = async () => {
    const file = bcFile.files?.[0];
    if (!file) return;
    $("#bcStatus").textContent = "⏳ Загружаю фото…";
    try {
      const compressed = await compressImageToBase64(file);
      const up = await api("/admin/upload-photo", { method: "POST", body: JSON.stringify(compressed) });
      $("#bcPhotoUrl").value = up.url;
      $("#bcStatus").textContent = "✅ Фото готово к отправке";
    } catch (e) {
      $("#bcStatus").textContent = "❌ " + e.message;
    }
  };

  $("#sendBcBtn").onclick = async () => {
    const text = $("#bcText").value.trim();
    const photo_url = $("#bcPhotoUrl").value.trim();
    if (!text && !photo_url) return showToast("Введите текст или прикрепите фото");
    if (!confirm("Отправить сообщение всем клиентам бота?")) return;

    $("#sendBcBtn").disabled = true;
    $("#bcStatus").textContent = "🚀 Идёт отправка…";
    try {
      const res = await api("/admin/broadcast", { method: "POST", body: JSON.stringify({ text, photo_url }) });
      $("#bcStatus").textContent = `✅ Доставлено: ${res.delivered} · Ошибок/блок: ${res.failed}`;
      $("#bcText").value = "";
      showToast(`Рассылка завершена (${res.delivered})`);
    } catch (e) {
      $("#bcStatus").textContent = "❌ " + e.message;
    } finally {
      $("#sendBcBtn").disabled = false;
    }
  };
}

// ---------------- Global Event Listeners ----------------
cartBtn.onclick = () => {
  haptic();
  renderCart();
};

myOrdersBtn.onclick = () => {
  haptic();
  renderMyOrders();
};

adminBtn.onclick = () => {
  haptic();
  openAdminPanel();
};

langBtn.onclick = async () => {
  uLang = uLang === "ru" ? "en" : "ru";
  localStorage.setItem("shop_lang", uLang);
  updateHeaderUI();
  haptic();
  try {
    if (tg?.initData || IS_DEMO) await api("/lang", { method: "POST", body: JSON.stringify({ lang: uLang }) });
  } catch (_) {}
  if (currentView === "catalog") renderCatalogView();
  else if (currentView === "cart") renderCart();
  else if (currentView === "my_orders") renderMyOrders();
};

searchInput.oninput = () => {
  searchQuery = searchInput.value;
  searchClear.classList.toggle("hidden", !searchQuery);
  renderCatalogGrid();
};

searchClear.onclick = () => {
  searchInput.value = "";
  searchQuery = "";
  searchClear.classList.add("hidden");
  renderCatalogGrid();
};

// ---------------- Catalog Refresh & Bootstrap ----------------
async function refreshCatalog() {
  try {
    const data = await api("/catalog");
    cats = data.categories;
    prods = data.products;
    for (const [id, q] of Object.entries(cart)) {
      const p = prods.find((x) => x.id == id);
      if (!p) delete cart[id];
      else cart[id] = Math.min(q, maxQty(p));
      if (!cart[id]) delete cart[id];
    }
    saveCart();
  } catch (_) {}
}

function renderNotConfigured() {
  catalogControls.classList.add("hidden");
  view.innerHTML = `
    <div class="panel" style="margin-top:18px">
      <h2>🛠 Остался 1 шаг настройки</h2>
      <p style="color:var(--ink-soft);font-size:14px">
        Откройте файл <code>config.js</code> и вставьте публичный URL вашего проекта Supabase в поле <code>SUPABASE_URL</code>.
      </p>
      <p style="color:var(--ink-soft);font-size:13px">
        Хотите прямо сейчас посмотреть дизайн витрины и встроенную Админ-панель в демо-режиме?
      </p>
      <button class="primary" id="openDemoBtn" type="button">🌸 Открыть демо-витрину и Админку</button>
    </div>`;
  $("#openDemoBtn").onclick = () => {
    window.location.search = "?demo=1";
  };
}

async function init() {
  updateHeaderUI();
  if (!IS_DEMO && !getApiBase()) {
    renderNotConfigured();
    return;
  }

  try {
    cfg = await api("/config");
    updateHeaderUI();

    if (!IS_DEMO && !tg?.initData) {
      view.innerHTML = `
        <div class="center">
          <div class="big">🌸</div>
          <div class="bubble">${T("open_in_tg")}</div>
        </div>`;
      return;
    }

    const me = await api("/me");
    uLang = me.lang || uLang;
    localStorage.setItem("shop_lang", uLang);
    isAdmin = Boolean(me.is_admin);
    updateHeaderUI();

    myOrdersBtn.classList.remove("hidden");
    if (isAdmin) {
      adminBtn.classList.remove("hidden");
      api("/admin/bootstrap")
        .then((b) => updateAdminBadge(b.new_orders_count))
        .catch(() => {});
    }

    if (!me.age_confirmed && !isAdmin) {
      renderAge();
      return;
    }

    await refreshCatalog();

    if (START_IN_ADMIN && isAdmin) {
      openAdminPanel();
    } else {
      renderCatalogView();
    }
  } catch (e) {
    if (e.status === 403 || e.message === "age_required") {
      renderAge();
    } else if (e.message === "NOT_CONFIGURED") {
      renderNotConfigured();
    } else {
      view.innerHTML = `<div class="center"><div class="big">🥀</div><div class="bubble">${esc(e.message)}</div></div>`;
    }
  }
}

init();
