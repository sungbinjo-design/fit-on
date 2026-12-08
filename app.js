/* FIT:ON — prototype (monochrome + yellow) */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const won = n => n.toLocaleString('ko-KR') + '원';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- brand ---------- */
const LEAF = 'M79,41.5C70,39 56,34 47,28.5C40,24 38.5,15 41,9.5C44,3 50,1.5 54,1.5C61,1.5 66,6 68,12C70.5,19 73,27 75.5,33C77,37 78,39.5 79,41.5Z';
const S_SHAPE = 'M18,1.2C25,.8 29,5 31,10C33,16 36.5,23.5 42,28.2C45.5,31 50,33.5 55,35.5C61,38 66.5,41.5 68,47C69.5,52.5 66.5,58 61,58.3C54,58.7 50,54.5 48,49.5C46,43.5 42.5,36 37,31.3C33.5,28.5 29,26 24,24C18,21.5 12.5,18 11,12.5C9.5,7 12.5,1.5 18,1.2Z';
const MARK = `<svg class="mark" viewBox="0 0 80 60" aria-hidden="true"><path d="${S_SHAPE}"/><path d="${LEAF}"/><path d="${LEAF}" transform="rotate(180 39.5 29.75)"/></svg>`;
const LOGO = `${MARK}<span>FIT:ON</span>`;

const ICONS = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  won: '<path d="M4 7l3 10 3-8 2 0 2 8 3-10M3 11h18M3 14h18"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
  ruler: '<path d="M3 15 15 3l6 6L9 21l-6-6Z"/><path d="m7 11 2 2M10 8l2 2M13 5l2 2M4 14l2 2"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- data ---------- */
const STATE = '빈티지 특유의 사용감이 있는 상품입니다. 상태와 실측은 시연용 예시입니다.';
const products = [
  { id: 1, brand: 'Levi’s', name: '90s 미드 워시 데님 재킷', type: '재킷', size: 'S', country: '미국', store: 'eBay', price: 78000, measure: [49, 55, 64, 59], photos: 2 },
  { id: 2, brand: 'Puma', name: '그레이 로고 스웨트셔츠', type: '스웨트셔츠', size: 'L', country: '일본', store: '2nd STREET', price: 52000, measure: [49, 55, 64, 59], photos: 2 },
  { id: 3, brand: 'Carhartt', name: '브라운 후디드 워크 재킷', type: '재킷', size: 'L', country: '미국', store: 'Grailed', price: 128000, measure: [49, 55, 64, 59], photos: 2 },
  { id: 4, brand: 'Levi’s', name: '501 스트레이트 데님 팬츠', type: '팬츠', size: 'XL', country: '일본', store: 'RAGTAG', price: 68000, measure: [40, 30, 106, 21], photos: 2 },
  { id: 5, brand: 'Champion', name: '핑크 리버스 위브 스웨트셔츠', type: '스웨트셔츠', size: 'S', country: '미국', store: 'eBay', price: 59000, measure: [49, 55, 64, 59], photos: 1 },
  { id: 6, brand: 'Levi’s', name: '다크 워시 데님 재킷', type: '재킷', size: 'S', country: '일본', store: '2nd STREET', price: 95000, measure: [49, 55, 64, 59], photos: 2 },
  { id: 7, brand: 'Levi’s', name: '505 스트레이트 데님 팬츠', type: '팬츠', size: 'M', country: '미국', store: 'Grailed', price: 62000, measure: [40, 30, 106, 21], photos: 2 },
  { id: 8, brand: 'FUBU × NBA', name: '뉴욕 닉스 스웨트셔츠', type: '스웨트셔츠', size: 'L', country: '일본', store: 'RAGTAG', price: 59000, measure: [49, 55, 64, 59], photos: 2 },
  { id: 9, brand: 'Carhartt', name: '블랙 쇼어라인 후드 재킷', type: '재킷', size: 'L', country: '미국', store: 'eBay', price: 72000, measure: [49, 55, 64, 59], photos: 2 },
  { id: 10, brand: 'Polo Ralph Lauren', name: '그레이 빅 포니 스웨트셔츠', type: '스웨트셔츠', size: 'XL', country: '일본', store: '2nd STREET', price: 75000, measure: [49, 55, 64, 59], photos: 2 },
  { id: 11, brand: 'Guess', name: '워시드 스트레이트 데님 팬츠', type: '팬츠', size: 'L', country: '미국', store: 'Grailed', price: 82000, measure: [40, 30, 106, 21], photos: 2 },
  { id: 12, brand: 'Levi’s', name: '멀티포켓 데님 팬츠', type: '팬츠', size: 'M', country: '일본', store: 'RAGTAG', price: 56000, measure: [40, 30, 106, 21], photos: 2 }
].map(p => ({ ...p, photos: Array.from({ length: p.photos }, (_, i) => `assets/listing-${p.id}-${i}.jpg`) }));
const byId = id => products.find(p => p.id === id);

