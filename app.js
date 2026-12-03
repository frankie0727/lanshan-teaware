let PRODUCTS = [
  {
    id: 'p1',
    name: '懷汝天青開片蓋碗',
    subtitle: '景德鎮手拉坯・宋式汝窯釉',
    category: '蓋碗',
    material: '懷汝天青',
    craft: '半手工拉坯',
    artisan: '蘇晴工作室',
    ml: 145,
    price: 1680,
    status: 'in_stock',
    scenarios: ['beginner', 'solo', 'gift'],
    img: './images/p1.jpg',
    img2: './images/tea_01.jpg',
    teaPairing: '高山烏龍、文山包種、白茶',
    brewSpecs: { dose: '5g', temp: '92°C', time: '首泡 45 秒' },
    teaCard: '蓋碗口徑微撇不燙手，釉面細密開片隨茶湯浸潤呈現金絲質感。',
    desc: '以宋代天青色為藍本，碗壁厚度適中、重心穩當。瓷質不吸茶香，最能真實反映清香型烏龍與白茶的高揚花果氣。'
  },
  {
    id: 'p2',
    name: '小品圓潤朱泥水平壺',
    subtitle: '宜興黃龍山原礦・全手工拍打',
    category: '茶壺',
    material: '宜興朱泥',
    craft: '全手工',
    artisan: '許仲明',
    ml: 120,
    price: 4200,
    status: 'in_stock',
    scenarios: ['gongfu', 'solo'],
    img: './images/p2.jpg',
    img2: './images/tea_02.jpg',
    teaPairing: '鐵觀音、凍頂烏龍、鳳凰單叢',
    brewSpecs: { dose: '6g', temp: '95°C', time: '7 秒斷水' },
    teaCard: '高收縮率朱泥結晶度高，聚熱逼香效果極佳，適合快沖節奏。',
    desc: '120ml 精巧容量專為 1–2 人工夫茶席設計。壺嘴與壺把平衡順手，出貨前均完成實際試水，確保出水圓潤不流口水。'
  },
  {
    id: 'p3',
    name: '山霧老岩泥側把壺',
    subtitle: '台灣天然岩礦・三次燒（焱）',
    category: '茶壺',
    material: '老岩泥',
    craft: '全手工孤品',
    artisan: '林知遠',
    ml: 130,
    price: 3850,
    status: 'inquiry',
    scenarios: ['gongfu', 'gift'],
    img: './images/p3.jpg',
    img2: './images/tea_03.jpg',
    teaPairing: '熟普洱、陳年老茶、炭焙烏龍',
    brewSpecs: { dose: '7g', temp: '98°C', time: '首泡 50 秒' },
    teaCard: '富含天然岩礦氣孔，能柔化水質、吸附雜味，使茶湯轉為醇厚甘甜。',
    desc: '《望氣》冬季聯展孤品。經三次還原燒成，表面呈現如山岩般深邃斑點肌理；側把重心符合人體工學，久握不痠。'
  },
  {
    id: 'p4',
    name: '直紋高硼矽公道杯組（附二白瓷杯）',
    subtitle: '手工吹製耐熱玻璃・薄胎甜白瓷',
    category: '杯皿',
    material: '玻璃白瓷',
    craft: '口吹手工',
    artisan: '嵐山選品',
    ml: 220,
    price: 1280,
    status: 'in_stock',
    scenarios: ['beginner', 'gift'],
    img: './images/p4.jpg',
    img2: './images/tea_04.jpg',
    teaPairing: '全茶類適用・觀湯色首選',
    brewSpecs: { dose: '公道 220ml', temp: '耐熱 150°C', time: '雙杯 50ml×2' },
    teaCard: '鷹嘴設計斷水乾脆，直紋光影能清晰欣賞琥珀與金黃茶湯。',
    desc: '分茶均勻、避免茶葉久浸苦澀的茶席核心配件。搭配兩只景德鎮薄胎白瓷杯，唇感貼合溫潤，聚香效果優異。'
  },
  {
    id: 'p5',
    name: '烏金石乾泡茶盤・竹則組',
    subtitle: '啞光天然板岩・手工孟宗竹茶則',
    category: '茶盤',
    material: '烏金石竹',
    craft: '天然石材研磨',
    artisan: '嵐山選品',
    ml: 0,
    price: 1560,
    status: 'in_stock',
    scenarios: ['beginner', 'solo', 'gift'],
    img: './images/p5.jpg',
    img2: './images/tea_05.jpg',
    teaPairing: '適用各式 100–200ml 茶壺與蓋碗',
    brewSpecs: { dose: '28×16cm', temp: '免接排水', time: '附壺承＋茶則' },
    teaCard: '免接排水管，一條茶巾即可完成簡潔乾泡茶席。',
    desc: '摒棄傳統厚重木雕茶盤，以輕薄俐落的天然啞光板岩取代，無論放在客廳矮几或書房工作桌，都能瞬間營造靜謐茶氣場。'
  },
  {
    id: 'p6',
    name: '冬季圍爐・入門完整四件套',
    subtitle: '天青蓋碗＋玻璃公道杯＋雙白瓷杯＋乾泡盤',
    category: '蓋碗',
    material: '懷汝天青',
    craft: '精選成套禮盒',
    artisan: '嵐山器室企劃',
    ml: 145,
    price: 3680,
    status: 'in_stock',
    scenarios: ['beginner', 'gift'],
    img: './images/p6.jpg',
    img2: './images/tea_06.jpg',
    teaPairing: '全茶類通用・送禮與自用首選',
    brewSpecs: { dose: '4件完整組', temp: '90–95°C', time: '附贈茶卡手冊' },
    teaCard: '附贈冬季〈茶卡手冊〉與防撞松木禮盒，開箱即可擺出完整中式工夫茶席。',
    desc: '為想開始泡茶卻不知如何搭配的你所設計。成套選購較單買省下 NT$ 840，並附有詳細水溫與秒數入門指南。'
  }
];

const GUIDE_DATA = {
  celadon: {
    tag: '高溫還原釉 · 瓷質細密',
    title: '懷汝天青瓷｜忠實呈現高香茶種的清雅本味',
    summary: '瓷器氣孔極少、不吸收茶香，能讓每一泡的蘭花香、蜜桃香毫無保留地釋放。釉面微開片會隨使用時間養出溫潤金絲紋理。',
    specs: [
      { label: '適配茶類', val: '清香烏龍、包種、白茶、綠茶' },
      { label: '導熱與散熱', val: '升溫快、散熱適中，不易悶熟嫩芽' },
      { label: '建議容量', val: '130–160ml（日常 1–3 人共飲）' },
      { label: '保養要訣', val: '每次使用後以清水沖淨晾乾，避免使用洗碗精' }
    ],
    filterCat: '蓋碗',
    img: './images/p1.jpg',
    imgCompare: './images/tea_01.jpg'
  },
  zhuni: {
    tag: '高密度原礦 · 收縮比高',
    title: '宜興原礦朱泥｜高頻逼香，專攻高山與單叢韻味',
    summary: '朱泥結晶度高、叩之聲脆，聚熱與逼香能力在紫砂泥料中名列前茅。小容量搭配高溫快沖，能把茶湯的甜度與穿透力推到極致。',
    specs: [
      { label: '適配茶類', val: '凍頂烏龍、鐵觀音、鳳凰單叢、岩茶' },
      { label: '導熱與散熱', val: '聚熱極強，適合 95°C 以上高溫沖泡' },
      { label: '建議容量', val: '100–140ml（工夫茶短沖節奏）' },
      { label: '保養要訣', val: '建議一壺專泡一類茶，溫壺後再注入沸水避免驚裂' }
    ],
    filterCat: '茶壺',
    img: './images/p2.jpg',
    imgCompare: './images/tea_02.jpg'
  },
  rock: {
    tag: '台灣天然岩礦 · 多重氣孔',
    title: '台灣老岩泥｜以礦物微孔柔化水質，老茶良伴',
    summary: '採台灣天然岩礦與陶土調配，經多次高溫燒製形成雙重氣孔結構，能吸附茶湯雜味與燥感，讓陳年老茶與重焙火茶喝起來更加滑順回甘。',
    specs: [
      { label: '適配茶類', val: '熟普洱、老白茶、炭焙烏龍、紅烏龍' },
      { label: '導熱與散熱', val: '保溫性極佳，適合悶泡與厚實茶韻' },
      { label: '建議容量', val: '120–160ml' },
      { label: '保養要訣', val: '首次開壺以沸水煮 5 分鐘即可，日常清水洗淨陰乾' }
    ],
    filterCat: '茶壺',
    img: './images/p3.jpg',
    imgCompare: './images/tea_03.jpg'
  },
  glass: {
    tag: '零氣孔 · 視覺與分茶核心',
    title: '高硼矽與白瓷｜觀湯色、均濃淡的茶席基礎',
    summary: '高硼矽耐熱玻璃能承受瞬間溫差，方便觀察茶葉舒展與湯色深淺；薄胎甜白瓷口緣細膩，能讓茶湯滑過舌尖時更顯清甜。',
    specs: [
      { label: '適配茶類', val: '所有茶類通用，特別適合綠茶與紅茶' },
      { label: '導熱與散熱', val: '散熱快，幫助降溫適口並防止茶湯過萃' },
      { label: '建議容量', val: '公道杯 200–250ml / 品茗杯 45–60ml' },
      { label: '保養要訣', val: '若久用產生茶漬，以少量小蘇打溫水浸泡即潔白如新' }
    ],
    filterCat: '杯皿',
    img: './images/p4.jpg',
    imgCompare: './images/tea_04.jpg'
  }
};

const SCENARIO_META = {
  beginner: { title: '01 輕鬆入門', desc: '不吸味且好控制的瓷器、玻璃與乾泡組合。' },
  gongfu: { title: '02 工夫茶席', desc: '原礦朱泥與老岩泥小壺，追求茶湯厚度與喉韻。' },
  solo: { title: '03 獨樂書桌', desc: '120–145ml 精巧容量搭配輕巧乾泡盤。' },
  gift: { title: '04 節氣贈禮', desc: '成套禮盒與高質感單品，附贈冬至茶卡。' }
};

const state = {
  category: 'all',
  scenario: null,
  wishlistOnly: false,
  search: '',
  sort: 'featured',
  wishlist: new Set(),
  cart: [],
  modalQty: 1,
  lastOpener: null
};

try {
  const savedCart = localStorage.getItem('lanshan_atelier_cart');
  if (savedCart) state.cart = JSON.parse(savedCart);
  const savedWish = localStorage.getItem('lanshan_atelier_wishlist');
  if (savedWish) state.wishlist = new Set(JSON.parse(savedWish));
} catch (e) {}

function saveCart() {
  try { localStorage.setItem('lanshan_atelier_cart', JSON.stringify(state.cart)); } catch (e) {}
}

