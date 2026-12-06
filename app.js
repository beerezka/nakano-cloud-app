/* ==========================================================================
   Nakano Cloud — Telegram Mini App (Storefront + Settings + Built-in Admin)
   Optimized for 60 FPS on older phones: surgical DOM updates, event delegation,
   debounced search, zero blur filters, and 5 distinct Quintuplet FX engines.
   ========================================================================== */

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

const URL_PARAMS = new URLSearchParams(window.location.search);
const IS_DEMO = URL_PARAMS.get("demo") === "1";
const START_IN_ADMIN = URL_PARAMS.get("admin") === "1";

// ---------------- 5 Nakano Sisters: Distinct Themes & Special FX ----------------
const BRIDES = {
  ichika: {
    name_ru: "Ичика",
    name_en: "Ichika",
    title_ru: "Ичика Накано · Актриса",
    title_en: "Ichika Nakano · Actress",
    desc_ru: "Старшая сестра и кинозвезда: тёплый розово-золотой стиль, лучи софитов сцены и золотые искры.",
    desc_en: "Eldest sister & movie star: warm rose-gold palette, stage spotlight beams & golden glints.",
    fx_label_ru: "🎬 Лучи софитов + золотое боке",
    fx_label_en: "🎬 Stage spotlights + gold bokeh",
    pick_ru: "🎬 Выбор Ичики для тебя",
    icon: "🎬",
    color: "#f05982",
    grad: "linear-gradient(135deg, #f05982, #f5a623)",
    tgBg: "#fff6f1",
    sparks: ["✨", "🎬", "🌟", "💛"],
  },
  nino: {
    name_ru: "Нино",
    name_en: "Nino",
    title_ru: "Нино Накано · Ленты-бабочки",
    title_en: "Nino Nakano · Butterfly Ribbons",
    desc_ru: "Дерзкая модница-цундэрэ: контрастный малиново-фиолетовый стиль и порхающие парные бабочки.",
    desc_en: "Bold fashionista tsundere: berry-violet glamour & fluttering twin butterfly ribbons.",
    fx_label_ru: "🦋 Порхающие бабочки и ленты",
    fx_label_en: "🦋 Fluttering butterflies & ribbons",
    pick_ru: "🦋 Дерзкий выбор Нино",
    icon: "🦋",
    color: "#ff2e7e",
    grad: "linear-gradient(135deg, #ff2e7e, #8b3dff)",
    tgBg: "#fff0f7",
    sparks: ["🦋", "🎀", "💘", "✦"],
  },
  miku: {
    name_ru: "Мику",
    name_en: "Miku",
    title_ru: "Мику Накано · Синие наушники",
    title_en: "Miku Nakano · Blue Headphones",
    desc_ru: "Спокойствие, история и матча: глубокий сапфирово-голубой тон, звуковые волны и музыкальные ноты.",
    desc_en: "Calmness, history & matcha: sapphire headphone blue, acoustic soundwaves & floating notes.",
    fx_label_ru: "🎧 Звуковые волны + ноты",
    fx_label_en: "🎧 Acoustic waves + music notes",
    pick_ru: "🎧 Тихая рекомендация Мику",
    icon: "🎧",
    color: "#2979ff",
    grad: "linear-gradient(135deg, #2979ff, #5c5ce0)",
    tgBg: "#edf6ff",
    sparks: ["♪", "♫", "🎧", "💙"],
  },
  yotsuba: {
    name_ru: "Ёцуба",
    name_en: "Yotsuba",
    title_ru: "Ёцуба Накано · Клевер удачи",
    title_en: "Yotsuba Nakano · Lucky Clover",
    desc_ru: "Бесконечная энергия и лента-ушки: свежий изумрудно-лаймовый цвет и кружащийся четырёхлистный клевер.",
    desc_en: "Boundless energy & bunny ribbon: fresh emerald-lime palette & bouncy four-leaf clovers.",
    fx_label_ru: "🍀 Четырёхлистный клевер на ветру",
    fx_label_en: "🍀 Bouncing four-leaf clovers",
    pick_ru: "🍀 Счастливый вкус от Ёцубы",
    icon: "🍀",
    color: "#19b86e",
    grad: "linear-gradient(135deg, #19b86e, #76c824)",
    tgBg: "#eefcf4",
    sparks: ["🍀", "🍃", "⚡", "💚"],
  },
  itsuki: {
    name_ru: "Ицуки",
    name_en: "Itsuki",
    title_ru: "Ицуки Накано · Звёздный гурман",
    title_en: "Itsuki Nakano · Starry Foodie",
    desc_ru: "Серьёзная отличница со звёздами в волосах: клубнично-карамельная тема, мерцающее созвездие и кометы.",
    desc_en: "Earnest honor student with star hairpins: strawberry-caramel theme, twinkling stars & meteors.",
    fx_label_ru: "⭐ Мерцающие звёзды + падающая комета",
    fx_label_en: "⭐ Twinkling stars + shooting meteor",
    pick_ru: "⭐ Любимое лакомство Ицуки",
    icon: "⭐",
    color: "#f53b57",
    grad: "linear-gradient(135deg, #f53b57, #ff9f1a)",
    tgBg: "#fff2f1",
    sparks: ["⭐", "🌟", "🍓", "🍰"],
  },
};
const SISTER_ICONS = ["🎬", "🦋", "🎧", "🍀", "⭐"];

const I18N = {
  ru: {
    tagline: "пять невест — пять стихий вкуса",
    all: "Все",
    favs: "Избранное",
    search_ph: "Поиск вкуса или линейки…",
    add: "В корзину",
    cart: "Корзина",
    view_cart: "Корзина",
    clear_cart: "Очистить",
    empty: "Корзина пока пустая~",
    no_favs: "В избранном пока пусто ♡",
    back: "← Назад к витрине",
    settings_title: "Настройки",
    tab_orders: "📦 Заказы",
    tab_style: "🎨 Стиль и опции",
    change_style: "🎨 Изменить стиль",
    choose_bride: "Выберите невесту (тема и спецэффекты)",
    orders_all: "Все",
    orders_active: "Нынешние",
    orders_past: "Прошлые",
    no_orders: "Заказов в этом разделе пока нет.",
    repeat_order: "🔁 Повторить заказ",
    repeated_ok: "Товары из заказа добавлены в корзину!",
    repeated_none: "Этих позиций сейчас нет в наличии",
    perf_label: "Плавность и спецэффекты",
    perf_auto: "Авто",
    perf_full: "Максимум",
    perf_lite: "Лёгкий (старый телефон)",
    saved_contacts: "Мои данные для быстрого заказа",
    save_contacts_btn: "💾 Сохранить контакты",
    contacts_saved: "Контакты сохранены ✨",
    lang_label: "Язык интерфейса",
    shop_info: "Информация о магазине",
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
    done_text: "Заказ №{id} на сумму {total} принят. Статус всегда можно посмотреть в Настройках → Заказы ✿",
    close: "Закрыть",
    to_shop: "Вернуться к витрине",
    open_orders: "📦 Открыть мои заказы",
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
    st_new: "🆕 Нынешний · Получен",
    st_confirmed: "✅ Нынешний · Подтверждён",
    st_done: "🎉 Прошлый · Выполнен",
    st_cancelled: "❌ Прошлый · Отменён",
    sort_default: "Сортировка: по линейкам",
    sort_cheap: "Сортировка: сначала дешевле",
    sort_expensive: "Сортировка: сначала дороже",
    sort_stock: "Сортировка: больше в наличии",
    city_label: "📍 Склад:",
    city_minsk: "Минск",
    city_borisov: "Борисов",
    city_switched: "📍 Выбран склад: {city}",
    order_wh: "Склад заказа",
  },
  en: {
    tagline: "five brides — five elements of taste",
    all: "All",
    favs: "Saved",
    search_ph: "Search flavour or line…",
    add: "Add to cart",
    cart: "Cart",
    view_cart: "Cart",
    clear_cart: "Clear",
    empty: "Your cart is empty~",
    no_favs: "No favourites yet ♡",
    back: "← Back to shop",
    settings_title: "Settings",
    tab_orders: "📦 Orders",
    tab_style: "🎨 Style & Options",
    change_style: "🎨 Change Style",
    choose_bride: "Choose a Bride (theme & special FX)",
    orders_all: "All",
    orders_active: "Current",
    orders_past: "Past",
    no_orders: "No orders in this tab yet.",
    repeat_order: "🔁 Reorder items",
    repeated_ok: "Items added to your cart!",
    repeated_none: "These items are currently out of stock",
    perf_label: "Smoothness & Special FX",
    perf_auto: "Auto",
    perf_full: "Max FX",
    perf_lite: "Lite (older phone)",
    saved_contacts: "Saved checkout details",
    save_contacts_btn: "💾 Save details",
    contacts_saved: "Details saved ✨",
    lang_label: "Language",
    shop_info: "Store Information",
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
    done_text: "Order #{id} ({total}) received. Track it anytime in Settings → Orders ✿",
    close: "Close",
    to_shop: "Back to catalog",
    open_orders: "📦 View my orders",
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
    st_new: "🆕 Current · Received",
    st_confirmed: "✅ Current · Confirmed",
    st_done: "🎉 Past · Completed",
    st_cancelled: "❌ Past · Cancelled",
    sort_default: "Sort: by product line",
    sort_cheap: "Sort: lowest price first",
    sort_expensive: "Sort: highest price first",
    sort_stock: "Sort: most in stock",
    city_label: "📍 City:",
    city_minsk: "Minsk",
    city_borisov: "Borisov",
    city_switched: "📍 Selected warehouse: {city}",
    order_wh: "Warehouse",
  },
};

