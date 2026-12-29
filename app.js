/* ==========================================================================
   Nakano Cloud — Telegram Mini App (Storefront + Settings + Built-in Admin)
   v5: Warehouse Onboarding & Settings Cards, 3 Main Category Tabs
   (Всё / Жидкость / Расходники), 2x Smaller 3-Column Cards, 5-Brides Audio
   SFX + "Спасибо за заказик!" Voice (Muted by Default), USDT (TON) Checkout,
   and Dedicated Notification Bot Admin Config.
   ========================================================================== */

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

const URL_PARAMS = new URLSearchParams(window.location.search);
const IS_DEMO = URL_PARAMS.get("demo") === "1";
const START_IN_ADMIN = URL_PARAMS.get("admin") === "1";
const URL_WH = URL_PARAMS.get("wh"); // Passed by Telegram bot after warehouse selection

// ---------------- 5 Nakano Sisters: Themes, Special FX & Voice Lines ----------------
const BRIDE_VOICE_URLS = {
  ichika: "https://gokdjbydgprhsaagjhtp.supabase.co/storage/v1/object/public/product-photos/prod_1796584512991_71mqf3.jpg",
  nino: "https://gokdjbydgprhsaagjhtp.supabase.co/storage/v1/object/public/product-photos/prod_1796584513666_yc366y.jpg",
  miku: "https://gokdjbydgprhsaagjhtp.supabase.co/storage/v1/object/public/product-photos/prod_1796584514177_u53dq4.jpg",
  yotsuba: "https://gokdjbydgprhsaagjhtp.supabase.co/storage/v1/object/public/product-photos/prod_1796584514560_t59txr.jpg",
  itsuki: "https://gokdjbydgprhsaagjhtp.supabase.co/storage/v1/object/public/product-photos/prod_1796584514923_r2acww.jpg",
};

const BRIDES = {
  ichika: {
    name_ru: "Ичика",
    name_en: "Ichika",
    title_ru: "Ичика Накано · Актриса",
    title_en: "Ichika Nakano · Actress",
    desc_ru: "Старшая сестра и кинозвезда: тёплый розово-золотой стиль, лучи софитов сцены и мягкая озвучка.",
    desc_en: "Eldest sister & movie star: warm rose-gold palette, stage spotlight beams & warm voice.",
    fx_label_ru: "🎬 Софиты сцены + арфа Ичики",
    fx_label_en: "🎬 Stage spotlights + Ichika harp",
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
    desc_ru: "Дерзкая модница-цундэрэ: контрастный малиново-фиолетовый стиль, бабочки и яркая озвучка.",
    desc_en: "Bold fashionista tsundere: berry-violet glamour, butterflies & lively voice.",
    fx_label_ru: "🦋 Бабочки + искристый синт Нино",
    fx_label_en: "🦋 Butterflies + Nino synth pop",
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
    desc_ru: "Спокойствие, история и матча: сапфировый тон, звуковые волны наушников и тихий нежный голос.",
    desc_en: "Calmness, history & matcha: sapphire headphone blue, acoustic waves & soft gentle voice.",
    fx_label_ru: "🎧 Lo-Fi акустика + тихий голос Мику",
    fx_label_en: "🎧 Lo-Fi acoustics + Miku voice",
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
    desc_ru: "Бесконечная энергия и лента-ушки: свежий изумрудный цвет, клевер и весёлый звонкий голос!",
    desc_en: "Boundless energy & bunny ribbon: emerald-lime palette, clovers & cheerful voice!",
    fx_label_ru: "🍀 Клевер + бодрый перезвон Ёцубы",
    fx_label_en: "🍀 Lucky clovers + Yotsuba chime",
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
    desc_ru: "Серьёзная отличница со звёздами в волосах: клубнично-карамельная тема, звёзды и милая озвучка.",
    desc_en: "Earnest honor student with star hairpins: strawberry-caramel theme, stars & polite voice.",
    fx_label_ru: "⭐ Звёздная шкатулка + голос Ицуки",
    fx_label_en: "⭐ Star music-box + Itsuki voice",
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
    tab_all: "Всё",
    tab_liquid: "Жидкость",
    tab_cons: "Расходники",
    all_liquids: "Все жидкости",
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
    tab_style: "⚙️ Опции",
    tab_bonus: "🎁 Бонусы",
    change_style: "🎨 Изменить стиль",
    choose_bride: "Выберите невесту (тема, звуки и спецэффекты)",
    orders_all: "Все",
    orders_active: "Нынешние",
    orders_past: "Прошлые",
    no_orders: "Заказов в этом разделе пока нет.",
    repeat_order: "🔁 Повторить заказ",
    repeated_ok: "Товары из заказа добавлены в корзину!",
    repeated_none: "Этих позиций сейчас нет в наличии",
    sound_label: "Звуковые эффекты и озвучка невесты",
    sound_off: "🔇 Выключен",
    sound_on: "🔊 Включён",
    sound_preview: "▶️ Прослушать озвучку: «Спасибо за заказик!»",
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
    pay_method: "Способ оплаты",
    pay_cash: "💵 Наличные",
    pay_crypto: "💎 Крипта TG (USDT · TON)",
    phone: "Телефон для связи",
    address: "Адрес доставки",
    comment: "Комментарий к заказу (необязательно)",
    subtotal: "Товары",
    fee: "Доставка",
    total: "Итого",
    place: "Оформить заказ 💖",
    pay_note: "Оплата наличными при получении",
    pickup_at: "Самовывоз",
    free: "Бесплатно",
    free_more: "🚚 До бесплатной доставки ещё {amount}",
    free_unlocked: "🎉 Бесплатная доставка активирована!",
    age_title: "Подтверждение возраста",
    age_text: "В магазине представлены товары с возрастным ограничением. Вам уже исполнилось {age} лет?",
    age_yes: "Да, мне {age}+",
    age_no: "Нет",
    age_denied: "Извините, доступ разрешён только с {age} лет.",
    wh_prompt_title: "Откуда будете заказывать?",
    wh_prompt_sub: "Выберите ваш склад, чтобы сразу открылся нужный город и актуальный ассортимент.\nПозже склад всегда можно поменять в Настройках ⚙️",
    wh_settings_title: "Склад заказа",
    wh_settings_hint: "Показываем товары и остатки выбранного города",
    wh_change_in_settings: "Сменить в настройках →",
    in_stock_cnt: "{n} поз. в наличии",
    done_title: "Заказ оформлен!",
    done_text: "Заказ №{id} ({city}) на сумму {total} принят. Статус всегда можно посмотреть в Настройках → Заказы ✿",
    close: "Закрыть",
    to_shop: "Вернуться к витрине",
    open_orders: "📦 Открыть мои заказы",
    no_products: "По вашему запросу ничего не найдено…",
    err_phone: "Введите корректный номер телефона",
    err_addr: "Укажите полный адрес доставки",
    open_in_tg: "Откройте магазин через Telegram-бота 🌸",
    left_short: "{n} шт",
    left: "осталось {n}",
    last_short: "1 шт",
    pcs: "шт",
    flavours: "{n} поз.",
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
    city_minsk: "Минск",
    city_borisov: "Борисов",
    city_switched: "📍 Выбран склад: {city}",
    order_wh: "Склад заказа",
  },
  en: {
    tagline: "five brides — five elements of taste",
    tab_all: "All",
    tab_liquid: "E-Liquid",
    tab_cons: "Pods & Coils",
    all_liquids: "All liquids",
    favs: "Saved",
    search_ph: "Search flavour or line…",
    add: "Add",
    cart: "Cart",
    view_cart: "Cart",
    clear_cart: "Clear",
    empty: "Your cart is empty~",
    no_favs: "No favourites yet ♡",
    back: "← Back to shop",
    settings_title: "Settings",
    tab_orders: "📦 Orders",
    tab_style: "⚙️ Options",
    tab_bonus: "🎁 Bonus",
    change_style: "🎨 Change Style",
    choose_bride: "Choose a Bride (theme, sound & FX)",
    orders_all: "All",
    orders_active: "Current",
    orders_past: "Past",
    no_orders: "No orders in this tab yet.",
    repeat_order: "🔁 Reorder items",
    repeated_ok: "Items added to your cart!",
    repeated_none: "These items are currently out of stock",
    sound_label: "Sound FX & Bride Voice",
    sound_off: "🔇 Off",
    sound_on: "🔊 On",
    sound_preview: "▶️ Preview Bride Voice",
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
    pay_method: "Payment method",
    pay_cash: "💵 Cash",
    pay_crypto: "💎 TG Crypto (USDT · TON)",
    phone: "Phone number",
    address: "Delivery address",
    comment: "Order comment (optional)",
    subtotal: "Subtotal",
    fee: "Delivery",
    total: "Total",
    place: "Place order 💖",
    pay_note: "Payment: cash on pickup / delivery",
    pickup_at: "Pickup",
    free: "Free",
    free_more: "🚚 Add {amount} more for free delivery",
    free_unlocked: "🎉 You unlocked free delivery!",
    age_title: "Age verification",
    age_text: "This shop sells age-restricted products. Are you {age}+ years old?",
    age_yes: "Yes, I'm {age}+",
    age_no: "No",
    age_denied: "Sorry, access is restricted to {age}+.",
    wh_prompt_title: "Where are you ordering from?",
    wh_prompt_sub: "Choose your city warehouse so we show available items right away.\nYou can switch anytime in Settings ⚙️",
    wh_settings_title: "Order Warehouse",
    wh_settings_hint: "Showing stock & prices for your selected city",
    wh_change_in_settings: "Change in Settings →",
    in_stock_cnt: "{n} in stock",
    done_title: "Order placed!",
    done_text: "Order #{id} ({city}, {total}) received. Track it in Settings → Orders ✿",
    close: "Close",
    to_shop: "Back to catalog",
    open_orders: "📦 View my orders",
    no_products: "Nothing found…",
    err_phone: "Enter a valid phone number",
    err_addr: "Enter your delivery address",
    open_in_tg: "Please open this shop from the Telegram bot 🌸",
    left_short: "{n} left",
    left: "{n} left",
    last_short: "1 left",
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
const subChips = $("#subChips");
const catalogControls = $("#catalogControls");
const searchInput = $("#searchInput");
const searchClear = $("#searchClear");
const bonusToolBtn = $("#bonusToolBtn");
const favFilterBtn = $("#favFilterBtn");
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
  delivery_enabled_minsk: false,
  delivery_enabled_borisov: false,
  usdt_ton_wallet: "",
  usdt_byn_rate: 3.0152,
  usd_byn_auto_enabled: true,
  usd_byn_rate_source: "manual",
  usd_byn_rate_updated_at: "",
  revenue_reset_at: 0,
  bride_voice_urls: {},
  notify_bot_username: "",
};
let myProfile = {
  referral_code: "",
  referred_by: null,
  bonus_points_cents: 0,
  bonus_points_rub_max: 0,
  invited_count: 0,
  bot_username: "",
};
let bonusUseRub = 0;
let isAdmin = false;
let adminPendingCount = 0;
let cats = [];
let prods = [];
let prodMap = new Map();

// 3 Main Tabs ("all" | "liquid" | "consumables") + Liquid Brand Sub-Chip + Fav toggle
let mainTab = "all";
let activeLiquidCat = 0; // 0 = all liquid lines, >0 = specific liquid category_id
let onlyFavs = false;
let searchQuery = "";
let sortMode = 0;
let currentView = "catalog";

// Warehouse state: check URL ?wh= first, then localStorage
if (URL_WH === "minsk" || URL_WH === "borisov") {
  localStorage.setItem("nakano_wh", URL_WH);
  localStorage.setItem("nakano_wh_chosen", "1");
}
let activeWarehouse = localStorage.getItem("nakano_wh") === "borisov" ? "borisov" : "minsk";

// Settings state (default tab = "style" so warehouse & style & sound are immediately accessible!)
let settingsTab = "style"; // style | orders
let userOrderFilter = "all";
let cachedMyOrders = null;

// Bride, Performance & Sound state (Sound is STRICTLY OFF by default for all users!)
let activeBride = localStorage.getItem("nakano_bride") || "nino";
let perfMode = localStorage.getItem("nakano_perf") || "auto";
let soundEnabled = localStorage.getItem("nakano_sound") === "1";

function loadCartForWarehouse(wh) {
  const key = `vshop_cart_${wh}`;
  const raw = localStorage.getItem(key);
  if (raw) {
    try { return JSON.parse(raw); } catch (_) { return {}; }
  }
  if (wh === "minsk") {
    const legacy = localStorage.getItem("vshop_cart");
    if (legacy) {
      try { return JSON.parse(legacy); } catch (_) { return {}; }
    }
  }
  return {};
}

let cart = loadCartForWarehouse(activeWarehouse);
let favs = new Set(JSON.parse(localStorage.getItem("vshop_favs") || "[]"));
let checkout = {
  delivery_type: "pickup",
  payment_method: "cash", // "cash" | "usdt_ton"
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
  hasNotifyBot: false,
  categories: [],
  products: [],
  prodWarehouse: "minsk",
  prodCatFilter: 0,
  prodSearch: "",
  statsWarehouse: "all",
  stats: null,
};

// ==========================================================================
// 5-BRIDES ANIME SOUND ENGINE + VOICEOVER ("Спасибо за заказик!")
// Muted by default (soundEnabled === false) until user turns it ON in Settings
// ==========================================================================
let audioCtx = null;
const voiceBufferCache = new Map(); // brideKey -> AudioBuffer
const voiceFetching = new Map();

function ensureAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getBrideVoiceUrl(brideKey) {
  const custom = cfg?.bride_voice_urls && cfg.bride_voice_urls[brideKey];
  return custom || BRIDE_VOICE_URLS[brideKey] || BRIDE_VOICE_URLS.nino;
}

function isDeliveryEnabled(wh = activeWarehouse) {
  return wh === "borisov" ? Boolean(cfg.delivery_enabled_borisov) : Boolean(cfg.delivery_enabled_minsk);
}

function preloadBrideVoice(brideKey) {
  const url = getBrideVoiceUrl(brideKey);
  if (!soundEnabled || !url) return;
  if (voiceBufferCache.has(brideKey) || voiceFetching.has(brideKey)) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const p = fetch(url)
    .then((r) => r.arrayBuffer())
    .then((buf) => ctx.decodeAudioData(buf))
    .then((decoded) => {
      voiceBufferCache.set(brideKey, decoded);
      voiceFetching.delete(brideKey);
      return decoded;
    })
    .catch(() => {
      voiceFetching.delete(brideKey);
      return null;
    });
  voiceFetching.set(brideKey, p);
}

// Plays synthesized anime UI sound tailored to each of the 5 Nakano sisters
function playSfx(kind = "tap") {
  if (!soundEnabled) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playTone = (freq, startOffset, dur, vol = 0.08, type = "sine", lpFreq = 0) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.linearRampToValueAtTime(vol, now + startOffset + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);

    if (lpFreq > 0) {
      const flt = ctx.createBiquadFilter();
      flt.type = "lowpass";
      flt.frequency.setValueAtTime(lpFreq, now + startOffset);
      osc.connect(flt);
      flt.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + dur + 0.02);
  };

  if (activeBride === "ichika") {
    // Actress Ichika: warm velvety harp / champagne spotlight glissando
    if (kind === "theme") {
      [523.25, 659.25, 783.99, 987.77].forEach((f, i) => playTone(f, i * 0.055, 0.34, 0.08, "triangle", 2400));
    } else if (kind === "add") {
      playTone(523.25, 0, 0.16, 0.075, "triangle", 2200);
      playTone(659.25, 0.05, 0.22, 0.08, "sine");
    } else if (kind === "remove") {
      playTone(587.33, 0, 0.14, 0.06, "triangle", 1800);
      playTone(440.0, 0.05, 0.16, 0.055, "sine");
    } else {
      playTone(659.25, 0, 0.13, 0.06, "triangle", 2200);
    }
  } else if (activeBride === "nino") {
    // Tsundere Fashionista Nino: crisp twin-butterfly sparkle pop
    if (kind === "theme") {
      [587.33, 880.0, 1174.66, 1396.91].forEach((f, i) => playTone(f, i * 0.045, 0.24, 0.075, "sine"));
    } else if (kind === "add") {
      playTone(740.0, 0, 0.11, 0.075, "triangle");
      playTone(1108.73, 0.045, 0.18, 0.08, "sine");
    } else if (kind === "remove") {
      playTone(740.0, 0, 0.1, 0.06, "sine");
      playTone(554.37, 0.04, 0.13, 0.055, "sine");
    } else {
      playTone(880.0, 0, 0.085, 0.06, "sine");
      playTone(1174.66, 0.03, 0.09, 0.045, "sine");
    }
  } else if (activeBride === "miku") {
    // Headphones & Sengoku Miku: soft muffled headphone harmonic + gentle pentatonic koto pluck
    if (kind === "theme") {
      [440.0, 523.25, 659.25, 880.0].forEach((f, i) => playTone(f, i * 0.065, 0.38, 0.075, "sine", 1400));
    } else if (kind === "add") {
      playTone(440.0, 0, 0.18, 0.07, "triangle", 1350);
      playTone(659.25, 0.055, 0.24, 0.07, "sine", 1500);
    } else if (kind === "remove") {
      playTone(523.25, 0, 0.16, 0.055, "sine", 1200);
      playTone(392.0, 0.05, 0.18, 0.05, "sine", 1100);
    } else {
      playTone(523.25, 0, 0.14, 0.055, "sine", 1300);
    }
  } else if (activeBride === "yotsuba") {
    // Energetic Clover Yotsuba: bouncy upbeat sunny major jump!
    if (kind === "theme") {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.042, 0.22, 0.085, "triangle"));
    } else if (kind === "add") {
      playTone(587.33, 0, 0.09, 0.08, "triangle");
      playTone(783.99, 0.04, 0.1, 0.08, "triangle");
      playTone(1046.5, 0.08, 0.18, 0.085, "sine");
    } else if (kind === "remove") {
      playTone(659.25, 0, 0.09, 0.06, "triangle");
      playTone(493.88, 0.045, 0.13, 0.055, "triangle");
    } else {
      playTone(783.99, 0, 0.09, 0.065, "triangle");
    }
  } else {
    // Starry Foodie Itsuki: crystal celesta / music-box star twinkle
    if (kind === "theme") {
      [659.25, 783.99, 987.77, 1318.51].forEach((f, i) => playTone(f, i * 0.055, 0.3, 0.075, "sine"));
    } else if (kind === "add") {
      playTone(783.99, 0, 0.14, 0.07, "sine");
      playTone(1174.66, 0.05, 0.24, 0.075, "sine");
    } else if (kind === "remove") {
      playTone(783.99, 0, 0.12, 0.055, "sine");
      playTone(587.33, 0.05, 0.15, 0.05, "sine");
    } else {
      playTone(987.77, 0, 0.12, 0.06, "sine");
    }
  }
}