const CATS = [
  { type: '재킷', en: 'Jackets', desc: '데님부터 워크웨어까지,<br>오래 입을 아우터.', pid: 6 },
  { type: '스웨트셔츠', en: 'Sweats', desc: '로고와 컬러로 완성하는<br>90s 무드.', pid: 10 },
  { type: '팬츠', en: 'Pants', desc: '시간이 만든 워싱,<br>스트레이트 데님.', pid: 11 }
];
const COUNTRY_EN = { '미국': 'USA', '일본': 'JAPAN' };
const LOCAL = 7000, INTL = 18000;
const fee = p => { const agency = Math.round(p.price * 0.1); return { agency, first: p.price + LOCAL + agency, total: p.price + LOCAL + agency + INTL }; };

/* ---------- state ---------- */
const EMPTY_FILTERS = () => ({ q: '', type: '전체', country: '전체', size: '전체' });
const EMPTY_DRAFT = () => ({ name: '', phone: '', address: '', a: false, b: false });
let filters = EMPTY_FILTERS();
let draft = EMPTY_DRAFT();
let lastRoute = '';
let demoOpen = false;
let scrollToShop = false;
const load = (k, ok) => { try { const v = JSON.parse(localStorage.getItem(k)); return ok(v) ? v : null; } catch { return null; } };
let order = load('fiton-order', o => o && byId(o.productId) && Number.isInteger(o.step) && o.step >= 0 && o.step <= 5);
let wish = new Set(load('fiton-wish', Array.isArray) || []);
const save = () => { try { order ? localStorage.setItem('fiton-order', JSON.stringify(order)) : localStorage.removeItem('fiton-order'); localStorage.setItem('fiton-wish', JSON.stringify([...wish])); } catch {} };

/* ---------- cut-out: removes the flat #ECECEC studio background so garments float ---------- */
const cutCache = new Map();
function cutout(src) {
  if (cutCache.has(src)) return cutCache.get(src);
  const job = new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => {
      try {
        const w = im.naturalWidth, h = im.naturalHeight;
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.drawImage(im, 0, 0);
        const data = ctx.getImageData(0, 0, w, h), d = data.data;
        const BG = 236, TOL = 14;
        const isBg = i => Math.abs(d[i] - BG) <= TOL && Math.abs(d[i + 1] - BG) <= TOL && Math.abs(d[i + 2] - BG) <= TOL;
        const seen = new Uint8Array(w * h), stack = [];
        const push = (x, y) => { const k = y * w + x; if (!seen[k] && isBg(k * 4)) { seen[k] = 1; stack.push(k); } };
        for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
        for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
        while (stack.length) {
          const k = stack.pop(), x = k % w, y = (k / w) | 0;
          d[k * 4 + 3] = 0;
          if (x > 0) push(x - 1, y);
          if (x < w - 1) push(x + 1, y);
          if (y > 0) push(x, y - 1);
          if (y < h - 1) push(x, y + 1);
        }
        for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
          const k = y * w + x; if (seen[k]) continue;
          if (seen[k - 1] || seen[k + 1] || seen[k - w] || seen[k + w]) d[k * 4 + 3] = 150;
        }
        ctx.putImageData(data, 0, 0);
        resolve(cv.toDataURL('image/png'));
      } catch (e) { reject(e); }
    };
    im.onerror = reject;
    im.src = src;
  });
  cutCache.set(src, job);
  return job;
}
function applyCutouts(root = document) {
  root.querySelectorAll('img[data-cut]').forEach(el => {
    const src = el.dataset.cut; el.removeAttribute('data-cut');
    cutout(src).then(url => { el.src = url; el.classList.add('cut'); })
      .catch(() => { el.src = src; el.classList.add('cut-fallback'); });
  });
}