let uLang = localStorage.getItem("shop_lang") || "ru";
const T = (k, v = {}) => (I18N[uLang]?.[k] || I18N.ru[k] || k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");

const TONES = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Cached DOM nodes
const view = $("#view");
const chips = $("#chips");
const catalogControls = $("#catalogControls");
const cityLbl = $("#cityLbl");
const cityMinskBtn = $("#cityMinskBtn");
const cityBorisovBtn = $("#cityBorisovBtn");
const searchInput = $("#searchInput");
const searchClear = $("#searchClear");
const luckyBtn = $("#luckyBtn");
const sortBtn = $("#sortBtn");
const cartBar = $("#cartBar");
const cartBtn = $("#cartBtn");
const settingsBtn = $("#settingsBtn");
const adminDot = $("#adminDot");
const topCartBtn = $("#topCartBtn");
const topCartBadge = $("#topCartBadge");
const brideStage = $("#brideStage");
const fxLayer = $("#fxLayer");
const modalRoot = $("#modalRoot");
const toastEl = $("#toast");

// ---------------- App State ----------------
let cfg = {
  shop_name: "Nakano Cloud",
  currency: "BYN",
  min_age: 21,
  pickup_address: "",
  pickup_address_minsk: "",
  pickup_address_borisov: "",
  delivery_fee: 500,
  free_delivery_from: 5000,
};
let isAdmin = false;
let adminPendingCount = 0;
let cats = [];
let prods = [];
let prodMap = new Map(); // O(1) lookup by product ID
let activeCat = 0; // 0 = all, -1 = favourites, >0 = category id
let searchQuery = "";
let sortMode = 0; // 0 = default by line, 1 = price asc, 2 = price desc, 3 = stock desc
let currentView = "catalog";

// Active customer warehouse (Minsk | Borisov) + per-city carts
let activeWarehouse = localStorage.getItem("nakano_wh") === "borisov" ? "borisov" : "minsk";

// Settings state
let settingsTab = "orders"; // orders | style
let userOrderFilter = "all"; // all | active | past
let cachedMyOrders = null;

// Bride & Performance state
let activeBride = localStorage.getItem("nakano_bride") || "nino";
let perfMode = localStorage.getItem("nakano_perf") || "auto"; // auto | full | lite

function loadCartForWarehouse(wh) {
  const key = `vshop_cart_${wh}`;
  const raw = localStorage.getItem(key);
  if (raw) return JSON.parse(raw);
  if (wh === "minsk") {
    const legacy = localStorage.getItem("vshop_cart");
    if (legacy) return JSON.parse(legacy);
  }
  return {};
}

let cart = loadCartForWarehouse(activeWarehouse);
let favs = new Set(JSON.parse(localStorage.getItem("vshop_favs") || "[]"));
let checkout = {
  delivery_type: "pickup",
  phone: localStorage.getItem("vshop_phone") || "",
  address: localStorage.getItem("vshop_address") || "",
  comment: "",
};

let adm = {
  tab: "orders",
  orderFilter: "active",
  orderWarehouse: "all",
  orderPage: 0,
  orders: [],
  ordersTotal: 0,
  newOrdersMinsk: 0,
  newOrdersBorisov: 0,
  categories: [],
  products: [],
  prodWarehouse: "all",
  prodCatFilter: 0,
  prodSearch: "",
  statsWarehouse: "all",
  stats: null,
};

// ---------------- Device Performance Detection & Bride Special FX ----------------
function isLowEndDevice() {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  return cores <= 4 || mem <= 3;
}

function isLiteActive() {
  if (perfMode === "lite") return true;
  if (perfMode === "full") return false;
  return false; // in 'auto', we keep FX enabled with reduced particle count on low-end devices
}

function particleMultiplier() {
  if (perfMode === "lite") return 0;
  if (perfMode === "auto" && isLowEndDevice()) return 0.5;
  return 1;
}

function rebuildBrideStage() {
  if (!brideStage) return;
  brideStage.innerHTML = "";
  const lite = isLiteActive();
  document.body.classList.toggle("fx-lite", lite);
  if (lite) return;

  const mult = particleMultiplier();
  const frag = document.createDocumentFragment();

  if (activeBride === "ichika") {
    // Cinema spotlights + rising golden glints
    const positions = [14, 76];
    positions.forEach((leftPct, idx) => {
      const beam = document.createElement("div");
      beam.className = "fx-spotlight";
      beam.style.left = leftPct + "vw";
      beam.style.animationDelay = idx * -4.2 + "s";
      frag.appendChild(beam);
    });
    const n = Math.max(4, Math.round(7 * mult));
    const syms = ["✨", "🌟", "✦"];
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "fx-glint";
      el.textContent = syms[i % syms.length];
      el.style.left = 6 + ((i * 89) % 88) + "vw";
      el.style.animationDuration = 10 + (i % 5) * 2.4 + "s";
      el.style.animationDelay = -(i * 2.3) + "s";
      frag.appendChild(el);
    }
  } else if (activeBride === "nino") {
    // Fluttering twin butterfly ribbons
    const n = Math.max(5, Math.round(9 * mult));
    const syms = ["🦋", "🎀", "🦋", "🌸"];
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "fx-butterfly";
      el.textContent = syms[i % syms.length];
      el.style.left = 5 + ((i * 73) % 90) + "vw";
      el.style.animationDuration = 9 + (i % 4) * 2.5 + "s";
      el.style.animationDelay = -(i * 1.9) + "s";
      frag.appendChild(el);
    }
  } else if (activeBride === "miku") {
    // Expanding headphone acoustic soundwaves + floating music notes
    const waveCenters = [[20, 26], [82, 64]];
    waveCenters.forEach(([x, y], idx) => {
      for (let k = 0; k < 2; k++) {
        const w = document.createElement("div");
        w.className = "fx-wave";
        w.style.left = x + "vw";
        w.style.top = y + "vh";
        w.style.animationDelay = -(idx * 1.7 + k * 3.2) + "s";
        frag.appendChild(w);
      }
    });
    const n = Math.max(4, Math.round(7 * mult));
    const notes = ["♪", "♫", "🎧"];
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "fx-note";
      el.textContent = notes[i % notes.length];
      el.style.left = 8 + ((i * 67) % 84) + "vw";
      el.style.animationDuration = 11 + (i % 4) * 2.5 + "s";
      el.style.animationDelay = -(i * 2.6) + "s";
      frag.appendChild(el);
    }
  } else if (activeBride === "yotsuba") {
    // Bouncy tumbling four-leaf clovers
    const n = Math.max(5, Math.round(9 * mult));
    const syms = ["🍀", "🍃", "🍀", "✨"];
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "fx-clover";
      el.textContent = syms[i % syms.length];
      el.style.left = 4 + ((i * 79) % 90) + "vw";
      el.style.animationDuration = 8.5 + (i % 5) * 2.1 + "s";
      el.style.animationDelay = -(i * 1.8) + "s";
      frag.appendChild(el);
    }
  } else if (activeBride === "itsuki") {
    // Twinkling hair-stars constellation + shooting star meteor
    const n = Math.max(6, Math.round(11 * mult));
    const syms = ["⭐", "✦", "🌟"];
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "fx-star";
      el.textContent = syms[i % syms.length];
      el.style.left = 6 + ((i * 61) % 88) + "vw";
      el.style.top = 10 + ((i * 43) % 80) + "vh";
      el.style.animationDuration = 1.8 + (i % 4) * 0.7 + "s";
      el.style.animationDelay = -(i * 0.6) + "s";
      frag.appendChild(el);
    }
    const meteor = document.createElement("div");
    meteor.className = "fx-meteor";
    frag.appendChild(meteor);
  }

  brideStage.appendChild(frag);
}

function applyBrideTheme(brideKey, withToast = false, burstCoords = null) {
  if (!BRIDES[brideKey]) brideKey = "nino";
  activeBride = brideKey;
  const b = BRIDES[brideKey];
  document.body.setAttribute("data-bride", brideKey);
  localStorage.setItem("nakano_bride", brideKey);
  try {
    tg?.setHeaderColor?.(b.tgBg);
    tg?.setBackgroundColor?.(b.tgBg);
  } catch (_) {}
  rebuildBrideStage();

  if (burstCoords) {
    spawnTapFX(burstCoords.x, burstCoords.y, b.sparks);
  }
  if (withToast) {
    haptic("medium");
    showToast(`${b.icon} ${uLang === "en" ? b.title_en : b.title_ru}`);
  }
}

let activeSparks = 0;
function spawnTapFX(x, y, customSymbols = null) {
  if (isLiteActive() || !fxLayer || !x || !y || activeSparks > 14) return;
  const b = BRIDES[activeBride] || BRIDES.nino;

  // Miku signature acoustic soundwave ring on tap
  if (activeBride === "miku") {
    const ring = document.createElement("div");
    ring.className = "tap-ring";
    ring.style.left = x + "px";
    ring.style.top = y + "px";
    fxLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 540);
  }

  const symbols = customSymbols || b.sparks;
  const count = isLowEndDevice() ? 4 : 6;
  activeSparks += count;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "spark-p";
    el.textContent = symbols[i % symbols.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 28 + Math.random() * 34;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--dx", Math.round(Math.cos(angle) * dist) + "px");
    el.style.setProperty("--dy", Math.round(Math.sin(angle) * dist - 10) + "px");
    fxLayer.appendChild(el);
    setTimeout(() => {
      el.remove();
      activeSparks = Math.max(0, activeSparks - 1);
    }, 600);
  }
}

document.addEventListener("visibilitychange", () => {
  document.body.classList.toggle("fx-paused", document.hidden);
});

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

const saveCart = () => localStorage.setItem(`vshop_cart_${activeWarehouse}`, JSON.stringify(cart));
const saveFavs = () => localStorage.setItem("vshop_favs", JSON.stringify(Array.from(favs)));
const toneOf = (catId) => TONES[Math.max(0, cats.findIndex((c) => c.id === catId)) % TONES.length];
const sisterIconOf = (catId) => SISTER_ICONS[Math.max(0, cats.findIndex((c) => c.id === catId)) % SISTER_ICONS.length];
const catName = (catId, list = cats) => (list.find((c) => c.id === catId) || {}).name || "";

function whStock(p, wh = activeWarehouse) {
  if (!p) return 0;
  if (p.stock_minsk === null && p.stock_borisov === null && p.stock === null) return null;
  if (wh === "borisov") {
    return p.stock_borisov !== undefined ? (p.stock_borisov === null ? null : Number(p.stock_borisov)) : 0;
  }
  if (p.stock_minsk !== undefined) {
    return p.stock_minsk === null ? null : Number(p.stock_minsk);
  }
  return p.stock == null ? null : Number(p.stock);
}