// Plays the active bride's voice line: "Спасибо за заказик!"
async function playBrideThanksVoice(brideKey = activeBride) {
  if (!soundEnabled) return;
  const url = getBrideVoiceUrl(brideKey);
  const ctx = ensureAudioCtx();

  try {
    if (ctx) {
      let buf = voiceBufferCache.get(brideKey);
      if (!buf) {
        preloadBrideVoice(brideKey);
        const inflight = voiceFetching.get(brideKey);
        if (inflight) buf = await inflight;
      }
      if (buf) {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const gain = ctx.createGain();
        gain.gain.value = 1.0;
        src.connect(gain);
        gain.connect(ctx.destination);
        src.start(0);
        return;
      }
    }
  } catch (_) {}

  // Fallback to HTML5 Audio element
  try {
    const a = new Audio(url);
    a.volume = 1.0;
    await a.play();
  } catch (_) {}
}

// ---------------- Device Performance Detection & Bride Special FX ----------------
function isLowEndDevice() {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  return cores <= 4 || mem <= 3;
}

function isLiteActive() {
  if (perfMode === "lite") return true;
  if (perfMode === "full") return false;
  return false;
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
    [14, 76].forEach((leftPct, idx) => {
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
    [[20, 26], [82, 64]].forEach(([x, y], idx) => {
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
  if (soundEnabled) preloadBrideVoice(brideKey);

  if (burstCoords) {
    spawnTapFX(burstCoords.x, burstCoords.y, b.sparks);
  }
  if (withToast) {
    haptic("medium");
    playSfx("theme");
    showToast(`${b.icon} ${uLang === "en" ? b.title_en : b.title_ru}`);
  }
}

let activeSparks = 0;
function spawnTapFX(x, y, customSymbols = null) {
  if (isLiteActive() || !fxLayer || !x || !y || activeSparks > 14) return;
  const b = BRIDES[activeBride] || BRIDES.nino;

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
    const dist = 24 + Math.random() * 28;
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

function copyText(str, okMsg = "Скопировано 📋") {
  const val = String(str ?? "");
  const fallback = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none;";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, val.length);
      document.execCommand("copy");
      ta.remove();
    } catch (_) {}
    haptic();
    playSfx("tap");
    showToast(okMsg);
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(val).then(() => {
      haptic();
      playSfx("tap");
      showToast(okMsg);
    }).catch(fallback);
  } else {
    fallback();
  }
}

function money(cents) {
  const cur = cfg.currency || "BYN";
  const amount = (cents / 100).toFixed(2).replace(/\.00$/, "");
  return /^[A-Za-zА-Яа-яЁё]+$/.test(cur) ? `${amount} ${cur}` : `${cur}${(cents / 100).toFixed(2)}`;
}

function calcUsdtFromCents(cents) {
  const rate = Number(cfg.usdt_byn_rate) > 0 ? Number(cfg.usdt_byn_rate) : 3.3;
  return (Math.ceil(((cents / 100) / rate) * 100) / 100).toFixed(2);
}

function fmtDate(epochSec) {
  const d = new Date(Number(epochSec) * 1000);
  return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(",", "");
}

// Distinguishes "Расходники" (картриджи/испарители) from "Жидкость"
function isConsumableCategoryName(name) {
  return /(картридж|расходник|испар|койл|coil|pod\s*картридж|vaporesso|xros)/i.test(String(name || ""));
}

function isConsumableProduct(p) {
  const cName = catName(p.category_id);
  return isConsumableCategoryName(cName) || /(картридж|испаритель)/i.test(String(p.name || ""));
}

const saveCart = () => localStorage.setItem(`vshop_cart_${activeWarehouse}`, JSON.stringify(cart));
const saveFavs = () => localStorage.setItem("vshop_favs", JSON.stringify(Array.from(favs)));
const toneOf = (catId) => TONES[Math.max(0, cats.findIndex((c) => c.id === catId)) % TONES.length];
const sisterIconOf = (catId) => SISTER_ICONS[Math.max(0, cats.findIndex((c) => c.id === catId)) % SISTER_ICONS.length];
const catName = (catId, list = cats) => (list.find((c) => c.id === catId) || {}).name || "";

function whStock(p, wh = activeWarehouse) {
  if (!p) return 0;
  if (p.warehouse) {
    if (p.warehouse !== wh) return 0;
    return p.stock == null ? null : Number(p.stock);
  }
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
  if (!p) return false;
  if (p.warehouse && p.warehouse !== wh) return false;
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
  saveCart();
  activeWarehouse = next;
  localStorage.setItem("nakano_wh", activeWarehouse);
  localStorage.setItem("nakano_wh_chosen", "1");
  cart = loadCartForWarehouse(activeWarehouse);
  clampCartToActiveWarehouse();
  updateHeaderUI();

  // Persist user's warehouse preference on backend asynchronously
  if (tg?.initData || IS_DEMO) {
    api("/warehouse", { method: "POST", body: JSON.stringify({ warehouse: activeWarehouse }) }).catch(() => {});
  }

  if (!silent) {
    haptic("medium");
    playSfx("tab");
    showToast(T("city_switched", { city: cityTitle(activeWarehouse) }));
  }
  if (currentView === "catalog") {
    renderMainTabs();
    renderCatalogGrid();
  } else if (currentView === "cart") {
    renderCart();
  } else if (currentView === "settings") {
    renderSettingsShell();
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
  warehouse: null,
  categories: [
    { id: 1, name: "Catswill Malasian 50mg" },
    { id: 2, name: "Злая Монашка 70mg" },
    { id: 3, name: "Podonki Анархия 70mg" },
    { id: 4, name: "Картриджи" },
  ],
  products: [
    { id: 1, category_id: 1, name: "Лимонад груша лимон", description: "лимонад и грушевое ситро · 50mg · 30 мл", price: 1700, photo: null, warehouse: "minsk", stock: 3, stock_minsk: 3, stock_borisov: 0, in_stock: true },
    { id: 2, category_id: 2, name: "Дикая Малина с Черникой", description: "70mg · 30 мл", price: 2000, photo: null, warehouse: "minsk", stock: 1, stock_minsk: 1, stock_borisov: 0, in_stock: true },
    { id: 3, category_id: 4, name: "Картридж XROS 0.4 Ом 3 мл CorEX 3.0", description: "Vaporesso XROS, 0.4 Ом, 3 мл, CorEX 3.0", price: 1200, photo: null, warehouse: "minsk", stock: 14, stock_minsk: 14, stock_borisov: 0, in_stock: true },
    { id: 4, category_id: 3, name: "Клюквенная Содовая", description: "«Я счастлив по своему поверь» · 70mg · 30 мл", price: 1800, photo: null, warehouse: "borisov", stock: 1, stock_minsk: 0, stock_borisov: 1, in_stock: true },
    { id: 5, category_id: 4, name: "Картридж XROS 0.4 Ом 3 мл CorEX 3.0", description: "Vaporesso XROS, 0.4 Ом, 3 мл, CorEX 3.0", price: 1200, photo: null, warehouse: "borisov", stock: 6, stock_minsk: 0, stock_borisov: 6, in_stock: true },
  ],
  orders: [
    {
      id: 102, user_id: 1, username: "beerezka", name: "Алексей", phone: "+375 29 123-45-67",
      delivery_type: "pickup", address: "", comment: "Заберу вечером",
      subtotal: 3700, delivery_fee: 0, total: 3700, status: "new", warehouse: "minsk",
      payment_method: "usdt_ton", payment_status: "paid_reported", usdt_amount: 11.22,
      created_at: Math.floor(Date.now() / 1000) - 600,
      items: [
        { product_id: 1, name: "Catswill Malasian 50mg · Лимонад груша лимон", price: 1700, qty: 1 },
        { product_id: 2, name: "Злая Монашка 70mg · Дикая Малина с Черникой", price: 2000, qty: 1 },
      ],
    },
  ],
};

async function demoApi(route, opts = {}) {
  const method = (opts.method || "GET").toUpperCase();
  const body = opts.body ? JSON.parse(opts.body) : {};
  const [path, qs] = route.split("?");
  const params = new URLSearchParams(qs || "");

  if (path === "/config") return { ...cfg, usdt_ton_wallet: cfg.usdt_ton_wallet || "UQDemoTelegramWalletTonAddressXXXX" };
  if (path === "/me") return { user_id: 1, age_confirmed: DEMO_DB.age_confirmed, lang: uLang, warehouse: DEMO_DB.warehouse, is_admin: true, referral_code: "NK7M4P", referred_by: null, bonus_points_cents: 2399, bonus_points_rub_max: 23, invited_count: 3, bot_username: "NakanoCloudbot" };
  if (path === "/referral/info") return { referral_code: "NK7M4P", referred_by: null, referrer_name: "", bonus_points_cents: 2399, bonus_points_rub_max: 23, invited_count: 3, bot_username: "NakanoCloudbot", invite_link: "https://t.me/NakanoCloudbot?start=ref_NK7M4P", transactions: [{ id: 1, tx_type: "referral_reward", amount_cents: 180, note: "9% с заказа друга", created_at: Math.floor(Date.now() / 1000) - 3600 }] };
  if (path === "/referral/apply") return { ok: true, code: body.code, referrer_name: "Демо-друг" };
  if (path === "/admin/order-edit") { const o = DEMO_DB.orders.find((x) => x.id === body.order_id); if (o) { o.items = body.items; o.subtotal = body.items.reduce((s, i) => s + i.price * i.qty, 0); o.delivery_fee = body.delivery_fee; o.total = Math.max(0, o.subtotal - (o.bonus_used || 0) + o.delivery_fee); } return { ok: true, order: o }; }
  if (path === "/admin/export-logs") return { ok: true, orders_count: DEMO_DB.orders.length, logs_count: 12 };
  if (path === "/admin/export-xlsx-tg") return { ok: true, filename: `nakano_cloud_${new Date().toISOString().slice(0, 10)}.xlsx`, orders_count: DEMO_DB.orders.length, products_count: DEMO_DB.products.length, users_count: 12, logs_count: 8 };
  if (path === "/admin/reset-stats") return { ok: true, mode: body.mode, revenue_reset_at: Math.floor(Date.now() / 1000) };
  if (path === "/admin/refresh-rate") { cfg.usdt_byn_rate = 3.0152; cfg.usd_byn_rate_source = "nbrb_auto"; cfg.usd_byn_rate_updated_at = new Date().toISOString(); return { ok: true, rate: 3.0152, settings: cfg }; }
  if (path === "/confirm-age") { DEMO_DB.age_confirmed = true; return { ok: true }; }
  if (path === "/warehouse") { DEMO_DB.warehouse = body.warehouse; return { ok: true, warehouse: body.warehouse }; }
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
    const pm = body.payment_method === "usdt_ton" ? "usdt_ton" : "cash";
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
    const tot = sub + fee;
    const usdt = pm === "usdt_ton" ? calcUsdtFromCents(tot) : null;
    const id = (DEMO_DB.orders[0]?.id || 100) + 1;
    DEMO_DB.orders.unshift({
      id, user_id: 1, username: "demo_user", name: "Демо Клиент", phone: body.phone,
      delivery_type: body.delivery_type, address: body.address || "", comment: body.comment || "",
      subtotal: sub, delivery_fee: fee, total: tot, status: "new", warehouse: wh,
      payment_method: pm, payment_status: "unpaid", usdt_amount: usdt,
      created_at: Math.floor(Date.now() / 1000), items,
    });
    return {
      ok: true,
      order_id: id,
      warehouse: wh,
      payment_method: pm,
      usdt_amount: usdt,
      usdt_ton_wallet: cfg.usdt_ton_wallet || "UQDemoTelegramWalletTonAddressXXXX",
      total: money(tot),
    };
  }
  if (path === "/order-paid") {
    const o = DEMO_DB.orders.find((x) => x.id === body.order_id);
    if (o) o.payment_status = "paid_reported";
    return { ok: true, payment_status: "paid_reported" };
  }
  if (path === "/admin/bootstrap") {
    const mNew = DEMO_DB.orders.filter((o) => o.status === "new" && (o.warehouse || "minsk") === "minsk").length;
    const bNew = DEMO_DB.orders.filter((o) => o.status === "new" && o.warehouse === "borisov").length;
    return {
      settings: cfg,
      has_notify_bot: adm.hasNotifyBot,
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
        borisov: { units: 8, skus: 3, stock_value: 10700, orders_count: 0, revenue: 0 },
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
    DEMO_DB.products.forEach((p) => {
      if (p.category_id === body.category_id && (!body.warehouse || p.warehouse === body.warehouse)) {
        p.price = body.price;
        updated++;
      }
    });
    return { ok: true, updated };
  }
  if (path === "/admin/product") {
    if (method === "POST") {
      const wh = body.warehouse === "borisov" ? "borisov" : "minsk";
      const st = body.stock ?? 0;
      DEMO_DB.products.push({ id: Date.now(), ...body, warehouse: wh, stock: st, stock_minsk: wh === "minsk" ? st : 0, stock_borisov: wh === "borisov" ? st : 0, photo: body.photo_url || null, in_stock: true });
      return { ok: true };
    }
    if (method === "PUT") {
      const p = DEMO_DB.products.find((x) => x.id === body.id);
      if (p) {
        Object.assign(p, body, { photo: body.photo_url !== undefined ? body.photo_url : p.photo });
        if (body.stock !== undefined) {
          p.stock_minsk = p.warehouse === "minsk" ? body.stock : 0;
          p.stock_borisov = p.warehouse === "borisov" ? body.stock : 0;
        }
      }
      return { ok: true };
    }
    if (method === "DELETE") { DEMO_DB.products = DEMO_DB.products.filter((x) => x.id !== Number(params.get("id"))); return { ok: true }; }
  }
  if (path === "/admin/product-stock-delta") {
    const p = DEMO_DB.products.find((x) => x.id === body.id);
    if (p) {
      p.stock = Math.max(0, (p.stock || 0) + body.delta);
      p.stock_minsk = p.warehouse === "minsk" ? p.stock : 0;
      p.stock_borisov = p.warehouse === "borisov" ? p.stock : 0;
    }
    return { ok: true, product: p };
  }
  if (path === "/admin/product-transfer") {
    const src = DEMO_DB.products.find((x) => x.id === body.id);
    let dst = null;
    if (src && (src.stock || 0) >= 1) {
      src.stock -= 1;
      const targetWh = src.warehouse === "borisov" ? "minsk" : "borisov";
      dst = DEMO_DB.products.find((x) => x.warehouse === targetWh && x.category_id === src.category_id && x.name.toLowerCase() === src.name.toLowerCase());
      if (dst) {
        dst.stock = (dst.stock || 0) + 1;
      } else {
        dst = { ...src, id: Date.now(), warehouse: targetWh, stock: 1, in_stock: true };
        DEMO_DB.products.push(dst);
      }
    }
    return { ok: true, product: src, source: src, target: dst };
  }
  if (path === "/admin/product-toggle") {
    const p = DEMO_DB.products.find((x) => x.id === body.id);
    if (p) p.in_stock = !p.in_stock;
    return { ok: true, product: p };
  }
  if (path === "/admin/upload-photo") return { ok: true, url: body.data_base64 };
  if (path === "/admin/settings") {
    Object.assign(cfg, body, {
      delivery_fee: Number(body.delivery_fee),
      free_delivery_from: Number(body.free_delivery_from),
      min_age: Number(body.min_age),
      usdt_byn_rate: body.usdt_byn_rate !== undefined ? (Number(body.usdt_byn_rate) || cfg.usdt_byn_rate || 3.0152) : cfg.usdt_byn_rate,
    });
    if (body.notify_bot_token && body.notify_bot_token !== "CLEAR") {
      adm.hasNotifyBot = true;
      cfg.notify_bot_username = "demo_orders_bot";
    } else if (body.notify_bot_token === "CLEAR") {
      adm.hasNotifyBot = false;
      cfg.notify_bot_username = "";
    }
    return { ok: true, settings: cfg, has_notify_bot: adm.hasNotifyBot };
  }
  if (path === "/admin/test-notify") return { ok: true };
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
  playSfx(delta > 0 ? "add" : "remove");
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
  playSfx("tap");
  saveFavs();
  updateFavToolBtn();
}

function updateFavToolBtn() {
  if (!favFilterBtn) return;
  favFilterBtn.classList.toggle("active", onlyFavs);
  favFilterBtn.textContent = onlyFavs || favs.size > 0 ? "♥" : "♡";
}

function updateHeaderUI() {
  const title = cfg.shop_name && cfg.shop_name !== "My Vape Shop" ? cfg.shop_name : "Nakano Cloud";
  $("#shopName").textContent = title;
  $("#shopTagline").textContent = T("tagline");
  document.title = title;
  searchInput.placeholder = T("search_ph");
  settingsBtn.classList.toggle("active", currentView === "settings");
  topCartBtn.classList.toggle("active", currentView === "cart");
  updateFavToolBtn();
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

// ==========================================================================
// CUSTOMER STOREFRONT: 3 MAIN TABS ("Всё", "Жидкость", "Расходники")
// + 2x Smaller 3-Column Product Cards
// ==========================================================================
function renderMainTabs() {
  const tabs = [
    { key: "all", icon: "✨", label: T("tab_all") },
    { key: "liquid", icon: "💧", label: T("tab_liquid") },
    { key: "consumables", icon: "🔌", label: T("tab_cons") },
  ];
  chips.innerHTML = tabs
    .map(
      (t) =>
        `<button class="main-tab ${mainTab === t.key ? "active" : ""}" data-mtab="${t.key}" type="button">${t.icon} ${esc(t.label)}</button>`,
    )
    .join("");

  // Show liquid brand lines ONLY when the customer taps "Жидкость"
  if (mainTab === "liquid") {
    const availProds = prods.filter((p) => isAvailInWh(p) && !isConsumableProduct(p));
    const availCatIds = new Set(availProds.map((p) => p.category_id));
    const liquidCats = cats.filter((c) => availCatIds.has(c.id) && !isConsumableCategoryName(c.name));

    if (activeLiquidCat && !availCatIds.has(activeLiquidCat)) activeLiquidCat = 0;

    if (liquidCats.length > 1) {
      const subItems = [
        { id: 0, name: `💧 ${T("all_liquids")}` },
        ...liquidCats.map((c) => ({ id: c.id, name: c.name })),
      ];
      subChips.innerHTML = subItems
        .map((c) => `<button class="chip ${c.id === activeLiquidCat ? "active" : ""}" data-lcat="${c.id}" type="button">${esc(c.name)}</button>`)
        .join("");
      subChips.classList.remove("hidden");
    } else {
      subChips.classList.add("hidden");
    }
  } else {
    subChips.classList.add("hidden");
  }
}

function cardHtml(p) {
  const tone = toneOf(p.category_id);
  const sIcon = sisterIconOf(p.category_id);
  const st = whStock(p);
  const badge =
    st == null
      ? ""
      : st === 1
      ? `<span class="badge low">🔥 ${T("last_short")}</span>`
      : st <= 3
      ? `<span class="badge low">${T("left_short", { n: st })}</span>`
      : `<span class="badge">${T("left_short", { n: st })}</span>`;
  const isFav = favs.has(Number(p.id));
  return `
    <div class="card" style="--tone:${tone}">
      <div class="card-media" data-detail="${p.id}">
        ${badge}
        <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${p.id}" type="button" aria-label="Избранное">${isFav ? "♥" : "♡"}</button>
        ${p.photo ? `<img loading="lazy" decoding="async" width="160" height="140" src="${esc(p.photo)}" alt="">` : `<div class="ph">${sIcon}</div>`}
      </div>
      <div class="b">
        <div class="line">${esc(catName(p.category_id))}</div>
        <div class="name" data-detail="${p.id}">${esc(p.name)}</div>
        <div class="price">${money(p.price)}</div>
        <div data-ctrl="${p.id}">${cardControlHtml(p)}</div>
      </div>
    </div>`;
}

function openProductModal(pid, customTitlePrefix = "") {
  const p = prodMap.get(Number(pid));
  if (!p) return;
  playSfx("tap");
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
  renderMainTabs();
  renderCatalogGrid();
}

function renderCatalogGrid() {
  const q = searchQuery.trim().toLowerCase();
  let list = prods.filter((p) => isAvailInWh(p));

  if (mainTab === "liquid") {
    list = list.filter((p) => !isConsumableProduct(p));
    if (activeLiquidCat > 0) {
      list = list.filter((p) => p.category_id === activeLiquidCat);
    }
  } else if (mainTab === "consumables") {
    list = list.filter((p) => isConsumableProduct(p));
  }

  if (onlyFavs) {
    list = list.filter((p) => favs.has(Number(p.id)));
  }

  if (q) {
    list = list.filter((p) => {
      const cName = catName(p.category_id).toLowerCase();
      return p.name.toLowerCase().includes(q) || cName.includes(q) || (p.description || "").toLowerCase().includes(q);
    });
  }

  if (!list.length) {
    view.innerHTML = `<div class="center"><div class="big">${onlyFavs ? "♡" : "🌸"}</div><div class="bubble">${onlyFavs ? T("no_favs") : T("no_products")}</div></div>`;
    updateCartIndicators();
    return;
  }

  if (sortMode !== 0) {
    const sorted = [...list];
    if (sortMode === 1) sorted.sort((a, b) => a.price - b.price);
    else if (sortMode === 2) sorted.sort((a, b) => b.price - a.price);
    else if (sortMode === 3) sorted.sort((a, b) => (whStock(b) ?? 999) - (whStock(a) ?? 999));
    view.innerHTML = `<div class="grid" style="margin-top:6px">${sorted.map(cardHtml).join("")}</div>`;
    updateCartIndicators();
    return;
  }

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

// Delegated event listener on #view for catalog cards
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
    if (onlyFavs) {
      if (!favs.size) onlyFavs = false;
      updateFavToolBtn();
      renderCatalogGrid();
    } else {
      updateFavInPlace(pid);
    }
    return;
  }

  const detailEl = e.target.closest("[data-detail]");
  if (detailEl) {
    openProductModal(detailEl.dataset.detail);
  }
});

// Delegated listener for 3 main tabs ("Всё", "Жидкость", "Расходники")
chips.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-mtab]");
  if (!btn) return;
  mainTab = btn.dataset.mtab;
  if (mainTab !== "liquid") activeLiquidCat = 0;
  haptic();
  playSfx("tab");
  renderMainTabs();
  renderCatalogGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Delegated listener for liquid sub-line chips
subChips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  activeLiquidCat = Number(chip.dataset.lcat);
  haptic();
  playSfx("tap");
  renderMainTabs();
  renderCatalogGrid();
});

