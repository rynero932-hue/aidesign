'use strict';

// --- DATA ---
const products = [
  {id:1, name:'Banner Flexi High Resolution', price:25000, oldPrice:35000, category:'banner', badge:'hot', rating:4.9, desc:'Bahan tebal 280gr, warna tajam dan presisi. Tahan cuaca outdoor minimal 2 tahun. Tersedia ukuran custom sesuai kebutuhan Anda.', images:['https://images.unsplash.com/photo-1542042958-c7a88448ebf8?w=700&q=80', 'https://images.unsplash.com/photo-1520697830682-bbb6e85e4205?w=700&q=80']},
  {id:2, name:'Stiker Vinyl A3+ Pack', price:15000, category:'stiker', badge:'new', rating:4.8, desc:'Anti air, sudah termasuk potong presisi (Kiss Cut). Tersedia bahan glossy dan doff. Cocok untuk branding produk & dekorasi.', images:['https://images.unsplash.com/photo-1616611736639-612668541092?w=700&q=80']},
  {id:3, name:'Mug Custom Premium', price:35000, oldPrice:45000, category:'merchandise', badge:'hot', rating:5.0, desc:'Mug SNI, sablon sublimasi berkualitas tinggi. Tidak luntur meski dicuci ratusan kali. Kapasitas 11oz.', images:['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700&q=80']},
  {id:4, name:'Kartu Nama Box (100pcs)', price:45000, oldPrice:60000, category:'kartu', badge:'sale', rating:4.9, desc:'Bahan Art Carton 260gr premium, cetak 2 sisi full color, sudah termasuk box kemasan elegan. Siap dalam 1 hari kerja.', images:['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=700&q=80']},
  {id:5, name:'Brosur A5 Full Color (100pcs)', price:55000, oldPrice:70000, category:'cetak', badge:'new', rating:4.7, desc:'Art Paper 150gr laminasi doff/glossy. Cetak full color dua sisi, warna vivid & tajam.', images:['https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?w=700&q=80']},
  {id:6, name:'Tote Bag Custom Canvas', price:65000, oldPrice:80000, category:'merchandise', badge:null, rating:4.8, desc:'Kanvas tebal 10oz, sablon DTG beresolusi tinggi. Handle panjang nyaman, bisa muat laptop 14".', images:['https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=700&q=80']}
];

const reviews = [
  {name:'Rina S.', stars:5, text:'Hasilnya beneran keren! Warna banner saya persis kayak di desain. Order pagi udah selesai sore.', product:'Banner Flexi'},
  {name:'Budi P.', stars:5, text:'Stiker anti lecet dan waterproof. Udah 6 bulan nempel di motor masih oke banget!', product:'Stiker Vinyl'},
  {name:'Sari M.', stars:5, text:'Mug custom buat nikahan teman hasilnya premium banget. Semua tamu kepo belinya dimana hehe!', product:'Mug Custom'},
  {name:'Doni F.', stars:5, text:'Kartu nama hasilnya sangat memuaskan, material tebal dan berat. Desain ngikutin request persis!', product:'Kartu Nama'},
];

// --- STATE ---
let cart = [];
let cur = null;
let qty = 1;
let curImg = 0;
let activeCat = 'semua';
let heroI = 0;
const N = 5; // jumlah slide hero

// --- UTIL: TOAST ---
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if(existing) existing.remove();
  
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  
  // Trigger reflow for animation
  void t.offsetWidth;
  t.classList.add('show');
  
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 300);
  }, 2600);
}

// --- LOADING SCREEN ---
window.addEventListener('load', () => {
  const t0 = Date.now();
  setTimeout(() => {
    const wait = Math.max(0, 1500 - (Date.now() - t0));
    setTimeout(() => {
      document.getElementById('ld').classList.add('gone');
      document.body.style.overflow = '';
    }, wait);
  }, 0);
});

// --- SCROLL EFFECTS ---
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add('on');
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.08, rootMargin: '0px 0px -30px 0px'});
  document.querySelectorAll('.reveal, .stagger').forEach(el => obs.observe(el));
}

// Header Shadow on Scroll
window.addEventListener('scroll', () => {
  const hdr = document.querySelector('.app-header');
  if(window.scrollY > 10) hdr.classList.add('scrolled');
  else hdr.classList.remove('scrolled');
});