function isAvailInWh(p, wh = activeWarehouse) {
  const s = whStock(p, wh);
  return s === null || s > 0;
}

const maxQty = (p) => {
  const s = whStock(p, activeWarehouse);
  return Math.min(99, s == null ? 99 : Math.max(0, s));
};

function cityTitle(wh = activeWarehouse) {
  return wh === "borisov" ? T("city_borisov") : T("city_minsk");
}

function pickupAddressFor(wh = activeWarehouse) {
  if (wh === "borisov") return cfg.pickup_address_borisov || "";
  return cfg.pickup_address_minsk || cfg.pickup_address || "";
}

function clampCartToActiveWarehouse() {
  for (const [id, q] of Object.entries(cart)) {
    const p = prodMap.get(Number(id));
    if (!p || !isAvailInWh(p)) delete cart[id];
    else cart[id] = Math.min(q, maxQty(p));
    if (!cart[id]) delete cart[id];
  }
  saveCart();
}

function switchCustomerWarehouse(wh, silent = false) {
  const next = wh === "borisov" ? "borisov" : "minsk";
  if (next === activeWarehouse && !silent) return;
  saveCart();
  activeWarehouse = next;
  localStorage.setItem("nakano_wh", activeWarehouse);
  cart = loadCartForWarehouse(activeWarehouse);
  clampCartToActiveWarehouse();
  updateHeaderUI();
  if (!silent) {
    haptic("medium");
    showToast(T("city_switched", { city: cityTitle(activeWarehouse) }));
  }
  if (currentView === "catalog") {
    renderChips();
    renderCatalogGrid();
  } else if (currentView === "cart") {
    renderCart();
  }
}

function rebuildProdMap() {
  prodMap = new Map();
  for (const p of prods) prodMap.set(Number(p.id), p);
}

function openModal(title, bodyHtml, onMount) {
  document.body.classList.add("fx-paused");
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
  if (!document.hidden) document.body.classList.remove("fx-paused");
}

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
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve({ content_type: "image/jpeg", data_base64: canvas.toDataURL("image/jpeg", quality) });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ---------------- Demo Backend (?demo=1) ----------------
const DEMO_DB = {
  age_confirmed: true,
  categories: [
    { id: 1, name: "Catswill Malasian 50mg" },
    { id: 2, name: "Злая Монашка 70mg" },
    { id: 3, name: "Podonki Анархия 70mg" },
    { id: 4, name: "Картриджи" },
  ],
  products: [
    { id: 1, category_id: 1, name: "Лимонад груша лимон", description: "лимонад и грушевое ситро · 50mg · 30 мл", price: 1700, photo: null, stock: 4, stock_minsk: 3, stock_borisov: 1, in_stock: true },
    { id: 2, category_id: 2, name: "Дикая Малина с Черникой", description: "70mg · 30 мл", price: 2000, photo: null, stock: 1, stock_minsk: 1, stock_borisov: 0, in_stock: true },
    { id: 3, category_id: 3, name: "Клюквенная Содовая", description: "«Я счастлив по своему поверь» · 70mg · 30 мл", price: 1800, photo: null, stock: 3, stock_minsk: 2, stock_borisov: 1, in_stock: true },
    { id: 4, category_id: 4, name: "Картридж XROS 0.4 Ом 3 мл CorEX 3.0", description: "Vaporesso XROS, 0.4 Ом, 3 мл, CorEX 3.0", price: 1200, photo: null, stock: 20, stock_minsk: 14, stock_borisov: 6, in_stock: true },
  ],
  orders: [
    {
      id: 102, user_id: 1, username: "beerezka", name: "Алексей", phone: "+375 29 123-45-67",
      delivery_type: "pickup", address: "", comment: "Заберу вечером",
      subtotal: 3700, delivery_fee: 0, total: 3700, status: "new", warehouse: "minsk",
      created_at: Math.floor(Date.now() / 1000) - 600,
      items: [
        { product_id: 1, name: "Catswill Malasian 50mg · Лимонад груша лимон", price: 1700, qty: 1 },
        { product_id: 2, name: "Злая Монашка 70mg · Дикая Малина с Черникой", price: 2000, qty: 1 },
      ],
    },
    {
      id: 101, user_id: 1, username: "beerezka", name: "Алексей", phone: "+375 29 123-45-67",
      delivery_type: "delivery", address: "ул. Гагарина 42", comment: "",
      subtotal: 2400, delivery_fee: 500, total: 2900, status: "done", warehouse: "borisov",
      created_at: Math.floor(Date.now() / 1000) - 86400 * 3,
      items: [{ product_id: 4, name: "Картриджи · Картридж XROS 0.4 Ом 3 мл CorEX 3.0", price: 1200, qty: 2 }],
    },
  ],
};