// ==========================================================================
// WAREHOUSE CARDS BUILDER (Used in First-Entry Onboarding & Settings)
// ==========================================================================
function buildWarehouseCardsHtml() {
  const mSkus = prods.filter((p) => isAvailInWh(p, "minsk")).length;
  const bSkus = prods.filter((p) => isAvailInWh(p, "borisov")).length;
  return `
    <div class="wh-cards-grid">
      <button type="button" class="wh-select-card ${activeWarehouse === "minsk" ? "active" : ""}" data-pick-wh="minsk">
        <div class="wh-card-top">
          <span class="wh-card-icon">🏙</span>
          <span class="wh-card-check">✓</span>
        </div>
        <div class="wh-card-city">${esc(T("city_minsk"))}</div>
        <span class="wh-card-count">${esc(T("in_stock_cnt", { n: mSkus }))}</span>
      </button>

      <button type="button" class="wh-select-card ${activeWarehouse === "borisov" ? "active" : ""}" data-pick-wh="borisov">
        <div class="wh-card-top">
          <span class="wh-card-icon">📍</span>
          <span class="wh-card-check">✓</span>
        </div>
        <div class="wh-card-city">${esc(T("city_borisov"))}</div>
        <span class="wh-card-count">${esc(T("in_stock_cnt", { n: bSkus }))}</span>
      </button>
    </div>`;
}

// First-entry Warehouse Prompt if user hasn't picked a warehouse in the bot yet
function renderWarehousePrompt() {
  currentView = "wh_prompt";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(null);
  updateHeaderUI();

  const mSkus = prods.filter((p) => isAvailInWh(p, "minsk")).length;
  const bSkus = prods.filter((p) => isAvailInWh(p, "borisov")).length;

  view.innerHTML = `
    <div class="panel" style="margin-top:16px;text-align:center;padding:20px 14px">
      <div style="font-size:44px;line-height:1;margin-bottom:8px">📍</div>
      <h2 style="justify-content:center;font-size:19px">${esc(T("wh_prompt_title"))}</h2>
      <p style="margin:4px 0 14px;font-size:13px;color:var(--ink-soft);white-space:pre-line">${esc(T("wh_prompt_sub"))}</p>
      <div class="wh-cards-grid" style="text-align:left">
        <button type="button" class="wh-select-card" data-init-wh="minsk">
          <div class="wh-card-top">
            <span class="wh-card-icon" style="background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#fff">🏙</span>
            <span style="font-size:18px;color:var(--accent);font-weight:900">→</span>
          </div>
          <div class="wh-card-city">${esc(T("city_minsk"))}</div>
          <span class="wh-card-count">${esc(T("in_stock_cnt", { n: mSkus }))}</span>
        </button>

        <button type="button" class="wh-select-card" data-init-wh="borisov">
          <div class="wh-card-top">
            <span class="wh-card-icon" style="background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#fff">📍</span>
            <span style="font-size:18px;color:var(--accent);font-weight:900">→</span>
          </div>
          <div class="wh-card-city">${esc(T("city_borisov"))}</div>
          <span class="wh-card-count">${esc(T("in_stock_cnt", { n: bSkus }))}</span>
        </button>
      </div>
    </div>`;

  view.querySelectorAll("[data-init-wh]").forEach((btn) => {
    btn.onclick = (e) => {
      spawnTapFX(e.clientX, e.clientY);
      switchCustomerWarehouse(btn.dataset.initWh);
      renderCatalogView();
    };
  });
}

