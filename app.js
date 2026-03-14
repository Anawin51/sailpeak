// ===================================================
// app.js — ระบบ POS ร้านเนื้อวัวพรีเมียม
// ===================================================

// ===== ข้อมูลสินค้า =====
const PRODUCTS = [
  {
    id: 1,
    name: 'เนื้อสันใน (Tenderloin)',
    sub: 'นุ่ม ไม่มีไขมัน เหมาะสำหรับ Steak',
    price: 300,
    unit: 'กก.',
    cat: 'premium',
    discount: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDje64Gqrosz2d4eCvg5vW986PBwB25HInGp4FVMETbQsM1qzjrfHZA9lLmC_-GW1IfgQux3ROfFohJ-jVYbfgI8joch0A958Z53bu89eoHFTgwW1_pu-wMht3ukhnncr1BYOsm_mTiA3dhek9JXQ-fRYA_-_xkx08gRe2rUttDYjyqcvqqSBtPrr8uCG5XvlChR4AQeyQ5T5XpTUhNyLNeUQKs3shMB1-CXlp3mO0sNID_GP3_a449F3gkkQv3qrgC5fLnJ7iQiIA'
  },
  {
    id: 2,
    name: 'เนื้อสันนอก (Striploin)',
    sub: 'เนื้อแน่น เส้นใยละเอียด',
    price: 250,
    unit: 'กก.',
    cat: 'premium',
    discount: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhZvzSzg-QJExkG6WqqvBpyCZFXdCgH9C3Bx9pmwFqykqJBX_c8wOUcZTyZxvto7S4BzgEBm0n4ofxECAcJ8Ibp8QmOuJkljjUxbLtDd5in98vKU-KZOjzQqNKGw4ZtrBkkp-co1KC5obLAqDOUWcqbBmwqeDURz62ca4h4z8Ywuwfk6Ul5PGgbZYBmvwvdF1I8YyKEq8O5rBQvGXZ_1UyThhEtSQP5QGR4ti7g7jdYV9Nf29eK5RHnk8OowVOiaDTwp_rOpBT2p5w'
  },
  {
    id: 3,
    name: 'เนื้อริบอาย (Ribeye)',
    sub: 'ไขมันแทรก ลาย Dry-Aged',
    price: 540,
    unit: 'กก.',
    cat: 'premium',
    discount: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3j5IX6bd3y8BYoIeaxU4Cscm7ENiqGQg_tk2B39Q8k2Fpj3f3we96ZJ4u4brgE8DfMQcnWGMIPXa3HtyEUIhoArUS62xUL0KcPdLL7QGuEq6qKv2Ke7Q2P0cg9-5r-3SnyIaYk3s3sAq2PVbaJAASoISk-5evIwauMs-eD-OZklmH6c0irjfowP4rS2rkwAsVpi3XSeuV1hxCTDQZpPV35InMyujrQoFhtIxHbEgQSgLkJrJap8u7cZLF6PUMRMaRoLdw2HWlfY1N'
  },
  {
    id: 4,
    name: 'เนื้อใบพาย (Paleron)',
    sub: 'เนื้อส่วนไหล่ นุ่มสู้ฟัน',
    price: 270,
    unit: 'กก.',
    cat: 'standard',
    discount: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMh5P56_AxSGf2TGNYODg9-eWA77mmfdt2NvULqMq8ZeJwBD-XjPl84bePniwArEMggovqH_S-T0i4zDmzJv0b6GcdRG_L4Hjrs0oyN53o-DkiOMF7Alzp6WypTBRWrvO8XPEcQMRw3y-dwDM1lcDb--QXs19SIwOC3Sk_ufizAgW9qihw19T_8aiy3hMACMc-zwI_k21M5ek2fG3ALbNcu4WDzRODz5Ano7Dw4F0xvDxUtWZPpLnfMO5fTMjZ-CGHFrWSzXdz7cxr'
  },
  {
    id: 5,
    name: 'เสือร้องไห้ (Brisket)',
    sub: 'เนื้อส่วนอก มีชั้นไขมันหนา',
    price: 350,
    unit: 'กก.',
    cat: 'standard',
    discount: false,
    img: 'https://come.in.th/wp-content/uploads/2023/05/beef-brisket.jpg'
  },
  {
    id: 6,
    name: 'เนื้อวบัด (Ground Beef)',
    sub: 'เนื้อบดสดใหม่ทุกวัน',
    price: 120,
    unit: 'กก.',
    cat: 'other',
    discount: false,
    img: 'https://www.primefoodservice.net/webpimg/L3N0b3JhZ2UvaW1nY2FjaGUvNjhjY2RkZTkyMmJjNl9taW5jZWQtbGFtYi1wcmltZS1mb29kLXNlcnZpY2VfXzU1MHhhdXRveGF1dG8uanBn'
  },
  {
    id: 7,
    name: 'เอ็นเนื้อ (Beef Tendon)',
    sub: 'คัดเกรดอย่างดี เคี้ยวกรุบ',
    price: 130,
    unit: 'กก.',
    cat: 'other',
    discount: false,
    img: 'https://centralfoodwholesale.co.th/wp-content/uploads/2024/09/GO-Talk-Blog-Photo_Shank-Beef.jpg'
  },
  {
    id: 8,
    name: 'ซี่โครงวัว (Beef Ribs)',
    sub: 'เอ็นติดกระดูก เหมาะสำหรับตุ๋นหรือย่าง',
    price: 220,
    unit: 'กก.',
    cat: 'standard',
    discount: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsumj-12xfBWbR3_W023W14X85S8PQhiF1b0cajCn0hPwpy-H7kTQ2XwHHisorrukxiVt9ECsMlw5y3yIW0f516P8ftfWiiZsd8_kUlSRzFs30fB__pE0t604h8goI7D6ikrAPj8qcZgECPv40kwAg4BlqrnGU8hBRIBboxdJhU7jNtjBGJI7BaMwohHiiuinF0iXyiUvM08EjqqUXU9B4pb4IufHwQEeoiIqtLUYoQPSOd5aMVoXqLkx8272b8n5TOMYf6CkIpwc3'
  }
];

// ===== State =====
let cart = [];
let currentCat = 'all';
let searchQ = '';
let printQtyVal = 1;
let payMethod = 'cash';
let cashVal = 0;

// ===================================================
// PRODUCTS
// ===================================================

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const q = searchQ.toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchCat = currentCat === 'all' || p.cat === currentCat;
    const matchSearch = p.name.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="color:var(--gray-400);font-size:13px;padding:20px 0;">ไม่พบสินค้า</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="addToCart(${p.id})">
      <div class="img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.discount ? '<div class="discount-badge">ลด 10%</div>' : ''}
      </div>
      <div class="card-body">
        <div class="pname">${p.name}</div>
        <div class="psub">${p.sub}</div>
        <div class="price-row">
          <div>
            <div class="price">฿${p.price}</div>
            <div class="unit">ต่อ ${p.unit}</div>
          </div>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterCat(el, cat) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  currentCat = cat;
  renderProducts();
}

function filterProducts() {
  searchQ = document.getElementById('searchInput').value;
  renderProducts();
}

// ===================================================
// CART
// ===================================================

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const existing = cart.find(x => x.product.id === id);
  if (existing) {
    existing.weight = +(existing.weight + 0.5).toFixed(2);
  } else {
    cart.push({ product: p, weight: 0.5 });
  }
  renderCart();
  showToast('เพิ่ม ' + p.name + ' แล้ว', 'success');
}

function removeFromCart(id) {
  cart = cart.filter(x => x.product.id !== id);
  renderCart();
}