/* ---------- partials ---------- */
const img = (src, alt, cls = '') => `<img class="${cls}" src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const cutImg = (src, alt, cls = '') => `<img class="${cls}" data-cut="${src}" alt="${esc(alt)}" decoding="async">`;

const costRows = p => `
  <div class="row"><span>상품대금</span><b>${won(p.price)}</b></div>
  <div class="row"><span>현지 배송비</span><b>${won(LOCAL)}</b></div>
  <div class="row"><span>구매대행 수수료 <small>상품가의 10%</small></span><b>${won(fee(p).agency)}</b></div>
  <div class="row"><span>예상 국제배송비</span><b>${won(INTL)}</b></div>`;

const mini = p => `
  <div class="mini">
    <div class="tile">${img(p.photos[0], p.brand + ' ' + p.name)}</div>
    <div>
      <div class="eyebrow">${esc(p.brand)}</div>
      <div class="mini-name">${esc(p.name)}</div>
      <div class="muted">${p.size} · ${p.country} / ${p.store}</div>
    </div>
  </div>`;

const heartBtn = (p, cls = '') => `<button class="heart ${cls} ${wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="위시리스트에 담기">${icon('heart')}</button>`;

function card(p, i) {
  return `
  <article class="card" style="--i:${i}">
    <a href="#/product/${p.id}" class="tile ${p.photos.length > 1 ? 'has-alt' : ''}" aria-label="${esc(p.brand + ' ' + p.name)}">
      ${img(p.photos[0], p.brand + ' ' + p.name, 'main')}
      ${p.photos[1] ? img(p.photos[1], '', 'alt') : ''}
      <span class="origin">${COUNTRY_EN[p.country]} · ${p.store}</span>
      <span class="quick">View item ${icon('arrow')}</span>
    </a>
    ${heartBtn(p)}
    <a href="#/product/${p.id}" class="card-body">
      <div class="card-top"><span class="eyebrow">${esc(p.brand)}</span><span class="size">${p.size}</span></div>
      <div class="card-name">${esc(p.name)}</div>
      <div class="card-price">${won(p.price)}</div>
    </a>
  </article>`;
}