// ==========================================================================
// SETTINGS MENU (Warehouse Cards + Sound Toggle + Bride Style + Orders Tab)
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
      <button data-stab="style" class="${settingsTab === "style" ? "active" : ""}" type="button">${T("tab_style")}</button>
      <button data-stab="bonus" class="${settingsTab === "bonus" ? "active" : ""}" type="button">${T("tab_bonus")}</button>
      <button data-stab="orders" class="${settingsTab === "orders" ? "active" : ""}" type="button">${T("tab_orders")}</button>
    </div>
    <div id="settingsBody"></div>`;

  $("#stBackBtn").onclick = () => {
    playSfx("tap");
    backToCatalog();
  };
  view.querySelectorAll("[data-stab]").forEach((btn) => {
    btn.onclick = () => {
      settingsTab = btn.dataset.stab;
      haptic();
      playSfx("tab");
      renderSettingsShell();
    };
  });

  const body = $("#settingsBody");
  if (settingsTab === "orders") {
    renderSettingsOrdersTab(body);
  } else if (settingsTab === "bonus") {
    renderSettingsBonusTab(body);
  } else {
    renderSettingsStyleTab(body, b);
  }
}

async function renderSettingsBonusTab(box) {
  box.innerHTML = `<div class="center">Загружаю бонусы…</div>`;
  try {
    const info = await api("/referral/info");
    myProfile = { ...myProfile, ...info };
    const ptsStr = (Number(info.bonus_points_cents || 0) / 100).toFixed(2);
    const maxRub = Number(info.bonus_points_rub_max || 0);
    const cur = cfg.currency || "BYN";
    const txs = info.transactions || [];
    box.innerHTML = `
      <div class="panel">
        <h2><span>🎁 Бонусы и рефералы</span></h2>
        <div class="stats-grid" style="margin-top:8px">
          <div class="stat-box">
            <div class="lbl">Баланс баллов</div>
            <div class="val">${ptsStr}</div>
            <div class="sub">Доступно: ${maxRub} ${esc(cur)}</div>
          </div>
          <div class="stat-box">
            <div class="lbl">Приглашено друзей</div>
            <div class="val">${info.invited_count || 0}</div>
            <div class="sub">+9% с их заказов</div>
          </div>
        </div>
        <div style="font-size:12.5px;color:var(--ink-soft);margin-top:4px">
          Баллы начисляются автоматически (<b>9%</b>), когда приглашённый друг завершает заказ. Списывать при оплате можно <b>только целыми ${esc(cur)}</b> (например, если есть 23.99 баллов — можно оплатить 23 ${esc(cur)}).
        </div>
      </div>

      <div class="panel">
        <h3>🔑 Ваш личный код</h3>
        <div class="ref-code-box">
          <div class="ref-code-val">${esc(info.referral_code || "—")}</div>
          <button id="copyRefCodeBtn" class="copy-btn" type="button">📋 Копировать</button>
        </div>
        ${info.invite_link ? `<button id="copyRefLinkBtn" class="secondary" style="width:100%;font-size:13px" type="button">🔗 Скопировать ссылку для друга</button>` : ""}
      </div>

      <div class="panel">
        <h3>🤝 Ввести код друга</h3>
        ${
          info.referred_by
            ? `<div style="font-size:13px;color:var(--ok);font-weight:800">✅ Код пригласившего уже привязан (${esc(info.referrer_name || "Друг")}).</div>`
            : `<div style="display:flex;gap:8px;margin-top:6px">
                <input id="refCodeInput" maxlength="16" placeholder="Например: NK7M4P" style="text-transform:uppercase;letter-spacing:1.5px;font-weight:800">
                <button id="applyRefBtn" class="primary" style="width:auto;padding:0 16px;flex:none" type="button">OK</button>
              </div>
              <div id="refErr" class="err"></div>`
        }
      </div>

      <div class="panel">
        <h3>📜 История баллов</h3>
        ${
          !txs.length
            ? `<div style="font-size:13px;color:var(--ink-soft)">Пока операций с баллами нет.</div>`
            : txs.map((tx) => {
                const pos = Number(tx.amount_cents) >= 0;
                return `<div class="row">
                  <div style="font-size:12.5px"><b>${esc(tx.note || tx.tx_type)}</b><div style="font-size:11px;color:var(--ink-soft)">${fmtDate(tx.created_at)}</div></div>
                  <b style="white-space:nowrap;color:${pos ? "var(--ok)" : "#c81e64"}">${pos ? "+" : ""}${(Number(tx.amount_cents) / 100).toFixed(2)}</b>
                </div>`;
              }).join("")
        }
      </div>`;

    $("#copyRefCodeBtn").onclick = () => copyText(info.referral_code, `Код ${info.referral_code} скопирован 🎁`);
    const linkBtn = $("#copyRefLinkBtn");
    if (linkBtn) linkBtn.onclick = () => copyText(info.invite_link, "Ссылка для друга скопирована 🔗");
    const applyBtn = $("#applyRefBtn");
    if (applyBtn) {
      applyBtn.onclick = async () => {
        const val = $("#refCodeInput").value.trim().toUpperCase();
        $("#refErr").textContent = "";
        if (!val) return ($("#refErr").textContent = "Введите код друга");
        applyBtn.disabled = true;
        try {
          const r = await api("/referral/apply", { method: "POST", body: JSON.stringify({ code: val }) });
          showToast(`Код ${r.code} привязан! ✨`);
          renderSettingsBonusTab(box);
        } catch (e) {
          $("#refErr").textContent = e.message;
          applyBtn.disabled = false;
        }
      };
    }
  } catch (e) {
    box.innerHTML = `<div class="center err">${esc(e.message)}</div>`;
  }
}

// ---- Settings Tab: ALL Customer Orders (Current & Past + Crypto Info + Reorder) ----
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
      playSfx("tap");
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
      .map((o) => {
        const wh = o.warehouse === "borisov" ? "borisov" : "minsk";
        const isCrypto = o.payment_method === "usdt_ton";
        const usdtAmt = o.usdt_amount != null ? Number(o.usdt_amount).toFixed(2) : calcUsdtFromCents(o.total);
        const canPayNow = isCrypto && o.status === "new" && o.payment_status === "unpaid" && cfg.usdt_ton_wallet;
        return `
      <div class="order-card">
        <div class="order-head">
          <b>№${o.id} · ${fmtDate(o.created_at)}</b>
          <span class="status-pill status-${esc(o.status)}">${T("st_" + o.status)}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px">
          <span class="wh-pill ${wh}">📍 ${esc(cityTitle(wh))}</span>
          ${
            isCrypto
              ? `<span class="wh-pill borisov">💎 ${usdtAmt} USDT (TON) · ${
                  o.payment_status === "paid_confirmed"
                    ? "✅ Оплачен"
                    : o.payment_status === "paid_reported"
                    ? "⏳ На проверке"
                    : "Ожидает оплаты"
                }</span>`
              : `<span class="wh-pill">💵 Наличные</span>`
          }
        </div>
        <div class="order-items">
          ${(o.items || []).map((i) => `<div>• ${esc(i.name)} × ${i.qty} — <b>${money(i.price * i.qty)}</b></div>`).join("")}
        </div>
        <div class="sum total" style="font-size:15px">
          <span>${o.delivery_type === "pickup" ? T("pickup") : T("delivery")}</span>
          <span>${money(o.total)}</span>
        </div>
        ${
          canPayNow
            ? `<button class="primary" style="margin-top:8px" data-pay-ord="${o.id}" type="button">💎 Реквизиты оплаты (${usdtAmt} USDT)</button>`
            : ""
        }
        <button class="secondary" style="width:100%;margin-top:8px" data-reorder="${o.id}" type="button">${T("repeat_order")}</button>
      </div>`;
      })
      .join("");

    listEl.querySelectorAll("[data-pay-ord]").forEach((btn) => {
      btn.onclick = () => {
        const ord = cachedMyOrders.find((x) => x.id === Number(btn.dataset.payOrd));
        if (!ord) return;
        renderDone({
          order_id: ord.id,
          warehouse: ord.warehouse,
          payment_method: "usdt_ton",
          usdt_amount: ord.usdt_amount != null ? Number(ord.usdt_amount).toFixed(2) : calcUsdtFromCents(ord.total),
          usdt_ton_wallet: cfg.usdt_ton_wallet,
          total: money(ord.total),
        });
      };
    });

    listEl.querySelectorAll("[data-reorder]").forEach((btn) => {
      btn.onclick = () => {
        const ord = cachedMyOrders.find((x) => x.id === Number(btn.dataset.reorder));
        if (!ord) return;
        const ordWh = ord.warehouse === "borisov" ? "borisov" : "minsk";
        if (ordWh !== activeWarehouse) switchCustomerWarehouse(ordWh, true);
        let addedAny = 0;
        for (const it of ord.items || []) {
          let p = it.product_id ? prodMap.get(Number(it.product_id)) : null;
          if (p && p.warehouse && p.warehouse !== activeWarehouse) p = null;
          if (!p && it.name) {
            const shortName = String(it.name).split(" · ").pop()?.toLowerCase();
            p = prods.find((x) => (!x.warehouse || x.warehouse === activeWarehouse) && x.name.toLowerCase() === shortName);
          }
          if (p && maxQty(p) > 0) {
            cart[p.id] = Math.min(maxQty(p), (cart[p.id] || 0) + Number(it.qty || 1));
            addedAny++;
          }
        }
        if (addedAny > 0) {
          saveCart();
          updateCartIndicators();
          playSfx("add");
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

// ---- Settings Tab: Warehouse Switcher, Sound FX, Bride Style, Performance & Contacts ----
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
      <h2>
        <span>📍 ${esc(T("wh_settings_title"))}</span>
        <span class="wh-pill ${activeWarehouse}">${esc(cityTitle())}</span>
      </h2>
      <div style="font-size:12px;color:var(--ink-soft)">${esc(T("wh_settings_hint"))}</div>
      ${buildWarehouseCardsHtml()}
    </div>

    <div class="panel">
      <h2><span>${T("change_style")}</span></h2>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
        <div class="bride-avatar" style="--b-grad:${curBride.grad}">${curBride.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:900">${esc(curBrideName)}</div>
          <div style="font-size:12px;color:var(--ink-soft)">${esc(curFxLabel)}</div>
        </div>
      </div>
      <button id="changeBrideBtn" class="primary" type="button">${T("change_style")} (Ичика · Нино · Мику · Ёцуба · Ицуки)</button>
    </div>

    <div class="panel">
      <label style="margin-top:0">🔊 ${T("sound_label")}</label>
      <div class="seg">
        <button data-snd="0" class="${!soundEnabled ? "active" : ""}" type="button">${T("sound_off")}</button>
        <button data-snd="1" class="${soundEnabled ? "active" : ""}" type="button">${T("sound_on")}</button>
      </div>
      ${
        soundEnabled
          ? `<button id="previewVoiceBtn" class="secondary" style="width:100%;margin-top:8px;font-size:12.5px" type="button">${T("sound_preview")} (${esc(curBride.name_ru)})</button>`
          : `<div style="margin-top:6px;font-size:11.5px;color:var(--ink-soft)">Включите звук, чтобы слышать индивидуальные эффекты и голосовую фразу «Спасибо за заказик!» от выбранной невесты ✿</div>`
      }

      <label>⚡ ${T("perf_label")}</label>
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
      ${
        pickupAddressFor("minsk")
          ? `<div class="addr-card">
              <div style="min-width:0;flex:1">
                <div class="addr-city">📍 ${T("city_minsk")} · <span style="white-space:nowrap">Доставка: ${cfg.delivery_enabled_minsk ? "🟢 вкл" : "🔴 выкл"}</span></div>
                <div class="addr-txt">${esc(pickupAddressFor("minsk"))}</div>
              </div>
              <button class="copy-btn" data-copy-addr="minsk" type="button">📋 Скопировать</button>
            </div>`
          : ""
      }
      ${
        pickupAddressFor("borisov")
          ? `<div class="addr-card borisov">
              <div style="min-width:0;flex:1">
                <div class="addr-city">📍 ${T("city_borisov")} · <span style="white-space:nowrap">Доставка: ${cfg.delivery_enabled_borisov ? "🟢 вкл" : "🔴 выкл"}</span></div>
                <div class="addr-txt">${esc(pickupAddressFor("borisov"))}</div>
              </div>
              <button class="copy-btn" data-copy-addr="borisov" type="button">📋 Скопировать</button>
            </div>`
          : ""
      }
      ${
        (cfg.delivery_enabled_minsk || cfg.delivery_enabled_borisov) && cfg.delivery_fee < 999000
          ? `<div class="row" style="margin-top:8px"><span>${T("delivery")}</span><b>${cfg.delivery_fee ? money(cfg.delivery_fee) : T("free")}</b></div>
             ${cfg.free_delivery_from && cfg.free_delivery_from < 999000 ? `<div class="row"><span>Бесплатная доставка от</span><b>${money(cfg.free_delivery_from)}</b></div>` : ""}`
          : `<div class="row" style="margin-top:8px"><span>${T("delivery")}</span><b>${(!cfg.delivery_enabled_minsk && !cfg.delivery_enabled_borisov) ? "Отключена (самовывоз)" : "По договорённости"}</b></div>`
      }
      <div class="row"><span>Курс USD (НБРБ)</span><b>${Number(cfg.usdt_byn_rate || 3.0152).toFixed(4)} ${esc(cfg.currency)}</b></div>
    </div>`;

  box.querySelectorAll("[data-copy-addr]").forEach((btn) => {
    btn.onclick = () => {
      const wh = btn.dataset.copyAddr;
      const addr = pickupAddressFor(wh);
      copyText(addr, wh === "borisov" ? "Адрес в Борисове скопирован 📋" : "Адрес в Минске скопирован 📋");
    };
  });

  const admBtnEl = $("#goAdminBtn");
  if (admBtnEl) admBtnEl.onclick = openAdminPanel;

  box.querySelectorAll("[data-pick-wh]").forEach((btn) => {
    btn.onclick = (e) => {
      spawnTapFX(e.clientX, e.clientY);
      switchCustomerWarehouse(btn.dataset.pickWh);
    };
  });

  $("#changeBrideBtn").onclick = () => openBridePickerModal(() => renderSettingsShell());

  box.querySelectorAll("[data-snd]").forEach((btn) => {
    btn.onclick = () => {
      soundEnabled = btn.dataset.snd === "1";
      localStorage.setItem("nakano_sound", soundEnabled ? "1" : "0");
      haptic("medium");
      if (soundEnabled) {
        ensureAudioCtx();
        preloadBrideVoice(activeBride);
        playSfx("theme");
        showToast(`🔊 Озвучка (${curBride.name_ru}) включена!`);
      } else {
        showToast("🔇 Звук выключен");
      }
      renderSettingsShell();
    };
  });

  const prevBtn = $("#previewVoiceBtn");
  if (prevBtn) {
    prevBtn.onclick = () => {
      haptic();
      playBrideThanksVoice(activeBride);
    };
  }

  box.querySelectorAll("[data-pm]").forEach((btn) => {
    btn.onclick = () => {
      perfMode = btn.dataset.pm;
      localStorage.setItem("nakano_perf", perfMode);
      rebuildBrideStage();
      haptic();
      playSfx("tap");
      renderSettingsShell();
    };
  });

  box.querySelectorAll("[data-setlang]").forEach((btn) => {
    btn.onclick = async () => {
      uLang = btn.dataset.setlang;
      localStorage.setItem("shop_lang", uLang);
      updateHeaderUI();
      haptic();
      playSfx("tap");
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
    playSfx("add");
    showToast(T("contacts_saved"));
  };
}

// ==========================================================================
// CUSTOMER CART & CHECKOUT (Cash OR Telegram Crypto Wallet USDT on TON)
// ==========================================================================
function renderCart() {
  currentView = "cart";
  catalogControls.classList.add("hidden");
  cartBar.classList.add("hidden");
  setBackHandler(backToCatalog);
  updateHeaderUI();
  window.scrollTo(0, 0);

  if (soundEnabled) preloadBrideVoice(activeBride);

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

  const delOn = isDeliveryEnabled(activeWarehouse);
  if (!delOn && checkout.delivery_type === "delivery") {
    checkout.delivery_type = "pickup";
  }
  const sub = subtotal();
  const maxBonusAllowed = Math.max(0, Math.min(Number(myProfile.bonus_points_rub_max || 0), Math.floor(sub / 100)));
  if (bonusUseRub > maxBonusAllowed) bonusUseRub = maxBonusAllowed;
  if (bonusUseRub < 0) bonusUseRub = 0;
  const bonusCents = bonusUseRub * 100;
  const fee = delOn ? deliveryFee(sub) : 0;
  const tot = Math.max(0, sub - bonusCents + fee);
  const estUsdt = calcUsdtFromCents(tot);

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
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px">
        <span class="wh-pill ${activeWarehouse}">📍 ${T("order_wh")}: ${esc(cityTitle())}</span>
        <button id="cartWhSettingsLink" type="button" style="border:0;background:none;color:var(--accent);font-size:12px;font-weight:800;padding:0">${esc(T("wh_change_in_settings"))}</button>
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
            <div class="name" style="font-weight:800;font-size:13.5px">${esc(p.name)}</div>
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
        <button data-d="delivery" class="${checkout.delivery_type === "delivery" ? "active" : ""}" ${delOn ? "" : "disabled"} type="button">${T("delivery")}${delOn ? "" : " (выкл)"}</button>
      </div>
      ${
        !delOn
          ? `<div class="del-off-note">🚫 Доставка по складу ${esc(cityTitle())} сейчас отключена — доступен самовывоз.</div>`
          : ""
      }
      ${
        checkout.delivery_type === "pickup" && curPickupAddr
          ? `<div class="addr-card ${activeWarehouse}">
              <div style="min-width:0;flex:1">
                <div class="addr-city">📍 ${T("pickup_at")} (${esc(cityTitle())})</div>
                <div class="addr-txt">${esc(curPickupAddr)}</div>
              </div>
              <button class="copy-btn" id="copyCartPickupBtn" type="button">📋 Скопировать</button>
            </div>`
          : ""
      }
      ${freeHintHtml}

      ${
        Number(myProfile.bonus_points_cents || 0) > 0
          ? `<div class="bonus-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:13px">
                <b>🎁 Оплатить баллами</b>
                <span style="color:var(--ink-soft)">Есть <b>${(Number(myProfile.bonus_points_cents) / 100).toFixed(2)}</b> (до ${maxBonusAllowed} ${esc(cfg.currency)})</span>
              </div>
              <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px">Списание только целыми числами (дробный остаток сохранится).</div>
              <div class="bonus-row">
                <button class="mini-btn" id="bonusMinus" type="button">−</button>
                <input id="bonusInput" type="number" step="1" min="0" max="${maxBonusAllowed}" value="${bonusUseRub}">
                <button class="mini-btn" id="bonusPlus" type="button">+</button>
                <button class="secondary" id="bonusMax" style="flex:1;padding:7px 8px;font-size:12px" type="button">Макс (${maxBonusAllowed})</button>
              </div>
            </div>`
          : `<button id="cartOpenBonusBtn" class="secondary" style="width:100%;margin-top:10px;font-size:12.5px" type="button">🎁 Реферальный код и баллы (+9% с заказов друзей) →</button>`
      }

      <label>${T("pay_method")}</label>
      <div class="seg">
        <button data-pmeth="cash" class="${checkout.payment_method === "cash" ? "active" : ""}" type="button">${T("pay_cash")}</button>
        <button data-pmeth="usdt_ton" class="${checkout.payment_method === "usdt_ton" ? "active" : ""}" type="button">${T("pay_crypto")}</button>
      </div>
      ${
        checkout.payment_method === "usdt_ton"
          ? `<div class="crypto-box">
              <div style="font-weight:900;font-size:13.5px">💎 Оплата на криптокошелёк Telegram (@wallet)</div>
              <div style="font-size:12.5px;margin-top:3px">К зачислению: <b>${estUsdt} USDT</b> · Сеть: <b>TON</b></div>
              <div class="crypto-warn">⚠️ Комиссия сети TON оплачивается на стороне покупателя — на счёт магазина должно прийти ровно <b>${estUsdt} USDT</b>. Реквизиты появятся сразу после нажатия «Оформить заказ».</div>
            </div>`
          : ""
      }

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
      ${bonusCents > 0 ? `<div class="sum" style="color:var(--ok)"><span>🎁 Баллы</span><span>−${money(bonusCents)}</span></div>` : ""}
      ${
        checkout.delivery_type === "delivery"
          ? `<div class="sum"><span>${T("fee")}</span><span>${fee ? money(fee) : T("free")}</span></div>`
          : ""
      }
      <div class="sum total">
        <span>${T("total")}</span>
        <span>${money(tot)}${checkout.payment_method === "usdt_ton" ? ` · ${estUsdt} USDT` : ""}</span>
      </div>
      <p style="margin:6px 0 0;font-size:12.5px;color:var(--ink-soft)">${
        checkout.payment_method === "usdt_ton"
          ? "💎 USDT по сети TON (комиссия сети на стороне покупателя)"
          : "💵 " + T("pay_note")
      }</p>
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

  $("#cartWhSettingsLink").onclick = () => {
    syncFields();
    openSettingsView("style");
  };

  $("#clearCartBtn").onclick = () => {
    cart = {};
    saveCart();
    playSfx("remove");
    updateCartIndicators();
    renderCart();
  };

  const copyPickup = $("#copyCartPickupBtn");
  if (copyPickup) copyPickup.onclick = () => copyText(curPickupAddr, `Адрес (${cityTitle()}) скопирован 📋`);
  const openRefBtn = $("#cartOpenBonusBtn");
  if (openRefBtn) openRefBtn.onclick = () => { syncFields(); openSettingsView("bonus"); };
  const bm = $("#bonusMinus"), bp = $("#bonusPlus"), bmx = $("#bonusMax"), bin = $("#bonusInput");
  if (bm) bm.onclick = () => { syncFields(); bonusUseRub = Math.max(0, bonusUseRub - 1); renderCart(); };
  if (bp) bp.onclick = () => { syncFields(); bonusUseRub = Math.min(maxBonusAllowed, bonusUseRub + 1); renderCart(); };
  if (bmx) bmx.onclick = () => { syncFields(); bonusUseRub = maxBonusAllowed; renderCart(); };
  if (bin) bin.onchange = () => { syncFields(); bonusUseRub = Math.max(0, Math.min(maxBonusAllowed, Math.floor(Number(bin.value) || 0))); renderCart(); };

  view.querySelectorAll("[data-cp]").forEach((b) => (b.onclick = () => { syncFields(); setQty(b.dataset.cp, 1); renderCart(); }));
  view.querySelectorAll("[data-cm]").forEach((b) => (b.onclick = () => { syncFields(); setQty(b.dataset.cm, -1); renderCart(); }));
  view.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { syncFields(); playSfx("tap"); checkout.delivery_type = b.dataset.d; renderCart(); }));
  view.querySelectorAll("[data-pmeth]").forEach((b) => (b.onclick = () => { syncFields(); playSfx("tap"); checkout.payment_method = b.dataset.pmeth; renderCart(); }));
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
    if (checkout.payment_method === "usdt_ton" && !cfg.usdt_ton_wallet && !IS_DEMO) {
      err.textContent = "Кошелёк USDT (TON) ещё не указан администратором в настройках магазина. Выберите оплату наличными или свяжитесь с поддержкой.";
      return;
    }

    // Unlock WebAudio synchronously inside the tap gesture and play Bride's "Спасибо за заказик!"
    if (soundEnabled) {
      ensureAudioCtx();
      playBrideThanksVoice(activeBride);
    }

    $("#placeBtn").disabled = true;
    try {
      const res = await api("/order", {
        method: "POST",
        body: JSON.stringify({
          ...checkout,
          warehouse: activeWarehouse,
          payment_method: checkout.payment_method,
          bonus_use_rub: bonusUseRub,
          items: Object.entries(cart).map(([id, qty]) => ({ id: Number(id), qty })),
        }),
      });
      if (bonusUseRub > 0) {
        myProfile.bonus_points_cents = Math.max(0, Number(myProfile.bonus_points_cents || 0) - bonusUseRub * 100);
        myProfile.bonus_points_rub_max = Math.floor(myProfile.bonus_points_cents / 100);
        bonusUseRub = 0;
      }
      localStorage.setItem("vshop_phone", checkout.phone);
      if (checkout.address) localStorage.setItem("vshop_address", checkout.address);
      cart = {};
      saveCart();
      updateCartIndicators();
      await refreshCatalog();
      try { tg?.HapticFeedback?.notificationOccurred("success"); } catch (_) {}
      renderDone({
        ...res,
        payment_method: res.payment_method || checkout.payment_method,
        usdt_amount: res.usdt_amount || (checkout.payment_method === "usdt_ton" ? estUsdt : null),
        usdt_ton_wallet: res.usdt_ton_wallet || cfg.usdt_ton_wallet,
      });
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

  const isCrypto = res.payment_method === "usdt_ton" && res.usdt_ton_wallet;
  const usdtAmt = res.usdt_amount || "0.00";
  const walletAddr = res.usdt_ton_wallet || "";
  const city = cityTitle(res.warehouse || activeWarehouse);

  view.innerHTML = `
    <div class="center" style="padding-top:22px">
      <div class="big">${isCrypto ? "💎" : "💌"}</div>
      <h2>${T("done_title")}</h2>
      <div class="bubble">${T("done_text", { id: res.order_id, city, total: res.total })}</div>
      ${
        pickupAddressFor(res.warehouse || activeWarehouse)
          ? `<div class="addr-card ${res.warehouse || activeWarehouse}" style="max-width:380px;margin:0 auto 14px;text-align:left">
              <div style="min-width:0;flex:1">
                <div class="addr-city">📍 Самовывоз (${esc(city)})</div>
                <div class="addr-txt">${esc(pickupAddressFor(res.warehouse || activeWarehouse))}</div>
              </div>
              <button class="copy-btn" id="copyDonePickupBtn" type="button">📋 Скопировать</button>
            </div>`
          : ""
      }
      ${res.bonus_used > 0 ? `<div style="font-size:13px;font-weight:800;color:var(--ok);margin-bottom:10px">🎁 Списано баллов: −${money(res.bonus_used)}</div>` : ""}

      ${
        isCrypto
          ? `<div class="crypto-box" style="max-width:380px;margin:0 auto 14px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <b style="font-size:14px">💎 Оплата USDT (сеть TON)</b>
                <span class="wh-pill borisov">Telegram @wallet</span>
              </div>

              <div style="margin-top:8px;font-size:12.5px">Сумма к зачислению (без учёта комиссии сети):</div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px">
                <b style="font-size:20px;color:#0b6694">${esc(usdtAmt)} USDT</b>
                <button id="copyUsdtAmtBtn" class="secondary" style="padding:5px 10px;font-size:12px" type="button">📋 Сумма</button>
              </div>

              <div style="margin-top:8px;font-size:12px">TON-адрес получателя (USDT · сеть TON):</div>
              <div class="crypto-addr">${esc(walletAddr)}</div>
              <div style="display:flex;gap:6px;margin-top:6px">
                <button id="copyWalletBtn" class="secondary" style="flex:1;padding:8px;font-size:12.5px" type="button">📋 Скопировать адрес</button>
                <button id="openTgWalletBtn" class="secondary" style="flex:1;padding:8px;font-size:12.5px" type="button">💎 Открыть @wallet</button>
              </div>

              <div class="crypto-warn">
                ⚠️ Отправляйте <b>только USDT в сети TON</b>. Комиссия сети оплачивается покупателем — убедитесь, что получателю придёт ровно <b>${esc(usdtAmt)} USDT</b>. В комментарии к переводу можно указать: <b>Order #${res.order_id}</b>
              </div>

              <button id="iPaidBtn" class="primary" style="margin-top:10px" type="button">✅ Я перевёл ${esc(usdtAmt)} USDT</button>
            </div>`
          : ""
      }

      <div style="max-width:300px;margin:0 auto;display:flex;flex-direction:column;gap:8px">
        <button class="${isCrypto ? "secondary" : "primary"}" id="openMyOrdBtn" type="button">${T("open_orders")}</button>
        <button class="secondary" id="toShopBtn" type="button">${T("to_shop")}</button>
        ${tg?.initData ? `<button class="link" id="closeTgBtn" type="button">${T("close")}</button>` : ""}
      </div>
    </div>`;

  const doneCopyBtn = $("#copyDonePickupBtn");
  if (doneCopyBtn) {
    const whDone = res.warehouse || activeWarehouse;
    doneCopyBtn.onclick = () => copyText(pickupAddressFor(whDone), `Адрес (${cityTitle(whDone)}) скопирован 📋`);
  }
  if (isCrypto) {
    $("#copyUsdtAmtBtn").onclick = () => copyText(usdtAmt, `Сумма ${usdtAmt} USDT скопирована`);
    $("#copyWalletBtn").onclick = () => copyText(walletAddr, "TON-адрес скопирован 📋");
    $("#openTgWalletBtn").onclick = () => {
      try {
        if (tg?.openTelegramLink) tg.openTelegramLink("https://t.me/wallet");
        else window.open("https://t.me/wallet", "_blank");
      } catch (_) {
        window.open("https://t.me/wallet", "_blank");
      }
    };
    const paidBtn = $("#iPaidBtn");
    paidBtn.onclick = async () => {
      paidBtn.disabled = true;
      try {
        await api("/order-paid", { method: "POST", body: JSON.stringify({ order_id: res.order_id }) });
        paidBtn.textContent = "✅ Оплата отмечена! Проверим поступление";
        playSfx("theme");
        showToast("Администратор получил уведомление об оплате 💎");
      } catch (e) {
        paidBtn.disabled = false;
        showToast(e.message);
      }
    };
  }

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
// BUILT-IN ADMIN PANEL (Order Status Buttons Live Strictly Here!)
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
    adm.hasNotifyBot = Boolean(boot.has_notify_bot);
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
        <button data-owh="all" class="${adm.orderWarehouse === "all" ? "active" : ""}" type="button">Все</button>
        <button data-owh="minsk" class="${adm.orderWarehouse === "minsk" ? "active" : ""}" type="button">📍 Минск${adm.newOrdersMinsk ? ` (${adm.newOrdersMinsk})` : ""}</button>
        <button data-owh="borisov" class="${adm.orderWarehouse === "borisov" ? "active" : ""}" type="button">📍 Борисов${adm.newOrdersBorisov ? ` (${adm.newOrdersBorisov})` : ""}</button>
      </div>
      <div class="seg" style="margin-bottom:8px">
        <button data-of="active" class="${adm.orderFilter === "active" ? "active" : ""}" type="button">🔥 Активные</button>
        <button data-of="all" class="${adm.orderFilter === "all" ? "active" : ""}" type="button">🗃 Все заказы</button>
      </div>
      <div style="display:flex;gap:8px">
        <button id="admManageOrders" class="primary" style="flex:1" type="button">✏️ Исправить заказы</button>
        <button id="admOpenExcel" class="secondary" style="flex:1;background:#e8f5e9;color:#1d6f42;border:1.5px solid #a5d6a7;font-weight:800" type="button">📊 Открыть Excel</button>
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
  $("#admManageOrders").onclick = () => openOrdersManagerModal(box);
  $("#admOpenExcel").onclick = openBrowserExcel;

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
        const isCrypto = o.payment_method === "usdt_ton";
        const usdtStr = isCrypto ? `${Number(o.usdt_amount || 0).toFixed(2)} USDT (TON)` : "";
        const payBadge = isCrypto
          ? `<span class="wh-pill borisov">💎 ${usdtStr} · ${
              o.payment_status === "paid_confirmed"
                ? "✅ Проверен"
                : o.payment_status === "paid_reported"
                ? "💠 Клиент нажал «Оплатил»"
                : "⏳ Ждёт перевода"
            }</span>`
          : `<span class="wh-pill">💵 Наличные</span>`;

        return `
        <div class="order-card">
          <div class="order-head">
            <b>Заказ №${o.id} · ${fmtDate(o.created_at)}</b>
            <span class="status-pill status-${esc(o.status)}">${statusName[o.status] || o.status}</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px">
            <span class="wh-pill ${wh}">📍 Склад: ${whLabel}</span>
            ${payBadge}
          </div>
          <div class="order-meta">
            <div>👤 <b>${esc(o.name || "Клиент")}</b> ${tgLink}</div>
            <div>📞 <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></div>
            <div>${o.delivery_type === "pickup" ? "🏪 Самовывоз" : `🚚 Доставка: <b>${esc(o.address)}</b>`}</div>
            ${o.comment ? `<div>💬 ${esc(o.comment)}</div>` : ""}
          </div>
          <div class="order-items">
            ${(o.items || []).map((i) => `<div>• ${esc(i.name)} × ${i.qty} = <b>${money(i.price * i.qty)}</b></div>`).join("")}
            <div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--line);display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px">
              <span>Доставка: ${money(o.delivery_fee)}${Number(o.bonus_used || 0) > 0 ? ` · 🎁 −${money(o.bonus_used)}` : ""}</span>
              <b>Итого: ${money(o.total)}${isCrypto ? ` (${usdtStr})` : ""}</b>
            </div>
          </div>
          <div class="order-actions">
            <button class="secondary" data-oedit="${o.id}" type="button">✏️ Редактировать</button>
            ${
              o.status === "new" || o.status === "confirmed"
                ? `${o.status === "new" ? `<button class="ok-btn" data-ost="${o.id}:confirmed" type="button">✅ Подтвердить</button>` : ""}
                   <button class="primary" style="width:auto" data-ost="${o.id}:done" type="button">🎉 Выполнен</button>
                   <button class="danger-btn" data-ost="${o.id}:cancelled" type="button">❌ Отменить</button>`
                : ""
            }
          </div>
        </div>`;
      })
      .join("");

    listBox.querySelectorAll("[data-oedit]").forEach((btn) => {
      btn.onclick = () => {
        const oid = Number(btn.dataset.oedit);
        const ord = res.orders.find((x) => Number(x.id) === oid);
        if (ord) openOrderEditorModal(ord, box);
      };
    });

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