function changeWeight(id, delta) {
  const item = cart.find(x => x.product.id === id);
  if (!item) return;
  item.weight = +(item.weight + delta).toFixed(2);
  if (item.weight < 0.1) { removeFromCart(id); return; }
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function calcTotals() {
  let subtotal = cart.reduce((s, x) => s + x.product.price * x.weight, 0);
  let discount = 0;
  cart.forEach(x => {
    if (x.product.discount) discount += x.product.price * x.weight * 0.1;
  });
  let afterDiscount = subtotal - discount;
  let tax = afterDiscount * 0.07 / 1.07;
  let total = afterDiscount;
  return { subtotal, discount, tax, total };
}

function renderCart() {
  const el = document.getElementById('cartItems');
  const summary = document.getElementById('cartSummary');
  const cnt = document.getElementById('cartCount');
  cnt.textContent = cart.length;

  if (cart.length === 0) {
    el.innerHTML = `
      <div class="empty-cart">
        <div class="ec-icon">🛒</div>
        <div class="ec-text">ยังไม่มีสินค้าในตะกร้า</div>
      </div>`;
    summary.style.display = 'none';
    return;
  }

  el.innerHTML = cart.map(item => {
    const lineTotal = item.product.price * item.weight;
    return `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.product.img}" alt="${item.product.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.product.name}</div>
          <div class="cart-item-detail">${item.weight} KG (฿${item.product.price}/กก.)</div>
          <div class="cart-item-price">฿${lineTotal.toFixed(2)}</div>
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="changeWeight(${item.product.id}, -0.1)">−</button>
            <span class="qty-num">${item.weight}</span>
            <button class="qty-btn" onclick="changeWeight(${item.product.id}, 0.1)">+</button>
          </div>
        </div>
        <button class="cart-item-del" onclick="removeFromCart(${item.product.id})">🗑</button>
      </div>`;
  }).join('');

  const { subtotal, discount, tax, total } = calcTotals();
  document.getElementById('sumSubtotal').textContent = '฿' + subtotal.toFixed(2);
  document.getElementById('sumDiscount').textContent = '-฿' + discount.toFixed(2);
  document.getElementById('sumTax').textContent = '฿' + tax.toFixed(2);
  document.getElementById('sumTotal').textContent = '฿' + total.toFixed(2);
  summary.style.display = '';
}

// ===================================================
// PAYMENT MODAL
// ===================================================

function openPayModal() {
  if (cart.length === 0) { showToast('ไม่มีสินค้าในตะกร้า', 'error'); return; }
  const { subtotal, discount, tax, total } = calcTotals();

  document.getElementById('payOrderItems').innerHTML = cart.map(item => `
    <div class="order-sum-item">
      <img src="${item.product.img}" alt="${item.product.name}">
      <div>
        <div class="osn">${item.product.name}</div>
        <div class="osd">${item.weight} KG (฿${item.product.price}/กก.)</div>
      </div>
      <div class="osp">฿${(item.product.price * item.weight).toFixed(2)}</div>
    </div>
  `).join('');

  document.getElementById('pSubtotal').textContent = '฿' + subtotal.toFixed(2);
  document.getElementById('pDiscount').textContent = '-฿' + discount.toFixed(2);
  document.getElementById('pTax').textContent = '฿' + tax.toFixed(2);
  document.getElementById('pTotal').textContent = '฿' + total.toFixed(2);

  cashVal = 0;
  document.getElementById('cashInput').value = '0';
  updateChange();
  openModal('payModal');
}

function setPayMethod(el, method) {
  document.querySelectorAll('.pay-method').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  payMethod = method;
  document.getElementById('cashSection').style.display = method === 'cash' ? '' : 'none';
  document.getElementById('transferSection').style.display = method === 'transfer' ? '' : 'none';
  document.getElementById('qrSection').style.display = method === 'qr' ? '' : 'none';
}

function numpad(v) {
  let cur = document.getElementById('cashInput').value.replace(/,/g, '');
  if (v === 'C') {
    cashVal = 0; cur = '0';
  } else if (v === '⌫') {
    cur = cur.length > 1 ? cur.slice(0, -1) : '0';
    cashVal = parseFloat(cur) || 0;
  } else {
    if (cur === '0') cur = v; else cur += v;
    cashVal = parseFloat(cur) || 0;
  }
  document.getElementById('cashInput').value = Number(cur).toLocaleString('th-TH');
  updateChange();
}

function setQuick(v) {
  cashVal = v;
  document.getElementById('cashInput').value = v.toLocaleString('th-TH');
  updateChange();
}

function setExact() {
  const { total } = calcTotals();
  cashVal = total;
  document.getElementById('cashInput').value = total.toFixed(2);
  updateChange();
}

function updateChange() {
  const { total } = calcTotals();
  const change = cashVal - total;
  const el = document.getElementById('changeDisplay');
  el.textContent = change >= 0 ? '฿' + change.toFixed(2) : '-฿' + Math.abs(change).toFixed(2);
  el.style.color = change >= 0 ? 'var(--green)' : 'var(--red)';
}

function confirmPayment() {
  const { total } = calcTotals();
  if (payMethod === 'cash' && cashVal < total) {
    showToast('รับเงินไม่เพียงพอ', 'error');
    return;
  }
  closeModal('payModal');
  openPrintModal();
}

// ===================================================
// PRINT / RECEIPT MODAL
// ===================================================

function openPrintModal() {
  buildReceipt();
  openModal('printModal');
}

function buildReceipt() {
  const { subtotal, discount, tax, total } = calcTotals();
  const now = new Date();
  const dateStr = `${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()+543} ` +
    `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const inv = 'INV-' + Date.now().toString().slice(-8);
  const change = cashVal - total;

  const itemsHtml = cart.map(item => `
    <div class="receipt-row">
      <div class="rr-name">${item.product.name.split('(')[0].trim()}</div>
      <div class="rr-qty">${item.weight} KG</div>
      <div class="rr-price">฿${(item.product.price * item.weight).toFixed(2)}</div>
    </div>
  `).join('');

  const changeHtml = payMethod === 'cash'
    ? `<div style="font-size:11px;margin-top:6px;color:var(--gray-600);">
        รับเงิน: ฿${cashVal.toLocaleString('th-TH')} &nbsp; เงินทอน: ฿${change.toFixed(2)}
       </div>`
    : '';

  document.getElementById('receiptPreview').innerHTML = `
    <div class="receipt-shop">
      <div class="rs-name">ร้านเนื้อวัวพรีเมียม</div>
      <div class="rs-sub">PREMIUM BEEF SPECIALIST</div>
      <div class="rs-branch">สาขา อาซิ - กรุงเทพ | โทร: 02-123-4567</div>
    </div>
    <hr class="receipt-divider">
    <div style="font-size:11px;margin-bottom:6px;">เลขที่: ${inv}<br>วันที่: ${dateStr}</div>
    <hr class="receipt-divider">
    ${itemsHtml}
    <hr class="receipt-divider">
    <div class="receipt-total-row"><span>ยอดรวม</span><span>฿${subtotal.toFixed(2)}</span></div>
    <div class="receipt-total-row disc"><span>ส่วนลด 10%</span><span>-฿${discount.toFixed(2)}</span></div>
    <div class="receipt-total-row"><span>ภาษี 7% (รวมแล้ว)</span><span>฿${tax.toFixed(2)}</span></div>
    <div class="receipt-total-row big"><span>ยอดสุทธิ</span><span>฿${total.toFixed(2)}</span></div>
    ${changeHtml}
    <div class="receipt-qr">
      <div class="qr-placeholder">🔲</div>
      <div class="qr-text">สแกนเพื่อดูใบเสร็จออนไลน์</div>
    </div>
    <div class="receipt-thanks">--- ขอบคุณที่ใช้บริการ ---</div>
  `;
}

function changeQty(d) {
  printQtyVal = Math.max(1, printQtyVal + d);
  document.getElementById('printQty').textContent = printQtyVal;
}

function setPaper(el) {
  document.querySelectorAll('.ps-btn').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
}

function doPrint() {
  closeModal('printModal');
  showToast('พิมพ์ใบเสร็จสำเร็จ! 🖨️', 'success');
  setTimeout(() => clearCart(), 500);
}

// ===================================================
// MODAL HELPERS
// ===================================================

function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ปิด modal เมื่อคลิก overlay
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => {
    if (e.target === m) m.classList.remove('open');
  });
});

// ===================================================
// NAVIGATION / ROUTING
// ===================================================

const PAGE_MAP = {
  pos:         { label: 'ขายสินค้า',   navIdx: 0 },
  dashboard:   { label: 'แดชบอร์ด',    navIdx: 1 },
  inventory:   { label: 'คลังสินค้า',  navIdx: 2 },
  promotions:  { label: 'โปรโมชั่น',   navIdx: 3 },
  report:      { label: 'รายงาน',      navIdx: 4 },
  members:     { label: 'สมาชิก',      navIdx: 5 },
  crm:         { label: 'CRM',          navIdx: 6 },
  payroll:     { label: 'เงินเดือน',   navIdx: 7 },
  settings:    { label: 'ตั้งค่า',     navIdx: 8 },
};

function navigateTo(pageId) {
  // ซ่อนทุก page
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');

  // แสดง page ที่เลือก
  const target = document.getElementById('page-' + pageId);
  if (target) target.style.display = '';

  // อัพเดต active ใน sidebar nav items
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(el => el.classList.remove('active'));
  const info = PAGE_MAP[pageId];
  if (info) {
    navItems[info.navIdx] && navItems[info.navIdx].classList.add('active');
  }

  // ซ่อน/แสดง searchbox และ topbar-nav เฉพาะหน้า POS
  const searchBox = document.querySelector('.search-box');
  const topbarNav = document.getElementById('topbarNav');
  const topbar = document.querySelector('.topbar');
  const sidebar = document.querySelector('.sidebar');

  // sidebar แสดงเสมอทุกหน้า
  sidebar.style.display = '';

  if (pageId === 'pos') {
    topbar.style.display = '';
    searchBox.style.display = '';
    topbarNav.style.display = '';
  } else {
    // ซ่อน POS topbar (แต่ละหน้ามี mini-topbar ของตัวเอง)
    topbar.style.display = 'none';
    searchBox.style.display = 'none';
    topbarNav.style.display = 'none';
  }
}

function setNav(el) {
  document.querySelectorAll('.nav-item').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
}

// ===================================================
// TOAST
// ===================================================

// ===================================================
// PAYROLL
// ===================================================
function openPayrollModal() {
  showToast('กำลังประมวลผลจ่ายเงินเดือน... กรุณารอสักครู่', '');
  setTimeout(() => showToast('จ่ายเงินเดือนรอบมีนาคม 2569 สำเร็จ ✓ (4 คน)', 'success'), 1800);
}

let toastTimer;
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast'; }, 2500);
}

// ===================================================
// INIT
// ===================================================
renderProducts();
renderCart();
// ============================================================
// CRM DATA & FUNCTIONS
// ============================================================
const CRM_CUSTOMERS = [
  { id:1,  name:'สมชาย ใจดี',       phone:'081-234-5678', type:'🍽️ ร้านอาหาร',       tier:'gold',   total:'฿7,680',  count:6,  points:768,  channel:'🚚 จัดส่ง',   status:'active',  color:'#fff8e1',tc:'#f57f17',
    note:'ลูกค้า VIP ชอบสันใน สั่งทุกอาทิตย์ มักสั่งวันจันทร์ตอนเช้า', favs:['สันใน','สันนอก','ริบอาย'],
    orders:[{d:'24/03/2569',i:'สันใน 2.0กก. + สันนอก 1กก.',t:'฿1,280'},{d:'17/03/2569',i:'สันใน 1.5กก.',t:'฿720'},{d:'11/03/2569',i:'สันนอก 2กก.',t:'฿640'},{d:'08/03/2569',i:'สันใน 2กก.',t:'฿960'},{d:'06/03/2569',i:'ริบอาย 1.0กก.',t:'฿650'},{d:'04/03/2569',i:'สันใน 1.5กก.',t:'฿720'}]},
  { id:2,  name:'วิชัย ทองดี',      phone:'086-999-1122', type:'🍽️ ร้านปิ้งย่าง',    tier:'gold',   total:'฿12,350', count:8,  points:1235, channel:'📱 Line OA',  status:'active',  color:'#e8f5e9',tc:'#2e7d32',
    note:'ต้องการสไลซ์บาง 3มม. สั่งริบอายและสันในประจำ', favs:['ริบอาย','สันใน','เสือร้องไห้'],
    orders:[{d:'22/03/2569',i:'ริบอาย 4กก.',t:'฿2,600'},{d:'19/03/2569',i:'ริบอาย 3กก. + สันใน 1กก.',t:'฿2,430'},{d:'15/03/2569',i:'เสือร้องไห้ 3กก.',t:'฿1,050'},{d:'12/03/2569',i:'ริบอาย 2กก.',t:'฿1,300'},{d:'09/03/2569',i:'สันใน 2กก. + ริบอาย 2กก.',t:'฿2,260'},{d:'07/03/2569',i:'ริบอาย 3กก.',t:'฿1,950'},{d:'05/03/2569',i:'สันใน 1กก.',t:'฿480'},{d:'04/03/2569',i:'ริบอาย 1กก.',t:'฿650'}]},
  { id:3,  name:'นพดล โรงแรมแกรนด์', phone:'02-888-1234', type:'🏨 โรงแรม/เคเทอริ่ง', tier:'gold',   total:'฿18,200', count:5,  points:1820, channel:'📱 Line OA',  status:'active',  color:'#e3f2fd',tc:'#1565c0',
    note:'สั่งล็อตใหญ่ทุกสัปดาห์ ต้องการใบกำกับภาษี', favs:['สันใน','ซี่โครง','น่องโค'],
    orders:[{d:'24/03/2569',i:'สันใน 10กก. + ซี่โครง 5กก.',t:'฿5,960'},{d:'17/03/2569',i:'สันใน 8กก. + น่องโค 10กก.',t:'฿5,440'},{d:'11/03/2569',i:'สันใน 6กก.',t:'฿2,880'},{d:'07/03/2569',i:'น่องโค 12กก.',t:'฿1,920'},{d:'04/03/2569',i:'สันใน 5กก.',t:'฿2,400'}]},
  { id:4,  name:'กิตติ พาณิชย์',    phone:'062-555-8899', type:'🛒 ผู้ค้าส่งตลาด',   tier:'gold',   total:'฿15,600', count:7,  points:1560, channel:'📱 Line OA',  status:'active',  color:'#e8f5e9',tc:'#2e7d32',
    note:'ราคาค้าส่ง สั่งน่องโคและเนื้อบดเป็นหลัก', favs:['น่องโค','เนื้อบด','ซี่โครง'],
    orders:[{d:'24/03/2569',i:'น่องโค 15กก. + เนื้อบด 10กก.',t:'฿4,400'},{d:'20/03/2569',i:'น่องโค 20กก.',t:'฿3,200'},{d:'16/03/2569',i:'เนื้อบด 15กก. + น่องโค 10กก.',t:'฿4,600'},{d:'12/03/2569',i:'น่องโค 12กก.',t:'฿1,920'},{d:'08/03/2569',i:'เนื้อบด 10กก.',t:'฿2,000'},{d:'06/03/2569',i:'น่องโค 8กก.',t:'฿1,280'},{d:'04/03/2569',i:'เนื้อบด 5กก.',t:'฿1,000'}]},
  { id:5,  name:'มณี ซูเปอร์สด',    phone:'02-789-1234',  type:'🛒 ซูเปอร์มาร์เก็ต', tier:'gold',   total:'฿9,800',  count:4,  points:980,  channel:'📱 Line OA',  status:'active',  color:'#f3e5f5',tc:'#7b1fa2',
    note:'สั่งสันนอกสไลซ์สำหรับวางขายในห้างฯ', favs:['สันนอก','เนื้อบด'],
    orders:[{d:'23/03/2569',i:'สันนอก 20กก.',t:'฿6,400'},{d:'17/03/2569',i:'สันนอก 5กก. + เนื้อบด 5กก.',t:'฿2,600'},{d:'10/03/2569',i:'สันนอก 2กก.',t:'฿640'},{d:'04/03/2569',i:'สันนอก 1กก.',t:'฿320'}]},
  { id:6,  name:'วิไล รักสวย',      phone:'089-876-5432', type:'🏠 ผู้บริโภค',       tier:'silver', total:'฿4,320',  count:6,  points:432,  channel:'🏪 หน้าร้าน', status:'active',  color:'#e3f2fd',tc:'#1565c0',
    note:'ลูกค้าประจำ ชอบสันในและริบอาย มักซื้อช่วงเย็น', favs:['สันใน','ริบอาย'],
    orders:[{d:'24/03/2569',i:'สันใน 1กก.',t:'฿480'},{d:'21/03/2569',i:'ริบอาย 0.5กก.',t:'฿325'},{d:'18/03/2569',i:'สันใน 1.5กก.',t:'฿720'},{d:'14/03/2569',i:'สันใน 1กก.',t:'฿480'},{d:'10/03/2569',i:'ริบอาย 1กก.',t:'฿650'},{d:'09/03/2569',i:'สันนอก 2กก.',t:'฿640'}]},
  { id:7,  name:'ปิยะ ร้านสุกี้ทอง', phone:'02-456-7890', type:'🍽️ ร้านสุกี้/ชาบู',  tier:'gold',   total:'฿11,200', count:5,  points:1120, channel:'📱 Line OA',  status:'active',  color:'#fff8e1',tc:'#f57f17',
    note:'สั่งเนื้อสไลซ์ชาบูและสันใน ทุกอาทิตย์', favs:['สันใน','สันนอก','เสือร้องไห้'],
    orders:[{d:'23/03/2569',i:'เนื้อสไลซ์ 8กก. + สันใน 3กก.',t:'฿3,840'},{d:'17/03/2569',i:'เนื้อสไลซ์ 6กก.',t:'฿1,920'},{d:'11/03/2569',i:'สันใน 4กก. + สไลซ์ 4กก.',t:'฿3,200'},{d:'07/03/2569',i:'สไลซ์ 5กก.',t:'฿1,600'},{d:'04/03/2569',i:'สันใน 2กก.',t:'฿960'}]},
  { id:8,  name:'อนุชา พึ่งตน',     phone:'085-222-6655', type:'🏠 ผู้บริโภค',       tier:'silver', total:'฿2,840',  count:4,  points:284,  channel:'🏪 หน้าร้าน', status:'active',  color:'#f3e5f5',tc:'#7b1fa2',
    note:'', favs:['สันนอก','น่องโค'],
    orders:[{d:'22/03/2569',i:'สันนอก 1.5กก.',t:'฿480'},{d:'16/03/2569',i:'น่องโค 2กก. + เนื้อบด 1กก.',t:'฿520'},{d:'10/03/2569',i:'สันนอก 2กก.',t:'฿640'},{d:'08/03/2569',i:'น่องโค 1กก.',t:'฿160'}]},
  { id:9,  name:'สุภา พรสวรรค์',    phone:'083-444-7788', type:'🏠 ผู้บริโภค',       tier:'silver', total:'฿3,280',  count:5,  points:328,  channel:'🏦 โอนเงิน',  status:'active',  color:'#fce4ec',tc:'#c62828',
    note:'', favs:['สันใน','ซี่โครง'],
    orders:[{d:'24/03/2569',i:'สันใน 1กก.',t:'฿480'},{d:'20/03/2569',i:'ซี่โครง 1.5กก.',t:'฿330'},{d:'14/03/2569',i:'สันใน 1.5กก.',t:'฿720'},{d:'09/03/2569',i:'ซี่โครง 2กก.',t:'฿440'},{d:'06/03/2569',i:'สันใน 0.5กก.',t:'฿240'}]},
  { id:10, name:'ประยุทธ์ มั่นคง',   phone:'062-111-2233', type:'🏠 ผู้บริโภค',       tier:'bronze', total:'฿1,280',  count:3,  points:128,  channel:'🏪 หน้าร้าน', status:'active',  color:'#fff3e0',tc:'#e65100',
    note:'', favs:['เนื้อบด','น่องโค'],
    orders:[{d:'22/03/2569',i:'เนื้อบด 2กก.',t:'฿400'},{d:'13/03/2569',i:'น่องโค 2กก.',t:'฿320'},{d:'09/03/2569',i:'เนื้อบด 2กก.',t:'฿400'}]},
  { id:11, name:'ธนา ศรีสุข',       phone:'087-321-9900', type:'🏠 ผู้บริโภค',       tier:'silver', total:'฿0',      count:0,  points:0,    channel:'🏦 โอนเงิน',  status:'atrisk',  color:'#fce4ec',tc:'#c62828',
    note:'สมัครสมาชิกแล้ว ยังไม่ซื้อ ส่ง SMS แล้ว 1 ครั้ง', favs:[], orders:[]},
  { id:12, name:'กมลา รุ่งเรือง',   phone:'090-777-3344', type:'🏠 ผู้บริโภค',       tier:'bronze', total:'฿0',      count:0,  points:0,    channel:'📱 พร้อมเพย์', status:'atrisk',  color:'#e8f5e9',tc:'#2e7d32',
    note:'ส่ง SMS แล้ว 1 ครั้ง ยังไม่ตอบสนอง', favs:[], orders:[]},
  { id:13, name:'นารี สวัสดี',      phone:'091-555-6677', type:'🏠 ผู้บริโภค',       tier:'bronze', total:'฿380',    count:1,  points:38,   channel:'🏪 หน้าร้าน', status:'churned', color:'#e3f2fd',tc:'#1565c0',
    note:'ซื้อวันแรกไม่กลับมา ลองส่งโปรโมชั่นดู', favs:['สันนอก'],
    orders:[{d:'04/03/2569',i:'สันนอก 1.2กก.',t:'฿384'}]},
];

function renderCRMTable() {
  const tbody = document.getElementById('crmTableBody');
  if (!tbody) return;
  const tierLabel = t => t==='gold'?'💎 Gold':t==='silver'?'🥈 Silver':'🥉 Bronze';
  const tierStyle = t => t==='gold'?'background:#fff8e1;color:#f57f17':t==='silver'?'background:#f5f5f5;color:#616161':'background:#fbe9e7;color:#bf360c';
  const stStyle  = s => s==='active'?'background:#e8f5e9;color:#2e7d32':s==='atrisk'?'background:#fff8e1;color:#e65100':'background:#fce4ec;color:#c62828';
  const stLabel  = s => s==='active'?'🔥 Active':s==='atrisk'?'⚠️ At Risk':'😞 Churned';
  tbody.innerHTML = CRM_CUSTOMERS.map(cu => {
    const btn = (cu.status==='atrisk')
      ? `<button class="btn-sm" style="background:#fff3e0;color:#e65100;border-color:#ffcc80;" onclick="showToast('ส่ง SMS กระตุ้นแล้ว ✓','success')">📲 ส่ง SMS</button>`
      : `<button class="btn-sm" onclick="openCRMModal(${cu.id})">👤 ดูโปรไฟล์</button>`;
    return `<tr>
      <td><div class="pr-emp"><div class="pr-avatar" style="background:${cu.color};color:${cu.tc};">${cu.name[0]}</div><div><div class="pr-name">${cu.name}</div><div class="pr-pos">${cu.phone}</div></div></div></td>
      <td><span style="font-size:11px;font-weight:600;">${cu.type}</span></td>
      <td><strong>${cu.total}</strong></td>
      <td>${cu.orders.length?cu.orders[0].d:'—'}</td>
      <td>${cu.count>0?cu.count+' ครั้ง':'สมัครแล้ว'}</td>
      <td>${cu.channel}</td>
      <td><span class="crm-status" style="${stStyle(cu.status)}">${stLabel(cu.status)}</span></td>
      <td>${btn}</td>
    </tr>`;
  }).join('');
}

function openCRMModal(id) {
  const cu = CRM_CUSTOMERS.find(x=>x.id===id);
  if (!cu) return;
  document.getElementById('crmModalTitle').textContent = '👤 ' + cu.name;
  const av = document.getElementById('crmModalAvatar');
  av.textContent = cu.name[0]; av.style.background = cu.color; av.style.color = cu.tc;
  document.getElementById('crmModalName').textContent = cu.name;
  const tierLabel = cu.tier==='gold'?'💎 Gold':cu.tier==='silver'?'🥈 Silver':'🥉 Bronze';
  const tierBg = cu.tier==='gold'?'background:#fff8e1;color:#f57f17;':cu.tier==='silver'?'background:#f5f5f5;color:#616161;':'background:#fbe9e7;color:#bf360c;';
  const t = document.getElementById('crmModalTier');
  t.textContent = tierLabel; t.style.cssText = tierBg + 'border-radius:20px;padding:3px 12px;font-size:12px;font-weight:700;';
  const stBg = cu.status==='active'?'background:#e8f5e9;color:#2e7d32;':cu.status==='atrisk'?'background:#fff8e1;color:#e65100;':'background:#fce4ec;color:#c62828;';
  const stLabel = cu.status==='active'?'🔥 Active':cu.status==='atrisk'?'⚠️ At Risk':'😞 Churned';
  const s = document.getElementById('crmModalStatus');
  s.textContent = stLabel; s.style.cssText = stBg + 'border-radius:20px;padding:3px 12px;font-size:12px;font-weight:700;';
  document.getElementById('crmModalInfo').textContent = cu.phone + '  ·  ' + cu.type + '  ·  ' + cu.channel;
  document.getElementById('crmStatTotal').textContent = cu.total;
  document.getElementById('crmStatCount').textContent = cu.count;
  document.getElementById('crmStatPoints').textContent = cu.points + ' pts';
  const hist = document.getElementById('crmOrderHistory');
  hist.innerHTML = cu.orders.length
    ? cu.orders.map(o=>`<div style="display:flex;justify-content:space-between;align-items:flex-start;padding:10px 12px;background:var(--gray-50);border-radius:8px;gap:12px;"><div><div style="font-size:12px;font-weight:600;color:var(--gray-800);">${o.i}</div><div style="font-size:11px;color:var(--gray-500);margin-top:2px;">${o.d}</div></div><div style="font-size:13px;font-weight:700;color:var(--red);white-space:nowrap;">${o.t}</div></div>`).join('')
    : '<div style="font-size:12px;color:var(--gray-400);padding:12px 0;">ยังไม่มีประวัติการซื้อ</div>';
  document.getElementById('crmNoteText').textContent = cu.note || 'ยังไม่มีบันทึก';
  document.getElementById('crmFavProducts').innerHTML = cu.favs.map(f=>`<span style="font-size:11px;padding:3px 10px;background:#fce4ec;color:#c62828;border-radius:20px;font-weight:600;">${f}</span>`).join('');
  document.getElementById('crmModal').style.display = 'flex';
}

// ============================================================
// PAYSLIP
// ============================================================
const PAYROLL_DATA = [
  {name:'สมศักดิ์ บุญมา', pos:'ผู้จัดการบริษัท',          base:35000,bonus:4000, sso:750,tax:1750,net:36500},
  {name:'วิรัตน์ ศรีสุข', pos:'จัดซื้อและคุณภาพ',         base:22000,bonus:0,    sso:750,tax:0,   net:21250},
  {name:'ประภาส ทองดี',   pos:'จัดซื้อและคุณภาพ',         base:20000,bonus:0,    sso:750,tax:0,   net:19250},
  {name:'กมล รุ่งเรือง',  pos:'ตัดแต่งและเตรียมสินค้า',  base:18000,bonus:500,  sso:750,tax:0,   net:17750},
  {name:'นภา จันทร์ฉาย',  pos:'ตัดแต่งและเตรียมสินค้า',  base:18000,bonus:500,  sso:750,tax:0,   net:17750},
  {name:'ชาญ วิชัยดิษฐ',  pos:'ตัดแต่งและเตรียมสินค้า',  base:18000,bonus:500,  sso:750,tax:0,   net:17750},
  {name:'สุชาติ มีสุข',   pos:'ตัดแต่งและเตรียมสินค้า',  base:18000,bonus:0,    sso:750,tax:0,   net:17250},
  {name:'อนันต์ พรมมา',   pos:'พนักงานขายหน้าร้าน',       base:16000,bonus:1200, sso:750,tax:0,   net:16450},
  {name:'มาลี ดวงดี',     pos:'พนักงานขายหน้าร้าน',       base:16000,bonus:800,  sso:750,tax:0,   net:16050},
  {name:'รัตนา สุขสม',    pos:'พนักงานขายหน้าร้าน',       base:16000,bonus:800,  sso:750,tax:0,   net:16050},
  {name:'ธวัช คำสอน',     pos:'พนักงานขายหน้าร้าน',       base:16000,bonus:0,    sso:750,tax:0,   net:15250},
  {name:'ลัดดา มณีรัตน์', pos:'พนักงานขายหน้าร้าน',       base:16000,bonus:0,    sso:750,tax:0,   net:15250},
  {name:'สุรพล แก้วมา',   pos:'คลังสินค้าและขนส่ง',       base:17000,bonus:1000, sso:750,tax:0,   net:17250},
  {name:'บุญมา ใจงาม',    pos:'คลังสินค้าและขนส่ง',       base:17000,bonus:1000, sso:750,tax:0,   net:17250},
  {name:'วันชัย พึ่งพา',  pos:'คลังสินค้าและขนส่ง',       base:17000,bonus:500,  sso:750,tax:0,   net:16750},
];

function openSlipModal(name) {
  const emp = PAYROLL_DATA.find(e=>e.name===name);
  if (!emp) { showToast('ไม่พบข้อมูลพนักงาน',''); return; }
  const fmt = n => '฿' + n.toLocaleString();
  document.getElementById('slipContent').innerHTML = `
    <div style="text-align:center;padding-bottom:16px;border-bottom:2px dashed var(--gray-200);margin-bottom:16px;">
      <div style="font-size:20px;">🥩</div>
      <div style="font-size:15px;font-weight:800;margin-top:4px;">ร้านเนื้อวัวพรีเมียม</div>
      <div style="font-size:12px;color:var(--gray-500);">สลิปเงินเดือน · มีนาคม 2569</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-600);">ชื่อพนักงาน</span><strong>${emp.name}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-600);">ตำแหน่ง</span><span>${emp.pos}</span></div>
      <div style="border-top:1px solid var(--gray-100);margin:4px 0;"></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-600);">เงินเดือนฐาน</span><strong>${fmt(emp.base)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-600);">โบนัส/เบี้ยเลี้ยง</span><strong style="color:var(--green);">+${fmt(emp.bonus)}</strong></div>
      <div style="border-top:1px solid var(--gray-100);margin:4px 0;"></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-600);">หัก ประกันสังคม</span><span style="color:var(--red);">-${fmt(emp.sso)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-600);">หัก ภาษี ณ ที่จ่าย</span><span style="color:var(--red);">-${fmt(emp.tax)}</span></div>
      <div style="border-top:2px solid var(--gray-300);margin:6px 0;"></div>
      <div style="display:flex;justify-content:space-between;font-size:15px;">
        <span style="font-weight:700;">รับสุทธิ</span>
        <strong style="color:var(--red);font-size:18px;">${fmt(emp.net)}</strong>
      </div>
    </div>
    <div style="text-align:center;font-size:11px;color:var(--gray-400);margin-top:16px;padding-top:12px;border-top:2px dashed var(--gray-200);">
      ออกให้ ณ วันที่ 25/03/2569
    </div>`;
  document.getElementById('slipModal').style.display = 'flex';
}

// bind slip buttons & render CRM on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  renderCRMTable();
  document.querySelectorAll('#page-payroll .btn-sm').forEach(btn => {
    if (btn.textContent.includes('สลิป')) {
      const row = btn.closest('tr');
      const nameEl = row && row.querySelector('.pr-name');
      if (nameEl) btn.onclick = () => openSlipModal(nameEl.textContent.trim());
    }
  });
});

// ================================================================
// CRM DATA — 36 คน สมจริง 21 วัน (4-24 มี.ค. 2569)
// ================================================================
const CRM_DATA = [
  // ===== B2B: ร้านอาหาร / ปิ้งย่าง / ชาบู / โรงแรม / ผู้ค้าส่ง =====
  {id:1, name:'สมชาย ใจดี', phone:'081-234-5678', type:'🍽️ ร้านอาหาร', tier:'gold', status:'active',
   total:7680, count:7, lastDate:'24/03/2569', channel:'🚚 จัดส่ง', bg:'#fff8e1', fg:'#f57f17',
   note:'VIP — สั่งสันในทุกจันทร์เช้า มักสั่ง 1.5–2กก. ต้องการใบกำกับภาษีทุกครั้ง',
   favs:['สันใน','สันนอก','ริบอาย'],
   orders:[{d:'24/03',i:'สันใน 2.0กก. + สันนอก 1กก.',t:1280},{d:'17/03',i:'สันใน 1.5กก.',t:720},{d:'11/03',i:'สันนอก 2กก. + สันใน 0.5กก.',t:880},{d:'08/03',i:'สันใน 2กก.',t:960},{d:'06/03',i:'ริบอาย 1.0กก.',t:650},{d:'05/03',i:'สันใน 1.5กก.',t:720},{d:'04/03',i:'สันนอก 2กก.',t:640}]},
  {id:2, name:'วิชัย ทองดี', phone:'086-999-1122', type:'🍽️ ร้านปิ้งย่าง', tier:'gold', status:'active',
   total:12350, count:8, lastDate:'22/03/2569', channel:'📱 Line OA', bg:'#e8f5e9', fg:'#2e7d32',
   note:'ต้องการเนื้อสไลซ์บาง 3มม. สำหรับชุดปิ้งย่าง สั่งทุกสัปดาห์',
   favs:['ริบอาย','สันใน','เสือร้องไห้'],
   orders:[{d:'22/03',i:'ริบอาย 4กก.',t:2600},{d:'19/03',i:'ริบอาย 3กก. + สันใน 1กก.',t:2430},{d:'15/03',i:'เสือร้องไห้ 3กก.',t:1050},{d:'12/03',i:'ริบอาย 2กก.',t:1300},{d:'09/03',i:'สันใน 2กก. + ริบอาย 1กก.',t:1610},{d:'06/03',i:'ริบอาย 2กก.',t:1300},{d:'05/03',i:'สันใน 1กก.',t:480},{d:'04/03',i:'ริบอาย 1กก.',t:650}]},
  {id:3, name:'นพดล โรงแรมแกรนด์', phone:'02-888-1234', type:'🏨 โรงแรม', tier:'gold', status:'active',
   total:18200, count:5, lastDate:'24/03/2569', channel:'📱 Line OA', bg:'#e3f2fd', fg:'#1565c0',
   note:'สั่งล็อตใหญ่ทุก 4-5 วัน ต้องการใบกำกับภาษี VAT 7% เสมอ',
   favs:['สันใน','ซี่โครง','น่องโค'],
   orders:[{d:'24/03',i:'สันใน 10กก. + ซี่โครง 5กก.',t:5960},{d:'17/03',i:'สันใน 8กก. + น่องโค 10กก.',t:5440},{d:'11/03',i:'สันใน 6กก. + ซี่โครง 4กก.',t:3760},{d:'07/03',i:'น่องโค 12กก.',t:1920},{d:'04/03',i:'สันใน 5กก.',t:2400}]},
  {id:4, name:'กิตติ พาณิชย์', phone:'062-555-8899', type:'🛒 ผู้ค้าส่งตลาด', tier:'gold', status:'active',
   total:15600, count:7, lastDate:'24/03/2569', channel:'📱 Line OA', bg:'#e8f5e9', fg:'#2e7d32',
   note:'ราคาค้าส่ง สั่งน่องโคและเนื้อบดรวมกัน รับสินค้าเช้า 6:00-7:00น.',
   favs:['น่องโค','เนื้อบด','ซี่โครง'],
   orders:[{d:'24/03',i:'น่องโค 15กก. + เนื้อบด 10กก.',t:4400},{d:'20/03',i:'น่องโค 20กก.',t:3200},{d:'16/03',i:'เนื้อบด 15กก. + น่องโค 10กก.',t:4600},{d:'12/03',i:'น่องโค 12กก.',t:1920},{d:'08/03',i:'เนื้อบด 10กก.',t:2000},{d:'05/03',i:'น่องโค 8กก.',t:1280},{d:'04/03',i:'เนื้อบด 5กก.',t:1000}]},
  {id:5, name:'มณี ซูเปอร์สด', phone:'02-789-1234', type:'🛒 ซูเปอร์มาร์เก็ต', tier:'gold', status:'active',
   total:9800, count:4, lastDate:'23/03/2569', channel:'📱 Line OA', bg:'#f3e5f5', fg:'#7b1fa2',
   note:'สั่งสันนอกสไลซ์วางขาย ต้องการแพ็คเกจสวยงาม',
   favs:['สันนอก','เนื้อบด'],
   orders:[{d:'23/03',i:'สันนอก 20กก.',t:6400},{d:'17/03',i:'สันนอก 5กก. + เนื้อบด 5กก.',t:2600},{d:'10/03',i:'สันนอก 2กก.',t:640},{d:'04/03',i:'สันนอก 1กก.',t:320}]},
  {id:6, name:'ปิยะ ร้านสุกี้ทอง', phone:'02-456-7890', type:'🍽️ ร้านสุกี้/ชาบู', tier:'gold', status:'active',
   total:11200, count:5, lastDate:'23/03/2569', channel:'📱 Line OA', bg:'#fff8e1', fg:'#f57f17',
   note:'สั่งชุดชาบูสไลซ์บาง 2มม. และสันใน ทุกสัปดาห์พุธ-พฤหัส',
   favs:['สันใน','สันนอก','เสือร้องไห้'],
   orders:[{d:'23/03',i:'เนื้อสไลซ์ 8กก. + สันใน 3กก.',t:3840},{d:'17/03',i:'เนื้อสไลซ์ 6กก.',t:1920},{d:'11/03',i:'สันใน 4กก. + สไลซ์ 4กก.',t:3200},{d:'07/03',i:'สไลซ์ 5กก.',t:1600},{d:'04/03',i:'สันใน 2กก.',t:960}]},
  {id:7, name:'สิริ ร้านเนื้อตุ๋น', phone:'089-111-2244', type:'🍽️ ร้านอาหาร', tier:'gold', status:'active',
   total:6400, count:5, lastDate:'24/03/2569', channel:'🚚 จัดส่ง', bg:'#fce4ec', fg:'#c62828',
   note:'สั่งน่องโคและเอ็นเนื้อสำหรับเมนูตุ๋น',
   favs:['น่องโค','เอ็นเนื้อ','ซี่โครง'],
   orders:[{d:'24/03',i:'น่องโค 5กก. + เอ็นเนื้อ 2กก.',t:1060},{d:'20/03',i:'น่องโค 6กก.',t:960},{d:'15/03',i:'เอ็นเนื้อ 3กก. + น่องโค 4กก.',t:1030},{d:'10/03',i:'น่องโค 5กก.',t:800},{d:'06/03',i:'ซี่โครง 3กก.',t:660}]},
  {id:8, name:'ธีรพงศ์ ร้านสเต็ก', phone:'062-333-5566', type:'🍽️ ร้านสเต็ก', tier:'gold', status:'active',
   total:8800, count:4, lastDate:'22/03/2569', channel:'📱 Line OA', bg:'#e8f5e9', fg:'#2e7d32',
   note:'เน้นริบอายและสันในเกรดดี ต้องการ marble score 6+',
   favs:['ริบอาย','สันใน'],
   orders:[{d:'22/03',i:'ริบอาย 3กก. + สันใน 2กก.',t:2910},{d:'15/03',i:'ริบอาย 4กก.',t:2600},{d:'09/03',i:'สันใน 3กก. + ริบอาย 2กก.',t:2740},{d:'04/03',i:'ริบอาย 2กก.',t:1300}]},
  {id:9, name:'รุ่งอรุณ รีสอร์ท', phone:'032-456-7890', type:'🏨 โรงแรม/รีสอร์ท', tier:'gold', status:'active',
   total:7200, count:3, lastDate:'21/03/2569', channel:'📱 Line OA', bg:'#e3f2fd', fg:'#1565c0',
   note:'สั่งสำหรับห้องอาหาร Weekend Buffet ล่วงหน้า 3 วัน',
   favs:['สันใน','ซี่โครง','สันนอก'],
   orders:[{d:'21/03',i:'สันใน 8กก. + ซี่โครง 4กก.',t:4720},{d:'14/03',i:'สันนอก 5กก. + สันใน 3กก.',t:3040},{d:'07/03',i:'ซี่โครง 5กก.',t:1100}]},
  // ===== ผู้บริโภคทั่วไป / ลูกค้าหน้าร้าน =====
  {id:10, name:'วิไล รักสวย', phone:'089-876-5432', type:'🏠 ผู้บริโภค', tier:'silver', status:'active',
   total:4320, count:6, lastDate:'24/03/2569', channel:'🏪 หน้าร้าน', bg:'#e3f2fd', fg:'#1565c0',
   note:'มักซื้อช่วงเย็น 17:00-19:00 ชอบสันใน ลูกค้าประจำ',
   favs:['สันใน','ริบอาย'],
   orders:[{d:'24/03',i:'สันใน 1กก.',t:480},{d:'21/03',i:'ริบอาย 0.5กก.',t:325},{d:'18/03',i:'สันใน 1.5กก.',t:720},{d:'14/03',i:'สันใน 1กก.',t:480},{d:'10/03',i:'ริบอาย 1กก.',t:650},{d:'09/03',i:'สันนอก 2กก.',t:640}]},
  {id:11, name:'สุภา พรสวรรค์', phone:'083-444-7788', type:'🏠 ผู้บริโภค', tier:'silver', status:'active',
   total:3280, count:5, lastDate:'24/03/2569', channel:'🏦 โอนเงิน', bg:'#fce4ec', fg:'#c62828',
   note:'',favs:['สันใน','ซี่โครง'],
   orders:[{d:'24/03',i:'สันใน 1กก.',t:480},{d:'20/03',i:'ซี่โครง 1.5กก.',t:330},{d:'14/03',i:'สันใน 1.5กก.',t:720},{d:'09/03',i:'ซี่โครง 2กก.',t:440},{d:'06/03',i:'สันใน 0.5กก.',t:240}]},
  {id:12, name:'อนุชา พึ่งตน', phone:'085-222-6655', type:'🏠 ผู้บริโภค', tier:'silver', status:'active',
   total:2840, count:4, lastDate:'22/03/2569', channel:'🏪 หน้าร้าน', bg:'#f3e5f5', fg:'#7b1fa2',
   note:'',favs:['สันนอก','น่องโค'],
   orders:[{d:'22/03',i:'สันนอก 1.5กก.',t:480},{d:'16/03',i:'น่องโค 2กก. + เนื้อบด 1กก.',t:520},{d:'10/03',i:'สันนอก 2กก.',t:640},{d:'08/03',i:'น่องโค 1กก.',t:160}]},
  {id:13, name:'ประยุทธ์ มั่นคง', phone:'062-111-2233', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:1280, count:3, lastDate:'22/03/2569', channel:'🏪 หน้าร้าน', bg:'#fff3e0', fg:'#e65100',
   note:'',favs:['เนื้อบด','น่องโค'],
   orders:[{d:'22/03',i:'เนื้อบด 2กก.',t:400},{d:'13/03',i:'น่องโค 2กก.',t:320},{d:'09/03',i:'เนื้อบด 2กก.',t:400}]},
  {id:14, name:'มาลี จันทร์งาม', phone:'092-888-0011', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:960, count:3, lastDate:'23/03/2569', channel:'🏪 หน้าร้าน', bg:'#fff3e0', fg:'#e65100',
   note:'',favs:['น่องโค','เนื้อบด'],
   orders:[{d:'23/03',i:'น่องโค 1.5กก.',t:240},{d:'15/03',i:'เนื้อบด 1.5กก.',t:300},{d:'07/03',i:'น่องโค 1กก.',t:160}]},
  {id:15, name:'รัตนา สุขสม', phone:'090-777-3344', type:'🏠 ผู้บริโภค', tier:'silver', status:'active',
   total:2160, count:4, lastDate:'24/03/2569', channel:'🏪 หน้าร้าน', bg:'#e8f5e9', fg:'#2e7d32',
   note:'',favs:['สันนอก','สันใน'],
   orders:[{d:'24/03',i:'สันนอก 1กก.',t:320},{d:'20/03',i:'สันใน 1กก.',t:480},{d:'14/03',i:'สันนอก 2กก.',t:640},{d:'08/03',i:'สันใน 1.5กก.',t:720}]},
  {id:16, name:'ชัยณรงค์ บุญรอด', phone:'092-888-6655', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:880, count:2, lastDate:'21/03/2569', channel:'🏪 หน้าร้าน', bg:'#fce4ec', fg:'#c62828',
   note:'',favs:['ซี่โครง'],
   orders:[{d:'21/03',i:'ซี่โครง 2กก.',t:440},{d:'12/03',i:'ซี่โครง 2กก.',t:440}]},
  {id:17, name:'ลัดดา มณีรัตน์', phone:'083-222-4455', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:640, count:2, lastDate:'20/03/2569', channel:'🏪 หน้าร้าน', bg:'#e3f2fd', fg:'#1565c0',
   note:'',favs:['เนื้อบด'],
   orders:[{d:'20/03',i:'เนื้อบด 2กก.',t:400},{d:'08/03',i:'เนื้อบด 1.2กก.',t:240}]},
  {id:18, name:'พิมพ์ใจ ดวงดี', phone:'089-555-0011', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:750, count:1, lastDate:'22/03/2569', channel:'🏪 หน้าร้าน', bg:'#e8f5e9', fg:'#2e7d32',
   note:'',favs:['สันนอก'],
   orders:[{d:'22/03',i:'สันนอก 2.3กก.',t:750}]},
  {id:19, name:'วิทย์ ใจดีมาก', phone:'085-999-1234', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:480, count:1, lastDate:'21/03/2569', channel:'🏪 หน้าร้าน', bg:'#fff3e0', fg:'#e65100',
   note:'',favs:['สันใน'],
   orders:[{d:'21/03',i:'สันใน 1กก.',t:480}]},
  {id:20, name:'สายรุ้ง พรทิพย์', phone:'086-123-9988', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:320, count:1, lastDate:'20/03/2569', channel:'🏪 หน้าร้าน', bg:'#f3e5f5', fg:'#7b1fa2',
   note:'',favs:['น่องโค'],
   orders:[{d:'20/03',i:'น่องโค 2กก.',t:320}]},
  {id:21, name:'กานต์ ชัยสกุล', phone:'091-777-5544', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:960, count:2, lastDate:'24/03/2569', channel:'🏪 หน้าร้าน', bg:'#e3f2fd', fg:'#1565c0',
   note:'',favs:['สันนอก','เนื้อบด'],
   orders:[{d:'24/03',i:'สันนอก 1กก.',t:320},{d:'17/03',i:'สันนอก 1กก. + เนื้อบด 2กก.',t:720}]},
  {id:22, name:'นที มณีนิล', phone:'089-321-7788', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:480, count:1, lastDate:'23/03/2569', channel:'🏪 หน้าร้าน', bg:'#fff8e1', fg:'#f57f17',
   note:'',favs:['สันใน'],
   orders:[{d:'23/03',i:'สันใน 1กก.',t:480}]},
  {id:23, name:'กุหลาบ สวยงาม', phone:'083-654-3322', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:240, count:1, lastDate:'22/03/2569', channel:'🏪 หน้าร้าน', bg:'#fce4ec', fg:'#c62828',
   note:'',favs:['เนื้อบด'],
   orders:[{d:'22/03',i:'เนื้อบด 1.2กก.',t:240}]},
  {id:24, name:'ปรีดา สุขสันต์', phone:'087-888-6677', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:640, count:2, lastDate:'24/03/2569', channel:'🏪 หน้าร้าน', bg:'#e8f5e9', fg:'#2e7d32',
   note:'',favs:['น่องโค'],
   orders:[{d:'24/03',i:'น่องโค 2กก.',t:320},{d:'18/03',i:'น่องโค 2กก.',t:320}]},
  {id:25, name:'บัว รักดี', phone:'081-456-2211', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:480, count:1, lastDate:'24/03/2569', channel:'🏪 หน้าร้าน', bg:'#fff3e0', fg:'#e65100',
   note:'',favs:['เนื้อบด'],
   orders:[{d:'24/03',i:'เนื้อบด 2.4กก.',t:480}]},
  {id:26, name:'ไพรัตน์ แสนดี', phone:'085-567-3344', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:320, count:1, lastDate:'23/03/2569', channel:'🏪 หน้าร้าน', bg:'#e3f2fd', fg:'#1565c0',
   note:'',favs:['ซี่โครง'],
   orders:[{d:'23/03',i:'ซี่โครง 1.5กก.',t:320}]},
  {id:27, name:'ศิริ งามศรี', phone:'091-234-5566', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:480, count:1, lastDate:'24/03/2569', channel:'🏦 โอนเงิน', bg:'#f3e5f5', fg:'#7b1fa2',
   note:'',favs:['สันใน'],
   orders:[{d:'24/03',i:'สันใน 1กก.',t:480}]},
  {id:28, name:'เดือน แก้วใจ', phone:'092-555-9988', type:'🏠 ผู้บริโภค', tier:'bronze', status:'active',
   total:400, count:1, lastDate:'22/03/2569', channel:'🏪 หน้าร้าน', bg:'#e8f5e9', fg:'#2e7d32',
   note:'',favs:['น่องโค'],
   orders:[{d:'22/03',i:'น่องโค 2.5กก.',t:400}]},
  // ===== At Risk =====
  {id:29, name:'ธนา ศรีสุข', phone:'087-321-9900', type:'🏠 ผู้บริโภค', tier:'silver', status:'atrisk',
   total:0, count:0, lastDate:'—', channel:'🏦 โอนเงิน', bg:'#fce4ec', fg:'#c62828',
   note:'สมัครสมาชิกแล้ว ยังไม่ซื้อ ส่ง SMS ครั้งที่ 1 แล้ว 15/03',favs:[],orders:[]},
  {id:30, name:'กมลา รุ่งเรือง', phone:'090-777-3344', type:'🏠 ผู้บริโภค', tier:'bronze', status:'atrisk',
   total:0, count:0, lastDate:'—', channel:'📱 พร้อมเพย์', bg:'#e8f5e9', fg:'#2e7d32',
   note:'สมัครผ่านออนไลน์ ส่ง SMS แล้ว ยังไม่ตอบ',favs:[],orders:[]},
  {id:31, name:'ชาลี ดีมาก', phone:'085-888-7766', type:'🏠 ผู้บริโภค', tier:'bronze', status:'atrisk',
   total:0, count:0, lastDate:'—', channel:'🏪 หน้าร้าน', bg:'#fff3e0', fg:'#e65100',
   note:'สมัครสัปดาห์ที่ 2 ยังไม่กลับมา',favs:[],orders:[]},
  {id:32, name:'วนิดา สดใส', phone:'086-234-5544', type:'🏠 ผู้บริโภค', tier:'bronze', status:'atrisk',
   total:0, count:0, lastDate:'—', channel:'🏪 หน้าร้าน', bg:'#e3f2fd', fg:'#1565c0',
   note:'',favs:[],orders:[]},
  {id:33, name:'มนัส พรมรักษ์', phone:'089-777-8899', type:'🏠 ผู้บริโภค', tier:'bronze', status:'atrisk',
   total:0, count:0, lastDate:'—', channel:'📱 พร้อมเพย์', bg:'#f3e5f5', fg:'#7b1fa2',
   note:'',favs:[],orders:[]},
  // ===== Churned =====
  {id:34, name:'นารี สวัสดี', phone:'091-555-6677', type:'🏠 ผู้บริโภค', tier:'bronze', status:'churned',
   total:384, count:1, lastDate:'04/03/2569', channel:'🏪 หน้าร้าน', bg:'#e3f2fd', fg:'#1565c0',
   note:'ซื้อวันแรกไม่กลับมา ลองส่งโปรดู',favs:['สันนอก'],
   orders:[{d:'04/03',i:'สันนอก 1.2กก.',t:384}]},
  {id:35, name:'สมาน ดวงชื่น', phone:'088-111-3344', type:'🏠 ผู้บริโภค', tier:'bronze', status:'churned',
   total:240, count:1, lastDate:'05/03/2569', channel:'🏪 หน้าร้าน', bg:'#fff8e1', fg:'#f57f17',
   note:'ซื้อวันที่ 2 แล้วไม่กลับมาอีก',favs:['เนื้อบด'],
   orders:[{d:'05/03',i:'เนื้อบด 1.2กก.',t:240}]},
  {id:36, name:'พัชรี นกน้อย', phone:'092-444-7788', type:'🏠 ผู้บริโภค', tier:'bronze', status:'churned',
   total:320, count:1, lastDate:'06/03/2569', channel:'🏪 หน้าร้าน', bg:'#fce4ec', fg:'#c62828',
   note:'',favs:['น่องโค'],
   orders:[{d:'06/03',i:'น่องโค 2กก.',t:320}]},
];

// ----------------------------------------------------------------
// Render ตาราง CRM
// ----------------------------------------------------------------
function renderCRMTable() {
  const tbody = document.getElementById('crmTableBody');
  if (!tbody) return;
  const filterVal = (document.getElementById('crmFilter')||{}).value || 'all';
  const sortVal   = (document.getElementById('crmSort')||{}).value || 'recent';

  let data = filterVal === 'all' ? [...CRM_DATA] : CRM_DATA.filter(c => c.status === filterVal);

  if (sortVal === 'total')  data.sort((a,b) => b.total - a.total);
  else if (sortVal === 'count') data.sort((a,b) => b.count - a.count);
  // default: recent (by id = insert order = recency)

  tbody.innerHTML = data.map(cu => {
    const tierStyle = cu.tier === 'gold'
      ? 'background:#fff8e1;color:#f57f17;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:700;'
      : cu.tier === 'silver'
      ? 'background:#f5f5f5;color:#616161;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:700;'
      : 'background:#fbe9e7;color:#bf360c;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:700;';
    const tierLabel = cu.tier === 'gold' ? '💎 Gold' : cu.tier === 'silver' ? '🥈 Silver' : '🥉 Bronze';
    const stStyle = cu.status === 'active'
      ? 'background:#e8f5e9;color:#2e7d32;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:700;'
      : cu.status === 'atrisk'
      ? 'background:#fff8e1;color:#e65100;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:700;'
      : 'background:#fce4ec;color:#c62828;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:700;';
    const stLabel = cu.status === 'active' ? '🔥 Active' : cu.status === 'atrisk' ? '⚠️ At Risk' : '😞 Churned';
    // ทุก row กดดูโปรไฟล์ได้ — at-risk จะโชว์ SMS button ด้วยในโปรไฟล์
    const btn = `<button class="btn-sm" onclick="openCRMProfile(${cu.id})">👤 ดูโปรไฟล์</button>`;
    const totalStr = cu.total > 0 ? '฿' + cu.total.toLocaleString() : '฿0';
    // แสดงเนื้อที่ชอบ (favs) แทนประเภท — ถ้าไม่มีให้แสดงเส้นประ
    const favsDisplay = cu.favs.length > 0
      ? cu.favs.slice(0,2).map(f => `<span style="font-size:10px;padding:2px 7px;background:#fce4ec;color:#c62828;border-radius:20px;font-weight:600;white-space:nowrap;">🥩 ${f}</span>`).join(' ')
      : '<span style="font-size:11px;color:var(--gray-400);">—</span>';
    return `<tr>
      <td><div class="pr-emp"><div class="pr-avatar" style="background:${cu.bg};color:${cu.fg};">${cu.name[0]}</div><div><div class="pr-name">${cu.name}</div><div class="pr-pos">${cu.phone}</div></div></div></td>
      <td><div style="display:flex;flex-wrap:wrap;gap:3px;">${favsDisplay}</div></td>
      <td><strong>${totalStr}</strong></td>
      <td style="font-size:12px;">${cu.lastDate}</td>
      <td style="font-size:12px;text-align:center;">${cu.count > 0 ? cu.count : '—'}</td>
      <td style="font-size:12px;">${cu.channel}</td>
      <td><span style="${stStyle}">${stLabel}</span></td>
      <td>${btn}</td>
    </tr>`;
  }).join('');
}

// ----------------------------------------------------------------
// เปิด modal โปรไฟล์ลูกค้า
// ----------------------------------------------------------------
function openCRMProfile(id) {
  const cu = CRM_DATA.find(c => c.id === id);
  if (!cu) return;
  // ใช้ crmModal (modal หลัก) แทน crmProfileModal
  const m = document.getElementById('crmModal');
  document.getElementById('crmModalTitle').textContent = '👤 ' + cu.name;
  const av = document.getElementById('crmModalAvatar');
  av.textContent = cu.name[0];
  av.style.background = cu.bg;
  av.style.color = cu.fg;
  document.getElementById('crmModalName').textContent = cu.name;
  const tierLabel = cu.tier === 'gold' ? '💎 Gold' : cu.tier === 'silver' ? '🥈 Silver' : '🥉 Bronze';
  const tierStyle = cu.tier === 'gold' ? 'background:#fff8e1;color:#f57f17' : cu.tier === 'silver' ? 'background:#f5f5f5;color:#616161' : 'background:#fbe9e7;color:#bf360c';
  const t = document.getElementById('crmModalTier');
  t.textContent = tierLabel;
  t.style.cssText = tierStyle + ';padding:3px 12px;border-radius:20px;font-size:12px;font-weight:700;';
  const stLabel = cu.status === 'active' ? '🔥 Active' : cu.status === 'atrisk' ? '⚠️ At Risk' : '😞 Churned';
  const stStyle = cu.status === 'active' ? 'background:#e8f5e9;color:#2e7d32' : cu.status === 'atrisk' ? 'background:#fff8e1;color:#e65100' : 'background:#fce4ec;color:#c62828';
  const s = document.getElementById('crmModalStatus');
  s.textContent = stLabel;
  s.style.cssText = stStyle + ';padding:3px 12px;border-radius:20px;font-size:12px;font-weight:700;';
  // ข้อมูลรายละเอียด: เบอร์ + ประเภทลูกค้า + ช่องทาง
  document.getElementById('crmModalInfo').innerHTML =
    cu.phone + '&nbsp;&nbsp;·&nbsp;&nbsp;' + cu.type + '&nbsp;&nbsp;·&nbsp;&nbsp;ช่องทางโปรด: ' + cu.channel;
  document.getElementById('crmStatTotal').textContent = cu.total > 0 ? '฿' + cu.total.toLocaleString() : '฿0';
  document.getElementById('crmStatCount').textContent = cu.count;
  document.getElementById('crmStatPoints').textContent = Math.floor(cu.total/10) + ' pts';
  const hist = document.getElementById('crmOrderHistory');
  if (!cu.orders.length) {
    hist.innerHTML = '<div style="font-size:12px;color:var(--gray-400);padding:8px 0;">ยังไม่มีประวัติการซื้อ</div>';
  } else {
    const totalSum = cu.orders.reduce((s,o)=>s+o.t,0);
    hist.innerHTML = cu.orders.map(o => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:var(--gray-50);border-radius:8px;gap:12px;">
        <div>
          <div style="font-size:12px;font-weight:600;color:var(--gray-800);">${o.i}</div>
          <div style="font-size:11px;color:var(--gray-500);">📅 ${o.d}/2569</div>
        </div>
        <div style="font-size:13px;font-weight:700;color:var(--red);white-space:nowrap;">฿${o.t.toLocaleString()}</div>
      </div>`).join('') +
      `<div style="margin-top:8px;padding:10px 12px;background:#fff8e1;border-radius:8px;display:flex;justify-content:space-between;">
        <span style="font-size:12px;font-weight:700;">รวม ${cu.orders.length} ครั้ง</span>
        <span style="font-size:13px;font-weight:800;color:var(--red);">฿${totalSum.toLocaleString()}</span>
      </div>`;
  }
  // บันทึกและสินค้าที่ชอบ
  const noteEl = document.getElementById('crmNoteText');
  if (noteEl) noteEl.textContent = cu.note || 'ยังไม่มีบันทึก';
  const favsEl = document.getElementById('crmFavProducts');
  if (favsEl) {
    favsEl.innerHTML = cu.favs.length
      ? cu.favs.map(f=>`<span style="font-size:11px;padding:3px 10px;background:#fce4ec;color:#c62828;border-radius:20px;font-weight:600;">🥩 ${f}</span>`).join('')
      : '<span style="font-size:11px;color:var(--gray-400);">ยังไม่มีข้อมูล</span>';
  }
  // ปุ่ม action — at-risk เพิ่มปุ่ม SMS กระตุ้น
  const actionEl = document.getElementById('crmProfileActions');
  if (actionEl) {
    if (cu.status === 'atrisk') {
      actionEl.innerHTML = `
        <button class="btn-primary" style="font-size:12px;padding:8px;" onclick="showToast('ส่ง Line OA หา ${cu.name} แล้ว ✓','success')">📱 ส่งข้อความ Line OA</button>
        <button style="padding:8px;border-radius:8px;border:1.5px solid #ffcc80;background:#fff3e0;color:#e65100;font-size:12px;font-family:inherit;font-weight:700;cursor:pointer;" onclick="showToast('ส่ง SMS กระตุ้น ${cu.name} แล้ว ✓','success')">📲 ส่ง SMS กระตุ้น</button>`;
    } else {
      actionEl.innerHTML = `
        <button class="btn-primary" style="font-size:12px;padding:8px;" onclick="showToast('ส่ง Line OA หา ${cu.name} แล้ว ✓','success')">📱 ส่งข้อความ Line OA</button>
        <button class="btn-secondary" style="font-size:12px;padding:8px;" onclick="showToast('ส่ง SMS หา ${cu.name} แล้ว ✓','success')">💬 ส่ง SMS</button>`;
    }
  }
  m.style.display = 'flex';
}