function saveWishlist() {
  try { localStorage.setItem('lanshan_atelier_wishlist', JSON.stringify(Array.from(state.wishlist))); } catch (e) {}
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function formatCurrency(n) {
  return 'NT$ ' + Number(n || 0).toLocaleString('zh-TW');
}

function observeScrollAnimations() {
  const els = document.querySelectorAll('.reveal-fade, .reveal-curtain');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const revealAboveOrInView = () => {
    const threshold = window.innerHeight * 0.96;
    els.forEach(el => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= threshold) {
        el.classList.add('is-visible');
      }
    });
  };
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    els.forEach(el => {
      if (el.dataset.stBound) return;
      el.dataset.stBound = '1';
      ScrollTrigger.create({
        trigger: el,
        start: 'top 95%',
        once: true,
        onEnter: () => el.classList.add('is-visible'),
        onEnterBack: () => el.classList.add('is-visible')
      });
    });
    document.querySelectorAll('[data-parallax]').forEach(img => {
      if (img.dataset.parallaxBound) return;
      img.dataset.parallaxBound = '1';
      gsap.fromTo(img, { yPercent: -5 }, {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement || img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });
    revealAboveOrInView();
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  els.forEach(el => io.observe(el));
  revealAboveOrInView();
}

function getFilteredProducts() {
  let list = PRODUCTS.filter(p => {
    if (state.category !== 'all' && p.category !== state.category) return false;
    if (state.scenario && (!Array.isArray(p.scenarios) || !p.scenarios.includes(state.scenario))) return false;
    if (state.wishlistOnly && !state.wishlist.has(p.id)) return false;
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      const hay = `${p.name} ${p.subtitle} ${p.category} ${p.material} ${p.artisan} ${p.ml}ml ${p.teaPairing}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (state.sort === 'ml-asc') list.sort((a, b) => (a.ml || 999) - (b.ml || 999));
  return list;
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const empty = document.getElementById('emptyShopState');
  const countLabel = document.getElementById('resultCountLabel');
  const list = getFilteredProducts();

  if (countLabel) countLabel.textContent = `共 ${list.length} 件`;

  if (list.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');

  grid.innerHTML = list.map(p => {
    const isWished = state.wishlist.has(p.id);
    const mlBadge = p.ml > 0 ? `${p.ml}ml` : '28×16cm';
    const isInquiry = p.status === 'inquiry';
    const wishBtnVisibility = isWished ? 'opacity-100' : 'opacity-85 hover:opacity-100 focus:opacity-100';
    return `
      <article class="group">
        <div class="reveal-curtain relative aspect-square bg-plasterDeep overflow-hidden">
          <button type="button" onclick="openProductModal('${p.id}')" class="w-full h-full block cursor-pointer text-left" aria-label="鑑賞 ${p.name}">
            <img src="${p.img}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-1000" />
            ${p.img2 ? `<img src="${p.img2}" alt="${p.name} 茶湯情境" loading="lazy" class="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700" />` : ''}
          </button>
          <button type="button" onclick="toggleWishlist('${p.id}')" aria-label="收藏 ${p.name}" aria-pressed="${isWished}" class="absolute top-3 right-3 w-11 h-11 bg-plaster/90 backdrop-blur-sm flex items-center justify-center ${wishBtnVisibility} transition-opacity duration-300 cursor-pointer">
            <svg class="w-4 h-4 ${isWished ? 'text-clay fill-current' : 'text-ink'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 20.5s-7.5-4.8-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10.2-7.5 10.2z"/>
            </svg>
          </button>
        </div>

        <div class="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-hairline pb-4">
          <div>
            <div class="text-xs tracking-[0.14em] text-stoneLight tabular-nums">${p.material}・${mlBadge}・${p.artisan}</div>
            <h3 class="font-editorial text-xl font-normal text-ink mt-1">
              <button type="button" onclick="openProductModal('${p.id}')" class="text-left hover:text-celadon transition-colors cursor-pointer">${p.name}</button>
            </h3>
          </div>

          <div class="flex items-center gap-6 shrink-0">
            <span class="font-cormorant text-lg text-ink tabular-nums">${formatCurrency(p.price)}</span>
            ${isInquiry
              ? `<button type="button" onclick="openInquiryModal('${p.name}（${mlBadge}）')" class="arch-link text-xs tracking-[0.14em] text-clay cursor-pointer py-1">預約賞器</button>`
              : `<button type="button" onclick="addToCart('${p.id}')" class="arch-link text-xs tracking-[0.14em] text-ink hover:text-celadon cursor-pointer py-1">收入茶袋</button>`
            }
          </div>
        </div>
      </article>
    `;
  }).join('');

  observeScrollAnimations();
}

function updateFilterUI() {
  document.querySelectorAll('.cat-pill').forEach(btn => {
    const active = btn.dataset.cat === state.category;
    btn.setAttribute('aria-pressed', String(active));
    btn.className = `cat-pill py-2 transition-colors cursor-pointer min-h-[44px] border-b ${active ? 'border-ink text-ink font-medium' : 'border-transparent text-stoneLight hover:text-ink'}`;
  });
  document.querySelectorAll('.float-cat-btn').forEach(btn => {
    const active = btn.dataset.floatCat === state.category;
    btn.setAttribute('aria-pressed', String(active));
    btn.className = `float-cat-btn px-3 py-2 cursor-pointer transition-colors ${active ? 'bg-ink text-plaster' : 'text-stone hover:text-ink'}`;
  });
  document.querySelectorAll('.scenario-btn').forEach(btn => {
    const active = btn.dataset.scenario === state.scenario;
    btn.setAttribute('aria-pressed', String(active));
    btn.className = `scenario-btn transition-colors cursor-pointer py-2 min-h-[44px] border-b ${active ? 'border-celadon text-ink font-medium' : 'border-transparent text-stone hover:text-ink'}`;
  });

  const wishBtn = document.getElementById('wishlistFilterBtn');
  if (wishBtn) {
    wishBtn.setAttribute('aria-pressed', String(state.wishlistOnly));
    wishBtn.classList.toggle('border-celadon', state.wishlistOnly);
    wishBtn.classList.toggle('border-transparent', !state.wishlistOnly);
  }

  const banner = document.getElementById('activeScenarioBanner');
  if (banner) {
    if (state.scenario && SCENARIO_META[state.scenario]) {
      document.getElementById('activeScenarioTitle').textContent = SCENARIO_META[state.scenario].title;
      document.getElementById('activeScenarioDesc').textContent = SCENARIO_META[state.scenario].desc;
      banner.classList.remove('hidden');
    } else if (state.wishlistOnly) {
      document.getElementById('activeScenarioTitle').textContent = '收藏器物';
      document.getElementById('activeScenarioDesc').textContent = '僅顯示您標記收藏的茶器。';
      banner.classList.remove('hidden');
    } else if (state.search.trim()) {
      document.getElementById('activeScenarioTitle').textContent = `搜尋：「${state.search.trim()}」`;
      document.getElementById('activeScenarioDesc').textContent = '已依關鍵字篩選器物選集。';
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  const wc = document.getElementById('wishlistCount');
  if (wc) wc.textContent = `(${state.wishlist.size})`;
  const mobileWish = document.getElementById('mobileWishlistCount');
  if (mobileWish) mobileWish.textContent = `(${state.wishlist.size})`;
}

function toggleWishlist(id) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    showToast('已從收藏移除');
  } else {
    state.wishlist.add(id);
    showToast('已加入收藏');
  }
  saveWishlist();
  updateFilterUI();
  renderProducts();
}

function addToCart(id, qty = 1) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product || product.status === 'inquiry') return;
  const existing = state.cart.find(c => c.id === id);
  if (existing) existing.qty += qty;
  else state.cart.push({ id, qty });
  saveCart();
  renderCart();
  showToast(`已將「${product.name}」×${qty} 收入茶袋`);
}

function updateCartQty(id, delta) {
  const idx = state.cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const countEl = document.getElementById('cartCount');
  const totalQty = state.cart.reduce((s, c) => s + c.qty, 0);
  if (countEl) countEl.textContent = `(${totalQty})`;
  if (!container) return;

  const subtotalEl = document.getElementById('cartSubtotal');
  const freeText = document.getElementById('freeShippingText');
  const freeBar = document.getElementById('freeShippingBar');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const footer = document.getElementById('cartFooter');
  if (footer) footer.classList.remove('hidden');

  let subtotal = 0;
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="py-20 text-center space-y-3">
        <div class="font-editorial text-lg text-stone">茶袋目前空著</div>
        <p class="text-xs text-stoneLight">去器物選集挑選一只順手的蓋碗或茶壺吧</p>
      </div>
    `;
    if (checkoutBtn) checkoutBtn.disabled = true;
  } else {
    if (checkoutBtn) checkoutBtn.disabled = false;
    container.innerHTML = state.cart.map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return '';
      subtotal += p.price * item.qty;
      return `
        <div class="flex gap-4 items-center border-b border-hairline pb-5">
          <img src="${normalizeMediaPath(p.img)}" alt="${p.name}" class="w-16 h-16 object-cover bg-plasterDeep shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="font-editorial text-sm text-ink truncate">${p.name}</div>
            <div class="text-xs text-stoneLight mt-0.5 tabular-nums">${p.ml > 0 ? p.ml + 'ml · ' : ''}${formatCurrency(p.price)}</div>
            <div class="flex items-center gap-3 mt-2">
              <button type="button" onclick="updateCartQty('${p.id}', -1)" aria-label="減少 ${p.name} 數量" class="w-8 h-8 border border-hairline text-xs hover:border-ink cursor-pointer">−</button>
              <span class="text-xs tabular-nums w-4 text-center">${item.qty}</span>
              <button type="button" onclick="updateCartQty('${p.id}', 1)" aria-label="增加 ${p.name} 數量" class="w-8 h-8 border border-hairline text-xs hover:border-ink cursor-pointer">+</button>
            </div>
          </div>
          <div class="font-cormorant text-base text-ink shrink-0 tabular-nums">${formatCurrency(p.price * item.qty)}</div>
        </div>
      `;
    }).join('');
  }

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  const pct = Math.min(100, Math.round((subtotal / 3000) * 100));
  if (freeBar) freeBar.style.width = pct + '%';
  if (freeText) freeText.textContent = subtotal >= 3000 ? '已達免運門檻・附專屬防撞茶盒' : `再添購 ${formatCurrency(3000 - subtotal)} 即可享安心木箱免運包裝`;
}

function changeModalQty(delta) {
  state.modalQty = Math.max(1, Math.min(10, state.modalQty + delta));
  const el = document.getElementById('modalQtyVal');
  if (el) el.textContent = state.modalQty;
}

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  state.lastOpener = document.activeElement;
  state.modalQty = 1;
  const mlBadge = p.ml > 0 ? `${p.ml}ml` : '28×16cm';
  const isInquiry = p.status === 'inquiry';
  const isWished = state.wishlist.has(p.id);
  const mediaHtml = p.videoUrl
    ? `<video src="${p.videoUrl}" poster="${p.img}" autoplay loop muted playsinline class="w-full h-full object-cover aspect-square"></video>`
    : `<img src="${normalizeMediaPath(p.img)}" alt="${p.name}" class="w-full h-full object-cover aspect-square" />`;
  const model3dToggle = p.model3dUrl
    ? `<button id="toggleModel3dBtn" type="button" class="absolute bottom-4 left-4 z-10 px-4 py-2 bg-plaster/90 backdrop-blur-sm border border-hairline text-xs tracking-[0.16em] text-ink hover:bg-ink hover:text-plaster transition-colors cursor-pointer min-h-[40px]">切換 3D 賞器</button>`
    : '';
  document.getElementById('productModalBody').innerHTML = `
    <div id="modalMediaSlot" class="relative bg-plasterDeep">
      ${mediaHtml}
      ${model3dToggle}
    </div>
    <div class="p-8 sm:p-10 flex flex-col justify-between space-y-6">
      <div class="space-y-4">
        <div class="text-xs tracking-[0.18em] text-celadon uppercase tabular-nums">${p.material} · ${mlBadge} · ${p.artisan}</div>
        <h3 id="modalProductTitle" class="font-editorial text-2xl sm:text-3xl font-normal text-ink">${p.name}</h3>
        <div class="font-cormorant text-2xl text-ink tabular-nums">${formatCurrency(p.price)}</div>
        <p class="text-sm text-stone leading-relaxed">${p.desc}</p>
        <div class="border-t border-hairline pt-4 space-y-3">
          <div class="text-xs tracking-[0.18em] text-clay">隨器茶卡 · 沖泡參數</div>
          <div class="text-xs text-ink">適配茶種：${p.teaPairing}</div>
          <div class="grid grid-cols-3 gap-4 pt-1 text-xs">
            <div><span class="text-stoneLight block">規格</span><strong class="font-medium text-ink tabular-nums">${p.brewSpecs?.dose || ''}</strong></div>
            <div><span class="text-stoneLight block">水溫</span><strong class="font-medium text-ink tabular-nums">${p.brewSpecs?.temp || ''}</strong></div>
            <div><span class="text-stoneLight block">節奏</span><strong class="font-medium text-ink tabular-nums">${p.brewSpecs?.time || ''}</strong></div>
          </div>
          <p class="text-xs text-stone leading-relaxed">${p.teaCard}</p>
        </div>
      </div>
      <div class="pt-4 border-t border-hairline space-y-3">
        ${isInquiry
          ? `<button type="button" onclick="closeProductModal(); openInquiryModal('${p.name}（${mlBadge}）')" class="w-full py-3.5 bg-clay text-plaster text-xs tracking-[0.2em] hover:bg-ink transition-colors cursor-pointer min-h-[44px]">預約賞器與詢價</button>`
          : `<div class="flex items-center gap-3">
              <div class="flex items-center border border-hairline h-[44px]">
                <button type="button" onclick="changeModalQty(-1)" aria-label="減少數量" class="w-10 h-full text-sm hover:bg-plasterDeep cursor-pointer">−</button>
                <span id="modalQtyVal" class="w-8 text-center text-xs tabular-nums">1</span>
                <button type="button" onclick="changeModalQty(1)" aria-label="增加數量" class="w-10 h-full text-sm hover:bg-plasterDeep cursor-pointer">+</button>
              </div>
              <button type="button" onclick="addToCart('${p.id}', state.modalQty); closeProductModal(); openCart();" class="flex-1 py-3.5 bg-ink text-plaster text-xs tracking-[0.2em] hover:bg-celadon transition-colors cursor-pointer min-h-[44px]">收入茶袋並結帳</button>
            </div>`
        }
        <button type="button" onclick="toggleWishlist('${p.id}'); openProductModal('${p.id}');" class="w-full py-2.5 text-xs tracking-[0.16em] text-stone hover:text-ink cursor-pointer">
          ${isWished ? '♥ 已收藏此器物（點擊移除）' : '♡ 加入收藏清單'}
        </button>
      </div>
    </div>
  `;
  pauseSmoothScroll();
  if (p.model3dUrl) {
    const toggleBtn = document.getElementById('toggleModel3dBtn');
    const slot = document.getElementById('modalMediaSlot');
    let showing3d = false;
    toggleBtn?.addEventListener('click', () => {
      showing3d = !showing3d;
      if (showing3d) {
        slot.querySelector('img, video')?.classList.add('hidden');
        if (!slot.querySelector('model-viewer')) {
          const mv = document.createElement('model-viewer');
          mv.setAttribute('src', p.model3dUrl);
          mv.setAttribute('alt', `${p.name} 3D 模型`);
          mv.setAttribute('camera-controls', '');
          mv.setAttribute('auto-rotate', '');
          mv.setAttribute('shadow-intensity', '0.8');
          mv.setAttribute('environment-image', 'neutral');
          mv.setAttribute('ar', '');
          mv.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
          mv.className = 'w-full h-full aspect-square bg-plasterDeep block';
          slot.prepend(mv);
        } else {
          slot.querySelector('model-viewer').classList.remove('hidden');
        }
        toggleBtn.textContent = '返回平面影像';
      } else {
        slot.querySelector('model-viewer')?.classList.add('hidden');
        slot.querySelector('img, video')?.classList.remove('hidden');
        toggleBtn.textContent = '切換 3D 賞器';
      }
    });
  }
  document.getElementById('productModal').classList.remove('hidden');
  document.getElementById('closeProductModalBtn').focus();
}

function closeProductModal() {
  document.getElementById('productModal').classList.add('hidden');
  resumeSmoothScroll();
  if (state.lastOpener && typeof state.lastOpener.focus === 'function') state.lastOpener.focus();
}

function openInquiryModal(subject) {
  state.lastOpener = document.activeElement;
  document.getElementById('inquirySubject').textContent = subject || '展品預約洽詢';
  pauseSmoothScroll();
  document.getElementById('inquiryModal').classList.remove('hidden');
  document.getElementById('inqName').focus();
}

function closeInquiryModal() {
  document.getElementById('inquiryModal').classList.add('hidden');
  resumeSmoothScroll();
  if (state.lastOpener && typeof state.lastOpener.focus === 'function') state.lastOpener.focus();
}

function openCart() {
  state.lastOpener = document.activeElement;
  renderCart();
  pauseSmoothScroll();
  const overlay = document.getElementById('cartDrawerOverlay');
  const panel = document.getElementById('cartDrawerPanel');
  overlay.classList.remove('hidden');
  requestAnimationFrame(() => panel.classList.remove('translate-x-full'));
  document.getElementById('closeCartBtn').focus();
}