/* ---------- pages ---------- */
function shop() {
  const hero = byId(4);
  return `
  <section class="hero grain">
    <div class="wrap hero-inner">
      <p class="hero-tag">Switch on<br>your next<br>vintage.</p>
      <h1 class="hero-word" aria-label="FIT:ON">FIT<span>:</span>ON</h1>
      <a class="hero-figure" href="#/product/${hero.id}" aria-label="${esc(hero.brand + ' ' + hero.name)} 보기">
        ${cutImg(hero.photos[0], hero.brand + ' ' + hero.name)}
      </a>
      <div class="hero-actions">
        <a class="btn" href="#shop" data-scroll-shop>Shop now</a>
        <a class="text-link" href="#how" data-scroll="#how">How it works</a>
      </div>
      <a class="hero-price" href="#/product/${hero.id}"><span class="tag">Now on</span>${esc(hero.brand)} ${esc(hero.name)}<b>${won(hero.price)}</b></a>
      <p class="hero-side">New arrivals<br>USA · Japan<br>2026</p>
    </div>
  </section>

  <section class="cats" aria-label="카테고리">
    <div class="wrap cats-inner">
      ${CATS.map(c => `
        <button class="cat" data-cat="${c.type}">
          <span class="tile">${img(byId(c.pid).photos[0], '')}</span>
          <span class="cat-text">
            <strong>${c.en}</strong>
            <span>${c.desc}</span>
            <em>Shop ${c.en} ${icon('arrow')}</em>
          </span>
        </button>`).join('')}
    </div>
  </section>

  <section class="banner grain" id="how">
    <div class="wrap banner-inner">
      <div class="banner-copy">
        <div class="kicker">Why FIT:ON</div>
        <h2>패션의<br>스위치를 켜다.</h2>
        <p>여러 사이트와 서비스를 따로 거쳐야 했던 해외 빈티지 구매.<br>FIT:ON에서 탐색부터 국내 수령까지 한 번에.</p>
        <ol class="flow">
          ${['상품 통합검색', '구매대행 신청', '재고·금액 확인', '원화 결제·해외 구매', '해외 창고 입고', '국제 배송·수령'].map((s, i) => `<li><span>${i + 1}</span>${s}</li>`).join('')}
        </ol>
        <a class="btn" href="#shop" data-scroll-shop>Explore collection</a>
      </div>
      <div class="banner-visual" aria-hidden="true">
        ${cutImg(byId(1).photos[1], '', 'b1')}
        ${cutImg(byId(9).photos[0], '', 'b2')}
        <span class="sticker">상품 탐색 → 구매대행 → 국내 배송</span>
      </div>
    </div>
  </section>

  <section class="features" aria-label="서비스 특징">
    <div class="wrap features-inner">
      ${[['search', '통합검색', '여러 판매처를 한눈에 비교'], ['won', '원화 구매대행', '외화 결제 없이 원화로'], ['truck', '배송 통합 관리', '해외 창고부터 국내 수령까지'], ['ruler', '실측 정보 제공', '사이즈 걱정 없는 빈티지']]
        .map(([ic, t, d]) => `<div class="feature">${icon(ic)}<div><strong>${t}</strong><span>${d}</span></div></div>`).join('')}
    </div>
  </section>

  <section class="shop wrap" id="shop">
    <div class="shop-head">
      <h2>The Edit <span>이번 주 셀렉션</span></h2>
      <button class="text-link" id="view-all">View all</button>
    </div>
    <div class="toolbar">
      <form class="search" id="search-form" role="search">
        ${icon('search')}
        <input id="search" aria-label="상품 검색" placeholder="브랜드, 아이템 검색 (예: 리바이스)" value="${esc(filters.q)}" autocomplete="off">
        <button type="submit" class="search-go">검색</button>
      </form>
      <div class="filters" aria-label="상품 필터">
        <div class="tabs" role="tablist">
          ${['전체', '재킷', '스웨트셔츠', '팬츠'].map(x => `<button class="tab ${filters.type === x ? 'on' : ''}" role="tab" aria-selected="${filters.type === x}" data-type="${x}">${x}</button>`).join('')}
        </div>
        <div class="selects">
          <label class="select"><span>국가</span><select id="country">${['전체', '미국', '일본'].map(x => `<option value="${x}" ${filters.country === x ? 'selected' : ''}>${x}</option>`).join('')}</select>${icon('down')}</label>
          <label class="select"><span>사이즈</span><select id="size">${['전체', 'S', 'M', 'L', 'XL'].map(x => `<option value="${x}" ${filters.size === x ? 'selected' : ''}>${x}</option>`).join('')}</select>${icon('down')}</label>
          <button class="reset" id="reset-filters">초기화</button>
        </div>
      </div>
    </div>
    <div class="results-meta"><span id="result-count"></span><span>원화 환산 상품가 · 배송비·대행 수수료 별도</span></div>
    <div class="grid" id="products"></div>
  </section>`;
}