function closeCRMModal() {
  document.getElementById('crmProfileModal').style.display = 'none';
}

// ----------------------------------------------------------------
// PAYSLIP MODAL
// ----------------------------------------------------------------
const PAYROLL_EMP = [
  {name:'สมศักดิ์ บุญมา',  pos:'ผู้จัดการบริษัท',        dept:'ผู้จัดการ',         base:35000,bonus:4000, sso:750,tax:1750},
  {name:'วิรัตน์ ศรีสุข',  pos:'เจ้าหน้าที่จัดซื้อ',      dept:'จัดซื้อและคุณภาพ', base:22000,bonus:0,    sso:750,tax:0},
  {name:'ประภาส ทองดี',    pos:'เจ้าหน้าที่จัดซื้อ',      dept:'จัดซื้อและคุณภาพ', base:20000,bonus:0,    sso:750,tax:0},
  {name:'กมล รุ่งเรือง',   pos:'พนักงานตัดแต่ง',          dept:'ตัดแต่งสินค้า',    base:18000,bonus:500,  sso:750,tax:0},
  {name:'นภา จันทร์ฉาย',   pos:'พนักงานตัดแต่ง',          dept:'ตัดแต่งสินค้า',    base:18000,bonus:500,  sso:750,tax:0},
  {name:'ชาญ วิชัยดิษฐ',   pos:'พนักงานตัดแต่ง',          dept:'ตัดแต่งสินค้า',    base:18000,bonus:500,  sso:750,tax:0},
  {name:'สุชาติ มีสุข',    pos:'พนักงานตัดแต่ง',          dept:'ตัดแต่งสินค้า',    base:18000,bonus:0,    sso:750,tax:0},
  {name:'อนันต์ พรมมา',    pos:'พนักงานขายหน้าร้าน',      dept:'ขายหน้าร้าน',      base:16000,bonus:1200, sso:750,tax:0},
  {name:'มาลี ดวงดี',      pos:'พนักงานขายหน้าร้าน',      dept:'ขายหน้าร้าน',      base:16000,bonus:800,  sso:750,tax:0},
  {name:'รัตนา สุขสม',     pos:'พนักงานขายหน้าร้าน',      dept:'ขายหน้าร้าน',      base:16000,bonus:800,  sso:750,tax:0},
  {name:'ธวัช คำสอน',      pos:'พนักงานขายหน้าร้าน',      dept:'ขายหน้าร้าน',      base:16000,bonus:0,    sso:750,tax:0},
  {name:'ลัดดา มณีรัตน์',  pos:'พนักงานขายหน้าร้าน',      dept:'ขายหน้าร้าน',      base:16000,bonus:0,    sso:750,tax:0},
  {name:'สุรพล แก้วมา',    pos:'พนักงานขนส่ง',            dept:'คลังและขนส่ง',     base:17000,bonus:1000, sso:750,tax:0},
  {name:'บุญมา ใจงาม',     pos:'พนักงานขนส่ง',            dept:'คลังและขนส่ง',     base:17000,bonus:1000, sso:750,tax:0},
  {name:'วันชัย พึ่งพา',   pos:'พนักงานขนส่ง',            dept:'คลังและขนส่ง',     base:17000,bonus:500,  sso:750,tax:0},
];