async function demoApi(route, opts = {}) {
  const method = (opts.method || "GET").toUpperCase();
  const body = opts.body ? JSON.parse(opts.body) : {};
  const [path, qs] = route.split("?");
  const params = new URLSearchParams(qs || "");

  if (path === "/config") return { ...cfg };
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
    const wh = body.warehouse === "borisov" ? "borisov" : "minsk";
    let sub = 0;
    const items = body.items.map((it) => {
      const p = DEMO_DB.products.find((x) => x.id === it.id);
      if (wh === "borisov" && p.stock_borisov != null) p.stock_borisov = Math.max(0, p.stock_borisov - it.qty);
      else if (p.stock_minsk != null) p.stock_minsk = Math.max(0, p.stock_minsk - it.qty);
      p.stock = (p.stock_minsk ?? 0) + (p.stock_borisov ?? 0);
      sub += p.price * it.qty;
      return { product_id: p.id, name: `${catName(p.category_id, DEMO_DB.categories)} · ${p.name}`, price: p.price, qty: it.qty };
    });
    const fee = body.delivery_type === "delivery" ? (cfg.free_delivery_from && sub >= cfg.free_delivery_from ? 0 : cfg.delivery_fee) : 0;
    const id = (DEMO_DB.orders[0]?.id || 100) + 1;
    DEMO_DB.orders.unshift({
      id, user_id: 1, username: "demo_user", name: "Демо Клиент", phone: body.phone,
      delivery_type: body.delivery_type, address: body.address || "", comment: body.comment || "",
      subtotal: sub, delivery_fee: fee, total: sub + fee, status: "new", warehouse: wh,
      created_at: Math.floor(Date.now() / 1000), items,
    });
    return { ok: true, order_id: id, warehouse: wh, total: money(sub + fee) };
  }
  if (path === "/admin/bootstrap") {
    const mNew = DEMO_DB.orders.filter((o) => o.status === "new" && (o.warehouse || "minsk") === "minsk").length;
    const bNew = DEMO_DB.orders.filter((o) => o.status === "new" && o.warehouse === "borisov").length;
    return {
      settings: cfg,
      categories: [...DEMO_DB.categories],
      products: [...DEMO_DB.products],
      new_orders_count: mNew + bNew,
      new_orders_minsk: mNew,
      new_orders_borisov: bNew,
    };
  }
  if (path === "/admin/orders") {
    const f = params.get("filter");
    const w = params.get("warehouse") || "all";
    let list = f === "active" ? DEMO_DB.orders.filter((o) => o.status === "new" || o.status === "confirmed") : DEMO_DB.orders;
    if (w === "minsk" || w === "borisov") list = list.filter((o) => (o.warehouse || "minsk") === w);
    return { orders: list, total: list.length, page: 0, page_size: 20 };
  }
  if (path === "/admin/order-status") {
    const o = DEMO_DB.orders.find((x) => x.id === body.order_id);
    if (o) o.status = body.status;
    return { ok: true, order: o };
  }
  if (path === "/admin/orders-export") return { orders: DEMO_DB.orders };
  if (path === "/admin/stats") {
    const w = params.get("warehouse") || "all";
    const valid = DEMO_DB.orders.filter((o) => o.status !== "cancelled");
    const filt = w === "minsk" || w === "borisov" ? valid.filter((o) => (o.warehouse || "minsk") === w) : valid;
    const rev = filt.reduce((s, o) => s + o.total, 0);
    const n = filt.length;
    return {
      periods: { today: { n, revenue: rev }, d7: { n, revenue: rev }, d30: { n, revenue: rev }, all: { n, revenue: rev } },
      avg_check_30d: n ? Math.round(rev / n) : 0,
      pending_orders: DEMO_DB.orders.filter((o) => o.status === "new").length,
      users: { total: 18, adults: 17 },
      top_products: [{ name: "Злая Монашка 70mg · Дикая Малина с Черникой", qty: 9, revenue: 18000 }],
      warehouses: {
        minsk: { units: 20, skus: 4, stock_value: 30500, orders_count: 1, revenue: 3700 },
        borisov: { units: 8, skus: 3, stock_value: 10700, orders_count: 1, revenue: 2900 },
      },
    };
  }
  if (path === "/admin/category") {
    if (method === "POST") { DEMO_DB.categories.push({ id: Date.now(), name: body.name }); return { ok: true }; }
    if (method === "PUT") { const c = DEMO_DB.categories.find((x) => x.id === body.id); if (c) c.name = body.name; return { ok: true }; }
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
    if (method === "POST") { DEMO_DB.products.push({ id: Date.now(), ...body, photo: body.photo_url || null, in_stock: true }); return { ok: true }; }
    if (method === "PUT") { const p = DEMO_DB.products.find((x) => x.id === body.id); if (p) Object.assign(p, body, { photo: body.photo_url !== undefined ? body.photo_url : p.photo }); return { ok: true }; }
    if (method === "DELETE") { DEMO_DB.products = DEMO_DB.products.filter((x) => x.id !== Number(params.get("id"))); return { ok: true }; }
  }
  if (path === "/admin/product-stock-delta") {
    const p = DEMO_DB.products.find((x) => x.id === body.id);
    if (p) {
      if (body.warehouse === "borisov") p.stock_borisov = Math.max(0, (p.stock_borisov || 0) + body.delta);
      else p.stock_minsk = Math.max(0, (p.stock_minsk || 0) + body.delta);
      p.stock = (p.stock_minsk ?? 0) + (p.stock_borisov ?? 0);
    }
    return { ok: true, product: p };
  }
  if (path === "/admin/product-transfer") {
    const p = DEMO_DB.products.find((x) => x.id === body.id);
    if (p) {
      const q = Math.max(1, Number(body.qty || 1));
      if (body.from === "borisov" && (p.stock_borisov || 0) >= q) {
        p.stock_borisov -= q;
        p.stock_minsk = (p.stock_minsk || 0) + q;
      } else if (body.from === "minsk" && (p.stock_minsk || 0) >= q) {
        p.stock_minsk -= q;
        p.stock_borisov = (p.stock_borisov || 0) + q;
      }
      p.stock = (p.stock_minsk ?? 0) + (p.stock_borisov ?? 0);
    }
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

// ---------------- Cart, Favourites & Header Indicators ----------------
function cartCount() {
  let sum = 0;
  for (const k in cart) sum += cart[k];
  return sum;
}

function subtotal() {
  let sum = 0;
  for (const id in cart) {
    const p = prodMap.get(Number(id));
    if (p) sum += p.price * cart[id];
  }
  return sum;
}

function deliveryFee(sub) {
  if (checkout.delivery_type !== "delivery") return 0;
  return cfg.free_delivery_from && sub >= cfg.free_delivery_from ? 0 : cfg.delivery_fee;
}

function setQty(id, delta) {
  const pid = Number(id);
  const p = prodMap.get(pid);
  if (!p) return false;
  const cur = cart[pid] || 0;
  const next = Math.max(0, Math.min(maxQty(p), cur + delta));
  if (delta > 0 && next === cur) {
    showToast(T("max"));
    return false;
  }
  if (next === 0) delete cart[pid];
  else cart[pid] = next;
  haptic();
  saveCart();
  updateCartIndicators();
  return true;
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

function updateCityBarUI() {
  if (!cityMinskBtn || !cityBorisovBtn) return;
  if (cityLbl) cityLbl.textContent = T("city_label");
  const mSkus = prods.filter((p) => isAvailInWh(p, "minsk")).length;
  const bSkus = prods.filter((p) => isAvailInWh(p, "borisov")).length;
  cityMinskBtn.textContent = `📍 ${T("city_minsk")}${prods.length ? ` (${mSkus})` : ""}`;
  cityBorisovBtn.textContent = `📍 ${T("city_borisov")}${prods.length ? ` (${bSkus})` : ""}`;
  cityMinskBtn.classList.toggle("active", activeWarehouse === "minsk");
  cityBorisovBtn.classList.toggle("active", activeWarehouse === "borisov");
}

function updateHeaderUI() {
  const title = cfg.shop_name && cfg.shop_name !== "My Vape Shop" ? cfg.shop_name : "Nakano Cloud";
  $("#shopName").textContent = title;
  $("#shopTagline").textContent = T("tagline");
  document.title = title;
  searchInput.placeholder = T("search_ph");
  settingsBtn.classList.toggle("active", currentView === "settings");
  topCartBtn.classList.toggle("active", currentView === "cart");
  updateCityBarUI();
  updateCartIndicators();
}

function updateCartIndicators() {
  const n = cartCount();
  topCartBadge.textContent = String(n);
  topCartBadge.classList.toggle("hidden", n === 0);

  cartBar.classList.toggle("hidden", n === 0 || currentView !== "catalog");
  if (n > 0 && currentView === "catalog") {
    cartBtn.className = "primary";
    cartBtn.textContent = `🛒 ${T("view_cart")} (${cityTitle()}) · ${n} ${T("pcs")} · ${money(subtotal())}`;
  }
}

function updateAdminBadge(count) {
  adminPendingCount = Number(count || 0);
  adminDot.classList.toggle("hidden", !(isAdmin && adminPendingCount > 0));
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

// ---------------- Surgical In-Place Card Update (<1ms on old phones!) ----------------
function cardControlHtml(p) {
  const q = cart[p.id] || 0;
  if (q > 0) {
    return `<div class="qty">
      <button data-m="${p.id}" type="button">−</button>
      <b>${q}</b>
      <button data-p="${p.id}" type="button" ${q >= maxQty(p) ? "disabled" : ""}>+</button>
    </div>`;
  }
  return `<button class="primary" data-p="${p.id}" type="button">${T("add")}</button>`;
}

function updateCardInPlace(pid) {
  const p = prodMap.get(Number(pid));
  if (!p) return;
  const ctrl = view.querySelector(`[data-ctrl="${p.id}"]`);
  if (ctrl) ctrl.innerHTML = cardControlHtml(p);
}

function updateFavInPlace(pid) {
  const id = Number(pid);
  const btn = view.querySelector(`[data-fav="${id}"]`);
  if (btn) {
    const active = favs.has(id);
    btn.classList.toggle("active", active);
    btn.textContent = active ? "♥" : "♡";
  }
}

// ---------------- Customer Storefront Views ----------------
function renderChips() {
  const availSet = new Set(prods.filter((p) => isAvailInWh(p)).map((p) => p.category_id));
  const favChip = favs.size ? [{ id: -1, name: `♥ ${T("favs")} (${favs.size})` }] : [];
  const items = [
    { id: 0, name: `✿ ${T("all")}` },
    ...favChip,
    ...cats.filter((c) => availSet.has(c.id)).map((c) => ({ id: c.id, name: c.name })),
  ];
  chips.innerHTML = items
    .map((c) => `<button class="chip ${c.id === activeCat ? "active" : ""}" data-c="${c.id}" type="button">${esc(c.name)}</button>`)
    .join("");
}

function cardHtml(p) {
  const tone = toneOf(p.category_id);
  const sIcon = sisterIconOf(p.category_id);
  const st = whStock(p);
  const badge =
    st == null
      ? ""
      : st === 1
      ? `<span class="badge low">🔥 ${T("last")}</span>`
      : st <= 3
      ? `<span class="badge low">${T("left", { n: st })}</span>`
      : `<span class="badge">${T("left", { n: st })}</span>`;
  const isFav = favs.has(Number(p.id));
  return `
    <div class="card" style="--tone:${tone}">
      <div class="card-media" data-detail="${p.id}">
        ${badge}
        <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${p.id}" type="button" aria-label="Избранное">${isFav ? "♥" : "♡"}</button>
        ${p.photo ? `<img loading="lazy" decoding="async" width="300" height="300" src="${esc(p.photo)}" alt="">` : `<div class="ph">${sIcon}</div>`}
      </div>
      <div class="b">
        <div class="line">${sIcon} ${esc(catName(p.category_id))}</div>
        <div class="name" data-detail="${p.id}">${esc(p.name)}</div>
        <div class="desc">${esc(p.description || "")}</div>
        <div class="price">${money(p.price)}</div>
        <div data-ctrl="${p.id}">${cardControlHtml(p)}</div>
      </div>
    </div>`;
}

function openProductModal(pid, customTitlePrefix = "") {
  const p = prodMap.get(Number(pid));
  if (!p) return;
  const sIcon = sisterIconOf(p.category_id);
  const renderSheet = () => {
    const q = cart[p.id] || 0;
    const st = whStock(p);
    openModal(
      customTitlePrefix ? `${customTitlePrefix}` : p.name,
      `
      ${p.photo ? `<img class="detail-img" decoding="async" src="${esc(p.photo)}" alt="">` : `<div class="ph detail-img">${sIcon}</div>`}
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
        <div class="line" style="color:${toneOf(p.category_id)};font-size:12px">${sIcon} ${esc(catName(p.category_id))}</div>
        <span class="wh-pill ${activeWarehouse}">📍 ${esc(cityTitle())}</span>
      </div>
      ${customTitlePrefix ? `<div style="font-size:18px;font-weight:900;margin-top:3px">${esc(p.name)}</div>` : ""}
      ${p.description ? `<p style="margin:6px 0 10px;color:var(--ink-soft);font-size:14px">${esc(p.description)}</p>` : ""}
      <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 14px">
        <span style="font-size:22px;font-weight:900">${money(p.price)}</span>
        ${st != null ? `<span class="status-pill status-confirmed">${T("left", { n: st })}</span>` : ""}
      </div>
      ${
        q
          ? `<div class="qty" style="max-width:190px;margin:0 auto">
              <button id="mdMinus" type="button">−</button>
              <b>${q}</b>
              <button id="mdPlus" type="button" ${q >= maxQty(p) ? "disabled" : ""}>+</button>
            </div>`
          : `<button class="primary" id="mdAdd" type="button" ${maxQty(p) <= 0 ? "disabled" : ""}>${T("add")} · ${money(p.price)}</button>`
      }
      `,
      (root) => {
        const sync = (delta) => {
          if (setQty(p.id, delta)) {
            if (currentView === "catalog") updateCardInPlace(p.id);
            renderSheet();
          }
        };
        const add = root.querySelector("#mdAdd");
        const plus = root.querySelector("#mdPlus");
        const minus = root.querySelector("#mdMinus");
        if (add) add.onclick = () => sync(1);
        if (plus) plus.onclick = () => sync(1);
        if (minus) minus.onclick = () => sync(-1);
      },
    );
  };
  renderSheet();
}

function renderCatalogView() {
  currentView = "catalog";
  catalogControls.classList.remove("hidden");
  setBackHandler(null);
  updateHeaderUI();
  renderChips();
  renderCatalogGrid();
}

function renderCatalogGrid() {
  const q = searchQuery.trim().toLowerCase();
  let list = prods.filter((p) => isAvailInWh(p));
  if (activeCat === -1) {
    list = list.filter((p) => favs.has(Number(p.id)));
  } else if (activeCat > 0) {
    list = list.filter((p) => p.category_id === activeCat);
  }
  if (q) {
    list = list.filter((p) => {
      const cName = catName(p.category_id).toLowerCase();
      return p.name.toLowerCase().includes(q) || cName.includes(q) || (p.description || "").toLowerCase().includes(q);
    });
  }

  if (!list.length) {
    view.innerHTML = `<div class="center"><div class="big">${activeCat === -1 ? "♡" : "🌸"}</div><div class="bubble">${activeCat === -1 ? T("no_favs") : T("no_products")}</div></div>`;
    updateCartIndicators();
    return;
  }

  // Flat sorted mode if user selected price/stock sorting
  if (sortMode !== 0) {
    const sorted = [...list];
    if (sortMode === 1) sorted.sort((a, b) => a.price - b.price);
    else if (sortMode === 2) sorted.sort((a, b) => b.price - a.price);
    else if (sortMode === 3) sorted.sort((a, b) => (whStock(b) ?? 999) - (whStock(a) ?? 999));
    view.innerHTML = `<div class="grid" style="margin-top:8px">${sorted.map(cardHtml).join("")}</div>`;
    updateCartIndicators();
    return;
  }

  // Grouped by product line
  const groups = cats
    .map((c) => ({ c, items: list.filter((p) => p.category_id === c.id) }))
    .filter((g) => g.items.length > 0);

  view.innerHTML = groups
    .map(
      ({ c, items }) => `
      <div class="section">
        <div class="section-title">
          <span class="sister-crest">${sisterIconOf(c.id)}</span>
          <span>${esc(c.name)}</span>
        </div>
        <small>${money(items[0].price)} · ${T("flavours", { n: items.length })}</small>
      </div>
      <div class="grid">${items.map(cardHtml).join("")}</div>`,
    )
    .join("");

  updateCartIndicators();
}

// Single delegated event listener on #view for catalog cards (zero per-card listener overhead!)
view.addEventListener("click", (e) => {
  if (currentView !== "catalog") return;

  const plusBtn = e.target.closest("[data-p]");
  if (plusBtn) {
    e.stopPropagation();
    const pid = plusBtn.dataset.p;
    if (setQty(pid, 1)) {
      spawnTapFX(e.clientX, e.clientY);
      updateCardInPlace(pid);
    }
    return;
  }

  const minusBtn = e.target.closest("[data-m]");
  if (minusBtn) {
    e.stopPropagation();
    const pid = minusBtn.dataset.m;
    if (setQty(pid, -1)) {
      updateCardInPlace(pid);
    }
    return;
  }

  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) {
    e.stopPropagation();
    const pid = favBtn.dataset.fav;
    spawnTapFX(e.clientX, e.clientY, ["♥", "✦"]);
    toggleFav(pid);
    if (activeCat === -1) {
      if (!favs.size) activeCat = 0;
      renderChips();
      renderCatalogGrid();
    } else {
      updateFavInPlace(pid);
      renderChips();
    }
    return;
  }

  const detailEl = e.target.closest("[data-detail]");
  if (detailEl) {
    openProductModal(detailEl.dataset.detail);
  }
});

// Delegated listener for category chips
chips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  activeCat = Number(chip.dataset.c);
  haptic();
  renderChips();
  renderCatalogGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==========================================================================
// SETTINGS MENU (Top-Left Gear Button: "Заказы" Tab + "Изменить стиль" + Extras)
// ==========================================================================

function openSettingsView(initialTab = null) {
  if (initialTab) settingsTab = initialTab;
  currentView = "settings";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(backToCatalog);
  updateHeaderUI();
  window.scrollTo(0, 0);
  renderSettingsShell();
}

function renderSettingsShell() {
  const b = BRIDES[activeBride] || BRIDES.nino;
  view.innerHTML = `
    <div class="settings-tabs">
      <button id="stBackBtn" style="flex:0 0 auto" type="button">←</button>
      <button data-stab="orders" class="${settingsTab === "orders" ? "active" : ""}" type="button">${T("tab_orders")}</button>
      <button data-stab="style" class="${settingsTab === "style" ? "active" : ""}" type="button">${T("tab_style")}</button>
    </div>
    <div id="settingsBody"></div>`;

  $("#stBackBtn").onclick = backToCatalog;
  view.querySelectorAll("[data-stab]").forEach((btn) => {
    btn.onclick = () => {
      settingsTab = btn.dataset.stab;
      haptic();
      renderSettingsShell();
    };
  });

  const body = $("#settingsBody");
  if (settingsTab === "orders") {
    renderSettingsOrdersTab(body);
  } else {
    renderSettingsStyleTab(body, b);
  }
}

// ---- Settings Tab 1: ALL Customer Orders (Current & Past + 1-Tap Reorder) ----
async function renderSettingsOrdersTab(box) {
  box.innerHTML = `
    <div class="panel" style="margin-bottom:6px">
      <h2>
        <span>${T("tab_orders")}</span>
        <button id="openBrideModalQuick" class="secondary" style="padding:6px 10px;font-size:12px" type="button">${T("change_style")}</button>
      </h2>
      <div class="seg" id="ordFilterSeg">
        <button data-uf="all" class="${userOrderFilter === "all" ? "active" : ""}" type="button">${T("orders_all")}</button>
        <button data-uf="active" class="${userOrderFilter === "active" ? "active" : ""}" type="button">${T("orders_active")}</button>
        <button data-uf="past" class="${userOrderFilter === "past" ? "active" : ""}" type="button">${T("orders_past")}</button>
      </div>
    </div>
    <div id="userOrdersBox"><div class="center">⏳</div></div>`;

  $("#openBrideModalQuick").onclick = () => openBridePickerModal();
  box.querySelectorAll("[data-uf]").forEach((btn) => {
    btn.onclick = () => {
      userOrderFilter = btn.dataset.uf;
      haptic();
      renderSettingsOrdersTab(box);
    };
  });

  try {
    const res = await api("/my-orders");
    cachedMyOrders = res.orders || [];
    const listEl = $("#userOrdersBox");
    if (!listEl) return;

    const isActiveStatus = (st) => st === "new" || st === "confirmed";
    const activeCnt = cachedMyOrders.filter((o) => isActiveStatus(o.status)).length;
    const pastCnt = cachedMyOrders.length - activeCnt;

    // Update filter counts cleanly
    const fAll = box.querySelector('[data-uf="all"]');
    const fAct = box.querySelector('[data-uf="active"]');
    const fPast = box.querySelector('[data-uf="past"]');
    if (fAll) fAll.textContent = `${T("orders_all")} (${cachedMyOrders.length})`;
    if (fAct) fAct.textContent = `${T("orders_active")} (${activeCnt})`;
    if (fPast) fPast.textContent = `${T("orders_past")} (${pastCnt})`;

    let filtered = cachedMyOrders;
    if (userOrderFilter === "active") filtered = cachedMyOrders.filter((o) => isActiveStatus(o.status));
    else if (userOrderFilter === "past") filtered = cachedMyOrders.filter((o) => !isActiveStatus(o.status));

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="center">
          <div class="big">📦</div>
          <div class="bubble">${T("no_orders")}</div>
        </div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (o) => {
          const wh = o.warehouse === "borisov" ? "borisov" : "minsk";
          return `
      <div class="order-card">
        <div class="order-head">
          <b>№${o.id} · ${fmtDate(o.created_at)}</b>
          <span class="status-pill status-${esc(o.status)}">${T("st_" + o.status)}</span>
        </div>
        <div style="margin-bottom:6px">
          <span class="wh-pill ${wh}">📍 ${esc(cityTitle(wh))}</span>
        </div>
        <div class="order-items">
          ${(o.items || []).map((i) => `<div>• ${esc(i.name)} × ${i.qty} — <b>${money(i.price * i.qty)}</b></div>`).join("")}
        </div>
        <div class="sum total" style="font-size:15px">
          <span>${o.delivery_type === "pickup" ? T("pickup") : T("delivery")}</span>
          <span>${money(o.total)}</span>
        </div>
        <button class="secondary" style="width:100%;margin-top:8px" data-reorder="${o.id}" type="button">${T("repeat_order")}</button>
      </div>`;
        },
      )
      .join("");

    listEl.querySelectorAll("[data-reorder]").forEach((btn) => {
      btn.onclick = () => {
        const ord = cachedMyOrders.find((x) => x.id === Number(btn.dataset.reorder));
        if (!ord) return;
        const ordWh = ord.warehouse === "borisov" ? "borisov" : "minsk";
        if (ordWh !== activeWarehouse) switchCustomerWarehouse(ordWh, true);
        let addedAny = 0;
        for (const it of ord.items || []) {
          let p = it.product_id ? prodMap.get(Number(it.product_id)) : null;
          if (!p && it.name) {
            const shortName = String(it.name).split(" · ").pop()?.toLowerCase();
            p = prods.find((x) => x.name.toLowerCase() === shortName);
          }
          if (p && maxQty(p) > 0) {
            cart[p.id] = Math.min(maxQty(p), (cart[p.id] || 0) + Number(it.qty || 1));
            addedAny++;
          }
        }
        if (addedAny > 0) {
          saveCart();
          updateCartIndicators();
          showToast(T("repeated_ok"));
          renderCart();
        } else {
          showToast(T("repeated_none"));
        }
      };
    });
  } catch (e) {
    const listEl = $("#userOrdersBox");
    if (listEl) listEl.innerHTML = `<div class="center err">${esc(e.message)}</div>`;
  }
}

// ---- Bride Style Picker Modal ("Изменить стиль") ----
function buildBrideListHtml() {
  return `<div class="bride-list">
    ${Object.entries(BRIDES)
      .map(([key, br]) => {
        const isAct = key === activeBride;
        const name = uLang === "en" ? br.name_en : br.name_ru;
        const desc = uLang === "en" ? br.desc_en : br.desc_ru;
        const fxTag = uLang === "en" ? br.fx_label_en : br.fx_label_ru;
        return `
        <button type="button" class="bride-card ${isAct ? "active" : ""}" data-pick-bride="${key}" style="--b-color:${br.color};--b-grad:${br.grad}">
          <div class="bride-avatar">${br.icon}</div>
          <div class="bride-info">
            <div class="bride-title">${esc(name)}</div>
            <div class="bride-sub">${esc(desc)}</div>
            <span class="bride-fx-tag">${esc(fxTag)}</span>
          </div>
          <div class="bride-check">✓</div>
        </button>`;
      })
      .join("")}
  </div>`;
}

function openBridePickerModal(onPicked = null) {
  openModal(T("choose_bride"), buildBrideListHtml(), (m) => {
    m.querySelectorAll("[data-pick-bride]").forEach((btn) => {
      btn.onclick = (e) => {
        const key = btn.dataset.pickBride;
        applyBrideTheme(key, true, { x: e.clientX, y: e.clientY });
        closeModal();
        if (onPicked) onPicked();
        else if (currentView === "settings") renderSettingsShell();
      };
    });
  });
}

// ---- Settings Tab 2: Style, Performance, Saved Contacts, Language & Admin ----
function renderSettingsStyleTab(box, curBride) {
  const curBrideName = uLang === "en" ? curBride.title_en : curBride.title_ru;
  const curFxLabel = uLang === "en" ? curBride.fx_label_en : curBride.fx_label_ru;

  box.innerHTML = `
    ${
      isAdmin
        ? `<div class="panel" style="border-color:var(--accent)">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
              <div>
                <div style="font-weight:900;font-size:15.5px">🔧 Управление магазином</div>
                <div style="font-size:12.5px;color:var(--ink-soft)">Новых заказов: <b>${adminPendingCount}</b></div>
              </div>
              <button id="goAdminBtn" class="primary" style="width:auto;padding:10px 16px" type="button">Открыть Админку</button>
            </div>
          </div>`
        : ""
    }

    <div class="panel">
      <h2><span>${T("change_style")}</span></h2>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
        <div class="bride-avatar" style="--b-grad:${curBride.grad}">${curBride.icon}</div>
        <div style="flex:1">
          <div style="font-weight:900">${esc(curBrideName)}</div>
          <div style="font-size:12px;color:var(--ink-soft)">${esc(curFxLabel)}</div>
        </div>
      </div>
      <button id="changeBrideBtn" class="primary" type="button">${T("change_style")} (Ичика · Нино · Мику · Ёцуба · Ицуки)</button>
    </div>

    <div class="panel">
      <label style="margin-top:0">⚡ ${T("perf_label")}</label>
      <div class="seg">
        <button data-pm="auto" class="${perfMode === "auto" ? "active" : ""}" type="button">${T("perf_auto")}</button>
        <button data-pm="full" class="${perfMode === "full" ? "active" : ""}" type="button">${T("perf_full")}</button>
        <button data-pm="lite" class="${perfMode === "lite" ? "active" : ""}" type="button">${T("perf_lite")}</button>
      </div>

      <label>🌐 ${T("lang_label")}</label>
      <div class="seg">
        <button data-setlang="ru" class="${uLang === "ru" ? "active" : ""}" type="button">🇷🇺 Русский</button>
        <button data-setlang="en" class="${uLang === "en" ? "active" : ""}" type="button">🇬🇧 English</button>
      </div>
    </div>

    <div class="panel">
      <h3>📍 ${T("saved_contacts")}</h3>
      <label>${T("phone")}</label>
      <input id="prefPhone" type="tel" inputmode="tel" value="${esc(checkout.phone)}" placeholder="+375 29 123-45-67">
      <label>${T("address")}</label>
      <input id="prefAddr" value="${esc(checkout.address)}" placeholder="Улица, дом, квартира">
      <button id="savePrefsBtn" class="secondary" style="width:100%;margin-top:10px" type="button">${T("save_contacts_btn")}</button>
    </div>

    <div class="panel">
      <h3>🏪 ${T("shop_info")}</h3>
      ${pickupAddressFor("minsk") ? `<div class="row"><span>📍 ${T("city_minsk")}</span><b>${esc(pickupAddressFor("minsk"))}</b></div>` : ""}
      ${pickupAddressFor("borisov") ? `<div class="row"><span>📍 ${T("city_borisov")}</span><b>${esc(pickupAddressFor("borisov"))}</b></div>` : ""}
      <div class="row"><span>${T("delivery")}</span><b>${cfg.delivery_fee ? money(cfg.delivery_fee) : T("free")}</b></div>
      ${cfg.free_delivery_from ? `<div class="row"><span>Бесплатная доставка от</span><b>${money(cfg.free_delivery_from)}</b></div>` : ""}
    </div>`;

  const admBtnEl = $("#goAdminBtn");
  if (admBtnEl) admBtnEl.onclick = openAdminPanel;

  $("#changeBrideBtn").onclick = () => openBridePickerModal(() => renderSettingsShell());

  box.querySelectorAll("[data-pm]").forEach((btn) => {
    btn.onclick = () => {
      perfMode = btn.dataset.pm;
      localStorage.setItem("nakano_perf", perfMode);
      rebuildBrideStage();
      haptic();
      renderSettingsShell();
    };
  });

  box.querySelectorAll("[data-setlang]").forEach((btn) => {
    btn.onclick = async () => {
      uLang = btn.dataset.setlang;
      localStorage.setItem("shop_lang", uLang);
      updateHeaderUI();
      haptic();
      renderSettingsShell();
      try {
        if (tg?.initData || IS_DEMO) await api("/lang", { method: "POST", body: JSON.stringify({ lang: uLang }) });
      } catch (_) {}
    };
  });

  $("#savePrefsBtn").onclick = () => {
    checkout.phone = $("#prefPhone").value.trim();
    checkout.address = $("#prefAddr").value.trim();
    localStorage.setItem("vshop_phone", checkout.phone);
    localStorage.setItem("vshop_address", checkout.address);
    showToast(T("contacts_saved"));
  };
}

// ==========================================================================
// CUSTOMER CART & CHECKOUT (Top-Right Cart Icon & Bottom Cart Bar)
// ==========================================================================
function renderCart() {
  currentView = "cart";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(backToCatalog);
  updateHeaderUI();
  window.scrollTo(0, 0);

  const entries = Object.entries(cart)
    .map(([id, q]) => ({ p: prodMap.get(Number(id)), q }))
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

  const curPickupAddr = pickupAddressFor(activeWarehouse);
  view.innerHTML = `
    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <span style="font-size:13px;font-weight:800;color:var(--ink-soft)">🏙 ${T("order_wh")}:</span>
        <div class="city-seg" style="flex:0 0 auto">
          <button class="city-pill ${activeWarehouse === "minsk" ? "active" : ""}" data-cart-wh="minsk" type="button">📍 ${T("city_minsk")}</button>
          <button class="city-pill ${activeWarehouse === "borisov" ? "active" : ""}" data-cart-wh="borisov" type="button">📍 ${T("city_borisov")}</button>
        </div>
      </div>
      <h2>
        <span>🛒 ${T("cart")} (${cartCount()})</span>
        <button id="clearCartBtn" class="danger-btn" style="padding:5px 10px;font-size:12px" type="button">${T("clear_cart")}</button>
      </h2>
      ${entries
        .map(
          ({ p, q }) => `
        <div class="row">
          <div style="min-width:0;flex:1">
            <div class="line" style="color:${toneOf(p.category_id)}">${esc(catName(p.category_id))}</div>
            <div class="name">${esc(p.name)}</div>
            <div class="desc">${money(p.price)} × ${q} = <b>${money(p.price * q)}</b></div>
          </div>
          <div class="qty">
            <button data-cm="${p.id}" type="button">−</button>
            <b>${q}</b>
            <button data-cp="${p.id}" type="button" ${q >= maxQty(p) ? "disabled" : ""}>+</button>
          </div>
        </div>`,
        )
        .join("")}
    </div>

    <div class="panel">
      <label style="margin-top:0">${T("checkout")} (${esc(cityTitle())})</label>
      <div class="seg">
        <button data-d="pickup" class="${checkout.delivery_type === "pickup" ? "active" : ""}" type="button">${T("pickup")}</button>
        <button data-d="delivery" class="${checkout.delivery_type === "delivery" ? "active" : ""}" type="button">${T("delivery")}</button>
      </div>
      ${
        checkout.delivery_type === "pickup" && curPickupAddr
          ? `<p style="margin:8px 0 0;font-size:13px;color:var(--ink)">📍 <b>${T("pickup_at")} (${esc(cityTitle())}):</b> ${esc(curPickupAddr)}</p>`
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

  $("#clearCartBtn").onclick = () => {
    cart = {};
    saveCart();
    updateCartIndicators();
    renderCart();
  };

  view.querySelectorAll("[data-cart-wh]").forEach((b) => (b.onclick = () => { syncFields(); switchCustomerWarehouse(b.dataset.cartWh); }));
  view.querySelectorAll("[data-cp]").forEach((b) => (b.onclick = () => { syncFields(); setQty(b.dataset.cp, 1); renderCart(); }));
  view.querySelectorAll("[data-cm]").forEach((b) => (b.onclick = () => { syncFields(); setQty(b.dataset.cm, -1); renderCart(); }));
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
          warehouse: activeWarehouse,
          items: Object.entries(cart).map(([id, qty]) => ({ id: Number(id), qty })),
        }),
      });
      localStorage.setItem("vshop_phone", checkout.phone);
      if (checkout.address) localStorage.setItem("vshop_address", checkout.address);
      cart = {};
      saveCart();
      updateCartIndicators();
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
  updateHeaderUI();
  view.innerHTML = `
    <div class="center">
      <div class="big">💌</div>
      <h2>${T("done_title")}</h2>
      <div class="bubble">${T("done_text", { id: res.order_id, total: res.total })}</div>
      <div style="max-width:280px;margin:0 auto;display:flex;flex-direction:column;gap:8px">
        <button class="primary" id="openMyOrdBtn" type="button">${T("open_orders")}</button>
        <button class="secondary" id="toShopBtn" type="button">${T("to_shop")}</button>
        ${tg?.initData ? `<button class="link" id="closeTgBtn" type="button">${T("close")}</button>` : ""}
      </div>
    </div>`;
  $("#openMyOrdBtn").onclick = () => openSettingsView("orders");
  $("#toShopBtn").onclick = backToCatalog;
  const cl = $("#closeTgBtn");
  if (cl) cl.onclick = () => tg.close();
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
// BUILT-IN ADMIN PANEL (Accessible from Settings or ?admin=1)
// ==========================================================================

async function openAdminPanel() {
  currentView = "admin";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(backToCatalog);
  updateHeaderUI();
  view.innerHTML = `<div class="center"><div class="big">🔧</div><div>Загрузка админ-панели…</div></div>`;

  try {
    const boot = await api("/admin/bootstrap");
    cfg = boot.settings;
    adm.categories = boot.categories;
    adm.products = boot.products;
    adm.newOrdersMinsk = boot.new_orders_minsk ?? 0;
    adm.newOrdersBorisov = boot.new_orders_borisov ?? 0;
    updateAdminBadge(boot.new_orders_count);
    updateHeaderUI();
    renderAdminShell();
  } catch (e) {
    view.innerHTML = `<div class="center"><div class="err">${esc(e.message)}</div><button class="link" id="admExit">← На витрину</button></div>`;
    $("#admExit").onclick = backToCatalog;
  }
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

async function renderAdminOrders(box) {
  box.innerHTML = `
    <div class="panel">
      <div class="seg" style="margin-bottom:6px">
        <button data-owh="all" class="${adm.orderWarehouse === "all" ? "active" : ""}" type="button">Все склады</button>
        <button data-owh="minsk" class="${adm.orderWarehouse === "minsk" ? "active" : ""}" type="button">📍 Минск${adm.newOrdersMinsk ? ` (${adm.newOrdersMinsk})` : ""}</button>
        <button data-owh="borisov" class="${adm.orderWarehouse === "borisov" ? "active" : ""}" type="button">📍 Борисов${adm.newOrdersBorisov ? ` (${adm.newOrdersBorisov})` : ""}</button>
      </div>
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

  box.querySelectorAll("[data-owh]").forEach((b) => {
    b.onclick = () => {
      adm.orderWarehouse = b.dataset.owh;
      adm.orderPage = 0;
      renderAdminOrders(box);
    };
  });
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
    const res = await api(`/admin/orders?filter=${adm.orderFilter}&warehouse=${adm.orderWarehouse}&page=${adm.orderPage}`);
    const listBox = $("#admOrdersList");
    if (!res.orders.length) {
      listBox.innerHTML = `<div class="center"><div class="big">✨</div><div class="bubble">Заказов в этом разделе нет</div></div>`;
      if (adm.orderFilter === "active" && adm.orderWarehouse === "all") updateAdminBadge(0);
      return;
    }

    const statusName = { new: "🆕 Новый", confirmed: "✅ Подтверждён", done: "🎉 Выполнен", cancelled: "❌ Отменён" };

    listBox.innerHTML = res.orders
      .map((o) => {
        const tgLink = o.username ? `<a href="https://t.me/${esc(o.username)}" target="_blank">@${esc(o.username)}</a>` : "";
        const wh = o.warehouse === "borisov" ? "borisov" : "minsk";
        const whLabel = wh === "borisov" ? "Борисов" : "Минск";
        return `
        <div class="order-card">
          <div class="order-head">
            <b>Заказ №${o.id} · ${fmtDate(o.created_at)}</b>
            <span class="status-pill status-${esc(o.status)}">${statusName[o.status] || o.status}</span>
          </div>
          <div style="margin-bottom:6px">
            <span class="wh-pill ${wh}">📍 Склад: ${whLabel}</span>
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
          adm.newOrdersMinsk = boot.new_orders_minsk ?? 0;
          adm.newOrdersBorisov = boot.new_orders_borisov ?? 0;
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
    if (!orders.length) return showToast("Заказов пока нет");
    const qCsv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["№", "Дата", "Склад", "Статус", "Имя", "Username", "Телефон", "Получение", "Адрес", "Товары", "Сумма", "Доставка", "Итого", "Комментарий"].join(";");
    const lines = orders.map((o) =>
      [
        o.id,
        qCsv(fmtDate(o.created_at)),
        o.warehouse === "borisov" ? "Борисов" : "Минск",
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

function renderAdminProducts(box) {
  const sumMinsk = adm.products.reduce((s, p) => s + Number(p.stock_minsk ?? 0), 0);
  const sumBorisov = adm.products.reduce((s, p) => s + Number(p.stock_borisov ?? 0), 0);
  const sumTotal = sumMinsk + sumBorisov;

  const filtered = adm.products.filter((p) => {
    if (adm.prodWarehouse === "minsk" && !(p.stock_minsk === null || Number(p.stock_minsk ?? 0) > 0)) return false;
    if (adm.prodWarehouse === "borisov" && !(p.stock_borisov === null || Number(p.stock_borisov ?? 0) > 0)) return false;
    if (adm.prodCatFilter && p.category_id !== adm.prodCatFilter) return false;
    if (adm.prodSearch && !p.name.toLowerCase().includes(adm.prodSearch.toLowerCase())) return false;
    return true;
  });

  box.innerHTML = `
    <div class="panel">
      <div class="seg" style="margin-bottom:8px">
        <button data-pwh="all" class="${adm.prodWarehouse === "all" ? "active" : ""}" type="button">Все (${sumTotal} шт.)</button>
        <button data-pwh="minsk" class="${adm.prodWarehouse === "minsk" ? "active" : ""}" type="button">📍 Минск (${sumMinsk})</button>
        <button data-pwh="borisov" class="${adm.prodWarehouse === "borisov" ? "active" : ""}" type="button">📍 Борисов (${sumBorisov})</button>
      </div>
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

    <div class="panel" id="admProdListPanel">
      ${
        !filtered.length
          ? `<div style="text-align:center;color:var(--ink-soft);padding:18px">Товаров на выбранном складе нет.</div>`
          : filtered
              .map((p) => {
                const m = p.stock_minsk == null ? "∞" : Number(p.stock_minsk ?? 0);
                const b = p.stock_borisov == null ? "∞" : Number(p.stock_borisov ?? 0);
                const tot = p.stock == null ? "∞" : Number(p.stock ?? 0);
                const statusBadge = !p.in_stock
                  ? `<span class="status-pill status-cancelled">🔴 Скрыт</span>`
                  : tot === "∞" || tot > 0
                  ? `<span class="status-pill status-done">Всего: ${tot} шт.</span>`
                  : `<span class="status-pill status-new">🟠 0 шт.</span>`;
                return `
                <div class="adm-prod-card" data-aprod="${p.id}">
                  <div class="adm-prod-top">
                    ${p.photo ? `<img class="adm-thumb" loading="lazy" decoding="async" src="${esc(p.photo)}" alt="">` : `<div class="adm-thumb">🎀</div>`}
                    <div class="adm-prod-info">
                      <div class="name">${esc(p.name)}</div>
                      <div class="adm-prod-sub">
                        <span>${esc(catName(p.category_id, adm.categories))}</span>
                        <b>· ${money(p.price)}</b>
                        ${statusBadge}
                      </div>
                    </div>
                    <div class="adm-controls">
                      <button class="icon-btn" data-ptoggle="${p.id}" title="Скрыть / Показать" type="button">${p.in_stock ? "👁" : "🙈"}</button>
                      <button class="icon-btn" data-pedit="${p.id}" title="Редактировать" type="button">✏️</button>
                    </div>
                  </div>
                  <div class="adm-wh-strip">
                    <div class="adm-wh-box">
                      <span class="adm-wh-title">📍 Минск</span>
                      <div class="adm-wh-btns">
                        <button class="mini-btn" data-sdelta="${p.id}:minsk:-1" title="-1 Минск" type="button">−</button>
                        <b>${m}</b>
                        <button class="mini-btn" data-sdelta="${p.id}:minsk:1" title="+1 Минск" type="button">+</button>
                        <button class="mini-btn xfer" data-xfer="${p.id}:minsk" title="Перекинуть 1 шт. из Минска в Борисов" type="button" ${m === 0 ? "disabled" : ""}>→Б</button>
                      </div>
                    </div>
                    <div class="adm-wh-box">
                      <span class="adm-wh-title">📍 Борисов</span>
                      <div class="adm-wh-btns">
                        <button class="mini-btn xfer" data-xfer="${p.id}:borisov" title="Перекинуть 1 шт. из Борисова в Минск" type="button" ${b === 0 ? "disabled" : ""}>←М</button>
                        <button class="mini-btn" data-sdelta="${p.id}:borisov:-1" title="-1 Борисов" type="button">−</button>
                        <b>${b}</b>
                        <button class="mini-btn" data-sdelta="${p.id}:borisov:1" title="+1 Борисов" type="button">+</button>
                      </div>
                    </div>
                  </div>
                </div>`;
              })
              .join("")
      }
    </div>`;

  box.querySelectorAll("[data-pwh]").forEach((b) => {
    b.onclick = () => {
      adm.prodWarehouse = b.dataset.pwh;
      haptic();
      renderAdminProducts(box);
    };
  });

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
      const [idStr, warehouse, deltaStr] = b.dataset.sdelta.split(":");
      const id = Number(idStr);
      const delta = Number(deltaStr);
      const res = await api("/admin/product-stock-delta", {
        method: "POST",
        body: JSON.stringify({ id, warehouse, delta }),
      });
      const idx = adm.products.findIndex((x) => x.id === id);
      if (idx >= 0 && res.product) adm.products[idx] = res.product;
      haptic();
      renderAdminProducts(box);
    };
  });

  box.querySelectorAll("[data-xfer]").forEach((b) => {
    b.onclick = async () => {
      const [idStr, from] = b.dataset.xfer.split(":");
      const id = Number(idStr);
      try {
        const res = await api("/admin/product-transfer", {
          method: "POST",
          body: JSON.stringify({ id, from, qty: 1 }),
        });
        const idx = adm.products.findIndex((x) => x.id === id);
        if (idx >= 0 && res.product) adm.products[idx] = res.product;
        haptic("medium");
        showToast(from === "minsk" ? "1 шт. перенесена: Минск → Борисов" : "1 шт. перенесена: Борисов → Минск");
        renderAdminProducts(box);
      } catch (e) {
        showToast(e.message);
      }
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
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <div>
        <label>📍 Остаток Минск (шт.)</label>
        <input id="peStockMinsk" type="number" min="0" value="${prod ? (prod.stock_minsk ?? 0) : ""}" placeholder="5">
      </div>
      <div>
        <label>📍 Остаток Борисов (шт.)</label>
        <input id="peStockBorisov" type="number" min="0" value="${prod ? (prod.stock_borisov ?? 0) : ""}" placeholder="2">
      </div>
    </div>
    <label>Описание (необязательно)</label>
    <textarea id="peDesc" rows="2">${esc(prod?.description || "")}</textarea>
    <label>Фото товара (загрузить или вставить URL)</label>
    <input id="pePhotoUrl" value="${esc(prod?.photo || prod?.photo_url || "")}" placeholder="https://...">
    <input id="pePhotoFile" type="file" accept="image/*" style="margin-top:6px">
    <div id="peStatus" style="font-size:12.5px;color:var(--accent);margin-top:4px"></div>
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
        const mRaw = m.querySelector("#peStockMinsk").value.trim();
        const bRaw = m.querySelector("#peStockBorisov").value.trim();
        if (!name || !(priceNum > 0)) return showToast("Укажите название и цену");

        const payload = {
          id: prod?.id,
          category_id: Number(m.querySelector("#peCat").value),
          name,
          price: Math.round(priceNum * 100),
          stock_minsk: mRaw === "" && bRaw === "" ? null : Math.max(0, Math.floor(Number(mRaw || 0))),
          stock_borisov: mRaw === "" && bRaw === "" ? null : Math.max(0, Math.floor(Number(bRaw || 0))),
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
      <input id="csvFileInp" type="file" accept=".csv,text/csv">
      <label>На какой склад записать импорт</label>
      <select id="csvWhSelect">
        <option value="minsk">📍 Склад Минск</option>
        <option value="borisov">📍 Склад Борисов</option>
      </select>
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
        `<input id="renCatInp" value="${esc(cat.name)}"><button id="renCatSave" class="primary" style="margin-top:12px" type="button">Сохранить</button>`,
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
    const warehouse = $("#csvWhSelect").value;
    $("#csvImportBtn").disabled = true;
    try {
      const res = await api("/admin/import-csv", { method: "POST", body: JSON.stringify({ csv, replace_all, warehouse }) });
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

async function renderAdminStats(box) {
  box.innerHTML = `<div class="center">Считаю статистику…</div>`;
  try {
    const st = await api(`/admin/stats?warehouse=${adm.statsWarehouse}`);
    const p = st.periods;
    const wm = st.warehouses?.minsk || { units: 0, skus: 0, stock_value: 0, orders_count: 0, revenue: 0 };
    const wb = st.warehouses?.borisov || { units: 0, skus: 0, stock_value: 0, orders_count: 0, revenue: 0 };

    box.innerHTML = `
      <div class="panel">
        <h2><span>🏭 Склады: Минск и Борисов</span></h2>
        <div class="wh-stat-grid">
          <div class="wh-stat-card">
            <h4>📍 Минск</h4>
            <div class="wh-stat-line"><span>В наличии</span><b>${wm.units} шт. (${wm.skus} поз.)</b></div>
            <div class="wh-stat-line"><span>На сумму</span><b>${money(wm.stock_value)}</b></div>
            <div class="wh-stat-line"><span>Заказов</span><b>${wm.orders_count} · ${money(wm.revenue)}</b></div>
          </div>
          <div class="wh-stat-card">
            <h4>📍 Борисов</h4>
            <div class="wh-stat-line"><span>В наличии</span><b>${wb.units} шт. (${wb.skus} поз.)</b></div>
            <div class="wh-stat-line"><span>На сумму</span><b>${money(wb.stock_value)}</b></div>
            <div class="wh-stat-line"><span>Заказов</span><b>${wb.orders_count} · ${money(wb.revenue)}</b></div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="seg" style="margin-bottom:10px">
          <button data-swh="all" class="${adm.statsWarehouse === "all" ? "active" : ""}" type="button">Все склады</button>
          <button data-swh="minsk" class="${adm.statsWarehouse === "minsk" ? "active" : ""}" type="button">📍 Минск</button>
          <button data-swh="borisov" class="${adm.statsWarehouse === "borisov" ? "active" : ""}" type="button">📍 Борисов</button>
        </div>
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
                .map((tp, i) => `<div class="row"><div><b>${i + 1}.</b> ${esc(tp.name)}</div><div style="white-space:nowrap"><b>${tp.qty} шт</b> · ${money(tp.revenue)}</div></div>`)
                .join("")
        }
      </div>`;

    box.querySelectorAll("[data-swh]").forEach((b) => {
      b.onclick = () => {
        adm.statsWarehouse = b.dataset.swh;
        haptic();
        renderAdminStats(box);
      };
    });
  } catch (e) {
    box.innerHTML = `<div class="center err">${esc(e.message)}</div>`;
  }
}

function renderAdminSettings(box) {
  box.innerHTML = `
    <div class="panel">
      <h2><span>⚙️ Настройки магазина</span></h2>
      <label>Название магазина</label>
      <input id="stShopName" value="${esc(cfg.shop_name)}">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div><label>Валюта</label><input id="stCurrency" value="${esc(cfg.currency)}" placeholder="BYN"></div>
        <div><label>Мин. возраст</label><input id="stMinAge" type="number" value="${cfg.min_age}" placeholder="21"></div>
      </div>
      <label>📍 Адрес самовывоза (Минск)</label>
      <input id="stPickupMinsk" value="${esc(cfg.pickup_address_minsk ?? cfg.pickup_address ?? "")}" placeholder="г. Минск, ул. …">
      <label>📍 Адрес самовывоза (Борисов)</label>
      <input id="stPickupBorisov" value="${esc(cfg.pickup_address_borisov ?? "")}" placeholder="г. Борисов, ул. …">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div><label>Доставка (${esc(cfg.currency)})</label><input id="stDelFee" type="number" step="0.01" value="${(cfg.delivery_fee / 100).toFixed(2).replace(/\.00$/, "")}"></div>
        <div><label>Бесплатно от (${esc(cfg.currency)})</label><input id="stFreeFrom" type="number" step="0.01" value="${(cfg.free_delivery_from / 100).toFixed(2).replace(/\.00$/, "")}"></div>
      </div>
      <button id="saveSettingsBtn" class="primary" style="margin-top:12px" type="button">💾 Сохранить настройки</button>
    </div>

    <div class="panel">
      <h2><span>📢 Рассылка клиентам в бот</span></h2>
      <label>Текст рассылки</label>
      <textarea id="bcText" rows="3" placeholder="🌸 Свежий завоз вкусов! Заглядывай на витрину…"></textarea>
      <label>Фото к рассылке (необязательно)</label>
      <input id="bcPhotoUrl" placeholder="URL картинки или загрузите ниже">
      <input id="bcPhotoFile" type="file" accept="image/*" style="margin-top:6px">
      <div id="bcStatus" style="font-size:12.5px;color:var(--accent);margin-top:4px"></div>
      <button id="sendBcBtn" class="secondary" style="width:100%;margin-top:10px" type="button">🚀 Отправить рассылку</button>
    </div>`;

  $("#saveSettingsBtn").onclick = async () => {
    const payload = {
      shop_name: $("#stShopName").value.trim(),
      currency: $("#stCurrency").value.trim() || "BYN",
      min_age: String(Math.max(18, Number($("#stMinAge").value || 21))),
      pickup_address_minsk: $("#stPickupMinsk").value.trim(),
      pickup_address_borisov: $("#stPickupBorisov").value.trim(),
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

// ---------------- Global Controls & Useful Storefront Extras ----------------
if (cityMinskBtn) cityMinskBtn.onclick = () => switchCustomerWarehouse("minsk");
if (cityBorisovBtn) cityBorisovBtn.onclick = () => switchCustomerWarehouse("borisov");

settingsBtn.onclick = () => {
  haptic();
  if (currentView === "settings") backToCatalog();
  else openSettingsView();
};

topCartBtn.onclick = () => {
  haptic();
  if (currentView === "cart") backToCatalog();
  else renderCart();
};

cartBtn.onclick = () => {
  haptic();
  renderCart();
};

// Lucky Random Flavour Picker ("🎲") styled after active Bride
luckyBtn.onclick = (e) => {
  const avail = prods.filter((p) => isAvailInWh(p));
  const pool = activeCat > 0 ? avail.filter((p) => p.category_id === activeCat) : avail;
  if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const br = BRIDES[activeBride] || BRIDES.nino;
  haptic("medium");
  spawnTapFX(e.clientX, e.clientY);
  openProductModal(pick.id, br.pick_ru);
};

// Quick Sort Toggle ("⇅")
sortBtn.onclick = () => {
  sortMode = (sortMode + 1) % 4;
  sortBtn.classList.toggle("active", sortMode !== 0);
  const labels = ["sort_default", "sort_cheap", "sort_expensive", "sort_stock"];
  haptic();
  showToast(T(labels[sortMode]));
  renderCatalogGrid();
};

// Debounced Search Input (zero typing lag on older keyboards)
let searchDebounce = null;
searchInput.oninput = () => {
  searchQuery = searchInput.value;
  searchClear.classList.toggle("hidden", !searchQuery);
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(renderCatalogGrid, 110);
};

searchClear.onclick = () => {
  searchInput.value = "";
  searchQuery = "";
  searchClear.classList.add("hidden");
  renderCatalogGrid();
};

// ---------------- Bootstrap ----------------
async function refreshCatalog() {
  try {
    const data = await api("/catalog");
    cats = data.categories;
    prods = data.products;
    rebuildProdMap();
    clampCartToActiveWarehouse();
    updateHeaderUI();
  } catch (_) {}
}

function renderNotConfigured() {
  catalogControls.classList.add("hidden");
  view.innerHTML = `
    <div class="panel" style="margin-top:18px">
      <h2>🛠 Остался 1 шаг настройки</h2>
      <p style="color:var(--ink-soft);font-size:14px">
        Укажите публичный URL проекта Supabase в файле <code>config.js</code>.
      </p>
      <button class="primary" id="openDemoBtn" type="button">🌸 Открыть демо-витрину</button>
    </div>`;
  $("#openDemoBtn").onclick = () => {
    window.location.search = "?demo=1";
  };
}

async function init() {
  applyBrideTheme(activeBride, false);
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

    if (isAdmin) {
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