// --- HERO SLIDER ---
function initHero() {
  const dotsEl = document.getElementById('heroDots');
  if(!dotsEl) return;
  dotsEl.innerHTML = Array.from({length: N}, (_, i) => 
    `<div class="h-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></div>`
  ).join('');
  
  // Attach dot click
  document.querySelectorAll('.h-dot').forEach(el => {
    el.addEventListener('click', (e) => {
      goHero(parseInt(e.target.dataset.idx));
    });
  });
  
  setInterval(() => goHero((heroI + 1) % N), 5000);
}

function goHero(i) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.h-dot');
  if(!slides.length || !dots.length) return;
  
  slides[heroI].classList.remove('active');
  dots[heroI].classList.remove('active');
  heroI = i;
  slides[heroI].classList.add('active');
  dots[heroI].classList.add('active');
}

// --- PENGELOLAAN PRODUK ---
function renderProducts(kw = '', cat = 'semua') {
  const g = document.getElementById('productGrid');
  if(!g) return;
  
  const list = products.filter(p => 
    p.name.toLowerCase().includes(kw.toLowerCase()) && (cat === 'semua' || p.category === cat)
  );
  
  if(!list.length) {
    g.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--muted); animation: opacity 0.3s ease;">
      <div style="font-size:48px; margin-bottom:16px;">🔍</div>
      <p style="font-weight:700; font-size:16px">Produk tidak ditemukan</p>
      <p style="font-size:13px; margin-top:8px">Coba gunakan kata kunci lain.</p>
    </div>`;
    return;
  }
  
  const bM = {hot: 'bdg-hot', new: 'bdg-new', sale: 'bdg-sale'};
  const bL = {hot: '🔥 Terlaris', new: '✨ Baru', sale: '🏷️ Diskon'};
  
  g.innerHTML = list.map(p => `
    <div class="p-card" data-id="${p.id}">
      ${p.badge ? `<span class="card-bdg ${bM[p.badge]}">${bL[p.badge]}</span>` : ''}
      <button class="q-add" data-id="${p.id}">+</button>
      <div class="p-img-wrap"><img src="${p.images[0]}" class="p-img" loading="lazy" alt="${p.name}"></div>
      <div class="p-info">
        <div class="p-title">${p.name}</div>
        <div class="p-meta">
          <div class="p-price">
            Rp ${p.price.toLocaleString('id-ID')}<small>/pcs</small>
            ${p.oldPrice ? `<span class="p-old-price">Rp ${p.oldPrice.toLocaleString('id-ID')}</span>` : ''}
          </div>
          <div class="p-rating">
            <svg width="12" height="12" fill="#F59E0B" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
            ${p.rating}
          </div>
        </div>
      </div>
    </div>`).join('');
    
  // Re-attach Events for Product Cards
  document.querySelectorAll('.p-card').forEach(card => {
    card.addEventListener('click', () => openDetail(parseInt(card.dataset.id)));
  });
  
  // Re-attach Events for Add To Cart "+" Button
  document.querySelectorAll('.q-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      quickAdd(parseInt(btn.dataset.id));
    });
  });
  
  initReveal(); // re-init observer on new elements
}

function filterCat(cat) {
  activeCat = cat;
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.cat === cat);
  });
  const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value : '';
  renderProducts(searchVal, cat);
}

// --- DETAIL MODAL ---
function openDetail(id) {
  cur = products.find(p => p.id === id);
  if(!cur) return;
  
  qty = 1;
  curImg = 0;
  
  document.getElementById('modalQty').textContent = qty;
  document.getElementById('mPrice').textContent = 'Rp ' + cur.price.toLocaleString('id-ID');
  document.getElementById('mOldPrice').textContent = cur.oldPrice ? 'Rp ' + cur.oldPrice.toLocaleString('id-ID') : '';
  document.getElementById('mTitle').textContent = cur.name;
  document.getElementById('mDesc').textContent = cur.desc;
  
  const sl = document.getElementById('modalSlider');
  const dt = document.getElementById('imgDots');
  
  sl.innerHTML = cur.images.map((img, i) => 
    `<img src="${img}" class="s-img ${i === 0 ? 'active' : ''}" data-idx="${i}">`
  ).join('');
  
  dt.innerHTML = cur.images.map((_, i) => 
    `<div class="i-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></div>`
  ).join('');
  
  // Attach events
  sl.querySelectorAll('.s-img').forEach(el => {
    el.addEventListener('click', nextImg);
  });
  dt.querySelectorAll('.i-dot').forEach(el => {
    el.addEventListener('click', (e) => goImg(parseInt(e.target.dataset.idx)));
  });
  
  const modalOv = document.getElementById('modalOv');
  const detailSheet = document.getElementById('detailSheet');
  
  modalOv.classList.add('show');
  detailSheet.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  document.getElementById('modalOv').classList.remove('show');
  document.getElementById('detailSheet').classList.remove('show');
  document.body.style.overflow = '';
}