function filtered() {
  const norm = s => s.toLowerCase().replace(/리바이스/g, 'levis').replace(/[’'\s]/g, '');
  return products.filter(p =>
    norm(p.brand + ' ' + p.name + ' ' + p.type).includes(norm(filters.q)) &&
    (filters.type === '전체' || p.type === filters.type) &&
    (filters.country === '전체' || p.country === filters.country) &&
    (filters.size === '전체' || p.size === filters.size));
}

function paintResults() {
  const list = filtered();
  $('#result-count').innerHTML = `${filters.q ? `<mark>“${esc(filters.q)}”</mark> ` : ''}<b>${list.length}</b> items`;
  $('#products').innerHTML = list.length ? list.map(card).join('') : `
    <div class="no-results">
      <div class="kicker center">No results</div>
      <h3>조건에 맞는 상품이 없어요.</h3>
      <p class="muted">검색어나 필터를 바꿔보세요.</p>
      <button class="btn ghost" id="empty-reset">검색 조건 초기화</button>
    </div>`;
  $('#empty-reset')?.addEventListener('click', resetFilters);
}

function resetFilters() { filters = EMPTY_FILTERS(); render(true); toast('검색 조건을 초기화했어요.'); }

function detail(p) {
  const labels = p.type === '팬츠' ? ['허리', '밑위', '총장', '밑단'] : ['어깨', '가슴', '총장', '소매'];
  return `
  <div class="wrap">
    <a href="#/" class="back">${icon('back')} Back to shop</a>
    <section class="detail">
      <div class="gallery">
        <div class="tile main-photo">${img(p.photos[0], p.brand + ' ' + p.name, 'product-image')}</div>
        ${p.photos.length > 1 ? `<div class="thumbs">${p.photos.map((src, i) => `<button class="thumb ${i === 0 ? 'on' : ''}" type="button" data-photo="${src}" aria-label="상품 사진 ${i + 1} 보기" aria-pressed="${i === 0}"><span class="tile">${img(src, '')}</span></button>`).join('')}</div>` : ''}
      </div>
      <div class="info">
        <div class="info-sticky">
          <div class="eyebrow">${esc(p.brand)}</div>
          <h1>${esc(p.name)}</h1>
          <div class="origin-line"><span class="tag">${COUNTRY_EN[p.country]}</span>${p.country}에서 만나는 빈티지 · ${p.store}</div>
          <div class="price-big">${won(p.price)}</div>

          <div class="block">
            <div class="block-head"><h3>Size &amp; Measure <span>사이즈 &amp; 실측</span></h3><span class="size-pill">${p.size}</span></div>
            <div class="specs">${p.measure.map((m, i) => `<div><span>${labels[i]}</span><strong>${m}<small>cm</small></strong></div>`).join('')}</div>
            <p class="note">${STATE}</p>
          </div>

          <div class="block">
            <div class="block-head"><h3>Estimated cost <span>국내 수령까지 예상 비용</span></h3></div>
            <div class="receipt">${costRows(p)}
              <div class="row total"><span>예상 총비용</span><b>${won(fee(p).total)}</b></div>
            </div>
          </div>

          <div class="cta-row">
            <button class="btn full" id="apply">구매대행 신청 ${icon('arrow')}</button>
            ${heartBtn(p, 'square')}
          </div>
          <p class="fine">국제배송비는 현지 물류센터 입고 후 실측 무게로 확정됩니다.</p>
        </div>
      </div>
    </section>
  </div>`;
}

const stepsBar = active => `<ol class="steps">${['상품 확인', '배송 정보', '신청 완료'].map((s, i) => `<li class="${i < active ? 'done' : i === active ? 'on' : ''}"><span>${i + 1}</span>${s}</li>`).join('')}</ol>`;

function checkout(p) {
  return `
  <div class="wrap page">
    <a href="#/product/${p.id}" class="back">${icon('back')} Back to item</a>
    <div class="page-head">
      <div class="kicker">Buy for you</div>
      <h1>구매대행 신청</h1>
      <p class="muted">해외 주문은 FIT:ON에 맡기고, 배송받을 정보만 확인해주세요.</p>
    </div>
    ${stepsBar(1)}
    <form id="checkout-form" class="checkout" novalidate>
      <div class="form-col">
        <div class="form-head"><h2>배송 정보</h2><button type="button" class="text-link small" id="fill-demo">예시 정보 채우기</button></div>
        <label class="field"><span>받는 사람</span><input name="name" autocomplete="off" maxlength="40" value="${esc(draft.name)}" placeholder="이름" required></label>
        <label class="field"><span>연락처</span><input name="phone" type="tel" autocomplete="off" maxlength="30" value="${esc(draft.phone)}" placeholder="010-0000-0000" required></label>
        <label class="field"><span>배송지</span><input name="address" autocomplete="off" maxlength="180" value="${esc(draft.address)}" placeholder="주소와 상세 주소" required></label>
        <div class="agree">
          <h3>신청 전 확인해주세요</h3>
          <label class="check"><input type="checkbox" name="a" ${draft.a ? 'checked' : ''}><i>${icon('check')}</i><span>정품 감정과 상품 상태 검수가 제공되지 않음을 확인했습니다.</span></label>
          <label class="check"><input type="checkbox" name="b" ${draft.b ? 'checked' : ''}><i>${icon('check')}</i><span>국제배송비는 입고 후 확정되며, 해외 주문 전 품절될 수 있음을 확인했습니다.</span></label>
        </div>
      </div>
      <aside class="summary">
        <h2>신청 상품</h2>
        ${mini(p)}
        <div class="receipt">${costRows(p)}</div>
        <div class="pay-now">
          <div><span>지금 결제 예정</span><strong>${won(fee(p).first)}</strong></div>
          <p>상품대금 + 현지 배송비 + 구매대행 수수료</p>
        </div>
        <div class="receipt">
          <div class="row"><span>입고 후 국제배송비</span><b>약 ${won(INTL)}</b></div>
          <div class="row total"><span>예상 총비용</span><b>${won(fee(p).total)}</b></div>
        </div>
        <button class="btn full" id="submit-order" disabled>구매대행 신청</button>
        <p class="hint" id="form-hint">배송 정보와 확인 항목을 완료해주세요.</p>
        <p class="fine center">체험용 신청이며 실제 주문·결제는 진행되지 않습니다.</p>
      </aside>
    </form>
  </div>`;
}

function success(p) {
  return `
  <section class="complete wrap">
    ${stepsBar(2)}
    <div class="seal">${icon('check')}</div>
    <div class="kicker center">Request received</div>
    <h1>구매대행 신청이<br>접수되었어요.</h1>
    <p class="muted">판매처의 재고와 가격을 확인한 후 해외 주문이 진행됩니다.</p>
    <div class="complete-card">${mini(p)}<div class="row"><span>주문번호</span><b>${order.id}</b></div></div>
    <button class="btn full" id="view-order">주문 현황 보기 ${icon('arrow')}</button>
  </section>`;
}

const stages = ['구매대행 접수', '해외 주문 완료', '현지 물류센터 입고', '국제배송비 결제 대기', '국제배송 중', '국내 배송 완료'];
const stagesEn = ['Received', 'Ordered', 'At warehouse', 'Awaiting payment', 'In transit', 'Delivered'];
const descriptions = ['판매처의 재고와 가격을 확인하고 있어요.', '해외 판매처에 주문이 완료되었어요.', '상품이 물류센터에 도착해 배송비를 확인하고 있어요.', '국제배송비가 확정되었어요. 결제 후 한국으로 발송됩니다.', '상품이 한국으로 이동하고 있어요.', '상품 배송이 완료되었어요.'];

function orders() {
  if (!order) return `
    <section class="empty wrap">
      ${icon('box')}
      <div class="kicker center">No orders yet</div>
      <h1>아직 신청한 주문이 없어요.</h1>
      <p class="muted">마음에 드는 빈티지를 찾고, 구매대행을 신청해보세요.</p>
      <button class="btn" id="browse">Shop now ${icon('arrow')}</button>
    </section>`;
  const p = byId(order.productId);
  const pct = Math.round(order.step / (stages.length - 1) * 100);
  return `
  <div class="wrap page">
    <div class="page-head">
      <div class="kicker">My order · ${order.id}</div>
      <h1>나의 빈티지가 오는 길</h1>
      <p class="muted">해외 주문부터 국내 배송까지, 한곳에서 확인하세요.</p>
    </div>
    <section class="orders">
      <div class="order-panel">
        <div class="status">
          <div class="status-top"><span class="tag">${stagesEn[order.step]}</span><span>${order.step + 1} / ${stages.length}</span></div>
          <h2>${stages[order.step]}</h2>
          <p>${descriptions[order.step]}</p>
          <div class="bar"><i style="width:${pct}%"></i></div>
        </div>
        ${mini(p)}
        <div class="receipt">
          <div class="row"><span>1차 결제 금액</span><b>${won(fee(p).first)}</b></div>
          <div class="row"><span>${order.step < 3 ? '예상 국제배송비' : '확정 국제배송비'}</span><b>${won(INTL)}</b></div>
        </div>
      </div>
      <ol class="timeline">
        ${stages.map((s, i) => `
          <li class="${i < order.step ? 'done' : i === order.step ? 'current' : ''}" ${i === order.step ? 'aria-current="step"' : ''}>
            <span class="node">${i < order.step ? icon('check') : i + 1}</span>
            <div class="tl-body">
              <div class="tl-head"><h3>${s}</h3><span class="eyebrow">${stagesEn[i]}</span></div>
              ${i <= order.step ? `<p>${descriptions[i]}</p>` : ''}
              ${i === 3 && order.step === 3 ? `
                <div class="pay-box">
                  <div class="row"><span>확정 국제배송비</span><b>${won(INTL)}</b></div>
                  <button class="btn full" id="pay-shipping">배송비 결제 시연</button>
                  <p class="fine center">실제 결제가 발생하지 않습니다.</p>
                </div>` : ''}
            </div>
          </li>`).join('')}
      </ol>
    </section>
    <details class="demo" ${demoOpen ? 'open' : ''}>
      <summary>시연 도구</summary>
      <div class="demo-inner">
        <p class="muted">발표를 위한 예시 상태 전환입니다. 실제 배송에는 영향을 주지 않습니다.</p>
        <div class="demo-actions">
          <button class="btn ghost" id="next-stage" ${order.step === 3 || order.step === 5 ? 'disabled' : ''}>다음 단계 보기</button>
          <button class="text-link small" id="demo-reset">시연 초기화</button>
        </div>
      </div>
    </details>
  </div>`;
}

/* ---------- router ---------- */
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2300); }
function go(route) { if (location.hash === route) render(); else location.hash = route; }
const onShopRoute = () => !location.hash || location.hash === '#/' || location.hash === '#';
function goShop(type) {
  if (type) filters.type = type;
  if (onShopRoute()) { render(true); $('#shop').scrollIntoView({ behavior: 'smooth' }); }
  else { scrollToShop = true; location.hash = '#/'; }
}