function closeCart() {
  const overlay = document.getElementById('cartDrawerOverlay');
  const panel = document.getElementById('cartDrawerPanel');
  panel.classList.add('translate-x-full');
  setTimeout(() => {
    overlay.classList.add('hidden');
    resumeSmoothScroll();
  }, 450);
  if (state.lastOpener && typeof state.lastOpener.focus === 'function') state.lastOpener.focus();
}

function renderGuide(key, animate = false) {
  const panel = document.getElementById('guidePanel');
  const data = GUIDE_DATA[key];
  if (!panel || !data) return;
  document.querySelectorAll('.guide-tab').forEach(btn => {
    const active = btn.dataset.guide === key;
    btn.setAttribute('aria-selected', String(active));
    btn.className = `guide-tab py-2.5 transition-colors cursor-pointer min-h-[44px] border-b ${active ? 'border-ink text-ink font-medium' : 'border-transparent text-stoneLight hover:text-ink'}`;
  });
  panel.setAttribute('aria-labelledby', `tab-${key}`);
  const applyContent = () => {
    panel.innerHTML = `
      <div class="lg:col-span-6 lg:sticky lg:top-28 space-y-3">
        <div id="materialCompareWrap" class="compare-wrap aspect-[4/3] bg-plaster border border-hairline">
          <img src="${data.img}" alt="${data.title} 原胎素景" class="w-full h-full object-cover" />
          <div id="materialCompareAfter" class="compare-after">
            <img src="${data.imgCompare || data.img}" alt="${data.title} 茶湯養壺對比" class="w-full h-full object-cover" />
          </div>
          <div id="materialCompareDivider" class="compare-divider">
            <div class="compare-knob" aria-hidden="true">⇆</div>
          </div>
          <input id="materialCompareRange" type="range" min="0" max="100" value="50" aria-label="拖曳比較原胎與茶湯浸潤光澤" class="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10" />
        </div>
        <div class="flex justify-between text-xs tracking-[0.14em] text-stoneLight">
          <span>原胎器韻</span>
          <span>拖曳滑桿對比茶湯包漿</span>
          <span>養壺光澤</span>
        </div>
      </div>
      <div class="lg:col-span-6 space-y-6">
        <div>
          <div class="text-xs tracking-[0.18em] text-celadon">${data.tag}</div>
          <h3 class="font-editorial text-2xl sm:text-3xl font-normal mt-2 text-ink">${data.title}</h3>
          <p class="text-sm text-stone mt-4 leading-[1.85]">${data.summary}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-4 border-t border-hairline">
          ${data.specs.map(s => `
            <div>
              <div class="text-xs tracking-[0.12em] text-stoneLight">${s.label}</div>
              <div class="text-xs sm:text-sm text-ink mt-1">${s.val}</div>
            </div>
          `).join('')}
        </div>
        <div class="pt-2">
          <a href="collection.html?cat=${encodeURIComponent(data.filterCat)}" class="arch-link text-xs tracking-[0.18em] text-ink hover:text-celadon py-1">
            查看對應器型選品
          </a>
        </div>
      </div>
    `;
    bindMaterialCompareSlider();
  };
  if (!animate) { applyContent(); return; }
  panel.classList.add('is-swapping');
  setTimeout(() => { applyContent(); panel.classList.remove('is-swapping'); }, 220);
}