function openSlipById(btn) {
  const row = btn.closest('tr');
  const nameEl = row && row.querySelector('.pr-name');
  if (!nameEl) return;
  openSlipModal(nameEl.textContent.trim());
}

function openSlipModal(name) {
  const emp = PAYROLL_EMP.find(e => e.name === name);
  if (!emp) return;
  const prorata = 21/30;
  const baseP   = Math.round(emp.base   * prorata);
  const bonusP  = Math.round(emp.bonus  * prorata);
  const ssoP    = Math.round(emp.sso    * prorata);
  const taxP    = Math.round(emp.tax    * prorata);
  const netP    = baseP + bonusP - ssoP - taxP;
  const fmt = n => '฿' + n.toLocaleString();
  document.getElementById('slipContent').innerHTML = `
    <div style="text-align:center;padding-bottom:16px;border-bottom:2px dashed var(--gray-200);margin-bottom:16px;">
      <div style="font-size:18px;">🥩</div>
      <div style="font-size:15px;font-weight:800;margin-top:4px;">ร้านเนื้อวัวพรีเมียม</div>
      <div style="font-size:11px;color:var(--gray-500);">สลิปเงินเดือน รอบ 21 วัน (4–24 มีนาคม 2569)</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-500);">พนักงาน</span><strong>${emp.name}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-500);">ตำแหน่ง</span><span>${emp.pos}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-500);">ฝ่าย</span><span>${emp.dept}</span></div>
      <div style="border-top:1px solid var(--gray-100);margin:2px 0;"></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-500);">เงินเดือนฐาน (21/30)</span><strong>${fmt(baseP)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-500);">โบนัส/เบี้ยเลี้ยง</span><strong style="color:var(--green);">+${fmt(bonusP)}</strong></div>
      <div style="border-top:1px solid var(--gray-100);margin:2px 0;"></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-500);">หัก ประกันสังคม</span><span style="color:var(--red);">-${fmt(ssoP)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-500);">หัก ภาษี ณ ที่จ่าย</span><span style="color:var(--red);">-${fmt(taxP)}</span></div>
      <div style="border-top:2px solid var(--gray-800);margin:4px 0;"></div>
      <div style="display:flex;justify-content:space-between;font-size:16px;">
        <strong>รับสุทธิ</strong>
        <strong style="color:var(--red);font-size:20px;">${fmt(netP)}</strong>
      </div>
    </div>
    <div style="text-align:center;font-size:11px;color:var(--gray-400);margin-top:16px;padding-top:12px;border-top:2px dashed var(--gray-200);">
      ออกให้ ณ วันที่ 24/03/2569
    </div>`;
  document.getElementById('slipModal').style.display = 'flex';
}

// ----------------------------------------------------------------
// INIT
// ----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderCRMTable();
});