async function openBrowserExcel() {
  if (IS_DEMO) {
    const url = new URL("./excel.html?demo=1", location.href).href;
    window.open(url, "_blank", "noopener");
    showToast("Открыл Excel-таблицу в браузере (демо) 📊");
    return;
  }
  const base = getXlsxBase();
  if (!base) return showToast("Сервер не настроен");
  try {
    showToast("Открываю Excel-таблицу в браузере…");
    const headers = { "Content-Type": "application/json", "X-Init-Data": tg?.initData || "" };
    const anon = (window.SHOP_CONFIG?.SUPABASE_ANON_KEY || "").trim();
    if (anon) {
      headers.apikey = anon;
      headers.Authorization = `Bearer ${anon}`;
    }
    const res = await fetch(`${base}?action=mint-token`, { method: "POST", headers, body: "{}" });
    if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);
    const data = await res.json();
    const url = data.url;
    if (!url) throw new Error("Не удалось получить ссылку на таблицу");
    if (tg && typeof tg.openLink === "function") {
      tg.openLink(url);
    } else {
      window.open(url, "_blank", "noopener");
    }
  } catch (e) {
    showToast(e.message || "Не удалось открыть Excel-таблицу");
  }
}

async function xlsxApiCall(action, method = "GET", bodyObj = null) {
  if (IS_DEMO) {
    if (action === "data") return { orders: [...DEMO_DB.orders] };
    if (action === "order-delete") {
      const id = Number(bodyObj?.order_id || bodyObj?.id);
      DEMO_DB.orders = DEMO_DB.orders.filter((o) => Number(o.id) !== id);
      return { ok: true, deleted_id: id };
    }
    if (action === "order-save") {
      const id = Number(bodyObj?.id || bodyObj?.order_id || 0);
      const items = bodyObj?.items || [];
      const sub = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
      const fee = Number(bodyObj?.delivery_fee || 0);
      const bonus = Number(bodyObj?.bonus_used || 0);
      const tot = Math.max(0, sub - bonus + fee);
      if (id > 0) {
        const o = DEMO_DB.orders.find((x) => Number(x.id) === id);
        if (o) Object.assign(o, { ...bodyObj, subtotal: sub, total: tot, items });
        return { ok: true, order: o, created: false };
      }
      const newId = Math.max(100, ...DEMO_DB.orders.map((x) => Number(x.id || 0))) + 1;
      const newOrd = { ...bodyObj, id: newId, user_id: 1, subtotal: sub, total: tot, items, created_at: Math.floor(Date.now() / 1000) };
      DEMO_DB.orders.unshift(newOrd);
      return { ok: true, order: newOrd, created: true };
    }
    return { ok: true };
  }
  const base = getXlsxBase();
  if (!base) throw new Error("Сервер не настроен");
  const headers = { "X-Init-Data": tg?.initData || "" };
  const anon = (window.SHOP_CONFIG?.SUPABASE_ANON_KEY || "").trim();
  if (anon) {
    headers.apikey = anon;
    headers.Authorization = `Bearer ${anon}`;
  }
  if (bodyObj !== null) headers["Content-Type"] = "application/json";
  const res = await fetch(`${base}?action=${encodeURIComponent(action)}`, {
    method,
    headers,
    body: bodyObj !== null ? JSON.stringify(bodyObj) : undefined,
  });
  if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);
  return res.json();
}