// ==========================================
// GitHub API Direct Admin & Dynamic Catalog
// ==========================================
const adminState = { editingId: null, pendingImageBase64: null, pendingDeleteId: null };

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function base64ToUtf8(b64) {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

const ROOT_PREFIX = location.pathname.includes('/articles/') ? '../' : '';

function normalizeMediaPath(src) {
  if (!src || typeof src !== 'string') return '';
  if (src.startsWith('/images/')) return ROOT_PREFIX + src.slice(1);
  if (ROOT_PREFIX && src.startsWith('./images/')) return ROOT_PREFIX + src.slice(2);
  return src;
}

async function loadRemoteCatalog() {
  if (location.protocol === 'file:') return;
  try {
    const res = await fetch(ROOT_PREFIX + 'products.json?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data?.items) ? data.items : []);
    if (list.length > 0) {
      PRODUCTS = list.map(p => ({
        ...p,
        img: normalizeMediaPath(p.img),
        img2: normalizeMediaPath(p.img2)
      }));
      renderProducts();
      renderCart();
    }
  } catch (e) {}
}

function loadAdminConfig() {
  try {
    const repo = localStorage.getItem('lanshan_gh_repo');
    const branch = localStorage.getItem('lanshan_gh_branch');
    const token = localStorage.getItem('lanshan_gh_token');
    if (repo) document.getElementById('ghRepoInput').value = repo;
    if (branch) document.getElementById('ghBranchInput').value = branch;
    if (token) document.getElementById('ghTokenInput').value = token;
  } catch (e) {}
}

function saveAdminConfig() {
  try {
    const repo = document.getElementById('ghRepoInput').value.trim();
    const branch = document.getElementById('ghBranchInput').value.trim() || 'main';
    const token = document.getElementById('ghTokenInput').value.trim();
    const remember = document.getElementById('ghRememberToken').checked;
    localStorage.setItem('lanshan_gh_repo', repo);
    localStorage.setItem('lanshan_gh_branch', branch);
    if (remember && token) localStorage.setItem('lanshan_gh_token', token);
    else localStorage.removeItem('lanshan_gh_token');
  } catch (e) {}
}

function openAdminModal() {
  state.lastOpener = document.activeElement;
  loadAdminConfig();
  renderAdminProductList();
  resetAdminForm();
  pauseSmoothScroll();
  document.getElementById('adminModal').classList.remove('hidden');
  document.getElementById('closeAdminModalBtn').focus();
}

function closeAdminModal() {
  document.getElementById('adminModal').classList.add('hidden');
  resumeSmoothScroll();
  if (location.hash === '#admin' && history.replaceState) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (state.lastOpener && typeof state.lastOpener.focus === 'function') state.lastOpener.focus();
}

function renderAdminProductList() {
  const listEl = document.getElementById('adminProductList');
  if (!listEl) return;
  document.getElementById('adminProdCount').textContent = PRODUCTS.length;
  listEl.innerHTML = PRODUCTS.map(p => {
    const isConfirmDel = adminState.pendingDeleteId === p.id;
    return `
      <div class="flex items-center gap-3 p-3 border border-hairline bg-plaster">
        <img src="${p.img}" alt="${p.name}" class="w-12 h-12 object-cover bg-plasterDeep shrink-0" />
        <div class="flex-1 min-w-0">
          <div class="font-editorial text-sm text-ink truncate">${p.name}</div>
          <div class="text-[11px] text-stoneLight tabular-nums">${p.category} · ${formatCurrency(p.price)} · ${p.status === 'inquiry' ? '預約孤品' : '現貨'}</div>
        </div>
        <div class="flex items-center gap-2 shrink-0 text-xs">
          <button type="button" onclick="editAdminProduct('${p.id}')" class="px-2.5 py-1.5 border border-hairline hover:border-ink text-ink cursor-pointer">編輯</button>
          <button type="button" onclick="deleteAdminProduct('${p.id}')" class="px-2.5 py-1.5 border ${isConfirmDel ? 'border-clay bg-clay text-plaster' : 'border-hairline text-clay hover:border-clay'} cursor-pointer">
            ${isConfirmDel ? '確認刪除' : '刪除'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function resetAdminForm() {
  adminState.editingId = null;
  adminState.pendingImageBase64 = null;
  adminState.pendingDeleteId = null;
  document.getElementById('adminProductForm').reset();
  document.getElementById('adminFormTitle').textContent = '03 / 新增上架商品';
  document.getElementById('adminEditingIdBadge').textContent = '';
  const prev = document.getElementById('admImgPreview');
  prev.src = '';
  prev.classList.add('hidden');
  document.querySelectorAll('input[name="admScenario"]').forEach(cb => cb.checked = false);
}

function editAdminProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  adminState.editingId = id;
  adminState.pendingImageBase64 = null;
  adminState.pendingDeleteId = null;
  document.getElementById('adminFormTitle').textContent = '03 / 編輯商品資料';
  document.getElementById('adminEditingIdBadge').textContent = `ID: ${p.id}`;
  document.getElementById('admName').value = p.name || '';
  document.getElementById('admSubtitle').value = p.subtitle || '';
  document.getElementById('admCategory').value = p.category || '蓋碗';
  document.getElementById('admMaterial').value = p.material || '';
  document.getElementById('admArtisan').value = p.artisan || '';
  document.getElementById('admCraft').value = p.craft || '';
  document.getElementById('admPrice').value = p.price || 0;
  document.getElementById('admMl').value = p.ml ?? 0;
  document.getElementById('admStatus').value = p.status || 'in_stock';
  document.getElementById('admDose').value = p.brewSpecs?.dose || '';
  document.getElementById('admTemp').value = p.brewSpecs?.temp || '';
  document.getElementById('admTime').value = p.brewSpecs?.time || '';
  document.getElementById('admPairing').value = p.teaPairing || '';
  document.getElementById('admDesc').value = p.desc || '';
  document.getElementById('admTeaCard').value = p.teaCard || '';
  document.getElementById('admImgUrl').value = p.img && !p.img.startsWith('data:') ? p.img : '';
  const prev = document.getElementById('admImgPreview');
  if (p.img) { prev.src = p.img; prev.classList.remove('hidden'); }
  else prev.classList.add('hidden');
  document.querySelectorAll('input[name="admScenario"]').forEach(cb => {
    cb.checked = Array.isArray(p.scenarios) && p.scenarios.includes(cb.value);
  });
}

function deleteAdminProduct(id) {
  if (adminState.pendingDeleteId !== id) {
    adminState.pendingDeleteId = id;
    renderAdminProductList();
    showToast('再點擊一次「確認刪除」即可移除，記得按發佈同步至 GitHub');
    return;
  }
  PRODUCTS = PRODUCTS.filter(p => p.id !== id);
  adminState.pendingDeleteId = null;
  if (adminState.editingId === id) resetAdminForm();
  renderAdminProductList();
  renderProducts();
  showToast('已從清單移除（請點擊「一鍵發佈至 GitHub」生效）');
}

async function compressImageFile(file, maxW = 1000) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function ghRequest(path, token, options = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || `GitHub API 錯誤 (${res.status})`);
  }
  return res.json();
}

async function testGitHubAndSync() {
  const repo = document.getElementById('ghRepoInput').value.trim();
  const branch = document.getElementById('ghBranchInput').value.trim() || 'main';
  const token = document.getElementById('ghTokenInput').value.trim();
  const badge = document.getElementById('ghConnStatus');
  if (!repo || !token) {
    badge.textContent = '請填寫倉庫路徑與 Token';
    badge.className = 'text-xs px-3 py-1 bg-plaster border border-clay text-clay';
    return;
  }
  saveAdminConfig();
  badge.textContent = '連線驗證中...';
  try {
    const info = await ghRequest(`/repos/${repo}`, token);
    badge.textContent = `已連線：${info.full_name}`;
    badge.className = 'text-xs px-3 py-1 bg-celadon text-plaster';
    try {
      const file = await ghRequest(`/repos/${repo}/contents/products.json?ref=${encodeURIComponent(branch)}`, token);
      const parsed = JSON.parse(base64ToUtf8(file.content));
      const remoteList = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.items) ? parsed.items : []);
      if (remoteList.length > 0) {
        PRODUCTS = remoteList;
        renderAdminProductList();
        renderProducts();
        showToast('連線成功，已同步線上最新商品清單');
        return;
      }
    } catch (e) {}
    showToast('GitHub 倉庫連線成功');
  } catch (err) {
    badge.textContent = `連線失敗：${err.message}`;
    badge.className = 'text-xs px-3 py-1 bg-plaster border border-clay text-clay';
  }
}

async function publishCatalogToGitHub() {
  const repo = document.getElementById('ghRepoInput').value.trim();
  const branch = document.getElementById('ghBranchInput').value.trim() || 'main';
  const token = document.getElementById('ghTokenInput').value.trim();
  const btn = document.getElementById('ghPublishBtn');
  if (!repo || !token) { showToast('請先於上方填寫 GitHub 倉庫路徑與 Token'); return; }
  saveAdminConfig();
  btn.disabled = true;
  btn.textContent = '正在上傳圖片與商品資料至 GitHub...';
  try {
    for (let i = 0; i < PRODUCTS.length; i++) {
      const p = PRODUCTS[i];
      if (p.img && p.img.startsWith('data:image/')) {
        const rawB64 = p.img.split(',')[1];
        const imgPath = `images/${p.id}.jpg`;
        let existingSha = undefined;
        try {
          const ex = await ghRequest(`/repos/${repo}/contents/${imgPath}?ref=${encodeURIComponent(branch)}`, token);
          existingSha = ex.sha;
        } catch (e) {}
        await ghRequest(`/repos/${repo}/contents/${imgPath}`, token, {
          method: 'PUT',
          body: JSON.stringify({
            message: `chore: upload product image ${p.id}`,
            content: rawB64,
            branch,
            ...(existingSha ? { sha: existingSha } : {})
          })
        });
        p.img = `./${imgPath}`;
      }
    }
    let jsonSha = undefined;
    try {
      const exJson = await ghRequest(`/repos/${repo}/contents/products.json?ref=${encodeURIComponent(branch)}`, token);
      jsonSha = exJson.sha;
    } catch (e) {}
    await ghRequest(`/repos/${repo}/contents/products.json`, token, {
      method: 'PUT',
      body: JSON.stringify({
        message: 'chore: update products catalog via lanshan admin',
        content: utf8ToBase64(JSON.stringify({ items: PRODUCTS }, null, 2)),
        branch,
        ...(jsonSha ? { sha: jsonSha } : {})
      })
    });
    renderAdminProductList();
    renderProducts();
    document.getElementById('ghConnStatus').textContent = '已發佈同步至 GitHub';
    document.getElementById('ghConnStatus').className = 'text-xs px-3 py-1 bg-celadon text-plaster';
    showToast('發佈成功！GitHub Pages 約 1–2 分鐘後更新生效');
  } catch (err) {
    showToast('發佈失敗：' + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = '一鍵發佈至 GitHub 線上版';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const curtain = document.getElementById('introCurtain');
  if (curtain) {
    let seenIntro = false;
    try { seenIntro = sessionStorage.getItem('lanshan_intro_seen') === '1'; } catch {}
    if (seenIntro) {
      curtain.style.display = 'none';
      document.body.classList.add('is-loaded');
    } else {
      try { sessionStorage.setItem('lanshan_intro_seen', '1'); } catch {}
      setTimeout(() => {
        curtain.classList.add('is-done');
        document.body.classList.add('is-loaded');
      }, 420);
    }
  } else {
    document.body.classList.add('is-loaded');
  }

  const header = document.getElementById('siteHeader');
  if (header && !header.classList.contains('is-solid-header')) {
    const onScroll = () => {
      if (window.scrollY > 60) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Parse URL params on collection.html
  const params = new URLSearchParams(location.search);
  if (params.get('cat')) state.category = params.get('cat');
  if (params.get('q')) state.search = params.get('q');
  if (params.get('wishlist') === '1') state.wishlistOnly = true;

  renderProducts();
  renderCart();
  renderGuide('celadon', false);
  updateFilterUI();
  observeScrollAnimations();
  loadRemoteCatalog();

  if (location.hash === '#admin') openAdminModal();
  window.addEventListener('hashchange', () => {
    if (location.hash === '#admin') openAdminModal();
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      openAdminModal();
    }
  });

  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      updateFilterUI();
      renderProducts();
    });
  });

  document.querySelectorAll('.scenario-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sc = btn.dataset.scenario;
      state.scenario = (state.scenario === sc) ? null : sc;
      state.wishlistOnly = false;
      updateFilterUI();
      renderProducts();
    });
  });

  const guideTabs = Array.from(document.querySelectorAll('.guide-tab'));
  guideTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => renderGuide(btn.dataset.guide, true));
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = e.key === 'ArrowRight'
          ? guideTabs[(idx + 1) % guideTabs.length]
          : guideTabs[(idx - 1 + guideTabs.length) % guideTabs.length];
        next.focus();
        renderGuide(next.dataset.guide, true);
      }
    });
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', e => {
      state.sort = e.target.value;
      renderProducts();
    });
  }

  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    if (state.search) searchInput.value = state.search;
    searchInput.addEventListener('input', e => {
      if (document.body.dataset.page === 'collection') {
        state.search = e.target.value;
        updateFilterUI();
        renderProducts();
      }
    });
  }

  const searchForm = document.getElementById('globalSearchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (document.body.dataset.page !== 'collection') {
        location.href = 'collection.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      }
    });
  }

  document.getElementById('toggleSearchBtn')?.addEventListener('click', () => {
    const wrap = document.getElementById('searchBarWrap');
    const isHidden = wrap.classList.toggle('hidden');
    document.getElementById('toggleSearchBtn').setAttribute('aria-expanded', String(!isHidden));
    if (!isHidden) searchInput.focus();
  });

  document.getElementById('clearSearchBtn')?.addEventListener('click', () => {
    searchInput.value = '';
    state.search = '';
    updateFilterUI();
    renderProducts();
  });

  const triggerWishlistFilter = () => {
    if (document.body.dataset.page !== 'collection') {
      location.href = 'collection.html?wishlist=1';
      return;
    }
    state.wishlistOnly = !state.wishlistOnly;
    state.scenario = null;
    updateFilterUI();
    renderProducts();
  };
  document.getElementById('wishlistFilterBtn')?.addEventListener('click', triggerWishlistFilter);
  document.getElementById('mobileWishlistBtn')?.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.add('hidden');
    triggerWishlistFilter();
  });

  const resetAll = () => {
    state.category = 'all';
    state.scenario = null;
    state.wishlistOnly = false;
    state.search = '';
    if (searchInput) searchInput.value = '';
    updateFilterUI();
    renderProducts();
  };
  document.getElementById('resetAllFiltersBtn')?.addEventListener('click', resetAll);
  document.getElementById('emptyResetBtn')?.addEventListener('click', resetAll);

  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    const hidden = document.getElementById('mobileMenu').classList.toggle('hidden');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', String(!hidden));
  });

  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('cartDrawerOverlay')?.addEventListener('click', e => {
    if (e.target.id === 'cartDrawerOverlay') closeCart();
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    const hasCard = document.getElementById('giftCardCheckbox').checked;
    const orderId = 'LS' + Math.floor(100000 + Math.random() * 900000);
    const subtotal = state.cart.reduce((s, c) => {
      const p = PRODUCTS.find(x => x.id === c.id);
      return s + (p ? p.price * c.qty : 0);
    }, 0);
    const totalQty = state.cart.reduce((s, c) => s + c.qty, 0);
    state.cart = [];
    saveCart();
    document.getElementById('cartCount').textContent = '(0)';
    document.getElementById('cartFooter').classList.add('hidden');
    document.getElementById('cartItemsContainer').innerHTML = `
      <div class="py-10 space-y-5 border-b border-hairline">
        <div class="text-xs tracking-[0.2em] text-celadon uppercase">Order Confirmed</div>
        <h3 class="font-editorial text-2xl text-ink">模擬訂單已成立</h3>
        <div class="text-xs text-stone space-y-2 leading-relaxed bg-plasterDeep p-5 border border-hairline">
          <div class="flex justify-between"><span>訂單編號</span><strong class="text-ink tabular-nums">${orderId}</strong></div>
          <div class="flex justify-between"><span>器物件數</span><strong class="text-ink tabular-nums">${totalQty} 件</strong></div>
          <div class="flex justify-between"><span>結帳金額</span><strong class="text-ink tabular-nums">${formatCurrency(subtotal)}</strong></div>
          <div class="flex justify-between"><span>宅配運費</span><strong class="text-celadon">${subtotal >= 3000 ? '免運費' : 'NT$ 120（模擬）'}</strong></div>
          ${hasCard ? '<div class="pt-2 border-t border-hairline text-celadon">✓ 隨件附贈「冬至節氣・手寫感祝福茶卡」</div>' : ''}
        </div>
        <button type="button" onclick="closeCart()" class="w-full py-3.5 bg-ink text-plaster text-xs tracking-[0.2em] hover:bg-celadon transition-colors cursor-pointer min-h-[44px]">繼續瀏覽器物選集</button>
      </div>
    `;
    showToast(`模擬訂單 ${orderId} 已成立`);
  });

  document.getElementById('productModal')?.addEventListener('click', e => {
    if (e.target.id === 'productModal') closeProductModal();
  });
  document.getElementById('inquiryModal')?.addEventListener('click', e => {
    if (e.target.id === 'inquiryModal') closeInquiryModal();
  });
  document.getElementById('inquiryForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('inqName').value.trim();
    document.getElementById('inquiryForm').reset();
    closeInquiryModal();
    showToast(`感謝 ${name}，已收到您的預約洽詢`);
  });

  document.getElementById('adminModal')?.addEventListener('click', e => {
    if (e.target.id === 'adminModal') closeAdminModal();
  });
  document.getElementById('ghTestConnBtn')?.addEventListener('click', testGitHubAndSync);
  document.getElementById('ghClearConfigBtn')?.addEventListener('click', () => {
    try {
      localStorage.removeItem('lanshan_gh_token');
      localStorage.removeItem('lanshan_gh_repo');
      localStorage.removeItem('lanshan_gh_branch');
    } catch (e) {}
    document.getElementById('ghTokenInput').value = '';
    document.getElementById('ghConnStatus').textContent = '已清除本機憑證';
    showToast('已清除本機儲存的 GitHub 設定');
  });
  document.getElementById('adminNewProdBtn')?.addEventListener('click', resetAdminForm);
  document.getElementById('admImgFile')?.addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1000);
      adminState.pendingImageBase64 = dataUrl;
      const prev = document.getElementById('admImgPreview');
      prev.src = dataUrl;
      prev.classList.remove('hidden');
      showToast('圖片已壓縮就緒');
    } catch (err) {
      showToast('圖片讀取失敗');
    }
  });
  document.getElementById('adminProductForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('admName').value.trim();
    const existing = adminState.editingId ? PRODUCTS.find(x => x.id === adminState.editingId) : null;
    const urlInput = document.getElementById('admImgUrl').value.trim();
    const imgVal = adminState.pendingImageBase64 || urlInput || (existing ? existing.img : '');
    if (!imgVal) { showToast('請上傳商品圖片或填寫圖片網址'); return; }
    const scenarios = Array.from(document.querySelectorAll('input[name="admScenario"]:checked')).map(cb => cb.value);
    const item = {
      id: existing ? existing.id : 'p' + Date.now().toString(36),
      name,
      subtitle: document.getElementById('admSubtitle').value.trim() || '嵐山選品・當代茶器',
      category: document.getElementById('admCategory').value,
      material: document.getElementById('admMaterial').value.trim(),
      craft: document.getElementById('admCraft').value.trim() || '手工製作',
      artisan: document.getElementById('admArtisan').value.trim() || '嵐山選品',
      ml: Number(document.getElementById('admMl').value) || 0,
      price: Number(document.getElementById('admPrice').value) || 0,
      status: document.getElementById('admStatus').value,
      scenarios: scenarios.length ? scenarios : ['beginner'],
      img: imgVal,
      teaPairing: document.getElementById('admPairing').value.trim() || '全茶類適用',
      brewSpecs: {
        dose: document.getElementById('admDose').value.trim() || '5g',
        temp: document.getElementById('admTemp').value.trim() || '92°C',
        time: document.getElementById('admTime').value.trim() || '45 秒'
      },
      teaCard: document.getElementById('admTeaCard').value.trim() || '隨器附贈專屬沖泡茶卡。',
      desc: document.getElementById('admDesc').value.trim() || '經試水斷水檢驗之當代茶席器物。'
    };
    if (existing) {
      const idx = PRODUCTS.findIndex(x => x.id === existing.id);
      PRODUCTS[idx] = item;
      showToast(`已更新「${item.name}」（請點擊發佈同步至 GitHub）`);
    } else {
      PRODUCTS.unshift(item);
      showToast(`已暫存新商品「${item.name}」（請點擊發佈同步至 GitHub）`);
    }
    renderAdminProductList();
    renderProducts();
    resetAdminForm();
  });
  document.getElementById('ghPublishBtn')?.addEventListener('click', publishCatalogToGitHub);

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!document.getElementById('adminModal')?.classList.contains('hidden')) closeAdminModal();
    else if (!document.getElementById('productModal')?.classList.contains('hidden')) closeProductModal();
    else if (!document.getElementById('inquiryModal')?.classList.contains('hidden')) closeInquiryModal();
    else if (!document.getElementById('cartDrawerOverlay')?.classList.contains('hidden')) closeCart();
  });

  if (document.getElementById('articleGrid')) {
    const jParams = new URLSearchParams(location.search);
    if (jParams.get('cat')) articleState.category = jParams.get('cat');
    if (jParams.get('sub')) articleState.subCategory = jParams.get('sub');
    document.querySelectorAll('.art-cat-pill').forEach(b => {
      const active = b.dataset.artCat === articleState.category;
      b.setAttribute('aria-pressed', String(active));
      b.className = `art-cat-pill py-2 transition-colors cursor-pointer min-h-[44px] border-b ${active ? 'border-ink text-ink font-medium' : 'border-transparent text-stoneLight hover:text-ink'}`;
    });
  }

  document.querySelectorAll('.art-cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      articleState.category = btn.dataset.artCat;
      articleState.subCategory = 'all';
      document.querySelectorAll('.art-cat-pill').forEach(b => {
        const active = b.dataset.artCat === articleState.category;
        b.setAttribute('aria-pressed', String(active));
        b.className = `art-cat-pill py-2 transition-colors cursor-pointer min-h-[44px] border-b ${active ? 'border-ink text-ink font-medium' : 'border-transparent text-stoneLight hover:text-ink'}`;
      });
      renderArticleSubTabs();
      renderArticles();
    });
  });

  renderJournalNavMenus();
  renderArticleSubTabs();
  renderArticles();
  renderArticleDetailPage();
  loadRemoteArticles();
  initThemeToggle();
  initLenisAndGSAP();
  initHeroTeaRippleStage();
  initHorizontalShowcase();
  initVesselSequenceCanvas();
  initCardMicroParallaxAndRealms();
  initExhibitionWaterShader();
  initFloatingFilterPill();
  initImageProtection();
});

function initImageProtection() {
  let lastNotice = 0;
  document.addEventListener('contextmenu', e => {
    const target = e.target;
    if (!target) return;
    if (target.tagName === 'IMG' || target.tagName === 'CANVAS' || target.closest('.reveal-curtain, .compare-wrap, [data-water-shader]')) {
      e.preventDefault();
      const now = Date.now();
      if (now - lastNotice > 2500) {
        lastNotice = now;
        showToast('圖片版權為嵐山器室所有，僅供線上鑑賞');
      }
    }
  });

  document.addEventListener('dragstart', e => {
    const target = e.target;
    if (target && (target.tagName === 'IMG' || target.tagName === 'CANVAS')) {
      e.preventDefault();
    }
  });
}

let ARTICLES = [
  {
    id: 'a1',
    title: '為什麼一只 145ml 的蓋碗，最能陪你走過四季茶湯？',
    date: '2026.11.28',
    category: '器物誌',
    subCategory: '',
    author: '陳宇馨',
    cover: './images/tea_01.jpg',
    excerpt: '初入中式工夫茶席時，許多人會先被造型繁複的紫砂壺吸引；但真正每天早上都會伸手拿起的，往往是那只胎壁薄厚適中、出湯乾脆的白瓷或天青蓋碗。',
    body: '在台北民生本舖的感官品茗課堂上，我最常被問到的問題是：「第一件茶器應該買壺還是買蓋碗？」\n\n如果希望這只器物能陪你喝過春天的文山包種、夏天的白毫烏龍，到秋冬的高山重焙茶，135 至 150 毫升的蓋碗往往是最誠實的起點。\n\n瓷胎不吸味，能如實呈現每一泡茶湯的香氣高低與葉底舒展；而微撇的碗口弧度，則決定了手指執持時是否燙手、傾倒時水流能否俐落斷水。選器之前，先讓手掌與水位對話，器物自然會留在你的日常裡。'
  },
  {
    id: 'a2',
    title: '感官品茗筆記：當茶湯遇到老岩泥的雙重氣孔',
    date: '2026.12.01',
    category: '主理人專欄',
    subCategory: '',
    author: '陳宇馨',
    cover: './images/tea_03.jpg',
    excerpt: '同一款二十年陳年老烏龍，分別以景德鎮薄胎白瓷與台灣三次還原燒老岩泥沖泡，入口的滑順度與喉韻竟呈現截然不同的空間感。',
    body: '感官品茗不只是用舌尖分辨苦澀與甘甜，更包含嗅覺、觸覺，以及茶湯滑過咽喉時的重量感。\n\n台灣天然老岩泥經過多次高溫還原燒成後，胎體內留有豐富的微細氣孔。當滾水注入壺中，礦物質與微孔結構會柔和地修飾水質中的銳利感，將老茶或炭焙茶容易出現的燥氣收攏。\n\n若你習慣在冬夜獨自泡一壺熟普或老烏龍，不妨試試側把老岩泥壺——它不只保溫持久，更會在歲月浸潤中養出如山岩雨後般的溫潤光澤。'
  },
  {
    id: 'a3',
    title: '不發酵的春日鮮爽：綠茶的器皿與水溫拿捏',
    date: '2026.12.02',
    category: '探索六大茶系',
    subCategory: '綠茶',
    author: '陳宇馨',
    cover: './images/tea_04.jpg',
    excerpt: '綠茶講究「清湯綠葉」與鮮爽豆香、海苔韻，器皿宜選用散熱明快的耐熱玻璃或薄胎白瓷，水溫控制在 80–85°C 最能避免悶熟苦澀。',
    body: '綠茶屬於不發酵茶，保留了茶葉最原始的茶多酚與胺基酸。\n\n在「感官品茗」的實際沖泡中，若使用聚熱過強的厚胎紫砂壺或 100°C 沸水直沖，極易將嫩芽燙熟、釋出過多單寧苦澀。改以高硼矽玻璃公道杯或寬口薄胎白瓷蓋碗，並將熱水先降溫至 82°C 左右沿杯壁緩緩注水，便能完整呈現清甜鮮爽的春日氣息。'
  },
  {
    id: 'a4',
    title: '半發酵的百變花果香：青茶／烏龍茶與朱泥快沖節奏',
    date: '2026.12.03',
    category: '探索六大茶系',
    subCategory: '青茶／烏龍茶',
    author: '陳宇馨',
    cover: './images/tea_02.jpg',
    excerpt: '從輕發酵的文山包種、高山烏龍，到重焙火的凍頂與岩茶，青茶家族橫跨最寬廣的發酵度光譜，也是最能體現「選器如選衣」樂趣的茶系。',
    body: '青茶／烏龍茶透過搖青與做青工藝，在葉緣形成紅邊、葉心保持翠綠，造就了極具層次的花香與果韻。\n\n沖泡清香型高山烏龍時，我們推薦 145ml 懷汝天青蓋碗，以 92°C 水溫忠實還原高揚香氣；若品飲重發酵或中重焙火的凍頂、鐵觀音與單叢，則可換上 120ml 宜興原礦朱泥水平壺，以 95°C 高溫快沖，逼出茶湯飽滿的膠質與回甘喉韻。'
  }
];

const DEFAULT_TEA_SUBS = ['綠茶', '白茶', '黃茶', '青茶／烏龍茶', '紅茶', '黑茶'];
const articleState = { category: 'all', subCategory: 'all' };

function getSubCategoriesFor(cat) {
  const dynamic = ARTICLES
    .filter(a => (cat === 'all' || a.category === cat) && a.subCategory && a.subCategory.trim())
    .map(a => a.subCategory.trim());
  const base = cat === '探索六大茶系' ? DEFAULT_TEA_SUBS : [];
  return Array.from(new Set([...base, ...dynamic]));
}

function renderArticleSubTabs() {
  const wrap = document.getElementById('teaSubTabs');
  if (!wrap) return;
  if (articleState.category === 'all') {
    wrap.classList.add('hidden');
    wrap.innerHTML = '';
    return;
  }
  const subs = getSubCategoriesFor(articleState.category);
  if (subs.length === 0) {
    wrap.classList.add('hidden');
    wrap.innerHTML = '';
    return;
  }
  wrap.classList.remove('hidden');
  const allActive = articleState.subCategory === 'all';
  wrap.innerHTML = [
    `<span class="text-stoneLight mr-1">${articleState.category === '探索六大茶系' ? '六大茶系：' : '小分類：'}</span>`,
    `<button type="button" data-art-sub="all" aria-pressed="${allActive}" class="art-sub-pill px-3 py-1.5 cursor-pointer transition-colors border ${allActive ? 'border-ink bg-ink text-plaster' : 'border-hairline text-stone hover:border-ink'}">全部</button>`,
    ...subs.map(sub => {
      const active = articleState.subCategory === sub;
      return `<button type="button" data-art-sub="${sub}" aria-pressed="${active}" class="art-sub-pill px-3 py-1.5 cursor-pointer transition-colors border ${active ? 'border-celadon bg-celadon text-plaster' : 'border-hairline text-stone hover:border-ink'}">${sub}</button>`;
    })
  ].join('');

  wrap.querySelectorAll('.art-sub-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      articleState.subCategory = btn.dataset.artSub;
      renderArticleSubTabs();
      renderArticles();
    });
  });
}

function renderJournalNavMenus() {
  const menu = document.getElementById('journalNavMenu');
  if (!menu) return;
  const primaryCats = ['探索六大茶系', '器物誌', '茶席手記', '泥料研究', '主理人專欄'];
  const jBase = `${ROOT_PREFIX}journal.html`;
  const itemsHtml = [
    `<a href="${jBase}" class="nav-glass-item block px-4 py-2.5 transition-colors">全部文章</a>`,
    ...primaryCats.map(cat => {
      const subs = getSubCategoriesFor(cat);
      const url = `${jBase}?cat=${encodeURIComponent(cat)}`;
      if (subs.length === 0) {
        return `<a href="${url}" class="nav-glass-item block px-4 py-2.5 transition-colors">${cat}</a>`;
      }
      return `
        <div class="nav-sub-item relative">
          <a href="${url}" class="nav-glass-item flex items-center justify-between px-4 py-2.5 transition-colors">
            <span>${cat}</span>
            <span class="nav-glass-arrow text-[10px]">›</span>
          </a>
          <div class="nav-sub-menu absolute left-full top-0 pl-1.5 w-44 z-50">
            <div class="nav-glass-panel py-1.5">
              ${subs.map(sub => `
                <a href="${jBase}?cat=${encodeURIComponent(cat)}&sub=${encodeURIComponent(sub)}" class="nav-glass-item block px-4 py-2 transition-colors">${sub}</a>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    })
  ].join('');

  menu.innerHTML = `
    <div class="nav-glass-panel py-1.5 text-xs tracking-[0.14em]">
      ${itemsHtml}
    </div>
  `;
}

async function loadRemoteArticles() {
  if (location.protocol === 'file:') return;
  try {
    const res = await fetch(ROOT_PREFIX + 'articles.json?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data?.items) ? data.items : []);
    if (list.length > 0) {
      ARTICLES = list.map(a => ({ ...a, cover: normalizeMediaPath(a.cover) }));
      renderJournalNavMenus();
      renderArticleSubTabs();
      renderArticles();
      renderArticleDetailPage();
    }
  } catch (e) {}
}

function renderArticles() {
  const grid = document.getElementById('articleGrid');
  if (!grid) return;
  const empty = document.getElementById('emptyArticleState');
  const list = ARTICLES.filter(a => {
    if (articleState.category !== 'all' && a.category !== articleState.category) return false;
    if (articleState.subCategory !== 'all' && (a.subCategory || '').trim() !== articleState.subCategory) return false;
    return true;
  });

  if (list.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  grid.innerHTML = list.map(a => {
    const catLabel = a.subCategory ? `${a.category} / ${a.subCategory}` : (a.category || '');
    return `
      <article class="group reveal-fade">
        <a href="articles/${encodeURIComponent(a.id)}.html" class="w-full text-left cursor-pointer block">
          <div class="reveal-curtain aspect-square bg-plasterDeep overflow-hidden border border-hairline">
            <img src="${a.cover || './images/tea_01.jpg'}" alt="${a.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000" />
          </div>
          <div class="pt-5 space-y-2.5 border-b border-hairline pb-6">
            <div class="text-xs tracking-[0.16em] text-stoneLight tabular-nums">${a.date || ''}・${catLabel}・${a.author || '嵐山器室'}</div>
            <h2 class="font-editorial text-xl sm:text-2xl text-ink group-hover:text-celadon transition-colors leading-snug">${a.title}</h2>
            <p class="text-xs sm:text-sm text-stone leading-relaxed line-clamp-2">${a.excerpt || ''}</p>
            <span class="arch-link text-xs tracking-[0.18em] text-ink pt-2">閱讀全文</span>
          </div>
        </a>
      </article>
    `;
  }).join('');
  observeScrollAnimations();
}

function renderArticleDetailPage() {
  const container = document.getElementById('articleDetail');
  if (!container) return;
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const idx = id ? ARTICLES.findIndex(x => x.id === id) : 0;
  const a = idx >= 0 ? ARTICLES[idx] : null;

  if (!a) {
    container.innerHTML = `
      <div class="py-20 text-center space-y-6 border-y border-hairline">
        <p class="font-editorial text-2xl text-ink">未尋得此篇文章</p>
        <a href="journal.html" class="arch-link text-xs tracking-[0.2em] text-celadon py-2">返回茶席誌</a>
      </div>
    `;
    return;
  }

  document.title = `${a.title}｜茶席誌｜嵐山器室 LANSHAN ATELIER`;
  const catLabel = a.subCategory ? `${a.category} / ${a.subCategory}` : (a.category || '');
  const backUrl = a.category
    ? `journal.html?cat=${encodeURIComponent(a.category)}${a.subCategory ? `&sub=${encodeURIComponent(a.subCategory)}` : ''}`
    : 'journal.html';

  const bodyHtml = Array.isArray(a.sections) && a.sections.length > 0
    ? renderEditorialSections(a.sections)
    : `<div class="space-y-6">${renderMarkdownBody(a.body || '')}</div>`;

  const prev = idx > 0 ? ARTICLES[idx - 1] : null;
  const next = idx < ARTICLES.length - 1 ? ARTICLES[idx + 1] : null;

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.18em] text-stoneLight">
        <a href="${backUrl}" class="arch-link text-ink hover:text-celadon py-1">← 返回${a.subCategory || a.category || '茶席誌'}</a>
        <div class="flex flex-wrap items-center gap-3">
          ${a.readTime ? `<span class="text-stone">${a.readTime}</span>` : ''}
          <span class="tabular-nums">${a.date || ''}・${catLabel}・${a.author || '嵐山器室'}</span>
        </div>
      </div>

      <h1 class="font-editorial text-3xl sm:text-[42px] font-normal text-ink leading-[1.32] pt-2">
        ${a.title}
      </h1>

      ${a.excerpt ? `<p class="text-sm sm:text-base text-stone leading-[1.95] border-l-2 border-celadon pl-5 py-1">${a.excerpt}</p>` : ''}

      ${a.cover ? `
        <div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline my-10">
          <img src="${a.cover}" alt="${a.title}" class="w-full h-full object-cover" />
        </div>
      ` : ''}

      <div class="pt-2">
        ${bodyHtml}
      </div>

      <nav aria-label="文章上下篇切換" class="mt-16 pt-10 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
        <div>
          ${prev ? `
            <div class="text-stoneLight tracking-[0.16em] mb-2">上一篇</div>
            <a href="article.html?id=${encodeURIComponent(prev.id)}" class="font-editorial text-base text-ink hover:text-celadon transition-colors block">${prev.title}</a>
          ` : ''}
        </div>
        <div class="sm:text-right">
          ${next ? `
            <div class="text-stoneLight tracking-[0.16em] mb-2">下一篇</div>
            <a href="article.html?id=${encodeURIComponent(next.id)}" class="font-editorial text-base text-ink hover:text-celadon transition-colors block">${next.title}</a>
          ` : ''}
        </div>
      </nav>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInlineMarkdown(text) {
  let out = escapeHtml(text);
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, src, title) => {
    const safeSrc = normalizeMediaPath(src);
    const caption = title || alt;
    return `<figure class="my-6 space-y-2"><img src="${safeSrc}" alt="${alt}" loading="lazy" class="w-full h-auto border border-hairline bg-plasterDeep" />${caption ? `<figcaption class="text-xs text-stoneLight tracking-wider">${caption}</figcaption>` : ''}</figure>`;
  });
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|[^)\s]+\.html[^)\s]*)\)/g, '<a href="$2" class="underline underline-offset-4 text-celadon hover:text-ink" target="_blank" rel="noopener noreferrer">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-medium text-ink">$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

function renderEditorialSections(sections) {
  return sections.map(sec => {
    if (!sec || !sec.type) return '';
    if (sec.type === 'prose') {
      const list = Array.isArray(sec.paragraphs)
        ? sec.paragraphs
        : String(sec.content || '').split(/\n\s*\n/).filter(Boolean);
      return `
        <div class="article-prose space-y-6">
          ${list.map((p, idx) => `<p class="${sec.dropCap && idx === 0 ? 'lead-drop' : ''}">${p}</p>`).join('')}
        </div>
      `;
    }
    if (sec.type === 'sectionHeading') {
      return `
        <div class="mt-14 mb-7 pt-8 border-t border-hairline">
          <div class="flex items-center gap-3 text-[11px] tracking-[0.24em] text-celadon uppercase">
            <span class="font-cormorant italic text-sm font-medium">${escapeHtml(sec.num || '')}</span>
            <span class="w-6 h-px bg-celadon/40"></span>
            <span>${escapeHtml(sec.en || '')}</span>
          </div>
          <div class="mt-2.5 inline-block">
            <h3 class="font-editorial text-2xl sm:text-[26px] text-ink leading-[1.45] font-normal tracking-wide">
              ${escapeHtml(sec.title || '')}
            </h3>
            <svg class="w-56 sm:w-64 h-3 mt-1.5 text-clay/75" viewBox="0 0 260 12" fill="none" aria-hidden="true">
              <path d="M1 7.2C24 6.1 58 4.8 96 5.1C138 5.4 182 6.9 224 5.8C239 5.4 251 4.9 259 4.5C251 5.3 238 6.1 223 6.6C180 7.9 136 6.6 95 6.3C57 6.0 24 7.0 1 7.6Z" fill="currentColor" />
              <path d="M18 9.6C68 8.3 128 8.6 196 9.3" stroke="rgb(var(--rgb-celadon))" stroke-opacity="0.4" stroke-width="0.6" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      `;
    }
    if (sec.type === 'quote') {
      const quoteText = sec.text || sec.content || '';
      return `<div class="article-prose"><blockquote>${quoteText}</blockquote></div>`;
    }
    if (sec.type === 'figure') {
      const safeSrc = normalizeMediaPath(sec.src);
      return `
        <figure class="my-12 space-y-3">
          <div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline">
            <img src="${safeSrc}" alt="${escapeHtml(sec.alt || sec.caption || '')}" loading="lazy" class="w-full h-full object-cover" />
          </div>
          <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.caption || '')}</figcaption>
        </figure>
      `;
    }
    if (sec.type === 'figureWide') {
      const safeSrc = normalizeMediaPath(sec.src);
      return `
        <figure class="my-14 sm:-mx-10 space-y-3">
          <div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline">
            <img src="${safeSrc}" alt="${escapeHtml(sec.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
          </div>
          <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed px-1">${escapeHtml(sec.caption || '')}</figcaption>
        </figure>
      `;
    }
    if (sec.type === 'diptych') {
      const leftSrc = normalizeMediaPath(sec.left?.src || '');
      const rightSrc = normalizeMediaPath(sec.right?.src || '');
      return `
        <div class="my-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <figure class="space-y-2.5">
            <div class="aspect-[4/3] bg-plasterDeep overflow-hidden border border-hairline">
              <img src="${leftSrc}" alt="${escapeHtml(sec.left?.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.left?.caption || '')}</figcaption>
          </figure>
          <figure class="space-y-2.5">
            <div class="aspect-[4/3] bg-plasterDeep overflow-hidden border border-hairline">
              <img src="${rightSrc}" alt="${escapeHtml(sec.right?.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.right?.caption || '')}</figcaption>
          </figure>
        </div>
      `;
    }
    if (sec.type === 'timelineNotes') {
      return `
        <aside class="my-14 space-y-8">
          <div class="text-[10px] tracking-[0.24em] text-celadon uppercase">${escapeHtml(sec.eyebrow || 'CHRONICLE')}</div>
          <div class="relative pl-7 sm:pl-9 border-l border-hairline space-y-8">
            ${(sec.milestones || []).map(m => `
              <div class="relative space-y-1.5">
                <span class="absolute -left-[33px] sm:-left-[41px] top-2 w-2 h-2 rounded-full bg-celadon ring-4 ring-plaster"></span>
                <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span class="font-editorial text-lg text-ink font-medium">${escapeHtml(m.stage || '')}</span>
                  <span class="font-editorial text-xs text-clay tracking-[0.1em]">${escapeHtml(m.subtitle || '')}</span>
                </div>
                <p class="text-sm text-stone leading-[1.95]">${escapeHtml(m.desc || '')}</p>
              </div>
            `).join('')}
          </div>
        </aside>
      `;
    }
    if (sec.type === 'magazineVisualSplit') {
      const leafSketch = `
        <svg class="w-12 h-12 text-celadon/80 shrink-0" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 36C12 22 22 12 36 10C34 24 26 34 12 36Z" />
          <path d="M12 36C19 29 26 22 35 11" />
          <path d="M21 27C22 23 23 20 26 18" stroke-opacity="0.6" />
          <path d="M18 30C22 29 25 28 28 25" stroke-opacity="0.6" />
        </svg>
      `;
      if (Array.isArray(sec.items) && sec.items.length > 0) {
        const itemsHtml = sec.items.map((item, idx) => `
          ${idx > 0 ? '<div class="w-16 h-px bg-hairline"></div>' : ''}
          <div class="space-y-2">
            <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span class="font-editorial text-lg ${idx % 2 === 0 ? 'text-clay' : 'text-celadon'} font-medium">${escapeHtml(item.label || '')}</span>
            </div>
            <p class="text-sm text-stone leading-[2]">${escapeHtml(item.detail || '')}</p>
          </div>
        `).join('');
        return `
          <aside class="my-14 relative pl-6 sm:pl-9 border-l border-celadon/40 space-y-8">
            <div class="flex items-center gap-4">
              ${leafSketch}
              <div>
                <div class="text-[10px] tracking-[0.24em] text-celadon uppercase">RITUAL NOTES・${escapeHtml(sec.title || '茶席時間手札')}</div>
                <div class="font-editorial text-lg text-ink mt-0.5">${escapeHtml(sec.title || '茶席時間手札')}</div>
              </div>
            </div>
            <div class="space-y-7">${itemsHtml}</div>
          </aside>
        `;
      }
      return `
        <aside class="my-14 relative pl-6 sm:pl-9 border-l border-celadon/40 space-y-8">
          <div class="flex items-center gap-4">
            ${leafSketch}
            <div>
              <div class="text-[10px] tracking-[0.24em] text-celadon uppercase">RITUAL NOTES・茶席時間手札</div>
              <div class="font-editorial text-lg text-ink mt-0.5">兩種溫度，各自盛開的碧螺春</div>
            </div>
          </div>

          <div class="space-y-7">
            <div class="space-y-2">
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span class="font-editorial text-lg text-clay font-medium">其一・${escapeHtml(sec.hot?.title || '溫潤熱沖')}</span>
                <span class="font-editorial text-sm text-ink tracking-[0.08em]">水溫 ${escapeHtml(sec.hot?.temp || '75–80°C')} ・ 置茶 ${escapeHtml(sec.hot?.ratio || '5g / 150ml')} ・ ${escapeHtml(sec.hot?.time || '首泡 45 秒')}</span>
              </div>
              <p class="text-sm text-stone leading-[2]">${sec.hot?.desc || ''}</p>
            </div>

            <div class="w-16 h-px bg-hairline"></div>

            <div class="space-y-2">
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span class="font-editorial text-lg text-celadon font-medium">其二・${escapeHtml(sec.cold?.title || '低溫冷萃')}</span>
                <span class="font-editorial text-sm text-ink tracking-[0.08em]">${escapeHtml(sec.cold?.temp || '4°C 冷藏')} ・ 置茶 ${escapeHtml(sec.cold?.ratio || '2g / 200ml')} ・ ${escapeHtml(sec.cold?.time || '靜置 6–8 小時')}</span>
              </div>
              <p class="text-sm text-stone leading-[2]">${sec.cold?.desc || ''}</p>
            </div>
          </div>
        </aside>
      `;
    }
    return '';
  }).join('');
}

function renderMarkdownBody(md) {
  const blocks = String(md || '').replace(/\r\n/g, '\n').split(/\n\s*\n/).filter(b => b.trim());
  return blocks.map(block => {
    const trimmed = block.trim();
    const imgOnly = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    if (imgOnly) {
      const alt = escapeHtml(imgOnly[1]);
      const safeSrc = escapeHtml(normalizeMediaPath(imgOnly[2]));
      const caption = escapeHtml(imgOnly[3] || imgOnly[1]);
      return `<figure class="my-8 space-y-2"><img src="${safeSrc}" alt="${alt}" loading="lazy" class="w-full h-auto border border-hairline bg-plasterDeep" />${caption ? `<figcaption class="text-xs text-stoneLight tracking-wider">${caption}</figcaption>` : ''}</figure>`;
    }
    if (trimmed.startsWith('### ')) {
      return `<h3 class="font-editorial text-xl sm:text-2xl text-ink pt-4">${formatInlineMarkdown(trimmed.slice(4))}</h3>`;
    }
    if (trimmed.startsWith('## ')) {
      return `<h2 class="font-editorial text-2xl sm:text-3xl text-ink pt-6">${formatInlineMarkdown(trimmed.slice(3))}</h2>`;
    }
    if (trimmed.startsWith('> ')) {
      const quoteText = trimmed.split('\n').map(l => l.replace(/^>\s?/, '')).join('<br />');
      return `<blockquote class="border-l-2 border-celadon pl-5 py-1 text-sm sm:text-base text-stone italic leading-[1.9]">${formatInlineMarkdown(quoteText).replace(/&lt;br \/&gt;/g, '<br />')}</blockquote>`;
    }
    if (trimmed.split('\n').every(l => /^[-*]\s+/.test(l.trim()))) {
      const items = trimmed.split('\n').map(l => `<li>${formatInlineMarkdown(l.trim().replace(/^[-*]\s+/, ''))}</li>`).join('');
      return `<ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-stone leading-[1.9]">${items}</ul>`;
    }
    return `<p class="text-sm sm:text-base text-stone leading-[2]">${formatInlineMarkdown(trimmed).replace(/\n/g, '<br />')}</p>`;
  }).join('');
}

function initThemeToggle() {
  const btn = document.getElementById('themeToggleBtn');
  const root = document.documentElement;
  const syncUI = () => {
    const isDark = root.classList.contains('theme-dark');
    if (btn) {
      btn.textContent = isDark ? '白色' : '深色';
      btn.setAttribute('aria-pressed', String(isDark));
    }
  };
  syncUI();
  btn?.addEventListener('click', () => {
    const isDark = root.classList.toggle('theme-dark');
    try { localStorage.setItem('lanshan_theme', isDark ? 'dark' : 'light'); } catch (e) {}
    syncUI();
  });
}

let lenisInstance = null;

function pauseSmoothScroll() {
  if (lenisInstance) lenisInstance.stop();
}

function resumeSmoothScroll() {
  if (lenisInstance) lenisInstance.start();
}

function initLenisAndGSAP() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.15,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = time => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }
}