function nextImg() {
  if(!cur) return;
  goImg((curImg + 1) % cur.images.length);
}

function goImg(i) {
  curImg = i;
  document.querySelectorAll('.s-img').forEach((el, idx) => el.classList.toggle('active', idx === i));
  document.querySelectorAll('#imgDots .i-dot').forEach((el, idx) => el.classList.toggle('active', idx === i));
}

function setQty(v) {
  qty = Math.max(1, qty + v);
  document.getElementById('modalQty').textContent = qty;
}

// --- CART ---
function addToCart() {
  if(!cur) return;
  const ex = cart.find(i => i.id === cur.id);
  if(ex) {
    ex.qty += qty;
  } else {
    cart.push({...cur, qty});
  }
  updateCartUI();
  closeDetail();
  showToast(`✅ ${qty}x ${cur.name} ditambahkan!`);
}

function quickAdd(id) {
  cur = products.find(p => p.id === id);
  if(!cur) return;
  qty = 1;
  addToCart();
}

function changeCartQty(id, v) {
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += v;
  if(item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const items = document.getElementById('cartItems');
  const badge = document.getElementById('cartBadge');
  const total = document.getElementById('cartTotal');
  if(!items || !badge || !total) return;
  
  const tQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = tQty;
  badge.style.display = tQty ? 'flex' : 'none';
  
  if(!cart.length) {
    items.innerHTML = `<div class="cart-empty"><div class="ei">🛒</div><p>Keranjang masih kosong.<br>Yuk, pilih produk dulu!</p>
    <button class="hub-btn" style="margin-top:20px; justify-content:center" onclick="toggleCart()">Mulai Belanja</button></div>`;
    total.textContent = 'Rp 0';
    document.querySelector('.cart-btn').classList.remove('has-items');
    return;
  }
  
  document.querySelector('.cart-btn').classList.add('has-items');
  let grand = 0;
  
  items.innerHTML = cart.map(item => {
    const sub = item.price * item.qty;
    grand += sub;
    return `<div class="cart-item">
      <img src="${item.images[0]}" alt="${item.name}">
      <div class="ci-detail">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">Rp ${item.price.toLocaleString('id-ID')}</div>
        <div class="qty-ctrl" style="margin-top:8px; border-radius:8px; height:32px">
          <button class="qty-btn" style="height:32px; width:32px; font-size:18px" data-action="decrease" data-id="${item.id}">−</button>
          <span class="qty-val" style="font-size:14px">${item.qty}</span>
          <button class="qty-btn" style="height:32px; width:32px; font-size:18px" data-action="increase" data-id="${item.id}">+</button>
        </div>
      </div>
      <div class="ci-sub">Rp ${sub.toLocaleString('id-ID')}</div>
    </div>`;
  }).join('');
  
  // Attach Cart Qty Events
  items.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      const action = e.target.dataset.action;
      changeCartQty(id, action === 'increase' ? 1 : -1);
    });
  });
  
  total.textContent = 'Rp ' + grand.toLocaleString('id-ID');
}

function toggleCart() {
  const d = document.getElementById('cartDrawer');
  const o = document.getElementById('cartOv');
  if(!d || !o) return;
  
  const isOpen = d.classList.contains('open');
  if(isOpen) {
    d.classList.remove('open');
    o.classList.remove('show');
    document.body.style.overflow = '';
  } else {
    d.classList.add('open');
    o.classList.add('show');
    document.body.style.overflow = 'hidden';
    updateCartUI();
  }
}