function render(keepScroll) {
  const parts = (location.hash.slice(1) || '/').split('/');
  const page = parts[1] || '';
  const p = byId(Number(parts[2]));
  const isOrders = page === 'orders' || page === 'success';
  $('#nav-orders').classList.toggle('active', isOrders);
  $('#order-count').textContent = order ? '1' : '';
  const app = $('#app');

  if (page === 'product' && p) {
    app.innerHTML = detail(p);
    $('#apply').onclick = () => { draft = EMPTY_DRAFT(); go('#/checkout/' + p.id); };
  } else if (page === 'checkout' && p) {
    app.innerHTML = checkout(p); wireCheckout(p);
  } else if (page === 'success' && order) {
    app.innerHTML = success(byId(order.productId));
    $('#view-order').onclick = () => go('#/orders');
  } else if (page === 'orders') {
    app.innerHTML = orders();
    $('#browse')?.addEventListener('click', () => go('#/'));
    $('#next-stage')?.addEventListener('click', () => advance(false));
    $('#pay-shipping')?.addEventListener('click', () => advance(true));
    $('.demo')?.addEventListener('toggle', e => { demoOpen = e.target.open; });
    $('#demo-reset')?.addEventListener('click', () => {
      order = null; save(); draft = EMPTY_DRAFT(); filters = EMPTY_FILTERS();
      go('#/'); toast('시연을 처음부터 다시 시작할 수 있어요.');
    });
  } else {
    app.innerHTML = shop(); paintResults(); wireShop();
  }
  applyCutouts(app);

  const route = location.hash;
  if (scrollToShop && $('#shop')) {
    scrollToShop = false;
    requestAnimationFrame(() => $('#shop').scrollIntoView());
  } else if (lastRoute !== route && keepScroll !== true) {
    window.scrollTo(0, 0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      app.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
  lastRoute = route;
}

function wireShop() {
  $('#search-form').onsubmit = e => { e.preventDefault(); filters.q = $('#search').value.trim(); paintResults(); };
  $$('[data-type]').forEach(b => b.onclick = () => {
    filters.type = b.dataset.type;
    $$('[data-type]').forEach(c => { const on = c.dataset.type === filters.type; c.classList.toggle('on', on); c.setAttribute('aria-selected', on); });
    paintResults();
  });
  $('#country').onchange = e => { filters.country = e.target.value; paintResults(); };
  $('#size').onchange = e => { filters.size = e.target.value; paintResults(); };
  $('#reset-filters').onclick = resetFilters;
  $('#view-all').onclick = resetFilters;
}

function wireCheckout(p) {
  const f = $('#checkout-form');
  function sync() {
    draft = { name: f.elements.name.value, phone: f.elements.phone.value, address: f.elements.address.value, a: f.elements.a.checked, b: f.elements.b.checked };
    const valid = draft.name.trim() && draft.phone.trim() && draft.address.trim() && draft.a && draft.b;
    $('#submit-order').disabled = !valid;
    $('#form-hint').textContent = valid ? '신청할 준비가 되었어요.' : '배송 정보와 확인 항목을 완료해주세요.';
    $('#form-hint').classList.toggle('ready', !!valid);
  }
  f.addEventListener('input', sync); f.addEventListener('change', sync);
  $('#fill-demo').onclick = () => {
    f.elements.name.value = '시연 고객'; f.elements.phone.value = '010-0000-0000';
    f.elements.address.value = '시연시 예시로 123, FIT:ON 101호 (가상 주소)';
    sync(); toast('가상 배송 정보를 입력했어요.');
  };
  f.onsubmit = e => {
    e.preventDefault(); sync();
    if ($('#submit-order').disabled) return;
    $('#submit-order').disabled = true;
    order = { productId: p.id, step: 0, id: 'FO-DEMO-' + String(Date.now()).slice(-6) };
    save(); go('#/success');
  };
  sync();
}

function advance(paid) {
  if (!order) return;
  if (paid && order.step === 3) order.step = 4;
  else if (!paid && order.step < 5 && order.step !== 3) order.step++;
  else return;
  save(); render(true);
  toast(paid ? '국제배송비 결제 시연이 완료되었어요.' : stages[order.step] + ' 단계로 전환했어요.');
}

/* ---------- global events ---------- */
document.addEventListener('click', e => {
  const photo = e.target.closest('[data-photo]');
  if (photo) {
    const g = photo.closest('.gallery');
    g.querySelector('.product-image').src = photo.dataset.photo;
    g.querySelectorAll('[data-photo]').forEach(x => { x.classList.toggle('on', x === photo); x.setAttribute('aria-pressed', String(x === photo)); });
    return;
  }
  const w = e.target.closest('[data-wish]');
  if (w) {
    const id = Number(w.dataset.wish), on = !wish.has(id);
    on ? wish.add(id) : wish.delete(id); save();
    $$(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    toast(on ? '위시리스트에 담았어요.' : '위시리스트에서 뺐어요.');
    return;
  }
  const cat = e.target.closest('[data-cat]');
  if (cat) { goShop(cat.dataset.cat); return; }
  const toShop = e.target.closest('[data-scroll-shop]');
  if (toShop) { e.preventDefault(); goShop(); return; }
  const anchor = e.target.closest('[data-scroll]');
  if (anchor) { e.preventDefault(); $(anchor.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' }); }
});
$('#nav-search').onclick = () => { goShop(); setTimeout(() => $('#search')?.focus({ preventScroll: true }), 400); };

$('#logo').innerHTML = LOGO;
$('#foot-logo').innerHTML = LOGO;
window.addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 4), { passive: true });
window.addEventListener('hashchange', () => render());
render();