function initHorizontalShowcase() {
  const section = document.getElementById('horizontalShowcase');
  const track = document.getElementById('horizontalTrack');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!section || !track || reduced || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    const getScrollDistance = () => Math.max(0, track.scrollWidth - (section.querySelector('.max-w-\\[1400px\\]')?.clientWidth || window.innerWidth) + 48);
    gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => `+=${Math.max(400, getScrollDistance())}`,
        invalidateOnRefresh: true
      }
    });
  });
}

function initVesselSequenceCanvas() {
  const canvas = document.getElementById('vesselSequenceCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const BENCH_PRESETS = {
    p1: {
      id: 'p1',
      title: '懷汝天青開片蓋碗',
      meta: '景德鎮手拉坯・宋式汝窯釉・145ml',
      desc: '以宋代天青色為藍本，碗壁厚度適中、重心穩當。瓷質不吸茶香，隨熱水傾注與茶湯浸潤，細密開片逐漸浮現金絲光澤。',
      temp: '92°C',
      maxSec: 45,
      pairing: '適配：高山烏龍、文山包種、白茶',
      dryImg: './images/p1.jpg',
      wetImg: './images/tea_01.jpg',
      stages: [
        { at: 0, swatch: 'rgba(218, 212, 190, 0.35)', name: '溫器清泉', note: '靜觀乾器天青釉面與微撇口沿比例，沸水溫碗醒胎。' },
        { at: 0.35, swatch: 'rgba(214, 197, 134, 0.68)', name: '初舒蜜綠', note: '92°C 沿碗壁環注，清香型烏龍葉片舒展，花果氣上揚。' },
        { at: 0.78, swatch: 'rgba(206, 174, 96, 0.92)', name: '金黃透亮', note: '45 秒茶湯飽滿透亮，三指執碗微傾，俐落斷水不燙手。' }
      ]
    },
    p2: {
      id: 'p2',
      title: '小品圓潤朱泥水平壺',
      meta: '宜興黃龍山原礦・全手工拍打・120ml',
      desc: '高收縮率原礦朱泥結晶度高，聚熱逼香效果極佳。120ml 精巧腹徑專為一至二人工夫快沖節奏打造，出水圓潤如柱。',
      temp: '95°C',
      maxSec: 7,
      pairing: '適配：鐵觀音、凍頂烏龍、鳳凰單叢',
      dryImg: './images/p2.jpg',
      wetImg: './images/tea_02.jpg',
      stages: [
        { at: 0, swatch: 'rgba(218, 212, 190, 0.35)', name: '溫壺聚熱', note: '細賞原礦朱泥溫潤橘紅肌理與水平壺嘴、壺把平衡比例。' },
        { at: 0.35, swatch: 'rgba(212, 152, 82, 0.75)', name: '高溫逼香', note: '95°C 高沖注水並淋壺追熱，瞬間激發單叢與焙火烏龍山韻。' },
        { at: 0.78, swatch: 'rgba(196, 122, 52, 0.95)', name: '琥珀金湯', note: '7 秒快沖即刻出湯，茶湯稠滑飽滿，收水乾脆不流口水。' }
      ]
    },
    p3: {
      id: 'p3',
      title: '山霧老岩泥側把壺',
      meta: '台灣天然岩礦・三次還原燒・130ml 孤品',
      desc: '經三次高溫還原燒成，表面呈現如山岩雨後般深邃顆粒肌理。雙重氣孔結構能柔化水質、收攏老茶燥氣。',
      temp: '98°C',
      maxSec: 50,
      pairing: '適配：熟普洱、陳年老茶、炭焙烏龍',
      dryImg: './images/p3.jpg',
      wetImg: './images/tea_03.jpg',
      stages: [
        { at: 0, swatch: 'rgba(218, 212, 190, 0.35)', name: '岩礦醒胎', note: '近觀三次還原燒天然岩礦斑點與符合人體工學的側把角度。' },
        { at: 0.35, swatch: 'rgba(168, 92, 62, 0.78)', name: '氣孔柔水', note: '98°C 沸水直注，天然岩礦微孔修飾水質銳利感，茶氣沉穩。' },
        { at: 0.78, swatch: 'rgba(124, 46, 32, 0.96)', name: '瑪瑙紅濃', note: '50 秒出湯色澤如紅酒瑪瑙，入口醇厚甘潤、喉底綿長回甘。' }
      ]
    },
    p4: {
      id: 'p4',
      title: '直紋高硼矽公道杯組',
      meta: '口吹耐熱玻璃・景德鎮薄胎白瓷雙杯・220ml',
      desc: '茶席分茶勻湯的核心器皿。直紋光學折射能細膩放大茶湯濃淡層次，鷹嘴設計令每一巡分茶皆精準斷水。',
      temp: '88°C',
      maxSec: 30,
      pairing: '適配：全茶類勻湯・東方美人・綠茶觀色',
      dryImg: './images/p4.jpg',
      wetImg: './images/tea_04.jpg',
      stages: [
        { at: 0, swatch: 'rgba(218, 212, 190, 0.35)', name: '澄明直紋', note: '口吹高硼矽耐熱玻璃輕盈透亮，搭配薄胎甜白瓷聞香小杯。' },
        { at: 0.35, swatch: 'rgba(209, 178, 108, 0.72)', name: '光影觀湯', note: '茶湯傾入公道杯中均勻濃淡，直紋壁面折射出溫潤光柵。' },
        { at: 0.78, swatch: 'rgba(198, 146, 74, 0.92)', name: '三巡勻分', note: '鷹嘴低斟分入雙白瓷杯，白胎襯托琥珀湯色，聚香不散。' }
      ]
    }
  };

  let activePreset = BENCH_PRESETS.p1;
  let progress = 0;
  let simRaf = null;
  const imgCache = new Map();

  const scrubRange = document.getElementById('brewScrubRange');
  const rulerTicksWrap = document.getElementById('brewRulerTicks');
  const tickEls = [];
  const TICK_COUNT = 29;

  if (rulerTicksWrap) {
    rulerTicksWrap.innerHTML = '';
    for (let i = 0; i < TICK_COUNT; i++) {
      const span = document.createElement('span');
      span.className = 'brew-tick' + (i % 7 === 0 ? ' is-major' : '');
      rulerTicksWrap.appendChild(span);
      tickEls.push(span);
    }
  }

  const updateRulerFisheye = (normProgress, hoverNorm = null) => {
    if (!tickEls.length) return;
    const focusCenter = hoverNorm !== null ? hoverNorm : normProgress;
    tickEls.forEach((el, idx) => {
      const pos = idx / (TICK_COUNT - 1);
      const dist = Math.abs(pos - focusCenter);
      const influence = Math.max(0, 1 - dist / 0.18);
      const baseH = idx % 7 === 0 ? 13 : 7;
      const swellH = Math.round(baseH + influence * influence * 17);
      el.style.height = `${swellH}px`;
      el.classList.toggle('is-passed', pos <= normProgress + 0.005);
      el.classList.toggle('is-cursor', Math.abs(pos - normProgress) < 0.022);
    });
  };

  const getCachedImage = src => {
    if (imgCache.has(src)) return imgCache.get(src);
    const img = new Image();
    img.onload = () => render();
    img.src = src;
    imgCache.set(src, img);
    return img;
  };

  Object.values(BENCH_PRESETS).forEach(p => {
    getCachedImage(p.dryImg);
    if (iOrWet(p)) getCachedImage(p.wetImg);
  });
  function iOrWet(p) { return p && p.wetImg; }

  const drawCover = (img, alpha = 1, clipLeftRatio = 0) => {
    if (!img || !img.complete || !img.naturalWidth) return;
    const w = canvas.width;
    const h = canvas.height;
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = w / h;
    let dw = w, dh = h, dx = 0, dy = 0;
    if (ir > cr) {
      dh = h;
      dw = h * ir;
      dx = (w - dw) / 2;
    } else {
      dw = w;
      dh = w / ir;
      dy = (h - dh) / 2;
    }
    ctx.save();
    if (clipLeftRatio > 0) {
      ctx.beginPath();
      ctx.rect(0, 0, w * clipLeftRatio, h);
      ctx.clip();
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
  };

  const updateTelemetryUI = () => {
    const p = Math.min(1, Math.max(0, progress));
    const sec = Math.round(p * activePreset.maxSec);
    const secStr = String(sec).padStart(2, '0');

    const timerEl = document.getElementById('benchTimerSec');
    if (timerEl) timerEl.textContent = secStr;

    const stageBadge = document.getElementById('benchStageBadge');
    const stageLabel = p < 0.15 ? '乾器靜觀' : (p < 0.75 ? '注水浸潤' : '茶湯盈席');
    if (stageBadge) stageBadge.textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%・${stageLabel}`;

    let activeStage = activePreset.stages[0];
    for (const st of activePreset.stages) {
      if (p >= st.at) activeStage = st;
    }
    const swatchEl = document.getElementById('benchLiquorSwatch');
    const liquorNameEl = document.getElementById('benchLiquorName');
    const noteEl = document.getElementById('benchStageNote');
    if (swatchEl) swatchEl.style.backgroundColor = activeStage.swatch;
    if (liquorNameEl) liquorNameEl.textContent = activeStage.name;
    if (noteEl) noteEl.textContent = activeStage.note;

    if (scrubRange && document.activeElement !== scrubRange) {
      scrubRange.value = String(Math.round(p * 100));
    }
    updateRulerFisheye(p);
  };

  const render = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.max(300, Math.round(rect.width * dpr));
    const targetH = Math.max(225, Math.round(rect.height * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const dryImg = getCachedImage(activePreset.dryImg);
    const wetImg = getCachedImage(activePreset.wetImg);
    const p = Math.min(1, Math.max(0, progress));

    drawCover(dryImg, 1, 0);
    if (p > 0.005) {
      // Smooth hybrid wipe + atmospheric cross-dissolve
      drawCover(wetImg, Math.min(1, p * 0.65), 0);
      drawCover(wetImg, 1, p);

      // Crisp architectural hairline cursor on the canvas
      if (p > 0.02 && p < 0.98) {
        const lineX = Math.round(canvas.width * p);
        ctx.save();
        ctx.strokeStyle = 'rgba(244, 241, 234, 0.72)';
        ctx.lineWidth = Math.max(1, dpr);
        ctx.beginPath();
        ctx.moveTo(lineX, 0);
        ctx.lineTo(lineX, canvas.height);
        ctx.stroke();
        ctx.restore();
      }
    }
    updateTelemetryUI();
  };

  const stopSimulation = () => {
    if (simRaf) {
      cancelAnimationFrame(simRaf);
      simRaf = null;
    }
    const textEl = document.getElementById('simulateBrewText');
    const iconEl = document.getElementById('simulateBrewIcon');
    if (textEl) textEl.textContent = progress >= 0.98 ? '重新試沖' : '注水試沖';
    if (iconEl) iconEl.textContent = '●';
  };

  const selectBenchPreset = id => {
    const next = BENCH_PRESETS[id];
    if (!next) return;
    stopSimulation();
    activePreset = next;
    progress = 0;

    document.querySelectorAll('.bench-vessel-tab').forEach(btn => {
      const active = btn.dataset.benchId === id;
      btn.setAttribute('aria-selected', String(active));
      btn.className = active
        ? 'bench-vessel-tab is-active px-3.5 py-2.5 border border-ink bg-ink text-plaster transition-colors cursor-pointer min-h-[44px]'
        : 'bench-vessel-tab px-3.5 py-2.5 border border-hairline bg-plaster text-stone hover:text-ink transition-colors cursor-pointer min-h-[44px]';
    });

    const setTxt = (elId, txt) => {
      const el = document.getElementById(elId);
      if (el) el.textContent = txt;
    };
    setTxt('benchMeta', next.meta);
    setTxt('benchTitle', next.title);
    setTxt('benchDesc', next.desc);
    setTxt('benchTemp', next.temp);
    setTxt('benchPairingBadge', next.pairing);
    setTxt('brewRulerMaxLabel', `茶湯出湯 (${next.maxSec}s)`);

    const openBtn = document.getElementById('benchOpenCardBtn');
    if (openBtn) openBtn.setAttribute('onclick', `openProductModal('${next.id}')`);

    render();
  };

  document.querySelectorAll('.bench-vessel-tab').forEach((btn, idx, arr) => {
    btn.addEventListener('click', () => selectBenchPreset(btn.dataset.benchId));
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const target = e.key === 'ArrowRight' ? arr[(idx + 1) % arr.length] : arr[(idx - 1 + arr.length) % arr.length];
        target.focus();
        selectBenchPreset(target.dataset.benchId);
      }
    });
  });

  if (scrubRange) {
    const onRange = e => {
      stopSimulation();
      progress = Number(e.target.value) / 100;
      render();
    };
    scrubRange.addEventListener('input', onRange);
    scrubRange.addEventListener('change', onRange);
    scrubRange.addEventListener('pointermove', e => {
      const r = scrubRange.getBoundingClientRect();
      if (r.width > 0) {
        const hoverNorm = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        updateRulerFisheye(progress, hoverNorm);
      }
    });
    scrubRange.addEventListener('pointerleave', () => updateRulerFisheye(progress, null));
  }

  document.getElementById('simulateBrewBtn')?.addEventListener('click', () => {
    if (simRaf) {
      stopSimulation();
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      progress = progress >= 0.95 ? 0 : 1;
      render();
      stopSimulation();
      return;
    }
    const startVal = progress >= 0.96 ? 0 : progress;
    const duration = 3400 * (1 - startVal);
    const t0 = performance.now();
    const textEl = document.getElementById('simulateBrewText');
    const iconEl = document.getElementById('simulateBrewIcon');
    if (textEl) textEl.textContent = '注水浸潤中・點擊暫停';
    if (iconEl) iconEl.textContent = '◼';

    const step = now => {
      const elapsed = now - t0;
      const raw = Math.min(1, elapsed / Math.max(300, duration));
      const eased = 1 - Math.pow(1 - raw, 2.4);
      progress = startVal + (1 - startVal) * eased;
      render();
      if (raw < 1) {
        simRaf = requestAnimationFrame(step);
      } else {
        simRaf = null;
        stopSimulation();
      }
    };
    simRaf = requestAnimationFrame(step);
  });

  window.addEventListener('resize', render, { passive: true });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: canvas,
      start: 'top 82%',
      end: 'bottom 22%',
      scrub: 0.6,
      onUpdate: self => {
        if (!simRaf && !dragging) {
          progress = self.progress * 0.88;
          render();
        }
      }
    });
  }

  let dragging = false;
  let startX = 0;
  let startProgress = 0;
  canvas.addEventListener('pointerdown', e => {
    stopSimulation();
    dragging = true;
    startX = e.clientX;
    startProgress = progress;
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const delta = (e.clientX - startX) / Math.max(200, canvas.clientWidth * 0.75);
    progress = Math.min(1, Math.max(0, startProgress + delta));
    render();
  });
  const stopDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', stopDrag);
  canvas.addEventListener('pointercancel', stopDrag);

  updateRulerFisheye(0);
  render();
}

function setOdometerValue(el, newVal) {
  if (!el) return;
  const str = String(newVal);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    el.textContent = str;
    return;
  }
  const prevCols = el.querySelectorAll('.odo-col');
  if (prevCols.length !== str.length) {
    el.innerHTML = str.split('').map(ch => {
      if (!/\d/.test(ch)) return `<span>${ch}</span>`;
      const digits = Array.from({ length: 10 }, (_, d) => `<span>${d}</span>`).join('');
      return `<span class="odo-col"><span class="odo-strip" style="transform:translateY(-${Number(ch) * 10}%)">${digits}</span></span>`;
    }).join('');
    return;
  }
  str.split('').forEach((ch, idx) => {
    const strip = prevCols[idx]?.querySelector('.odo-strip');
    if (strip && /\d/.test(ch)) {
      strip.style.transform = `translateY(-${Number(ch) * 10}%)`;
    }
  });
}

function initHeroTeaRippleStage() {
  const stage = document.getElementById('heroRippleStage');
  const baseImg = document.getElementById('heroBaseImg');
  const crossImg = document.getElementById('heroCrossImg');
  if (!stage || !baseImg) return;

  const HERO_SEATS = [
    {
      productId: 'p1',
      eyebrow: '冬至茶席策展・壹席 晨霧清香',
      note: '宋式天青釉色溫潤不吸香，145ml 微撇口沿讓清香型高山烏龍與白茶的花果氣息如實舒展。',
      temp: 92,
      ml: 145,
      time: '首泡 45 秒',
      cta: '賞析此器：懷汝天青蓋碗',
      img: './images/hero.jpg'
    },
    {
      productId: 'p2',
      eyebrow: '冬至茶席策展・貳席 午焙逼香',
      note: '宜興黃龍山原礦朱泥高收縮結晶，120ml 小品腹徑聚熱迅捷，專為鐵觀音與鳳凰單叢快沖而生。',
      temp: 95,
      ml: 120,
      time: '7 秒斷水',
      cta: '賞析此器：小品圓潤朱泥水平壺',
      img: './images/tea_02.jpg'
    },
    {
      productId: 'p3',
      eyebrow: '冬至茶席策展・叁席 冬夜醇厚',
      note: '台灣天然岩礦經三次還原燒成，豐富微細氣孔柔化水質，將熟普洱與陳年老茶轉化得甘潤綿長。',
      temp: 98,
      ml: 130,
      time: '首泡 50 秒',
      cta: '賞析此器：山霧老岩泥側把壺',
      img: './images/tea_03.jpg'
    }
  ];

  const odoTemp = document.getElementById('heroOdoTemp');
  const odoMl = document.getElementById('heroOdoMl');
  setOdometerValue(odoTemp, 92);
  setOdometerValue(odoMl, 145);

  let currentSeatIdx = 0;
  let webglTransitionFn = null;

  const applySeatUI = (idx, rippleUv = { x: 0.5, y: 0.45 }) => {
    const seat = HERO_SEATS[idx];
    if (!seat) return;
    currentSeatIdx = idx;

    document.querySelectorAll('.hero-seat-btn').forEach((btn, i) => {
      const active = i === idx;
      btn.setAttribute('aria-selected', String(active));
      btn.classList.toggle('is-active', active);
      btn.className = active
        ? `hero-seat-btn is-active text-left py-3.5 ${i === 0 ? 'sm:pr-6' : i === 1 ? 'sm:px-6' : 'sm:pl-6'} border-t-2 border-plaster/85 transition-all cursor-pointer min-h-[48px] group`
        : `hero-seat-btn text-left py-3.5 ${i === 0 ? 'sm:pr-6' : i === 1 ? 'sm:px-6' : 'sm:pl-6'} border-t border-plaster/20 hover:border-plaster/50 transition-all cursor-pointer min-h-[48px] group`;
    });

    const eyebrowEl = document.getElementById('heroEyebrow');
    const noteEl = document.getElementById('heroDynamicNote');
    const timeEl = document.getElementById('heroSpecTime');
    const modalBtn = document.getElementById('heroModalBtn');

    if (eyebrowEl) eyebrowEl.textContent = seat.eyebrow;
    if (noteEl) {
      noteEl.style.opacity = '0.35';
      setTimeout(() => {
        noteEl.textContent = seat.note;
        noteEl.style.opacity = '1';
      }, 140);
    }
    setOdometerValue(odoTemp, seat.temp);
    setOdometerValue(odoMl, seat.ml);
    if (timeEl) timeEl.textContent = seat.time;
    if (modalBtn) {
      modalBtn.textContent = seat.cta;
      modalBtn.setAttribute('onclick', `openProductModal('${seat.productId}')`);
    }

    if (webglTransitionFn) {
      webglTransitionFn(seat.img, rippleUv);
    } else if (crossImg) {
      crossImg.src = seat.img;
      crossImg.style.opacity = '0.85';
      setTimeout(() => {
        baseImg.src = seat.img;
        crossImg.style.opacity = '0';
      }, 650);
    }
  };

  const seatBtns = Array.from(document.querySelectorAll('.hero-seat-btn'));
  seatBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (idx !== currentSeatIdx) {
        applySeatUI(idx, { x: 0.2 + idx * 0.3, y: 0.35 });
      }
    });
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % seatBtns.length : (idx - 1 + seatBtns.length) % seatBtns.length;
        seatBtns[nextIdx].focus();
        applySeatUI(nextIdx, { x: 0.2 + nextIdx * 0.3, y: 0.35 });
      }
    });
  });

  // Optional WebGL Tea-Surface Ripple & Pour Transition Shader
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
  if (reduced || lowCores || typeof THREE === 'undefined') return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch (e) {
    return;
  }

  const glCanvas = renderer.domElement;
  glCanvas.className = 'absolute inset-0 w-full h-full pointer-events-none opacity-0 transition-opacity duration-700';
  glCanvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(glCanvas);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const loader = new THREE.TextureLoader();
  const texCache = new Map();

  const loadCoverTex = (src, onReady) => {
    if (texCache.has(src)) {
      onReady?.(texCache.get(src));
      return texCache.get(src);
    }
    const tex = loader.load(src, loaded => {
      loaded.minFilter = THREE.LinearFilter;
      loaded.magFilter = THREE.LinearFilter;
      onReady?.(loaded);
    });
    texCache.set(src, tex);
    return tex;
  };

  loadCoverTex(HERO_SEATS[0].img, firstTex => {
    HERO_SEATS.slice(1).forEach(s => loadCoverTex(s.img));

    const getImgAspect = tex => {
      const im = tex?.image;
      return im && im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 16 / 9;
    };

    const uniforms = {
      uTexA: { value: firstTex },
      uTexB: { value: firstTex },
      uAspectStage: { value: stage.clientWidth / Math.max(1, stage.clientHeight) },
      uAspectA: { value: getImgAspect(firstTex) },
      uAspectB: { value: getImgAspect(firstTex) },
      uMix: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uPourOrigin: { value: new THREE.Vector2(0.5, 0.5) },
      uPourWave: { value: 2.0 }
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uAspectStage;
        uniform float uAspectA;
        uniform float uAspectB;
        uniform float uMix;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uHover;
        uniform vec2 uPourOrigin;
        uniform float uPourWave;
        varying vec2 vUv;

        vec2 coverUv(vec2 uv, float stageAsp, float imgAsp) {
          vec2 s = vec2(1.0);
          if (stageAsp > imgAsp) {
            s.y = imgAsp / stageAsp;
          } else {
            s.x = stageAsp / imgAsp;
          }
          return (uv - 0.5) * s + 0.5;
        }

        void main() {
          vec2 aspectVec = vec2(uAspectStage, 1.0);
          float dMouse = distance(vUv * aspectVec, uMouse * aspectVec);
          float cursorRipple = sin(dMouse * 30.0 - uTime * 3.6) * exp(-dMouse * 5.2) * 0.0075 * uHover;

          float dPour = distance(vUv * aspectVec, uPourOrigin * aspectVec);
          float ring = exp(-pow((dPour - uPourWave * 1.35) * 7.5, 2.0)) * (1.0 - smoothstep(0.0, 1.25, uPourWave));
          float pourRipple = sin((dPour - uPourWave * 1.35) * 38.0) * ring * 0.016;

          vec2 totalDisp = normalize(vUv - uMouse + 0.0001) * cursorRipple + normalize(vUv - uPourOrigin + 0.0001) * pourRipple;

          vec2 uvA = clamp(coverUv(vUv, uAspectStage, uAspectA) + totalDisp, 0.002, 0.998);
          vec2 uvB = clamp(coverUv(vUv, uAspectStage, uAspectB) + totalDisp * 1.2, 0.002, 0.998);

          vec4 colA = texture2D(uTexA, uvA);
          vec4 colB = texture2D(uTexB, uvB);
          vec4 col = mix(colA, colB, smoothstep(0.0, 1.0, uMix));

          float sheen = max(0.0, (cursorRipple + pourRipple) * 38.0);
          col.rgb += vec3(0.045, 0.048, 0.04) * sheen;
          col.rgb *= 0.86;
          gl_FragColor = vec4(col.rgb, 1.0);
        }
      `
    });

    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setSize(Math.round(rect.width * dpr), Math.round(rect.height * dpr), false);
      uniforms.uAspectStage.value = rect.width / rect.height;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let inView = true;
    let targetHover = 0;
    let mixActive = false;
    let mixStart = 0;
    let pourStart = -10;
    const clock = new THREE.Clock();

    const tick = () => {
      if (inView) {
        const now = clock.getElapsedTime();
        uniforms.uTime.value = now;
        uniforms.uHover.value += (targetHover - uniforms.uHover.value) * 0.065;

        if (now - pourStart < 1.5) {
          uniforms.uPourWave.value = (now - pourStart) / 1.35;
        } else {
          uniforms.uPourWave.value = 2.0;
        }

        if (mixActive) {
          const t = Math.min(1, (now - mixStart) / 0.85);
          uniforms.uMix.value = t;
          if (t >= 1) {
            uniforms.uTexA.value = uniforms.uTexB.value;
            uniforms.uAspectA.value = uniforms.uAspectB.value;
            uniforms.uMix.value = 0;
            mixActive = false;
          }
        }
        renderer.render(scene, camera);
      }
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        inView = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.02 });
      io.observe(stage);
    }

    glCanvas.classList.remove('opacity-0');
    requestAnimationFrame(tick);

    const heroSection = document.getElementById('hero');
    heroSection?.addEventListener('pointermove', e => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      uniforms.uMouse.value.set(
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height
      );
      targetHover = 1;
    }, { passive: true });

    heroSection?.addEventListener('pointerleave', () => {
      targetHover = 0;
    });

    stage.addEventListener('click', e => {
      const rect = stage.getBoundingClientRect();
      uniforms.uPourOrigin.value.set(
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height
      );
      pourStart = clock.getElapsedTime();
    });

    webglTransitionFn = (nextSrc, rippleUv) => {
      loadCoverTex(nextSrc, nextTex => {
        if (mixActive) {
          uniforms.uTexA.value = uniforms.uTexB.value;
          uniforms.uAspectA.value = uniforms.uAspectB.value;
        }
        uniforms.uTexB.value = nextTex;
        uniforms.uAspectB.value = getImgAspect(nextTex);
        uniforms.uMix.value = 0;
        uniforms.uPourOrigin.value.set(rippleUv.x, rippleUv.y);
        const now = clock.getElapsedTime();
        mixStart = now;
        pourStart = now;
        mixActive = true;
        baseImg.src = nextSrc;
      });
    };
  });
}