async function openOrdersManagerModal(parentBox) {
  let allOrders = [];
  let q = "";
  const statusRu = { new: "🆕 Новый", confirmed: "✅ Подтв.", done: "🎉 Вып.", cancelled: "❌ Отм." };

  const renderList = (root) => {
    const listEl = root.querySelector("#omList");
    if (!listEl) return;
    const filtered = allOrders.filter((o) => {
      if (!q) return true;
      const hay = `${o.id} ${o.name} ${o.username} ${o.phone} ${o.warehouse} ${o.status} ${(o.items || []).map((i) => i.name).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
    if (!filtered.length) {
      listEl.innerHTML = `<div style="text-align:center;padding:22px;color:var(--ink-soft)">Заказов не найдено</div>`;
      return;
    }
    listEl.innerHTML = filtered
      .map((o) => `
      <div style="border:1.5px solid var(--card-border);background:var(--surface-soft);border-radius:14px;padding:10px;margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
          <b>№${o.id} · ${esc(o.warehouse === "borisov" ? "Борисов" : "Минск")}</b>
          <span class="status-pill status-${esc(o.status)}">${statusRu[o.status] || o.status}</span>
        </div>
        <div style="font-size:12.5px;color:var(--ink-soft);margin-bottom:4px">
          👤 <b>${esc(o.name || "Клиент")}</b> · 📞 ${esc(o.phone || "—")}
        </div>
        <div style="font-size:12px;margin-bottom:6px;line-height:1.35">
          ${(o.items || []).map((i) => `• ${esc(i.name)} ×${i.qty} = <b>${money(Number(i.price || 0) * Number(i.qty || 1))}</b>`).join("<br>") || "—"}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <b style="color:var(--accent)">Итого: ${money(Number(o.total || 0))}</b>
          <div style="display:flex;gap:6px">
            <button class="secondary" data-om-edit="${o.id}" style="padding:6px 12px;font-size:12.5px" type="button">✏️ Изменить</button>
            <button class="danger-btn" data-om-del="${o.id}" style="padding:6px 10px;font-size:12.5px" type="button">🗑</button>
          </div>
        </div>
      </div>`)
      .join("");

    listEl.querySelectorAll("[data-om-edit]").forEach((b) => {
      b.onclick = () => {
        const oid = Number(b.dataset.omEdit);
        const ord = allOrders.find((x) => Number(x.id) === oid);
        if (ord) openOrderEditorModal(ord, parentBox, () => openOrdersManagerModal(parentBox));
      };
    });
    listEl.querySelectorAll("[data-om-del]").forEach((b) => {
      b.onclick = async () => {
        const oid = Number(b.dataset.omDel);
        if (!confirm(`Удалить заказ №${oid} навсегда? (Если заказ не отменён, остаток товара вернётся на склад.)`)) return;
        b.disabled = true;
        try {
          await xlsxApiCall("order-delete", "POST", { order_id: oid });
          allOrders = allOrders.filter((x) => Number(x.id) !== oid);
          showToast(`Заказ №${oid} удалён 🗑`);
          renderList(root);
          renderAdminOrders(parentBox);
        } catch (e) {
          showToast(e.message);
          b.disabled = false;
        }
      };
    });
  };

  openModal(
    "✏️ Исправить заказы",
    `<button id="omNewOrder" class="primary" style="width:100%;margin-bottom:8px" type="button">➕ Добавить новый заказ</button>
     <input id="omSearch" type="search" placeholder="🔍 Поиск по №, имени, телефону, товару…" style="margin-bottom:8px">
     <div id="omList" style="max-height:56vh;overflow:auto"><div class="center">Загрузка всех заказов…</div></div>`,
    async (root) => {
      root.querySelector("#omNewOrder").onclick = () => {
        openOrderEditorModal(
          {
            id: 0,
            warehouse: adm.orderWarehouse === "borisov" ? "borisov" : "minsk",
            status: "new",
            payment_method: "cash",
            delivery_type: "pickup",
            name: "",
            phone: "+375 ",
            address: "",
            comment: "",
            delivery_fee: 0,
            bonus_used: 0,
            items: [{ product_id: null, name: "", price: 2000, qty: 1 }],
          },
          parentBox,
          () => openOrdersManagerModal(parentBox),
        );
      };
      root.querySelector("#omSearch").oninput = (e) => {
        q = e.target.value.trim().toLowerCase();
        renderList(root);
      };
      try {
        const d = await xlsxApiCall("data", "GET");
        allOrders = d.orders || [];
        renderList(root);
      } catch (e) {
        root.querySelector("#omList").innerHTML = `<div class="center err">${esc(e.message)}</div>`;
      }
    },
  );
}

function openOrderEditorModal(order, parentBox, onDone = null) {
  const isNew = !Number(order?.id);
  let items = (order.items || []).map((i) => ({
    product_id: i.product_id || null,
    name: i.name || "",
    price: Number(i.price || 0),
    qty: Number(i.qty || 1),
  }));
  if (!items.length) items.push({ product_id: null, name: "", price: 2000, qty: 1 });

  const calcTotals = (root) => {
    let sub = 0;
    items.forEach((it, idx) => {
      const pr = Math.max(0, Math.round((Number(String(root.querySelector(`[data-oe-price="${idx}"]`)?.value || 0).replace(",", ".")) || 0) * 100));
      const qt = Math.max(1, Math.floor(Number(root.querySelector(`[data-oe-qty="${idx}"]`)?.value || 1) || 1));
      sub += pr * qt;
    });
    const fe = Math.max(0, Math.round((Number(String(root.querySelector("#oeFee")?.value || 0).replace(",", ".")) || 0) * 100));
    const bn = Math.min(sub, Math.max(0, Math.round((Number(String(root.querySelector("#oeBonus")?.value || 0).replace(",", ".")) || 0) * 100)));
    const tot = Math.max(0, sub - bn + fe);
    const el = root.querySelector("#oeLiveTotal");
    if (el) el.textContent = `${money(tot)} (тов. ${money(sub)} − баллы ${money(bn)} + дост. ${money(fe)})`;
  };

  const renderBody = () => {
    const html = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
        <div>
          <label style="margin-top:0">Склад</label>
          <select id="oeWh" style="width:100%;padding:9px;border-radius:12px;border:1.5px solid var(--card-border);font:inherit">
            <option value="minsk" ${order.warehouse !== "borisov" ? "selected" : ""}>📍 Минск</option>
            <option value="borisov" ${order.warehouse === "borisov" ? "selected" : ""}>📍 Борисов</option>
          </select>
        </div>
        <div>
          <label style="margin-top:0">Статус</label>
          <select id="oeStatus" style="width:100%;padding:9px;border-radius:12px;border:1.5px solid var(--card-border);font:inherit">
            <option value="new" ${order.status === "new" ? "selected" : ""}>🆕 Новый</option>
            <option value="confirmed" ${order.status === "confirmed" ? "selected" : ""}>✅ Подтв.</option>
            <option value="done" ${order.status === "done" ? "selected" : ""}>🎉 Вып.</option>
            <option value="cancelled" ${order.status === "cancelled" ? "selected" : ""}>❌ Отм.</option>
          </select>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
        <div><label style="margin-top:0">Имя клиента</label><input id="oeName" value="${esc(order.name || "")}" placeholder="Имя"></div>
        <div><label style="margin-top:0">Оплата</label>
          <select id="oePay" style="width:100%;padding:9px;border-radius:12px;border:1.5px solid var(--card-border);font:inherit">
            <option value="cash" ${order.payment_method !== "usdt_ton" ? "selected" : ""}>💵 Наличные</option>
            <option value="usdt_ton" ${order.payment_method === "usdt_ton" ? "selected" : ""}>💎 USDT TON</option>
          </select>
        </div>
      </div>
      <div id="oeItems">
        ${items
          .map(
            (it, idx) => `
          <div class="edit-item-row" data-idx="${idx}">
            <span class="edit-item-lbl">Название линейки / жижи</span>
            <input data-oe-name="${idx}" value="${esc(it.name)}" placeholder="Название линейки / жижи">
            <div class="edit-item-grid">
              <div><span class="edit-item-lbl">Цена (${esc(cfg.currency)})</span><input data-oe-price="${idx}" type="number" step="0.01" value="${(it.price / 100).toFixed(2).replace(/\.00$/, "")}" placeholder="Цена"></div>
              <div><span class="edit-item-lbl">Кол-во</span><input data-oe-qty="${idx}" type="number" step="1" min="1" value="${it.qty}" placeholder="Шт"></div>
              <button class="danger-btn" data-oe-del="${idx}" style="padding:10px 0" type="button" title="Удалить">✕</button>
            </div>
          </div>`,
          )
          .join("")}
      </div>
      <button id="oeAddItem" class="secondary" style="width:100%;margin-bottom:10px" type="button">➕ Добавить позицию</button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div><label style="margin-top:0">Доставка (${esc(cfg.currency)})</label><input id="oeFee" type="number" step="0.01" value="${(Number(order.delivery_fee || 0) / 100).toFixed(2).replace(/\.00$/, "")}"></div>
        <div><label style="margin-top:0">Баллы (${esc(cfg.currency)})</label><input id="oeBonus" type="number" step="0.01" value="${(Number(order.bonus_used || 0) / 100).toFixed(2).replace(/\.00$/, "")}"></div>
      </div>
      <label>Получение</label>
      <select id="oeDelType" style="width:100%;padding:10px;border-radius:12px;border:1.5px solid var(--card-border);font:inherit">
        <option value="pickup" ${order.delivery_type === "pickup" ? "selected" : ""}>🏪 Самовывоз</option>
        <option value="delivery" ${order.delivery_type === "delivery" ? "selected" : ""}>🚚 Доставка</option>
      </select>
      <label>Телефон</label><input id="oePhone" value="${esc(order.phone || "")}">
      <label>Адрес</label><input id="oeAddr" value="${esc(order.address || "")}">
      <label>Комментарий</label><textarea id="oeComment" rows="2">${esc(order.comment || "")}</textarea>
      <div class="edit-live-total"><span>Итого:</span><span id="oeLiveTotal"></span></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="oeSave" class="primary" style="flex:1" type="button">${isNew ? "➕ Создать заказ" : "💾 Сохранить изменения"}</button>
        ${!isNew ? `<button id="oeDeleteOrder" class="danger-btn" style="padding:0 14px" type="button" title="Удалить заказ">🗑</button>` : ""}
      </div>`;

    openModal(isNew ? "➕ Новый заказ" : `✏️ Заказ №${order.id}`, html, (root) => {
      calcTotals(root);
      root.querySelectorAll("[data-oe-price], [data-oe-qty], #oeFee, #oeBonus").forEach((inp) => {
        inp.addEventListener("input", () => calcTotals(root));
      });
      const readDraft = () => {
        order.warehouse = root.querySelector("#oeWh")?.value || order.warehouse;
        order.status = root.querySelector("#oeStatus")?.value || order.status;
        order.name = root.querySelector("#oeName")?.value || "";
        order.payment_method = root.querySelector("#oePay")?.value || order.payment_method;
        order.delivery_type = root.querySelector("#oeDelType")?.value || order.delivery_type;
        order.phone = root.querySelector("#oePhone")?.value || "";
        order.address = root.querySelector("#oeAddr")?.value || "";
        order.comment = root.querySelector("#oeComment")?.value || "";
        items = items.map((it, idx) => ({
          ...it,
          name: root.querySelector(`[data-oe-name="${idx}"]`)?.value.trim() || it.name,
          price: Math.max(0, Math.round((Number(String(root.querySelector(`[data-oe-price="${idx}"]`)?.value || 0).replace(",", ".")) || 0) * 100)),
          qty: Math.max(1, Math.floor(Number(root.querySelector(`[data-oe-qty="${idx}"]`)?.value || 1) || 1)),
        }));
      };
      root.querySelector("#oeAddItem").onclick = () => {
        readDraft();
        items.push({ product_id: null, name: "", price: 2000, qty: 1 });
        renderBody();
      };
      root.querySelectorAll("[data-oe-del]").forEach((b) => {
        b.onclick = () => {
          readDraft();
          if (items.length <= 1) return showToast("Нужна хотя бы 1 позиция");
          items.splice(Number(b.dataset.oeDel), 1);
          renderBody();
        };
      });
      root.querySelector("#oeSave").onclick = async () => {
        readDraft();
        const cleanItems = items.filter((it) => String(it.name || "").trim().length > 0);
        if (!cleanItems.length) return showToast("Введите название хотя бы для 1 позиции");
        const fee = Math.max(0, Math.round((Number(String(root.querySelector("#oeFee").value || 0).replace(",", ".")) || 0) * 100));
        const bonus = Math.max(0, Math.round((Number(String(root.querySelector("#oeBonus").value || 0).replace(",", ".")) || 0) * 100));
        try {
          const res = await xlsxApiCall("order-save", "POST", {
            id: isNew ? undefined : Number(order.id),
            warehouse: order.warehouse,
            status: order.status,
            name: order.name.trim() || "Клиент",
            payment_method: order.payment_method,
            items: cleanItems,
            delivery_fee: fee,
            bonus_used: bonus,
            delivery_type: order.delivery_type,
            phone: order.phone.trim() || "+375",
            address: order.address.trim(),
            comment: order.comment.trim(),
          });
          showToast(isNew ? `Заказ №${res.order?.id || ""} создан ✨` : `Заказ №${order.id} обновлён ✨`);
          renderAdminOrders(parentBox);
          if (onDone) onDone();
          else closeModal();
        } catch (e) {
          showToast(e.message);
        }
      };
      const delBtn = root.querySelector("#oeDeleteOrder");
      if (delBtn) {
        delBtn.onclick = async () => {
          if (!confirm(`Удалить заказ №${order.id} навсегда?`)) return;
          try {
            await xlsxApiCall("order-delete", "POST", { order_id: Number(order.id) });
            showToast(`Заказ №${order.id} удалён 🗑`);
            renderAdminOrders(parentBox);
            if (onDone) onDone();
            else closeModal();
          } catch (e) {
            showToast(e.message);
          }
        };
      }
    });
  };
  renderBody();
}

function getXlsxBase() {
  const raw = (window.SHOP_CONFIG?.SUPABASE_URL || "").trim().replace(/\/+$/, "");
  return raw ? `${raw}/functions/v1/export-xlsx` : "";
}

async function sendFullXlsxToTg() {
  if (IS_DEMO) {
    const r = await api("/admin/export-xlsx-tg", { method: "POST", body: "{}" });
    showToast(`Отправлено в Telegram (демо): ${r.filename} (${r.orders_count} зак., ${r.products_count} тов.) 📊`);
    return;
  }
  const url = getXlsxBase();
  if (!url) return showToast("Сервер не настроен");
  try {
    showToast("Готовлю полную таблицу (.xlsx)…");
    const headers = { "Content-Type": "application/json", "X-Init-Data": tg?.initData || "" };
    const anon = (window.SHOP_CONFIG?.SUPABASE_ANON_KEY || "").trim();
    if (anon) {
      headers.apikey = anon;
      headers.Authorization = `Bearer ${anon}`;
    }
    const res = await fetch(`${url}?send=tg`, { method: "POST", headers, body: "{}" });
    if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);
    const r = await res.json();
    showToast(`Отправлено в Telegram: ${r.filename} (${r.orders_count} зак., ${r.products_count} тов.) 📊`);
  } catch (e) {
    showToast(e.message || "Не удалось отправить таблицу");
  }
}

async function exportFullXlsx() {
  if (IS_DEMO) {
    try {
      showToast("В демо-режиме выгружаю демо-CSV…");
      await exportOrdersCsv();
    } catch (e) {
      showToast(e.message);
    }
    return;
  }
  const url = getXlsxBase();
  if (!url) return showToast("Сервер не настроен");

  try {
    showToast("Собираю полную таблицу Excel (.xlsx)…");
    const headers = { "X-Init-Data": tg?.initData || "" };
    const anon = (window.SHOP_CONFIG?.SUPABASE_ANON_KEY || "").trim();
    if (anon) {
      headers.apikey = anon;
      headers.Authorization = `Bearer ${anon}`;
    }
    const res = await fetch(url, { method: "GET", headers });
    if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);

    const blob = await res.blob();
    const disp = res.headers.get("Content-Disposition") || "";
    const match = disp.match(/filename="?([^";]+)"?/i);
    const filename = match ? match[1] : `nakano_cloud_${new Date().toISOString().slice(0, 10)}.xlsx`;

    const a = document.createElement("a");
    const objUrl = URL.createObjectURL(blob);
    a.href = objUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 5000);

    // Telegram mobile WebViews often block blob downloads — also deliver to admin TG chat
    const plat = (tg?.platform || "").toLowerCase();
    if (plat === "ios" || plat === "android" || plat === "tdesktop" || plat === "macos") {
      try {
        await fetch(`${url}?send=tg`, {
          method: "POST",
          headers: { ...headers, "Content-Type": "application/json" },
          body: "{}",
        });
        showToast("Готово! .xlsx скачан и отправлен в ваш Telegram 📊");
        return;
      } catch {
        // non-fatal if download already worked
      }
    }
    showToast(`Скачано: ${filename} (9 листов, редактируемая) 📊`);
  } catch (e) {
    // Fallback: send straight via Telegram bot
    try {
      await sendFullXlsxToTg();
    } catch {
      showToast(e.message || "Ошибка выгрузки Excel");
    }
  }
}