// --- CHECKOUT ---
function checkout() {
  if(!cart.length){
    showToast('🛒 Pilih produk dulu sebelum checkout!');
    return;
  }
  let msg = 'Halo Ai Design 👋%0ASaya ingin order:%0A%0A';
  let grand = 0;
  
  cart.forEach((item, i) => {
    const sub = item.price * item.qty;
    grand += sub;
    msg += `${i+1}. *${item.name}*%0A   ${item.qty} pcs — Rp ${sub.toLocaleString('id-ID')}%0A%0A`;
  });
  
  msg += `*Total: Rp ${grand.toLocaleString('id-ID')}*%0A%0A🙏 Mohon panduan untuk proses pembayarannya.`;
  
  const btn = document.getElementById('btnCheckout');
  if(btn) {
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ Menyiapkan WhatsApp...';
    btn.style.opacity = '0.8';
    setTimeout(() => {
      window.open(`https://wa.me/6281286467275?text=${msg}`);
      btn.innerHTML = originalText;
      btn.style.opacity = '1';
    }, 800);
  } else {
    window.open(`https://wa.me/6281286467275?text=${msg}`);
  }
}

// --- MISC / UTILS ---
function toggleHub() {
  const hub = document.getElementById('quickHub');
  if(hub) hub.classList.toggle('show');
}

function openWA() {
  window.open('https://wa.me/6281286467275?text=Halo%20Ai%20Design,%20saya%20ingin%20konsultasi%20😊');
}

function renderReviews() {
  const el = document.getElementById('reviewStrip');
  if(!el) return;
  el.innerHTML = reviews.map(r => `
    <div class="rev-card">
      <div class="rev-stars">${'★'.repeat(r.stars)}</div>
      <div class="rev-text">"${r.text}"</div>
      <div class="rev-author">— ${r.name} · ${r.product}</div>
    </div>`).join('');
}

function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    const sfx = el.dataset.sfx || '';
    let c = 0;
    const step = Math.ceil(target / 50);
    const t = setInterval(() => {
      c = Math.min(c + step, target);
      el.textContent = c.toLocaleString('id-ID') + sfx;
      if(c >= target) clearInterval(t);
    }, 25);
  });
}

// --- INITIALIZATION & EVENT BINDING ---
document.addEventListener('DOMContentLoaded', () => {
  // Skeleton Loader Preview
  const pGrid = document.getElementById('productGrid');
  if(pGrid) {
    pGrid.innerHTML = Array(6).fill(0).map(() => `<div class="skeleton" style="height:320px"></div>`).join('');
  }
  
  // Initialization calls
  initHero();
  initReveal();
  
  setTimeout(() => {
    renderProducts();
    renderReviews();
    animateCounters();
    updateCartUI();
    initReveal(); 
  }, 600); // simulate fetch time
  
  // --- Binders ---
  // Search
  const searchInp = document.getElementById('searchInput');
  if(searchInp) searchInp.addEventListener('input', (e) => searchProducts(e.target.value));
  function searchProducts(kw) { renderProducts(kw, activeCat); }
  
  // Filters
  document.getElementById('viewAllBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    filterCat('semua');
  });
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => filterCat(chip.dataset.cat));
  });
  
  // Cart
  document.getElementById('cartToggleBtn')?.addEventListener('click', toggleCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', toggleCart);
  document.getElementById('cartOv')?.addEventListener('click', toggleCart);
  document.getElementById('btnCheckout')?.addEventListener('click', checkout);
  
  // Detail Modal Overlays
  document.getElementById('modalOv')?.addEventListener('click', closeDetail);
  document.getElementById('qtyMinusBtn')?.addEventListener('click', () => setQty(-1));
  document.getElementById('qtyPlusBtn')?.addEventListener('click', () => setQty(1));
  document.getElementById('btnAddToCart')?.addEventListener('click', addToCart);
  
  // Quick Hub
  document.getElementById('openHubBtn')?.addEventListener('click', toggleHub);
  document.getElementById('closeHubBtn')?.addEventListener('click', toggleHub);
  
  document.getElementById('ongkirBtn')?.addEventListener('click', () => {
    showToast('📦 Ongkir menyesuaikan kota & berat. Chat WA kami ya!');
  });
  document.getElementById('caraOrderBtn')?.addEventListener('click', () => {
    showToast('1️⃣ Pilih produk → 2️⃣ Buka Keranjang → 3️⃣ Klik Kirim Order (WA)');
  });
  
  // Global WA Buttons
  document.querySelectorAll('.waBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openWA();
    });
  });

  // Close Hub when clicking outside
  document.addEventListener('click', e => {
    const hub = document.getElementById('quickHub');
    const fab = document.getElementById('openHubBtn');
    if(hub && hub.classList.contains('show') && !hub.contains(e.target) && !fab.contains(e.target)) {
      hub.classList.remove('show');
    }
  });
});