function initCardMicroParallaxAndRealms() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!reduced && canHover) {
    document.querySelectorAll('[data-tilt-card]').forEach(card => {
      const layers = card.querySelectorAll('[data-tilt-layer]');
      if (!layers.length) return;
      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        layers.forEach(img => {
          img.style.transform = `scale(1.04) translate(${(-nx * 5).toFixed(1)}px, ${(-ny * 5).toFixed(1)}px)`;
        });
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        layers.forEach(img => {
          img.style.transform = '';
        });
      });
    });
  }

  // Interactive Four-Realms Monograph Plate Preview
  const previewImg = document.getElementById('realmPreviewImg');
  const plateNo = document.getElementById('realmPlateNo');
  const plateCap = document.getElementById('realmPlateCaption');
  const realmCards = document.querySelectorAll('.realm-card');
  if (!realmCards.length) return;

  realmCards.forEach(card => {
    const activate = () => {
      realmCards.forEach(c => {
        const isSelf = c === card;
        c.classList.toggle('is-active', isSelf);
        c.classList.toggle('border-t-2', isSelf);
        c.classList.toggle('border-celadon', isSelf);
        c.classList.toggle('border-t', !isSelf);
        c.classList.toggle('border-hairline', !isSelf);
      });
      const nextSrc = card.dataset.realmImg;
      if (plateNo && card.dataset.realmPlate) plateNo.textContent = card.dataset.realmPlate;
      if (plateCap && card.dataset.realmCaption) plateCap.textContent = card.dataset.realmCaption;
      if (previewImg && nextSrc && !previewImg.getAttribute('src')?.endsWith(nextSrc.replace('./', ''))) {
        previewImg.classList.add('is-swapping');
        setTimeout(() => {
          previewImg.src = nextSrc;
          previewImg.onload = () => previewImg.classList.remove('is-swapping');
          setTimeout(() => previewImg.classList.remove('is-swapping'), 120);
        }, 140);
      }
    };
    card.addEventListener('pointerenter', activate);
    card.addEventListener('focus', activate);
  });
}