async function exportOrdersCsv() {
  try {
    showToast("Готовлю CSV…");
    const { orders } = await api("/admin/orders-export");
    if (!orders.length) return showToast("Заказов пока нет");
    const qCsv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["№", "Дата", "Склад", "Статус", "Оплата", "USDT", "Имя", "Username", "Телефон", "Получение", "Адрес", "Товары", "Сумма", "Доставка", "Итого", "Комментарий"].join(";");
    const lines = orders.map((o) =>
      [
        o.id,
        qCsv(fmtDate(o.created_at)),
        o.warehouse === "borisov" ? "Борисов" : "Минск",
        o.status,
        o.payment_method === "usdt_ton" ? "USDT_TON" : "Наличные",
        o.usdt_amount != null ? Number(o.usdt_amount).toFixed(2) : "",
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

// ==========================================================================
// TRULY SEPARATE TWO-WAREHOUSE ADMIN PRODUCTS MENU (Minsk vs Borisov)
// ==========================================================================
function renderAdminProducts(box) {
  if (adm.prodWarehouse !== "minsk" && adm.prodWarehouse !== "borisov") {
    adm.prodWarehouse = "minsk";
  }
  const curWh = adm.prodWarehouse;
  const otherWh = curWh === "borisov" ? "minsk" : "borisov";
  const curCity = curWh === "borisov" ? "Борисов" : "Минск";
  const otherCity = otherWh === "borisov" ? "Борисов" : "Минск";

  const minskProds = adm.products.filter((p) => (p.warehouse || "minsk") === "minsk");
  const borisovProds = adm.products.filter((p) => p.warehouse === "borisov");
  const whProds = curWh === "borisov" ? borisovProds : minskProds;

  const sumMinskUnits = minskProds.reduce((s, p) => s + Number(p.stock ?? p.stock_minsk ?? 0), 0);
  const sumBorisovUnits = borisovProds.reduce((s, p) => s + Number(p.stock ?? p.stock_borisov ?? 0), 0);
  const curUnits = curWh === "borisov" ? sumBorisovUnits : sumMinskUnits;

  // Categories present on the active warehouse
  const whCats = adm.categories
    .map((c) => ({ ...c, cnt: whProds.filter((p) => p.category_id === c.id).length }))
    .filter((c) => c.cnt > 0 || adm.prodCatFilter === c.id);

  if (adm.prodCatFilter && !whProds.some((p) => p.category_id === adm.prodCatFilter)) {
    adm.prodCatFilter = 0;
  }

  const filtered = whProds.filter((p) => {
    if (adm.prodCatFilter && p.category_id !== adm.prodCatFilter) return false;
    if (adm.prodSearch && !p.name.toLowerCase().includes(adm.prodSearch.toLowerCase())) return false;
    return true;
  });

  // Group filtered products by category for crystal-clear warehouse structure
  const grouped = adm.categories
    .map((c) => ({
      cat: c,
      items: filtered.filter((p) => p.category_id === c.id),
    }))
    .filter((g) => g.items.length > 0);

  const renderProdRow = (p) => {
    const st = p.stock == null ? "∞" : Number(p.stock ?? 0);
    const statusBadge = !p.in_stock
      ? `<span class="status-pill status-cancelled">🔴 Скрыт (${curCity})</span>`
      : st === "∞" || st > 0
      ? `<span class="status-pill ${curWh === "borisov" ? "status-confirmed" : "status-done"}">${curWh === "borisov" ? "📍 Борисов" : "🏙 Минск"}: ${st} шт.</span>`
      : `<span class="status-pill status-new">🟠 0 шт. (${curCity})</span>`;

    return `
      <div class="adm-prod-card" data-aprod="${p.id}">
        <div class="adm-prod-top">
          ${p.photo ? `<img class="adm-thumb" loading="lazy" decoding="async" src="${esc(p.photo)}" alt="">` : `<div class="adm-thumb">🎀</div>`}
          <div class="adm-prod-info">
            <div class="name">${esc(p.name)}</div>
            <div class="adm-prod-sub">
              <b>${money(p.price)}</b>
              ${statusBadge}
            </div>
          </div>
          <div class="adm-controls">
            <button class="icon-btn" data-ptoggle="${p.id}" title="Скрыть / Показать на складе ${curCity}" type="button">${p.in_stock ? "👁" : "🙈"}</button>
            <button class="icon-btn" data-pedit="${p.id}" title="Редактировать (${curCity})" type="button">✏️</button>
            <button class="icon-btn" data-pdel="${p.id}" title="Удалить со склада ${curCity}" type="button">🗑</button>
          </div>
        </div>
        <div class="adm-single-bar ${curWh}">
          <div class="adm-single-left">
            <span class="adm-single-lbl">Остаток:</span>
            <div class="adm-single-stepper">
              <button class="mini-btn" data-sdelta="${p.id}:${curWh}:-1" type="button" ${st === 0 ? "disabled" : ""}>−</button>
              <b>${st} шт</b>
              <button class="mini-btn" data-sdelta="${p.id}:${curWh}:1" type="button">+</button>
            </div>
          </div>
          <button class="mini-btn xfer to-${otherWh}" data-xfer="${p.id}" type="button" ${st === 0 ? "disabled" : ""}>⇄ 1 шт в ${otherCity}</button>
        </div>
      </div>`;
  };

  box.innerHTML = `
    <div class="panel">
      <div class="adm-wh-switcher">
        <button data-pwh="minsk" class="adm-wh-tab minsk ${curWh === "minsk" ? "active" : ""}" type="button">
          <div class="t-city">🏙 Склад Минск</div>
          <div class="t-sub">${minskProds.length} поз. · ${sumMinskUnits} шт.</div>
        </button>
        <button data-pwh="borisov" class="adm-wh-tab borisov ${curWh === "borisov" ? "active" : ""}" type="button">
          <div class="t-city">📍 Склад Борисов</div>
          <div class="t-sub">${borisovProds.length} поз. · ${sumBorisovUnits} шт.</div>
        </button>
      </div>

      <div class="adm-wh-banner ${curWh}">
        <span>${curWh === "borisov" ? "📍 Вы открыли склад: БОРИСОВ" : "🏙 Вы открыли склад: МИНСК"}</span>
        <span>${whProds.length} поз. (${curUnits} шт.)</span>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
        <button id="admAddProd" class="primary" style="flex:1;min-width:150px" type="button">➕ Добавить в ${curCity}</button>
        <button id="admCopyFromOther" class="secondary" style="white-space:nowrap" type="button">📥 Из ${otherCity === "Минск" ? "Минска" : "Борисова"}</button>
        ${adm.prodCatFilter ? `<button id="admBulkPrice" class="secondary" type="button">💰 Цена (${curCity})</button>` : ""}
      </div>

      <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px">
        <select id="admCatSelect">
          <option value="0">Все линейки · ${curCity} (${whProds.length})</option>
          ${whCats
            .map((c) => `<option value="${c.id}" ${adm.prodCatFilter === c.id ? "selected" : ""}>${esc(c.name)} (${c.cnt})</option>`)
            .join("")}
        </select>
        <input id="admProdSearch" placeholder="Поиск на складе ${curCity}…" value="${esc(adm.prodSearch)}">
      </div>
    </div>

    <div class="panel" id="admProdListPanel">
      ${
        !grouped.length
          ? `<div style="text-align:center;color:var(--ink-soft);padding:18px">На складе <b>${curCity}</b> по этому фильтру товаров нет.</div>`
          : grouped
              .map(({ cat, items }) => {
                const catUnits = items.reduce((s, x) => s + Number(x.stock ?? 0), 0);
                return `
                  <div class="adm-cat-hdr ${curWh}">
                    <span>🗂 ${esc(cat.name)}</span>
                    <span>${items.length} поз. · ${catUnits} шт.</span>
                  </div>
                  ${items.map(renderProdRow).join("")}`;
              })
              .join("")
      }
    </div>`;

  box.querySelectorAll("[data-pwh]").forEach((b) => {
    b.onclick = () => {
      adm.prodWarehouse = b.dataset.pwh;
      haptic("medium");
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

  // Copy existing product from the other warehouse in 1 tap (keeps photo, category & price!)
  $("#admCopyFromOther").onclick = () => {
    const otherList = curWh === "borisov" ? minskProds : borisovProds;
    const existingKeys = new Set(whProds.map((p) => `${p.category_id}::${p.name.trim().toLowerCase()}`));
    const missing = otherList.filter((p) => !existingKeys.has(`${p.category_id}::${p.name.trim().toLowerCase()}`));

    if (!missing.length) {
      return showToast(`Все вкусы из склада ${otherCity} уже есть на складе ${curCity}`);
    }

    openModal(
      `Добавить на склад ${curCity} из склада ${otherCity}`,
      `
      <p style="margin:0 0 8px;font-size:12.5px;color:var(--ink-soft)">Нажмите на вкус, чтобы добавить его в каталог склада <b>${curCity}</b> (с готовым фото и ценой):</p>
      <div style="display:flex;flex-direction:column;gap:6px;max-height:62vh;overflow-y:auto">
        ${missing
          .map(
            (p) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;border:1px solid var(--card-border);border-radius:12px">
            <div style="min-width:0;flex:1">
              <div style="font-size:10.5px;color:var(--ink-soft);font-weight:800">${esc(catName(p.category_id, adm.categories))}</div>
              <div style="font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</div>
            </div>
            <button class="secondary" style="padding:6px 10px;font-size:12px;white-space:nowrap" data-clone-id="${p.id}" type="button">➕ +1 шт</button>
          </div>`,
          )
          .join("")}
      </div>`,
      (m) => {
        m.querySelectorAll("[data-clone-id]").forEach((btn) => {
          btn.onclick = async () => {
            const src = otherList.find((x) => x.id === Number(btn.dataset.cloneId));
            if (!src) return;
            btn.disabled = true;
            try {
              await api("/admin/product", {
                method: "POST",
                body: JSON.stringify({
                  warehouse: curWh,
                  category_id: src.category_id,
                  name: src.name,
                  price: src.price,
                  stock: 1,
                  description: src.description || "",
                  photo_url: src.photo || src.photo_url || null,
                }),
              });
              const boot = await api("/admin/bootstrap");
              adm.products = boot.products;
              btn.textContent = "✓ Добавлен";
              showToast(`«${src.name}» добавлен на склад ${curCity}`);
              renderAdminProducts(box);
            } catch (e) {
              btn.disabled = false;
              showToast(e.message);
            }
          };
        });
      },
    );
  };

  const bulkBtn = $("#admBulkPrice");
  if (bulkBtn) {
    bulkBtn.onclick = () => {
      const cat = adm.categories.find((c) => c.id === adm.prodCatFilter);
      openModal(
        `Цена линейки (${curCity}): ${cat?.name || ""}`,
        `
        <label>Новая розничная цена (${esc(cfg.currency)}) на складе <b>${curCity}</b></label>
        <input id="bulkPriceInp" type="number" step="0.01" placeholder="20">
        <button id="bulkPriceSave" class="primary" style="margin-top:12px" type="button">Установить цену (${curCity})</button>
        `,
        (m) => {
          m.querySelector("#bulkPriceSave").onclick = async () => {
            const val = Math.round(Number(m.querySelector("#bulkPriceInp").value) * 100);
            if (!(val > 0)) return showToast("Введите корректную цену");
            const res = await api("/admin/category-price", {
              method: "POST",
              body: JSON.stringify({ category_id: adm.prodCatFilter, price: val, warehouse: curWh }),
            });
            const boot = await api("/admin/bootstrap");
            adm.products = boot.products;
            closeModal();
            showToast(`Обновлено на складе ${curCity}: ${res.updated}`);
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
      const id = Number(b.dataset.xfer);
      b.disabled = true;
      try {
        const res = await api("/admin/product-transfer", {
          method: "POST",
          body: JSON.stringify({ id, qty: 1 }),
        });
        if (res.source) {
          const idx = adm.products.findIndex((x) => x.id === res.source.id);
          if (idx >= 0) adm.products[idx] = res.source;
        }
        if (res.target) {
          const tidx = adm.products.findIndex((x) => x.id === res.target.id);
          if (tidx >= 0) adm.products[tidx] = res.target;
          else adm.products.push(res.target);
        }
        haptic("medium");
        showToast(`1 шт. перенесена: ${curCity} → ${otherCity}`);
        renderAdminProducts(box);
      } catch (e) {
        b.disabled = false;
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
      showToast(res.product?.in_stock ? `Показан на витрине (${curCity})` : `Скрыт с витрины (${curCity})`);
      renderAdminProducts(box);
    };
  });

  box.querySelectorAll("[data-pedit]").forEach((b) => {
    b.onclick = () => {
      const prod = adm.products.find((x) => x.id === Number(b.dataset.pedit));
      if (prod) openProductEditorModal(prod, box);
    };
  });

  box.querySelectorAll("[data-pdel]").forEach((b) => {
    b.onclick = async () => {
      const prod = adm.products.find((x) => x.id === Number(b.dataset.pdel));
      if (!prod) return;
      if (!confirm(`Удалить «${prod.name}» со склада ${curCity}? (Второй склад затронут не будет)`)) return;
      await api(`/admin/product?id=${prod.id}`, { method: "DELETE" });
      adm.products = adm.products.filter((x) => x.id !== prod.id);
      showToast(`Удалено со склада ${curCity}`);
      renderAdminProducts(box);
    };
  });
}

function openProductEditorModal(prod, parentBox) {
  const isEdit = Boolean(prod);
  const targetWh = prod?.warehouse || adm.prodWarehouse || "minsk";
  const cityLabel = targetWh === "borisov" ? "Борисов" : "Минск";
  const defCat = prod?.category_id || adm.prodCatFilter || adm.categories[0]?.id;
  const curSt = prod ? (prod.stock == null ? "" : prod.stock) : "1";

  openModal(
    isEdit ? `Редактировать · Склад ${cityLabel}` : `Новый товар · Склад ${cityLabel}`,
    `
    <div class="adm-wh-banner ${targetWh}" style="margin-bottom:10px">
      <span>${targetWh === "borisov" ? "📍 Склад Борисов" : "🏙 Склад Минск"}</span>
      <span>Изменения только для этого склада</span>
    </div>
    <label>Линейка (категория)</label>
    <select id="peCat">
      ${adm.categories.map((c) => `<option value="${c.id}" ${c.id === defCat ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
    </select>
    <label>Название / Вкус</label>
    <input id="peName" value="${esc(prod?.name || "")}" placeholder="Например: Дикая Малина с Черникой">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <div>
        <label>Цена (${esc(cfg.currency)})</label>
        <input id="pePrice" type="number" step="0.01" value="${prod ? (prod.price / 100).toFixed(2).replace(/\.00$/, "") : ""}" placeholder="20">
      </div>
      <div>
        <label>Остаток · ${cityLabel} (шт.)</label>
        <input id="peStock" type="number" min="0" value="${esc(curSt)}" placeholder="5">
      </div>
    </div>
    <label>Описание (необязательно)</label>
    <textarea id="peDesc" rows="2">${esc(prod?.description || "")}</textarea>
    <label>Фото товара (загрузить или вставить URL)</label>
    <input id="pePhotoUrl" value="${esc(prod?.photo || prod?.photo_url || "")}" placeholder="https://...">
    <input id="pePhotoFile" type="file" accept="image/*" style="margin-top:6px">
    <div id="peStatus" style="font-size:12.5px;color:var(--accent);margin-top:4px"></div>
    <div style="display:flex;gap:8px;margin-top:14px">
      <button id="peSave" class="primary" style="flex:2" type="button">💾 Сохранить (${cityLabel})</button>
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
        const stRaw = m.querySelector("#peStock").value.trim();
        if (!name || !(priceNum > 0)) return showToast("Укажите название и цену");

        const payload = {
          id: prod?.id,
          warehouse: targetWh,
          category_id: Number(m.querySelector("#peCat").value),
          name,
          price: Math.round(priceNum * 100),
          stock: stRaw === "" ? null : Math.max(0, Math.floor(Number(stRaw || 0))),
          description: m.querySelector("#peDesc").value.trim(),
          photo_url: urlInp.value.trim() || null,
        };

        await api("/admin/product", { method: isEdit ? "PUT" : "POST", body: JSON.stringify(payload) });
        const boot = await api("/admin/bootstrap");
        adm.products = boot.products;
        closeModal();
        showToast(isEdit ? `Сохранено на складе ${cityLabel} ✨` : `Добавлено на склад ${cityLabel} ✨`);
        renderAdminProducts(parentBox);
      };

      const delBtn = m.querySelector("#peDelete");
      if (delBtn) {
        delBtn.onclick = async () => {
          if (!confirm(`Удалить «${prod.name}» со склада ${cityLabel}?`)) return;
          await api(`/admin/product?id=${prod.id}`, { method: "DELETE" });
          adm.products = adm.products.filter((x) => x.id !== prod.id);
          closeModal();
          showToast(`Удалено со склада ${cityLabel}`);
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
      <p style="margin:0 0 8px;font-size:12px;color:var(--ink-soft)">Назовите категорию «Картриджи» или «Расходники», чтобы она автоматически попадала во вкладку «Расходники», остальные — во вкладку «Жидкость».</p>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <input id="newCatInp" placeholder="Название новой линейки…">
        <button id="addCatBtn" class="primary" style="width:auto;white-space:nowrap" type="button">➕ Создать</button>
      </div>
      ${
        !adm.categories.length
          ? `<div style="color:var(--ink-soft);text-align:center;padding:12px">Категорий пока нет</div>`
          : adm.categories
              .map((c) => {
                const mCnt = adm.products.filter((p) => p.category_id === c.id && (p.warehouse || "minsk") === "minsk").length;
                const bCnt = adm.products.filter((p) => p.category_id === c.id && p.warehouse === "borisov").length;
                const tag = isConsumableCategoryName(c.name) ? "🔌 Расходники" : "💧 Жидкость";
                return `
                <div class="row">
                  <div>
                    <div class="name" style="font-weight:800">${esc(c.name)}</div>
                    <div class="desc">🏙 Минск: ${mCnt} поз. · 📍 Борисов: ${bCnt} поз. · ${tag}</div>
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
      <h3>📄 Импорт каталога из CSV (отдельно на выбранный склад)</h3>
      <input id="csvFileInp" type="file" accept=".csv,text/csv">
      <label>На какой склад загрузить товары</label>
      <select id="csvWhSelect">
        <option value="minsk">🏙 Склад Минск</option>
        <option value="borisov">📍 Склад Борисов</option>
      </select>
      <label style="display:flex;align-items:center;gap:8px;margin-top:10px;color:var(--ink)">
        <input id="csvReplaceAll" type="checkbox" style="width:18px;height:18px">
        Очистить текущие товары только на выбранном складе перед импортом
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
      </div>

      <div class="panel">
        <h2><span>📜 Логи и управление выручкой</span></h2>
        <div style="font-size:12px;color:var(--ink-soft)">
          Точка отсчёта выручки: <b>${st.revenue_reset_at > 0 ? fmtDate(st.revenue_reset_at) : "с самого начала"}</b><br>
          Событий в журнале: <b>${st.logs_count || 0}</b>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
          <button id="expLogsTgBtn" class="primary" type="button">📊 Выгрузить таблицу (.xlsx) и логи в Telegram</button>
          <div style="display:flex;gap:8px">
            <button id="resetRevBtn" class="secondary" style="flex:1;font-size:12.5px" type="button">🔄 Сбросить выручку</button>
            <button id="clearLogsBtn" class="secondary" style="flex:1;font-size:12.5px" type="button">🗑 Очистить логи</button>
          </div>
          <button id="clearHistBtn" class="danger-btn" style="width:100%;font-size:12.5px" type="button">⚠️ Удалить завершённые/отменённые заказы</button>
        </div>
        ${
          (st.recent_logs || []).length
            ? `<div class="log-list">${st.recent_logs
                .map((l) => `<div class="log-line ${esc(l.level)}"><b>${fmtDate(l.created_at)}</b> · ${esc(l.message)}</div>`)
                .join("")}</div>`
            : `<div style="margin-top:8px;font-size:12px;color:var(--ink-soft)">Журнал событий пуст.</div>`
        }
      </div>`;

    $("#expLogsTgBtn").onclick = async () => {
      try {
        showToast("Отправляю .xlsx и логи в Telegram…");
        const [rx, r] = await Promise.allSettled([
          IS_DEMO ? api("/admin/export-xlsx-tg", { method: "POST", body: "{}" }) : sendFullXlsxToTg(),
          api("/admin/export-logs", { method: "POST", body: "{}" }),
        ]);
        const okLogs = r.status === "fulfilled";
        if (okLogs) {
          showToast(`Отправлено в TG: .xlsx + логи (${r.value.orders_count} зак., ${r.value.logs_count} логов) 📊`);
        } else if (rx.status === "fulfilled") {
          showToast("Таблица (.xlsx) отправлена в Telegram 📊");
        } else {
          throw r.reason || new Error("Ошибка отправки");
        }
      } catch (e) {
        showToast(e.message);
      }
    };
    $("#resetRevBtn").onclick = async () => {
      if (!confirm("Перед сбросом бот отправит вам резервную копию CSV/логов в Telegram. Обнулить выручку и статистику с этого момента?")) return;
      try {
        await api("/admin/reset-stats", { method: "POST", body: JSON.stringify({ mode: "revenue" }) });
        showToast("Выручка сброшена (бэкап отправлен в TG) 🔄");
        renderAdminStats(box);
      } catch (e) {
        showToast(e.message);
      }
    };
    $("#clearLogsBtn").onclick = async () => {
      if (!confirm("Очистить журнал событий (заказы останутся нетронутыми)?")) return;
      try {
        await api("/admin/reset-stats", { method: "POST", body: JSON.stringify({ mode: "logs" }) });
        showToast("Логи очищены 🗑");
        renderAdminStats(box);
      } catch (e) {
        showToast(e.message);
      }
    };
    $("#clearHistBtn").onclick = async () => {
      if (!confirm("Удалить ВСЕ выполненные и отменённые заказы (активные останутся)? Перед удалением придёт бэкап в TG.")) return;
      try {
        await api("/admin/reset-stats", { method: "POST", body: JSON.stringify({ mode: "history" }) });
        showToast("История очищена, бэкап отправлен в TG ✨");
        renderAdminStats(box);
      } catch (e) {
        showToast(e.message);
      }
    };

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
      <h2><span>⚙️ Основные настройки</span></h2>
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
      <label>🚚 Доставка по складам</label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px">
        <button id="toggleDelMinsk" class="${cfg.delivery_enabled_minsk ? "ok-btn" : "danger-btn"}" style="padding:10px;font-size:12.5px" type="button">Минск: ${cfg.delivery_enabled_minsk ? "ВКЛ" : "ВЫКЛ"}</button>
        <button id="toggleDelBorisov" class="${cfg.delivery_enabled_borisov ? "ok-btn" : "danger-btn"}" style="padding:10px;font-size:12.5px" type="button">Борисов: ${cfg.delivery_enabled_borisov ? "ВКЛ" : "ВЫКЛ"}</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div><label>Доставка (${esc(cfg.currency)})</label><input id="stDelFee" type="number" step="0.01" value="${(cfg.delivery_fee / 100).toFixed(2).replace(/\.00$/, "")}"></div>
        <div><label>Бесплатно от (${esc(cfg.currency)})</label><input id="stFreeFrom" type="number" step="0.01" value="${(cfg.free_delivery_from / 100).toFixed(2).replace(/\.00$/, "")}"></div>
      </div>

      <h3 style="margin-top:16px">💎 Оплата USDT (сеть TON) и автокурс BYN/USD</h3>
      <p style="margin:2px 0 6px;font-size:12px;color:var(--ink-soft)">Откройте <b>@wallet</b> в Telegram → Пополнить → TON / USDT (TON) и вставьте ваш TON-адрес (<code>UQ…</code> или <code>EQ…</code>).</p>
      <label>Ваш TON-адрес из Telegram @wallet</label>
      <input id="stUsdtWallet" value="${esc(cfg.usdt_ton_wallet || "")}" placeholder="UQ...">
      <label>Курс ${esc(cfg.currency)} за 1 USD / USDT (${cfg.usd_byn_rate_source === "nbrb_auto" ? "НБРБ авто" : "вручную"}${cfg.usd_byn_rate_updated_at ? ` · обн. ${esc(String(cfg.usd_byn_rate_updated_at).slice(0, 16).replace("T", " "))}` : ""})</label>
      <div style="display:flex;gap:8px;align-items:center">
        <input id="stUsdtRate" type="number" step="0.0001" value="${cfg.usdt_byn_rate || 3.0152}" placeholder="3.0152" style="flex:1">
        <button id="refreshRateBtn" class="secondary" style="flex:none;padding:10px 12px;font-size:12.5px" type="button">🔄 НБРБ</button>
      </div>
      <div style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;font-size:12.5px">
        <span>Автообновление каждый день в 00:00 МСК:</span>
        <button id="toggleAutoRate" class="${cfg.usd_byn_auto_enabled ? "ok-btn" : "secondary"}" style="padding:6px 12px;font-size:12px" type="button">${cfg.usd_byn_auto_enabled ? "ВКЛ" : "ВЫКЛ"}</button>
      </div>

      <h3 style="margin-top:16px">🎤 Озвучка «Спасибо за заказик!» (5 невест)</h3>
      <p style="margin:2px 0 6px;font-size:12px;color:var(--ink-soft)">Загрузите свой файл озвучки (.wav / .mp3 / .ogg / .m4a) для каждой невесты или прослушайте текущую.</p>
      <div id="voicesBox">
        ${Object.entries(BRIDES).map(([k, b]) => `
          <div class="voice-row">
            <span style="font-size:18px">${b.icon}</span>
            <b style="flex:1;font-size:13px">${esc(b.name_ru)}</b>
            <button class="secondary" data-vplay="${k}" style="padding:6px 9px;font-size:12px" type="button">▶️</button>
            <label style="margin:0;padding:6px 10px;border-radius:10px;background:var(--accent-soft);color:var(--accent);font-size:12px;font-weight:800;cursor:pointer">
              📤<input type="file" accept="audio/*" data-vup="${k}" style="display:none">
            </label>
          </div>`).join("")}
      </div>

      <h3 style="margin-top:16px">🔔 Отдельный бот для уведомлений о заказах</h3>
      <p style="margin:2px 0 6px;font-size:12px;color:var(--ink-soft)">
        Статус: ${
          adm.hasNotifyBot
            ? `<b style="color:var(--ok)">🟢 Подключён ${cfg.notify_bot_username ? "@" + esc(cfg.notify_bot_username) : "отдельный бот"}</b>`
            : `<b>⚪ Пока приходят в основной бот @NakanoCloudbot</b>`
        }<br>
        Чтобы не засорять личку с основным ботом: создайте нового бота в <b>@BotFather</b> (<code>/newbot</code>), нажмите в нём <code>/start</code> с обоих админ-аккаунтов и вставьте его токен ниже:
      </p>
      <input id="stNotifyToken" type="password" autocomplete="off" placeholder="${adm.hasNotifyBot ? "Токен сохранён (введите новый для замены)" : "123456789:AAH..."}">
      ${
        adm.hasNotifyBot
          ? `<div style="display:flex;gap:8px;margin-top:8px">
              <button id="testNotifyBotBtn" class="secondary" style="flex:1" type="button">🔔 Тест уведомления</button>
              <button id="clearNotifyBotBtn" class="danger-btn" type="button">Отключить</button>
            </div>`
          : ""
      }

      <button id="saveSettingsBtn" class="primary" style="margin-top:14px" type="button">💾 Сохранить все настройки</button>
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

  $("#toggleDelMinsk").onclick = async () => {
    const next = !cfg.delivery_enabled_minsk;
    const res = await api("/admin/settings", { method: "POST", body: JSON.stringify({ delivery_enabled_minsk: String(next) }) });
    cfg = res.settings;
    showToast(`Доставка Минск: ${next ? "ВКЛ" : "ВЫКЛ"}`);
    renderAdminSettings(box);
  };
  $("#toggleDelBorisov").onclick = async () => {
    const next = !cfg.delivery_enabled_borisov;
    const res = await api("/admin/settings", { method: "POST", body: JSON.stringify({ delivery_enabled_borisov: String(next) }) });
    cfg = res.settings;
    showToast(`Доставка Борисов: ${next ? "ВКЛ" : "ВЫКЛ"}`);
    renderAdminSettings(box);
  };
  $("#toggleAutoRate").onclick = async () => {
    const next = !cfg.usd_byn_auto_enabled;
    const res = await api("/admin/settings", { method: "POST", body: JSON.stringify({ usd_byn_auto_enabled: String(next) }) });
    cfg = res.settings;
    showToast(`Автообновление курса НБРБ: ${next ? "ВКЛ" : "ВЫКЛ"}`);
    renderAdminSettings(box);
  };
  $("#refreshRateBtn").onclick = async () => {
    try {
      const r = await api("/admin/refresh-rate", { method: "POST", body: "{}" });
      cfg = r.settings;
      showToast(`Курс обновлён: ${r.rate} BYN / USD`);
      renderAdminSettings(box);
    } catch (e) {
      showToast(e.message);
    }
  };
  box.querySelectorAll("[data-vplay]").forEach((b) => {
    b.onclick = () => {
      const old = soundEnabled;
      soundEnabled = true;
      playBrideThanksVoice(b.dataset.vplay);
      soundEnabled = old;
    };
  });
  box.querySelectorAll("[data-vup]").forEach((inp) => {
    inp.onchange = async () => {
      const file = inp.files?.[0];
      const brideKey = inp.dataset.vup;
      if (!file) return;
      showToast(`Загружаю озвучку (${BRIDES[brideKey].name_ru})…`);
      try {
        const b64 = await new Promise((res, rej) => {
          const fr = new FileReader();
          fr.onload = () => res(fr.result);
          fr.onerror = () => rej(new Error("Ошибка чтения аудиофайла"));
          fr.readAsDataURL(file);
        });
        const ext = (file.name.split(".").pop() || "wav").toLowerCase().replace(/[^a-z0-9]/g, "");
        const up = await api("/admin/upload-photo", {
          method: "POST",
          body: JSON.stringify({
            data_base64: b64,
            content_type: file.type || "audio/wav",
            custom_path: `voices/${brideKey}.${ext}`,
          }),
        });
        const nextVoices = { ...(cfg.bride_voice_urls || {}), [brideKey]: `${up.url}?t=${Date.now()}` };
        const res = await api("/admin/settings", { method: "POST", body: JSON.stringify({ bride_voice_urls: nextVoices }) });
        cfg = res.settings;
        voiceBufferCache.delete(brideKey);
        showToast(`Озвучка ${BRIDES[brideKey].name_ru} обновлена 🎤`);
      } catch (e) {
        showToast(e.message);
      }
    };
  });

  $("#saveSettingsBtn").onclick = async () => {
    const notifyVal = $("#stNotifyToken").value.trim();
    const newRate = Math.max(0.01, Number($("#stUsdtRate").value.replace(",", ".")) || cfg.usdt_byn_rate || 3.0152);
    const payload = {
      shop_name: $("#stShopName").value.trim(),
      currency: $("#stCurrency").value.trim() || "BYN",
      min_age: String(Math.max(18, Number($("#stMinAge").value || 21))),
      pickup_address_minsk: $("#stPickupMinsk").value.trim(),
      pickup_address_borisov: $("#stPickupBorisov").value.trim(),
      delivery_fee: String(Math.max(0, Math.round(Number($("#stDelFee").value.replace(",", ".")) * 100))),
      free_delivery_from: String(Math.max(0, Math.round(Number($("#stFreeFrom").value.replace(",", ".")) * 100))),
      usdt_ton_wallet: $("#stUsdtWallet").value.trim(),
    };
    if (Math.abs(newRate - Number(cfg.usdt_byn_rate || 0)) > 0.00001) {
      payload.usdt_byn_rate = String(newRate);
    }
    if (notifyVal) payload.notify_bot_token = notifyVal;

    try {
      const res = await api("/admin/settings", { method: "POST", body: JSON.stringify(payload) });
      cfg = res.settings;
      if (res.has_notify_bot !== undefined) adm.hasNotifyBot = Boolean(res.has_notify_bot);
      updateHeaderUI();
      showToast("Настройки сохранены ✨");
      renderAdminSettings(box);
    } catch (e) {
      showToast(e.message);
    }
  };

  const testBtn = $("#testNotifyBotBtn");
  if (testBtn) {
    testBtn.onclick = async () => {
      try {
        await api("/admin/test-notify", { method: "POST", body: "{}" });
        showToast("Тестовое сообщение отправлено! 🔔");
      } catch (e) {
        showToast(e.message);
      }
    };
  }

  const clearBtn = $("#clearNotifyBotBtn");
  if (clearBtn) {
    clearBtn.onclick = async () => {
      if (!confirm("Вернуть отправку уведомлений в основной бот @NakanoCloudbot?")) return;
      try {
        const res = await api("/admin/settings", { method: "POST", body: JSON.stringify({ notify_bot_token: "CLEAR" }) });
        cfg = res.settings;
        adm.hasNotifyBot = false;
        showToast("Отдельный бот отключён");
        renderAdminSettings(box);
      } catch (e) {
        showToast(e.message);
      }
    };
  }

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

// ---------------- Global Controls ----------------
settingsBtn.onclick = () => {
  haptic();
  playSfx("tap");
  if (currentView === "settings") backToCatalog();
  else openSettingsView("style");
};

topCartBtn.onclick = () => {
  haptic();
  playSfx("tap");
  if (currentView === "cart") backToCatalog();
  else renderCart();
};

cartBtn.onclick = () => {
  haptic();
  playSfx("tap");
  renderCart();
};

if (bonusToolBtn) {
  bonusToolBtn.onclick = () => {
    haptic();
    playSfx("tap");
    openSettingsView("bonus");
  };
}

if (favFilterBtn) {
  favFilterBtn.onclick = () => {
    if (!onlyFavs && !favs.size) {
      showToast(T("no_favs"));
      return;
    }
    onlyFavs = !onlyFavs;
    haptic();
    playSfx("tap");
    updateFavToolBtn();
    renderCatalogGrid();
  };
}

luckyBtn.onclick = (e) => {
  let pool = prods.filter((p) => isAvailInWh(p));
  if (mainTab === "liquid") {
    pool = pool.filter((p) => !isConsumableProduct(p));
    if (activeLiquidCat > 0) pool = pool.filter((p) => p.category_id === activeLiquidCat);
  } else if (mainTab === "consumables") {
    pool = pool.filter((p) => isConsumableProduct(p));
  }
  if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const br = BRIDES[activeBride] || BRIDES.nino;
  haptic("medium");
  spawnTapFX(e.clientX, e.clientY);
  openProductModal(pick.id, br.pick_ru);
};

sortBtn.onclick = () => {
  sortMode = (sortMode + 1) % 4;
  sortBtn.classList.toggle("active", sortMode !== 0);
  const labels = ["sort_default", "sort_cheap", "sort_expensive", "sort_stock"];
  haptic();
  playSfx("tap");
  showToast(T(labels[sortMode]));
  renderCatalogGrid();
};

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
    cfg = { ...cfg, ...(await api("/config")) };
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
    myProfile = {
      referral_code: me.referral_code || "",
      referred_by: me.referred_by || null,
      bonus_points_cents: Number(me.bonus_points_cents || 0),
      bonus_points_rub_max: Number(me.bonus_points_rub_max || 0),
      invited_count: Number(me.invited_count || 0),
      bot_username: me.bot_username || "",
    };

    // Sync warehouse if chosen via Bot (/start -> wh:minsk|borisov) or URL ?wh=
    if (URL_WH === "minsk" || URL_WH === "borisov") {
      activeWarehouse = URL_WH;
      localStorage.setItem("nakano_wh", activeWarehouse);
      localStorage.setItem("nakano_wh_chosen", "1");
      cart = loadCartForWarehouse(activeWarehouse);
      api("/warehouse", { method: "POST", body: JSON.stringify({ warehouse: activeWarehouse }) }).catch(() => {});
    } else if (me.warehouse === "minsk" || me.warehouse === "borisov") {
      activeWarehouse = me.warehouse;
      localStorage.setItem("nakano_wh", activeWarehouse);
      localStorage.setItem("nakano_wh_chosen", "1");
      cart = loadCartForWarehouse(activeWarehouse);
    }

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
    } else if (!localStorage.getItem("nakano_wh_chosen")) {
      // Ask customer which warehouse they order from if not selected yet
      renderWarehousePrompt();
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