function bindMaterialCompareSlider() {
  const range = document.getElementById('materialCompareRange');
  const after = document.getElementById('materialCompareAfter');
  const divider = document.getElementById('materialCompareDivider');
  if (!range || !after || !divider) return;

  const update = val => {
    const pct = Math.min(100, Math.max(0, Number(val)));
    after.style.clipPath = `inset(0 0 0 ${pct}%)`;
    divider.style.left = `${pct}%`;
  };
  range.addEventListener('input', e => update(e.target.value));
  range.addEventListener('change', e => update(e.target.value));
  update(range.value);
}

function initExhibitionWaterShader() {
  const wrap = document.querySelector('[data-water-shader]');
  const img = wrap?.querySelector('img');
  if (!wrap || !img || typeof THREE === 'undefined') return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  if (reduced || !canHover || lowCores) return;

  const setup = () => {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch (e) {
      return;
    }
    const canvas = renderer.domElement;
    canvas.className = 'absolute inset-0 w-full h-full pointer-events-none opacity-0 transition-opacity duration-500';
    canvas.setAttribute('aria-hidden', 'true');
    wrap.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const loader = new THREE.TextureLoader();
    loader.load(img.currentSrc || img.src, texture => {
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;

      const uniforms = {
        uTexture: { value: texture },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uHover: { value: 0 }
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uTexture;
          uniform float uTime;
          uniform vec2 uMouse;
          uniform float uHover;
          varying vec2 vUv;
          void main() {
            vec2 uv = vUv;
            float dist = distance(uv, uMouse);
            float ripple = sin(dist * 28.0 - uTime * 3.5) * exp(-dist * 5.0) * 0.008 * uHover;
            vec2 displaced = clamp(uv + normalize(uv - uMouse + 0.0001) * ripple, 0.001, 0.999);
            vec4 col = texture2D(uTexture, displaced);
            col.rgb += vec3(0.03, 0.035, 0.03) * max(0.0, ripple * 45.0);
            gl_FragColor = col;
          }
        `
      });

      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      scene.add(mesh);

      const resize = () => {
        const rect = wrap.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        renderer.setSize(Math.max(100, Math.round(rect.width * dpr)), Math.max(100, Math.round(rect.height * dpr)), false);
      };
      resize();
      window.addEventListener('resize', resize, { passive: true });

      let targetHover = 0;
      let rafId = null;
      const clock = new THREE.Clock();

      const animate = () => {
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uHover.value += (targetHover - uniforms.uHover.value) * 0.06;
        renderer.render(scene, camera);
        if (uniforms.uHover.value > 0.005 || targetHover > 0) {
          rafId = requestAnimationFrame(animate);
        } else {
          canvas.classList.add('opacity-0');
          rafId = null;
        }
      };

      wrap.addEventListener('pointermove', e => {
        const rect = wrap.getBoundingClientRect();
        uniforms.uMouse.value.set(
          (e.clientX - rect.left) / rect.width,
          1.0 - (e.clientY - rect.top) / rect.height
        );
        targetHover = 1;
        canvas.classList.remove('opacity-0');
        if (!rafId) rafId = requestAnimationFrame(animate);
      }, { passive: true });

      wrap.addEventListener('pointerleave', () => {
        targetHover = 0;
      });
    });
  };

  if (img.complete) setup();
  else img.addEventListener('load', setup, { once: true });
}

function initFloatingFilterPill() {
  const pill = document.getElementById('floatingFilterPill');
  const section = document.getElementById('collection');
  if (!pill || !section) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollToCollection = () => {
    const y = Math.max(0, section.offsetTop - 20);
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  };

  const togglePill = () => {
    if (window.scrollY > 300) {
      pill.classList.remove('is-hidden');
      pill.classList.add('is-visible');
    } else {
      pill.classList.add('is-hidden');
      pill.classList.remove('is-visible');
    }
  };
  window.addEventListener('scroll', togglePill, { passive: true });
  togglePill();

  pill.querySelectorAll('.float-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.floatCat;
      updateFilterUI();
      renderProducts();
      scrollToCollection();
    });
  });

  document.getElementById('floatTopBtn')?.addEventListener('click', scrollToCollection);
}
