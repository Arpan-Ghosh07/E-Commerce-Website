/* ============================================================
   MARWICK & CO. — Complete E-Commerce Script v4
   Palette: Deep Navy #1b1f3b · Warm Amber #f0a500 · White #fff
============================================================ */

/* ============================================================
   PRODUCTS — Shirts, Jeans, Trousers, Knitwear, Outerwear, Dresses
============================================================ */
const PRODUCTS = [
  // ── SHIRTS (Men) ──
  { id:1,  name:'Oxford Button-Down Shirt',    category:'Shirts',   gender:'Men',   price:54.99, oldPrice:74.99,  rating:5, reviews:218, image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&q=80', badge:'New',  desc:'Crisp 100% cotton Oxford cloth. Wrinkle-resistant finish, button-down collar, perfect taper from chest to hem.' },
  { id:2,  name:'Slim Fit Linen Shirt',        category:'Shirts',   gender:'Men',   price:49.99, oldPrice:null,   rating:4, reviews:104, image:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80', badge:null,   desc:'Breathable 100% linen in a slim modern cut. Subtle slub texture, ideal for warm days.' },
  { id:3,  name:'Brushed Flannel Plaid Shirt', category:'Shirts',   gender:'Men',   price:59.99, oldPrice:79.99,  rating:4, reviews:88,  image:'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=500&q=80', badge:'Sale', desc:'Soft brushed flannel with a relaxed fit and classic chest pockets. Weekend essential.' },
  { id:5,  name:'Breton Stripe Crew Tee',      category:'Shirts',   gender:'Men',   price:34.99, oldPrice:null,   rating:4, reviews:76,  image:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=80', badge:'New',  desc:'Classic Breton-stripe in 200gsm combed cotton. Relaxed fit, ribbed crew neck.' },
  { id:7,  name:'Cuban Collar Camp Shirt',     category:'Shirts',   gender:'Men',   price:52.99, oldPrice:null,   rating:4, reviews:55,  image:'https://images.unsplash.com/photo-1602810319250-a663f0af2f75?w=500&q=80', badge:'New',  desc:'Relaxed Cuban-collar camp shirt in lightweight cotton voile. Resort and city ready.' },
  { id:23, name:'Denim Work Shirt',            category:'Shirts',   gender:'Men',   price:64.99, oldPrice:84.99,  rating:5, reviews:132, image:'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&q=80', badge:null,   desc:'Washed denim shirt with utility chest pockets and a straight hem. Wears beautifully as a layer.' },
  { id:24, name:'Classic White Dress Shirt',   category:'Shirts',   gender:'Men',   price:59.99, oldPrice:74.99,  rating:5, reviews:201, image:'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=500&q=80', badge:null,   desc:'Tailored poplin in sea island cotton. French seams, single-button barrel cuffs, ultra-smooth finish.' },
  // ── SHIRTS (Women) ──
  { id:4,  name:'Oversized Poplin Shirt',      category:'Shirts',   gender:'Women', price:47.99, oldPrice:59.99,  rating:5, reviews:167, image:'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80', badge:'Hot',  desc:'Clean white poplin with a relaxed oversized silhouette. Tuck it in or wear it loose.' },
  { id:6,  name:'Silk-Touch Wrap Blouse',      category:'Shirts',   gender:'Women', price:64.99, oldPrice:84.99,  rating:5, reviews:112, image:'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&q=80', badge:'Sale', desc:'Elegant silk-touch wrap blouse with V-neckline and adjustable tie. Effortlessly polished.' },
  { id:8,  name:"Women's Satin Shirt",         category:'Shirts',   gender:'Women', price:69.99, oldPrice:89.99,  rating:5, reviews:93,  image:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80', badge:null,   desc:'Fluid satin-finish shirt with a relaxed drape. Wear open as a layer or fully buttoned.' },
  { id:25, name:'Linen Blend Tunic Top',       category:'Shirts',   gender:'Women', price:44.99, oldPrice:null,   rating:4, reviews:67,  image:'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=500&q=80', badge:'New',  desc:'Breathable linen-cotton blend tunic with subtle V-neck and relaxed fit. Effortless all day.' },
  // ── JEANS (Men) ──
  { id:9,  name:'Slim Fit Dark Wash Jeans',    category:'Jeans',    gender:'Men',   price:79.99, oldPrice:99.99,  rating:5, reviews:289, image:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80', badge:'New',  desc:'Premium selvedge denim in deep indigo. Slight stretch, all-day comfort, tailored slim cut.' },
  { id:11, name:'Relaxed Taper Jeans',         category:'Jeans',    gender:'Men',   price:84.99, oldPrice:null,   rating:4, reviews:66,  image:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80', badge:'New',  desc:'Relaxed at hip and thigh, tapered at the knee. The ultimate modern denim silhouette.' },
  { id:13, name:'Distressed Straight Jeans',   category:'Jeans',    gender:'Men',   price:69.99, oldPrice:89.99,  rating:4, reviews:99,  image:'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=500&q=80', badge:'Sale', desc:'Medium-wash straight jeans with subtle knee distressing. Laid-back with edge.' },
  { id:26, name:'Classic 5-Pocket Stonewash',  category:'Jeans',    gender:'Men',   price:74.99, oldPrice:94.99,  rating:4, reviews:145, image:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80', badge:null,   desc:'Timeless stonewash in a classic 5-pocket cut. Gets better every single wash.' },
  // ── JEANS (Women) ──
  { id:10, name:'High-Rise Skinny Jeans',      category:'Jeans',    gender:'Women', price:74.99, oldPrice:94.99,  rating:4, reviews:194, image:'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500&q=80', badge:null,   desc:'High-rise skinny with a body-sculpting fit and four-way stretch. 5 inseam lengths.' },
  { id:12, name:'Wide Leg Vintage Jeans',      category:'Jeans',    gender:'Women', price:89.99, oldPrice:109.99, rating:5, reviews:141, image:'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=500&q=80', badge:'Hot',  desc:'Vintage-inspired wide-leg in a light stone wash. Pair with heels or chunky loafers.' },
  { id:14, name:'Boyfriend Cropped Jeans',     category:'Jeans',    gender:'Women', price:77.99, oldPrice:null,   rating:4, reviews:82,  image:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80', badge:null,   desc:'Relaxed boyfriend cut with rolled cuffs and cotton-stretch blend. Comfort done right.' },
  { id:27, name:'Flare Leg Dark Denim',        category:'Jeans',    gender:'Women', price:84.99, oldPrice:104.99, rating:5, reviews:110, image:'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80', badge:'Sale', desc:'70s-inspired flare cut in deep-indigo denim. High rise, subtle kick — effortlessly retro.' },
  // ── TROUSERS ──
  { id:15, name:'Slim Chino Trousers',         category:'Trousers', gender:'Men',   price:59.99, oldPrice:79.99,  rating:4, reviews:137, image:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80', badge:'Sale', desc:'Stretch-cotton chinos in a slim fit. Office-to-weekend versatility in eight colours.' },
  { id:16, name:'Wide-Leg Tailored Trousers',  category:'Trousers', gender:'Women', price:94.99, oldPrice:null,   rating:5, reviews:74,  image:'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500&q=80', badge:'New',  desc:'Fluid wide-leg trousers in crepe fabric. Sharp tailoring with an elegant relaxed drape.' },
  // ── KNITWEAR ──
  { id:17, name:'Merino Crewneck Sweater',     category:'Knitwear', gender:'Men',   price:109.99,oldPrice:129.99, rating:5, reviews:162, image:'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=500&q=80', badge:null,   desc:'100% merino wool crewneck. Incredibly soft, warm without bulk, machine-washable.' },
  { id:18, name:'Ribbed Turtleneck Sweater',   category:'Knitwear', gender:'Women', price:74.99, oldPrice:94.99,  rating:4, reviews:88,  image:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80', badge:'Sale', desc:'Ribbed merino-blend turtleneck with a form-fitting silhouette. Buttery soft handle.' },
  // ── OUTERWEAR ──
  { id:19, name:'Wool Overcoat',               category:'Outerwear',gender:'Men',   price:189.99,oldPrice:249.99, rating:5, reviews:210, image:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80', badge:'Sale', desc:'Double-breasted tailored wool overcoat. Notched lapels, side pockets, fully lined.' },
  { id:20, name:'Classic Trench Coat',         category:'Outerwear',gender:'Women', price:169.99,oldPrice:null,   rating:5, reviews:118, image:'https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=500&q=80', badge:'New',  desc:'Cotton gabardine trench with storm flap, D-rings and belted waist. A true classic.' },
  // ── DRESSES ──
  { id:21, name:'Floral Midi Dress',           category:'Dresses',  gender:'Women', price:89.99, oldPrice:119.99, rating:5, reviews:186, image:'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80', badge:'Hot',  desc:'Printed floral midi with wrap neckline and tiered skirt. 100% viscose.' },
  { id:22, name:'Linen Shirt Dress',           category:'Dresses',  gender:'Women', price:99.99, oldPrice:null,   rating:4, reviews:61,  image:'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80', badge:'New',  desc:'Belted linen shirt dress with front button placket and chest patch pockets.' },
];

/* ============================================================
   REVIEWS DATA (14 detailed reviews)
============================================================ */
const REVIEWS_DATA = {
  avg: 4.7,
  total: 408,
  breakdown: { 5:272, 4:90, 3:28, 2:11, 1:7 },
  list: [
    { id:1,  name:'Aarav M.',   img:'https://i.pravatar.cc/80?img=12', rating:5, date:'Jun 8, 2026',  title:'Best jeans I\'ve ever owned',                  body:'The slim dark-wash jeans are exceptional. Premium denim quality, impeccable stitching, and the colour has held perfectly after twelve washes. The fit is exactly as described — slim but not restrictive. Already bought a second pair.',                                                                product:'Slim Fit Dark Wash Jeans',     size:'32×32', verified:true  },
    { id:2,  name:'Priya S.',   img:'https://i.pravatar.cc/80?img=5',  rating:5, date:'May 28, 2026', title:'Oxford shirt exceeded every expectation',         body:'The Oxford shirt arrived beautifully packaged. The cotton is noticeably thicker and crisper than competitors at this price. It holds its shape all day, doesn\'t wrinkle in the wash, and the button-down collar sits perfectly. Ordered Medium — true to size.',                                    product:'Oxford Button-Down Shirt',     size:'M',     verified:true  },
    { id:3,  name:'Marcus R.',  img:'https://i.pravatar.cc/80?img=8',  rating:4, date:'May 20, 2026', title:'Wide-leg jeans: great but size down',             body:'Really happy with the wide-leg jeans. The wash is exactly as pictured and the fabric feels luxurious. One note: the waist runs about half a size large, so I\'d recommend sizing down. The legs are the perfect length for my 5\'6" frame without heels.',                                          product:'Wide Leg Vintage Jeans',       size:'28',    verified:true  },
    { id:4,  name:'Sneha K.',   img:'https://i.pravatar.cc/80?img=47', rating:5, date:'May 14, 2026', title:'My forever winter coat',                          body:'The wool overcoat is the most beautiful garment I\'ve purchased online. It arrived in a proper garment bag, the fabric is substantial and warm, and the tailoring is immaculate. The belt loops are reinforced, the lining is silky smooth. This coat will last decades.',                      product:'Wool Overcoat',                size:'L',     verified:true  },
    { id:5,  name:'James T.',   img:'https://i.pravatar.cc/80?img=3',  rating:5, date:'May 7, 2026',  title:'Perfect flannel — quality is outstanding',        body:'The flannel is genuinely soft and thick — not that thin brushed polyester you get elsewhere. The plaid pattern is rich and the seams are all straight and properly finished. I wash it weekly and it just gets softer. Bought two colours.',                                                          product:'Brushed Flannel Plaid Shirt',  size:'XL',    verified:true  },
    { id:6,  name:'Lena M.',    img:'https://i.pravatar.cc/80?img=49', rating:4, date:'Apr 29, 2026', title:'Beautiful trench, sleeves slightly long',          body:'The trench coat is stunning — the cotton gabardine is thick and structured, the stitching excellent, and the belt gives gorgeous waist definition. My only note is that the sleeves ran about 1.5cm long for me, but I had them hemmed locally for next to nothing.',                     product:'Classic Trench Coat',          size:'S',     verified:false },
    { id:7,  name:'Rohan D.',   img:'https://i.pravatar.cc/80?img=15', rating:5, date:'Apr 20, 2026', title:'Merino sweater is a genuine game-changer',        body:'I\'ve tried merino from a dozen brands and this is the softest by far. Washed in cold on delicates — zero shrinkage, zero pilling after six months. The navy is deep and rich and the fit is clean without being tight. Already ordered in slate grey.',                                   product:'Merino Crewneck Sweater',      size:'M',     verified:true  },
    { id:8,  name:'Ananya P.',  img:'https://i.pravatar.cc/80?img=25', rating:5, date:'Apr 11, 2026', title:'Wrap blouse is absolute perfection',              body:'I wore the silk-touch wrap blouse to three client meetings in a week and got compliments each time. It doesn\'t wrinkle in transit, the weight is perfect — not too sheer — and the rose colour is even more gorgeous in person. This is now my go-to meeting shirt.',                  product:'Silk-Touch Wrap Blouse',       size:'S',     verified:true  },
    { id:9,  name:'Dev S.',     img:'https://i.pravatar.cc/80?img=33', rating:3, date:'Apr 1, 2026',  title:'Good quality, delivery slightly slow',            body:'The chino trousers are exactly as described — comfortable stretch, flattering cut, wears well all day. My only gripe is this order took 7 business days when previous orders arrived in 2-3. Quality remains 5 stars; logistics let the experience down slightly.',                        product:'Slim Chino Trousers',          size:'32',    verified:true  },
    { id:10, name:'Meera V.',   img:'https://i.pravatar.cc/80?img=44', rating:5, date:'Mar 22, 2026', title:'Floral dress is absolutely dreamy',               body:'This is the most beautiful dress I\'ve bought in years. The print is vibrant but not garish, the viscose feels cool against the skin, and the tiered skirt swishes perfectly. I wore it to a summer wedding and felt incredible. The wrap neckline is very flattering.',         product:'Floral Midi Dress',            size:'S',     verified:true  },
    { id:11, name:'Kabir H.',   img:'https://i.pravatar.cc/80?img=52', rating:4, date:'Mar 14, 2026', title:'Relaxed taper jeans — love the cut',             body:'Exactly what I\'ve been looking for in a casual jean. The relaxed-to-tapered silhouette looks elevated but feels relaxed. The raw hem is clean and the medium indigo fades beautifully after a few washes. Would love to see them in black next.',                                    product:'Relaxed Taper Jeans',          size:'30',    verified:true  },
    { id:12, name:'Sofia P.',   img:'https://i.pravatar.cc/80?img=31', rating:5, date:'Mar 5, 2026',  title:'Oversized shirt is the perfect wardrobe staple',  body:'I\'ve been styling this shirt every way imaginable — tucked into wide-leg trousers, knotted over jeans, belted as a dress. The poplin is crisp but not stiff and gets better after washing. The slightly oversized cut is proportioned really well.',             product:'Oversized Poplin Shirt',       size:'M',     verified:true  },
    { id:13, name:'Tariq A.',   img:'https://i.pravatar.cc/80?img=57', rating:5, date:'Feb 22, 2026', title:'Cuban camp shirt is incredible for summer',       body:'Honestly didn\'t expect to love this shirt as much as I do. The cotton voile is whisper-light, the print is subtle and sophisticated, and the camp collar sits flat even without a collar stay. Perfect for beach dinners and casual Fridays alike. Already ordered in the terracotta.',   product:'Cuban Collar Camp Shirt',      size:'L',     verified:true  },
    { id:14, name:'Puja B.',    img:'https://i.pravatar.cc/80?img=36', rating:4, date:'Feb 10, 2026', title:'High-rise skinnies: the best fit I\'ve found',    body:'I have a difficult time finding jeans that fit properly — high waist, enough room in the hips, and a leg that doesn\'t balloon out. These are the first I\'ve found that tick every box. The four-way stretch is genuinely impressive. Sizing runs true to the chart.',            product:'High-Rise Skinny Jeans',       size:'27',    verified:true  },
  ]
};

/* ============================================================
   BLOGS
============================================================ */
const BLOGS = [
  { id:1, title:'How to Build a Capsule Wardrobe in 10 Pieces',         cat:'Style Guide',   date:'May 20, 2026', img:'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80', excerpt:'A capsule wardrobe frees you from decision fatigue. Here are the 10 essential garments every modern wardrobe needs.' },
  { id:2, title:'The Perfect Jean Fit Guide for Every Body Type',        cat:'Fit Guide',     date:'May 8, 2026',  img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80', excerpt:'Skinny, straight, wide-leg or relaxed — we break down exactly which cut works best for your frame.' },
  { id:3, title:'5 Ways to Style an Oxford Shirt',                       cat:'Tips & Tricks', date:'Apr 24, 2026', img:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80', excerpt:'The humble Oxford shirt is the most versatile piece in menswear. Five completely different outfits from one shirt.' },
  { id:4, title:'Sustainable Fabrics: What Actually Makes a Difference', cat:'Sustainability', date:'Apr 10, 2026', img:'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=600&q=80', excerpt:'From organic cotton to Tencel and recycled wool — a deep dive into the fabrics making fashion more responsible.' },
  { id:5, title:'How to Care for Your Denim (And Make It Last)',         cat:'Care Guide',    date:'Mar 27, 2026', img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', excerpt:'The dirty truth about washing jeans — and why less is more when it comes to denim care.' },
  { id:6, title:'Spring/Summer 2026 Fashion Trends to Know Now',         cat:'Trends',        date:'Mar 12, 2026', img:'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80', excerpt:'Linen everything, wide trousers, and quiet luxury dominate the season. Here\'s how to wear them right now.' },
];

/* ============================================================
   CART — localStorage
============================================================ */
const CART_KEY = 'marwickco-v4-cart';
function getCart()   { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartBadge(); }

function addToCart(product) {
  const cart = getCart();
  const ex = cart.find(i => i.id === product.id);
  if (ex) ex.qty += 1; else cart.push({ ...product, qty: 1 });
  saveCart(cart);
  showToast(`<i class="fas fa-check-circle"></i> "${product.name}" added to bag!`, 'success');
}

function updateCartBadge() {
  const b = document.getElementById('cart-count');
  if (!b) return;
  const total = getCart().reduce((a, i) => a + i.qty, 0);
  b.textContent = total;
  b.style.display = total > 0 ? 'flex' : 'none';
}

/* ============================================================
   TOAST
============================================================ */
function showToast(html, type = '') {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.className = 'toast' + (type ? ' ' + type : '');
  t.innerHTML = html;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ============================================================
   BACK TO TOP
============================================================ */
function initBackToTop() {
  let b = document.getElementById('back-top');
  if (!b) {
    b = document.createElement('button');
    b.id = 'back-top';
    b.title = 'Back to top';
    b.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(b);
  }
  window.addEventListener('scroll', () => b.classList.toggle('show', scrollY > 320));
  b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   SEARCH OVERLAY
============================================================ */
function initSearchOverlay() {
  if (document.getElementById('search-overlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'search-overlay';
  overlay.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;width:100%;gap:0">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input type="text" id="search-input" placeholder="Search shirts, jeans, knitwear…" autocomplete="off">
        <span class="close-search" onclick="closeSearch()"><i class="fas fa-times"></i></span>
      </div>
      <div id="search-results-drop"></div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });
  const inp = document.getElementById('search-input');
  inp.addEventListener('input', () => runSearch(inp.value.trim()));
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter' && inp.value.trim()) {
      closeSearch();
      window.location.href = `shop.html?search=${encodeURIComponent(inp.value.trim())}`;
    }
  });
}
function openSearch() {
  document.getElementById('search-overlay')?.classList.add('open');
  setTimeout(() => document.getElementById('search-input')?.focus(), 80);
}
function closeSearch() {
  document.getElementById('search-overlay')?.classList.remove('open');
}
function runSearch(q) {
  const drop = document.getElementById('search-results-drop');
  if (!q) { drop.className = ''; drop.innerHTML = ''; return; }
  const hits = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase()) ||
    p.gender.toLowerCase().includes(q.toLowerCase()) ||
    p.desc.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 7);
  drop.className = 'open';
  drop.innerHTML = hits.length
    ? hits.map(p => `
        <div class="search-result-item" onclick="closeSearch();window.location='sproduct.html?id=${p.id}'">
          <img src="${p.image}" alt="${p.name}">
          <div class="sri-info">
            <h6>${highlight(p.name, q)}</h6>
            <p>$${p.price.toFixed(2)} &bull; ${p.category} &bull; ${p.gender}</p>
          </div>
        </div>`).join('')
    : `<div class="search-no-results"><i class="fas fa-search" style="display:block;font-size:26px;margin-bottom:8px;opacity:.2"></i>No results for "<strong>${q}</strong>"</div>`;
}
function highlight(text, q) {
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(re, '<mark style="background:rgba(240,165,0,.25);border-radius:2px;padding:0 1px">$1</mark>');
}

/* ============================================================
   NAVBAR
============================================================ */
function buildNavbar(active) {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.innerHTML = `
    <a href="index.html" class="logo">Marwick<span> & Co.</span></a>
    <button id="hamburger" aria-label="Toggle menu" onclick="toggleMenu()"><i class="fas fa-bars"></i></button>
    <ul id="nav-menu">
      ${[
        { name:'Home', href:'index.html' },
        { name:'Shop', href:'shop.html' },
        { name:'About', href:'about.html' },
        { name:'Blog', href:'blog.html' },
        { name:'Contact', href:'contact.html' },
      ].map(p => `<li><a href="${p.href}" class="${p.name === active ? 'active' : ''}">${p.name}</a></li>`).join('')}
    </ul>
    <div class="nav-right">
      <button class="nav-icon-btn" onclick="openSearch()" title="Search"><i class="fas fa-search"></i></button>
      <a href="cart.html" class="nav-icon-btn" title="Cart" style="text-decoration:none">
        <i class="fas fa-shopping-bag"></i>
        <span class="cart-badge" id="cart-count">0</span>
      </a>
      <button class="nav-icon-btn" title="Wishlist" onclick="showToast('<i class=\'fas fa-heart\'></i> Wishlist coming soon!')"><i class="far fa-heart"></i></button>
    </div>`;
  updateCartBadge();
  initSearchOverlay();
}
function toggleMenu() {
  const m = document.getElementById('nav-menu');
  const b = document.getElementById('hamburger');
  m.classList.toggle('open');
  b.innerHTML = m.classList.contains('open') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
}

/* ============================================================
   FOOTER
============================================================ */
function buildFooter() {
  const f = document.querySelector('footer');
  if (!f) return;
  f.innerHTML = `
    <div class="footer-grid">
      <div>
        <span class="footer-logo">Marwick<span> & Co.</span></span>
        <p>Premium fashion for the modern wardrobe. Quality you can feel, style you'll love.</p>
        <div class="social-links">
          <a href="#" title="Facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="#" title="Instagram"><i class="fab fa-instagram"></i></a>
          <a href="#" title="Twitter"><i class="fab fa-twitter"></i></a>
          <a href="#" title="Pinterest"><i class="fab fa-pinterest-p"></i></a>
        </div>
      </div>
      <div>
        <h5>Shop</h5>
        <ul>
          <li><a href="shop.html?badge=New">New Arrivals</a></li>
          <li><a href="shop.html?cat=Shirts">Shirts & Tops</a></li>
          <li><a href="shop.html?cat=Jeans">Jeans</a></li>
          <li><a href="shop.html?cat=Outerwear">Outerwear</a></li>
          <li><a href="shop.html?badge=Sale">Sale</a></li>
        </ul>
      </div>
      <div>
        <h5>Help</h5>
        <ul>
          <li><a href="contact.html">Customer Service</a></li>
          <li><a href="#">Track Order</a></li>
          <li><a href="#">Returns & Exchanges</a></li>
          <li><a href="#">Size Guide</a></li>
          <li><a href="#">FAQs</a></li>
        </ul>
      </div>
      <div>
        <h5>Company</h5>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="#">Sustainability</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Marwick & Co. All rights reserved.</p>
      <p>Built with <span style="color:var(--accent)">&#9829;</span> for fashion lovers</p>
    </div>`;
}

/* ============================================================
   PRODUCT CARD HELPER
============================================================ */
function starsHTML(r) {
  return Array.from({length:5},(_,i)=>`<i class="${i<r?'fas':'far'} fa-star"></i>`).join('');
}
function productCard(p) {
  const save = p.oldPrice ? Math.round((1-p.price/p.oldPrice)*100) : 0;
  return `
    <div class="pro" onclick="window.location='sproduct.html?id=${p.id}'">
      <div class="pro-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="pro-badge badge-${p.badge.toLowerCase()}">${p.badge}</span>` : ''}
        <div class="pro-actions">
          <button class="pro-action-btn" title="Quick view" onclick="event.stopPropagation();window.location='sproduct.html?id=${p.id}'"><i class="fas fa-eye"></i></button>
          <button class="pro-action-btn" title="Wishlist" onclick="event.stopPropagation();showToast('<i class=\'fas fa-heart\'></i> Added to wishlist!')"><i class="far fa-heart"></i></button>
        </div>
      </div>
      <div class="pro-body">
        <div class="pro-cat">${p.category} &bull; ${p.gender}</div>
        <div class="pro-name">${p.name}</div>
        <div class="pro-stars">
          ${starsHTML(p.rating)}
          <span>(${p.reviews})</span>
        </div>
        <div class="pro-foot">
          <span>
            <span class="pro-price">$${p.price.toFixed(2)}</span>
            ${p.oldPrice ? `<span class="pro-old">$${p.oldPrice.toFixed(2)}</span>` : ''}
          </span>
          <button class="pro-cart-btn" title="Add to bag"
            onclick="event.stopPropagation();addToCart({id:${p.id},name:'${p.name.replace(/'/g,"\\'")}',price:${p.price},image:'${p.image}'})">
            <i class="fas fa-shopping-bag"></i>
          </button>
        </div>
      </div>
    </div>`;
}

/* ============================================================
   INDEX PAGE
============================================================ */
function buildIndexPage() {
  const featured = PRODUCTS.filter(p => p.reviews > 100).slice(0, 8);
  document.body.innerHTML = `
    <nav id="navbar"></nav>

    <section id="hero">
      <div class="hero-text">
        <div class="hero-eyebrow">New Collection 2026</div>
        <h1>Dress Well,<br><em>Live Better.</em></h1>
        <p>Premium shirts, jeans and fashion essentials for the modern wardrobe. Quality you can feel — delivered to your door.</p>
        <div class="hero-btns">
          <a href="shop.html" class="btn btn-accent">Shop Now <i class="fas fa-arrow-right"></i></a>
          <a href="about.html" class="btn" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.25);backdrop-filter:blur(4px)">Our Story</a>
        </div>
        <div class="hero-stats">
          <div class="stat-item"><span class="stat-num">27+</span><span class="stat-label">Fashion pieces</span></div>
          <div class="stat-item"><span class="stat-num">4.7★</span><span class="stat-label">Avg. rating</span></div>
          <div class="stat-item"><span class="stat-num">12K+</span><span class="stat-label">Happy customers</span></div>
        </div>
      </div>
    </section>

    <section id="feature">
      ${[
        {icon:'fa-shipping-fast', title:'Free Shipping', sub:'On orders over $50'},
        {icon:'fa-undo-alt',      title:'30-Day Returns', sub:'Hassle-free, no questions'},
        {icon:'fa-shield-alt',    title:'Secure Checkout', sub:'256-bit SSL encryption'},
        {icon:'fa-headset',       title:'24/7 Support',   sub:'Always here to help'},
      ].map(f=>`
        <div class="fe-box">
          <div class="fe-icon"><i class="fas ${f.icon}"></i></div>
          <div><h6>${f.title}</h6><h5>${f.sub}</h5></div>
        </div>`).join('')}
    </section>

    <section id="cat-strip">
      <div class="sec-head center">
        <span class="sec-eyebrow">Browse by Category</span>
        <h2>Shop the Collection</h2>
        <p>Curated styles across every wardrobe essential</p>
      </div>
      <div class="cat-grid">
        ${[
          {name:'Shirts & Tops', sub:'Men & Women', img:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80', cat:'Shirts'},
          {name:'Jeans',         sub:'All Cuts & Fits', img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80', cat:'Jeans'},
          {name:'Knitwear',      sub:'Soft & Premium', img:'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=80', cat:'Knitwear'},
          {name:'Outerwear',     sub:'Coats & Trenches', img:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80', cat:'Outerwear'},
        ].map(c=>`
          <div class="cat-card" onclick="window.location='shop.html?cat=${c.cat}'">
            <img src="${c.img}" alt="${c.name}" loading="lazy">
            <div class="cat-card-overlay">
              <h5>${c.name}</h5>
              <span>${c.sub}</span>
              <div class="cat-arrow"><i class="fas fa-arrow-right"></i></div>
            </div>
          </div>`).join('')}
      </div>
    </section>

    <section id="product1">
      <div class="sec-head center">
        <span class="sec-eyebrow">Bestsellers</span>
        <h2>Featured This Season</h2>
        <p>Handpicked favourites flying off the shelves</p>
      </div>
      <div class="pro-container">${featured.map(productCard).join('')}</div>
      <div style="text-align:center;margin-top:44px">
        <a href="shop.html" class="btn">View All ${PRODUCTS.length} Products <i class="fas fa-arrow-right"></i></a>
      </div>
    </section>

    <section id="banner">
      <div class="banner-text">
        <span class="tag">Limited Time</span>
        <h2>Up to <span>40% Off</span><br>Denim &amp; Shirts</h2>
        <p>Sale prices applied automatically at checkout. No code needed.</p>
        <a href="shop.html?badge=Sale" class="btn btn-accent">Shop the Sale <i class="fas fa-tag"></i></a>
      </div>
      <img class="banner-img" src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80" alt="Sale">
    </section>

    <section id="testimonials">
      <div class="sec-head center">
        <span class="sec-eyebrow">Customer Reviews</span>
        <h2>What 12,000+ Customers Say</h2>
        <p>Real reviews from real people — no filters, no fakes</p>
      </div>
      <div class="testi-grid">
        ${REVIEWS_DATA.list.slice(0,9).map(r=>`
          <div class="testi-card">
            <div class="testi-top">
              <div class="testi-stars">${starsHTML(r.rating)}</div>
              ${r.verified?'<span class="testi-verified"><i class="fas fa-check-circle"></i> VERIFIED</span>':''}
            </div>
            <p>"${r.body.slice(0,155)}${r.body.length>155?'…':''}"</p>
            <div class="testi-author">
              <img src="${r.img}" alt="${r.name}">
              <div class="testi-author-info"><h6>${r.name}</h6><span>${r.date}</span></div>
            </div>
            <div class="testi-product">Purchased: <strong>${r.product}</strong></div>
          </div>`).join('')}
      </div>
    </section>

    <section id="product2">
      <div class="sec-head center">
        <span class="sec-eyebrow">Just In</span>
        <h2>New Arrivals</h2>
        <p>Fresh styles added this week</p>
      </div>
      <div class="pro-container">
        ${PRODUCTS.filter(p=>p.badge==='New').slice(0,4).map(productCard).join('')}
      </div>
    </section>

    <section id="newsletter">
      <div class="newstext">
        <h4>Get 10% Off Your First Order</h4>
        <p>Subscribe to exclusive deals, style edits and new arrivals.</p>
      </div>
      <div class="news-form">
        <input type="email" placeholder="Enter your email address…" id="nl-email">
        <button onclick="subscribeNL()">Subscribe <i class="fas fa-paper-plane"></i></button>
      </div>
    </section>
    <footer></footer>`;

  buildNavbar('Home');
  buildFooter();
}

function subscribeNL() {
  const el = document.getElementById('nl-email');
  if (!el?.value.includes('@')) { showToast('<i class="fas fa-exclamation-circle"></i> Please enter a valid email.'); return; }
  showToast('<i class="fas fa-check-circle"></i> You\'re in! Check your inbox for 10% off.', 'success');
  el.value = '';
}

/* ============================================================
   SHOP PAGE — Search + Category + Gender + Price + Rating + Sort
============================================================ */
function buildShopPage() {
  const params    = new URLSearchParams(window.location.search);
  const initCat   = params.get('cat')    || 'All';
  const initSrch  = params.get('search') || '';
  const initBadge = params.get('badge')  || '';
  const cats    = ['All','Shirts','Jeans','Trousers','Knitwear','Outerwear','Dresses'];
  const genders = ['All','Men','Women'];

  document.body.innerHTML = `
    <nav id="navbar"></nav>
    <div class="page-header">
      <h2>Shop All</h2>
      <div class="breadcrumb"><a href="index.html">Home</a> &rsaquo; Shop</div>
    </div>
    <section id="shop-page">
      <div class="shop-search-bar">
        <i class="fas fa-search"></i>
        <input type="text" id="shop-search" placeholder="Search shirts, jeans, dresses…"
          value="${initSrch}" oninput="applyFilters()">
        <button onclick="document.getElementById('shop-search').value='';applyFilters()"
          style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:14px;padding:4px" title="Clear">
          <i class="fas fa-times"></i></button>
      </div>
      <div class="shop-flex">
        <aside class="shop-sidebar">
          <div class="sidebar-box">
            <h5><i class="fas fa-th-large"></i>Category</h5>
            <ul class="filter-list" id="cat-filter">
              ${cats.map(c=>`
                <li class="${c===initCat?'active':''}" data-cat="${c}" onclick="setCat(this)">
                  ${c}<span class="fl-count">${c==='All'?PRODUCTS.length:PRODUCTS.filter(p=>p.category===c).length}</span>
                </li>`).join('')}
            </ul>
          </div>
          <div class="sidebar-box">
            <h5><i class="fas fa-venus-mars"></i>Gender</h5>
            <ul class="filter-list" id="gender-filter">
              ${genders.map(g=>`
                <li class="${g==='All'?'active':''}" data-gender="${g}" onclick="setGender(this)">
                  ${g}<span class="fl-count">${g==='All'?PRODUCTS.length:PRODUCTS.filter(p=>p.gender===g).length}</span>
                </li>`).join('')}
            </ul>
          </div>
          <div class="sidebar-box">
            <h5><i class="fas fa-dollar-sign"></i>Price Range</h5>
            <div class="price-range">
              <input type="range" min="0" max="260" value="260" id="price-max"
                oninput="document.getElementById('price-label').textContent='$'+this.value;applyFilters()">
              <div class="price-labels"><span>$0</span><span id="price-label">$260</span></div>
            </div>
          </div>
          <div class="sidebar-box">
            <h5><i class="fas fa-star"></i>Min Rating</h5>
            <ul class="filter-list" id="rating-filter">
              ${['Any','5','4','3'].map((r,i)=>`
                <li class="${i===0?'active':''}" data-rating="${r}" onclick="setRating(this)">
                  ${r==='Any'?'Any rating':starsHTML(parseInt(r))+' & up'}
                </li>`).join('')}
            </ul>
          </div>
          <button class="btn-outline btn-sm" style="width:100%;justify-content:center;margin-top:4px" onclick="clearFilters()">
            <i class="fas fa-times"></i> Clear Filters
          </button>
        </aside>
        <div class="shop-content">
          <div id="active-filters" class="active-filters"></div>
          <div class="shop-toolbar">
            <p id="product-count"></p>
            <select id="sort-select" onchange="applyFilters()">
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
          <div class="pro-container" id="shop-grid"></div>
        </div>
      </div>
    </section>
    <footer></footer>`;

  buildNavbar('Shop');
  buildFooter();
  if (initBadge) window._initBadge = initBadge; else window._initBadge = '';
  applyFilters();
}

function setCat(el)    { document.querySelectorAll('#cat-filter li').forEach(l=>l.classList.remove('active')); el.classList.add('active'); applyFilters(); }
function setGender(el) { document.querySelectorAll('#gender-filter li').forEach(l=>l.classList.remove('active')); el.classList.add('active'); applyFilters(); }
function setRating(el) { document.querySelectorAll('#rating-filter li').forEach(l=>l.classList.remove('active')); el.classList.add('active'); applyFilters(); }
function clearFilters() {
  document.querySelector('#cat-filter li')?.click();
  document.querySelector('#gender-filter li')?.click();
  document.querySelector('#rating-filter li')?.click();
  const ps = document.getElementById('price-max'); if(ps){ps.value=260;document.getElementById('price-label').textContent='$260';}
  const ss = document.getElementById('shop-search'); if(ss) ss.value='';
  window._initBadge = '';
  applyFilters();
}

function applyFilters() {
  const cat    = document.querySelector('#cat-filter li.active')?.dataset.cat      || 'All';
  const gender = document.querySelector('#gender-filter li.active')?.dataset.gender || 'All';
  const minR   = document.querySelector('#rating-filter li.active')?.dataset.rating  || 'Any';
  const maxP   = parseInt(document.getElementById('price-max')?.value || 260);
  const q      = document.getElementById('shop-search')?.value.trim().toLowerCase() || '';
  const sort   = document.getElementById('sort-select')?.value || 'default';
  const badge  = window._initBadge || '';

  let list = [...PRODUCTS];
  if (cat!=='All')     list = list.filter(p=>p.category===cat);
  if (gender!=='All')  list = list.filter(p=>p.gender===gender);
  if (minR!=='Any')    list = list.filter(p=>p.rating>=parseInt(minR));
  list = list.filter(p=>p.price<=maxP);
  if (q) list = list.filter(p=>p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)||p.gender.toLowerCase().includes(q));
  if (badge) list = list.filter(p=>p.badge&&p.badge.toLowerCase()===badge.toLowerCase());

  if (sort==='price-asc')  list.sort((a,b)=>a.price-b.price);
  if (sort==='price-desc') list.sort((a,b)=>b.price-a.price);
  if (sort==='rating')     list.sort((a,b)=>b.rating-a.rating);
  if (sort==='reviews')    list.sort((a,b)=>b.reviews-a.reviews);
  if (sort==='name')       list.sort((a,b)=>a.name.localeCompare(b.name));

  const grid  = document.getElementById('shop-grid');
  const count = document.getElementById('product-count');
  if (grid) grid.innerHTML = list.length
    ? list.map(productCard).join('')
    : `<div style="grid-column:1/-1;padding:60px;text-align:center;color:var(--muted)">
        <i class="fas fa-search" style="font-size:38px;opacity:.2;display:block;margin-bottom:16px"></i>
        No products match your filters.
        <a href="#" onclick="clearFilters()" style="color:var(--accent);font-weight:700;display:block;margin-top:10px">Clear all filters</a></div>`;
  if (count) count.textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;

  const chips = document.getElementById('active-filters');
  if (chips) {
    let html = '';
    if (cat!=='All')    html+=`<span class="filter-chip">${cat} <i class="fas fa-times" onclick="document.querySelector('#cat-filter li').click()"></i></span>`;
    if (gender!=='All') html+=`<span class="filter-chip">${gender} <i class="fas fa-times" onclick="document.querySelector('#gender-filter li').click()"></i></span>`;
    if (minR!=='Any')   html+=`<span class="filter-chip">${minR}★+ <i class="fas fa-times" onclick="document.querySelector('#rating-filter li').click()"></i></span>`;
    if (badge)          html+=`<span class="filter-chip">${badge} <i class="fas fa-times" onclick="window._initBadge='';applyFilters()"></i></span>`;
    if (q)              html+=`<span class="filter-chip">"${q}" <i class="fas fa-times" onclick="document.getElementById('shop-search').value='';applyFilters()"></i></span>`;
    chips.innerHTML = html;
  }
}

/* ============================================================
   SINGLE PRODUCT PAGE
============================================================ */
function buildSproductPage() {
  const id = parseInt(new URLSearchParams(window.location.search).get('id')) || 1;
  const p  = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];
  const related = PRODUCTS.filter(x=>x.id!==p.id&&(x.category===p.category||x.gender===p.gender)).slice(0,4);
  const save = p.oldPrice ? Math.round((1-p.price/p.oldPrice)*100) : 0;

  const thumbs = [
    p.image,
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=200&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&q=80',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=80',
  ];

  document.body.innerHTML = `
    <nav id="navbar"></nav>
    <div class="page-header">
      <h2>${p.name}</h2>
      <div class="breadcrumb">
        <a href="index.html">Home</a> &rsaquo;
        <a href="shop.html">Shop</a> &rsaquo;
        <a href="shop.html?cat=${p.category}">${p.category}</a> &rsaquo;
        ${p.name}
      </div>
    </div>
    <section id="sproduct-page">
      <div class="sproduct-flex">
        <div class="sproduct-images">
          <div class="img-thumbnails">
            ${thumbs.map((img,i)=>`
              <img src="${img}" alt="View ${i+1}" class="${i===0?'active':''}"
                onclick="changeImg(this,'${img}')" loading="lazy">`).join('')}
          </div>
          <div class="main-img">
            <img id="main-img" src="${p.image}" alt="${p.name}">
          </div>
        </div>
        <div class="sproduct-details">
          <div class="pro-cat">${p.category} &bull; ${p.gender}</div>
          <h3>${p.name}</h3>
          <div class="sp-price-wrap">
            <span class="sp-price">$${p.price.toFixed(2)}</span>
            ${p.oldPrice?`<span class="sp-old">$${p.oldPrice.toFixed(2)}</span><span class="sp-save">Save ${save}%</span>`:''}
          </div>
          <div class="sp-stars">
            ${starsHTML(p.rating)}
            <a href="#reviews-section">${p.reviews} reviews</a>
          </div>
          <p>${p.desc} Crafted with premium materials and expert tailoring for a finish that feels as good as it looks.</p>
          <div class="opt-label">Size</div>
          <div class="size-grid">
            ${['XS','S','M','L','XL','XXL'].map(s=>`<button class="size-btn" onclick="selectSize(this)">${s}</button>`).join('')}
          </div>
          <div class="opt-label">Colour</div>
          <div class="color-swatches" style="margin-bottom:20px">
            ${['#1b1f3b','#f0a500','#6b7280','#ef4444','#10b981'].map((c,i)=>`
              <span class="color-swatch ${i===0?'active':''}" style="background:${c}" onclick="selectColor(this)"></span>`).join('')}
          </div>
          <div class="qty-row">
            <div class="qty-box">
              <button onclick="chgQty(-1)">&#8722;</button>
              <input type="number" id="qty" value="1" min="1" max="10">
              <button onclick="chgQty(1)">&#43;</button>
            </div>
            <button class="btn btn-accent" onclick="addToCartPage(${p.id},'${p.name.replace(/'/g,"\\'")}',${p.price},'${p.image}')">
              <i class="fas fa-shopping-bag"></i> Add to Bag
            </button>
            <button class="wish-btn" id="wish-btn" title="Wishlist" onclick="toggleWish(this)"><i class="far fa-heart"></i></button>
          </div>
          <div class="sp-trust">
            <i class="fas fa-shield-alt"></i>
            <span>Secure checkout &bull; Free returns within 30 days &bull; Ships in 1–3 business days</span>
          </div>
          <div class="product-meta">
            <div><span>SKU:</span> LUX-${String(p.id).padStart(4,'0')}</div>
            <div><span>Category:</span> ${p.category}</div>
            <div><span>Gender:</span> ${p.gender}</div>
            <div><span>Availability:</span> <span style="color:var(--success)">In Stock</span></div>
          </div>
        </div>
      </div>
      ${related.length?`
        <div style="margin-top:64px">
          <div class="sec-head center">
            <span class="sec-eyebrow">You Might Also Like</span>
            <h2>Related Products</h2>
          </div>
          <div class="pro-container">${related.map(productCard).join('')}</div>
        </div>`:''
      }
    </section>

    <section id="reviews-section">
      <div class="sec-head">
        <span class="sec-eyebrow">Customer Feedback</span>
        <h2>Reviews &amp; Ratings</h2>
      </div>
      <div class="reviews-layout">
        <div class="reviews-summary">
          <div class="big-score">${REVIEWS_DATA.avg}</div>
          <div class="big-stars">${starsHTML(Math.round(REVIEWS_DATA.avg))}</div>
          <p style="margin:4px 0 14px">${REVIEWS_DATA.total} verified reviews</p>
          <div class="rating-bars">
            ${[5,4,3,2,1].map(n=>{
              const cnt=REVIEWS_DATA.breakdown[n]||0;
              const pct=Math.round(cnt/REVIEWS_DATA.total*100);
              return `<div class="rating-bar-row">
                <span>${n}★</span>
                <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${pct}%"></div></div>
                <span class="pct">${pct}%</span>
              </div>`;
            }).join('')}
          </div>
        </div>
        <div class="reviews-list">
          ${REVIEWS_DATA.list.map(r=>`
            <div class="review-card">
              <div class="review-card-top">
                <div class="reviewer">
                  <img src="${r.img}" alt="${r.name}">
                  <div class="reviewer-info"><h6>${r.name}</h6><span>Size: ${r.size}</span></div>
                </div>
                <div class="review-meta">
                  <div class="rev-stars">${starsHTML(r.rating)}</div>
                  <div class="rev-date">${r.date}</div>
                </div>
              </div>
              <div class="review-title">${r.title}</div>
              <div class="review-body">${r.body}</div>
              <span class="review-tag${r.verified?' verified':''}">${r.verified?'✓ Verified Purchase':'Unverified'}</span>
              <span class="review-tag">Purchased: ${r.product}</span>
              <div class="review-helpful">
                <span>Helpful?</span>
                <button onclick="showToast('<i class=\'fas fa-thumbs-up\'></i> Thanks!')"><i class="fas fa-thumbs-up"></i> Yes</button>
                <button onclick="showToast('<i class=\'fas fa-thumbs-down\'></i> Noted.')"><i class="fas fa-thumbs-down"></i> No</button>
              </div>
            </div>`).join('')}

          <div class="write-review-box" id="write-review">
            <h4><i class="fas fa-pen" style="color:var(--accent)"></i> Write a Review</h4>
            <div class="star-picker" id="star-picker">
              ${[1,2,3,4,5].map(n=>`<i class="far fa-star" onclick="pickStar(${n})"></i>`).join('')}
            </div>
            <input class="wr-input" type="text" placeholder="Your name" id="wr-name">
            <input class="wr-input" type="text" placeholder="Review headline" id="wr-title">
            <textarea class="wr-input" placeholder="Tell others what you think…" id="wr-body" rows="4"></textarea>
            <button class="btn btn-accent" onclick="submitReview()">
              <i class="fas fa-paper-plane"></i> Submit Review
            </button>
          </div>
        </div>
      </div>
    </section>
    <footer></footer>`;

  buildNavbar('Shop');
  buildFooter();
}

function changeImg(el,src){
  document.getElementById('main-img').src=src;
  document.querySelectorAll('.img-thumbnails img').forEach(i=>i.classList.remove('active'));
  el.classList.add('active');
}
function selectSize(btn){
  document.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}
function selectColor(el){
  document.querySelectorAll('.color-swatch').forEach(s=>s.classList.remove('active'));
  el.classList.add('active');
}
function chgQty(d){
  const i=document.getElementById('qty');
  i.value=Math.min(10,Math.max(1,parseInt(i.value)+d));
}
function addToCartPage(id,name,price,image){
  const qty=parseInt(document.getElementById('qty')?.value)||1;
  const cart=getCart();
  const ex=cart.find(i=>i.id===id);
  if(ex)ex.qty+=qty; else cart.push({id,name,price,image,qty});
  saveCart(cart);
  showToast(`<i class="fas fa-check-circle"></i> "${name}" added to bag!`,'success');
}
function toggleWish(btn){
  btn.classList.toggle('wished');
  btn.innerHTML=btn.classList.contains('wished')?'<i class="fas fa-heart"></i>':'<i class="far fa-heart"></i>';
  showToast(btn.classList.contains('wished')?'<i class="fas fa-heart"></i> Added to wishlist':'<i class="far fa-heart"></i> Removed from wishlist');
}
let _star=0;
function pickStar(n){
  _star=n;
  document.querySelectorAll('#star-picker i').forEach((el,i)=>{el.className=i<n?'fas fa-star lit':'far fa-star';});
}
function submitReview(){
  const name=document.getElementById('wr-name')?.value.trim();
  const title=document.getElementById('wr-title')?.value.trim();
  const body=document.getElementById('wr-body')?.value.trim();
  if(!_star||!name||!title||!body){showToast('<i class="fas fa-exclamation-circle"></i> Fill all fields and pick a rating.');return;}
  document.getElementById('write-review').innerHTML=`
    <div style="text-align:center;padding:32px">
      <i class="fas fa-check-circle" style="font-size:44px;color:var(--success);display:block;margin-bottom:14px"></i>
      <h4>Thank you, ${name}!</h4>
      <p>Your review is pending moderation and will appear shortly.</p>
    </div>`;
  showToast('<i class="fas fa-check-circle"></i> Review submitted — thank you!','success');
}

/* ============================================================
   CART PAGE
============================================================ */
function buildCartPage(){
  document.body.innerHTML=`
    <nav id="navbar"></nav>
    <div class="page-header">
      <h2>Your Bag</h2>
      <div class="breadcrumb"><a href="index.html">Home</a> &rsaquo; Cart</div>
    </div>
    <section id="cart-page">
      <div class="cart-layout">
        <div class="cart-main">
          <table class="cart-table">
            <thead><tr>
              <th>Product</th><th>Price</th><th>Qty</th><th>Total</th><th></th>
            </tr></thead>
            <tbody id="cart-tbody"></tbody>
          </table>
          <div style="display:flex;gap:12px;margin-top:18px;flex-wrap:wrap">
            <a href="shop.html" class="btn-outline btn-sm"><i class="fas fa-arrow-left"></i> Continue Shopping</a>
            <button class="btn-outline btn-sm" onclick="clearCart()"><i class="fas fa-trash-alt"></i> Clear Bag</button>
          </div>
        </div>
        <div class="cart-summary">
          <h4>Order Summary</h4>
          <div class="s-row"><span>Subtotal</span><span id="cs-sub">$0.00</span></div>
          <div class="s-row"><span>Shipping</span><span id="cs-ship">—</span></div>
          <div class="s-row"><span>Tax (8%)</span><span id="cs-tax">$0.00</span></div>
          <div class="coupon-row">
            <input type="text" id="coupon" placeholder="Coupon code" style="text-transform:uppercase">
            <button onclick="applyCoupon()">Apply</button>
          </div>
          <div class="s-row total"><span>Total</span><span id="cs-total">$0.00</span></div>
          <div id="ship-msg"></div>
          <button class="btn btn-accent" style="width:100%;margin-top:16px;justify-content:center"
            onclick="window.location='checkout.html'">
            Checkout <i class="fas fa-arrow-right"></i>
          </button>
          <p style="font-size:11px;color:var(--muted);text-align:center;margin-top:10px">
            <i class="fas fa-lock"></i> Secure 256-bit SSL checkout
          </p>
        </div>
      </div>
    </section>
    <footer></footer>`;
  buildNavbar('');
  buildFooter();
  renderCart();
}

function renderCart(){
  const cart=getCart();
  const tbody=document.getElementById('cart-tbody');
  if(!tbody)return;
  if(!cart.length){
    tbody.innerHTML=`<tr><td colspan="5" style="padding:60px;text-align:center;color:var(--muted)">
      <i class="fas fa-shopping-bag" style="font-size:44px;opacity:.15;display:block;margin-bottom:14px"></i>
      Your bag is empty.
      <a href="shop.html" style="color:var(--accent);font-weight:700;display:block;margin-top:10px">Start Shopping</a>
    </td></tr>`;
    updateSummary(0);return;
  }
  tbody.innerHTML=cart.map(item=>`
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:14px">
          <img class="cart-img" src="${item.image}" alt="${item.name}"
            onclick="window.location='sproduct.html?id=${item.id}'" style="cursor:pointer">
          <div class="cart-info">
            <h5>${item.name}</h5>
            <p>Size: M &bull; Colour: Default</p>
          </div>
        </div>
      </td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <div class="cart-qty-box">
          <button onclick="updateQty(${item.id},-1)">&#8722;</button>
          <input type="number" value="${item.qty}" min="1" onchange="setQty(${item.id},this.value)">
          <button onclick="updateQty(${item.id},1)">&#43;</button>
        </div>
      </td>
      <td class="cart-total-cell">$${(item.price*item.qty).toFixed(2)}</td>
      <td><button class="del-btn" onclick="removeItem(${item.id})" title="Remove"><i class="fas fa-times"></i></button></td>
    </tr>`).join('');
  updateSummary(cart.reduce((a,i)=>a+i.price*i.qty,0));
}

function updateSummary(sub){
  const ship=sub===0?0:sub>=50?0:5.99;
  const tax=sub*0.08;
  const tot=sub+ship+tax;
  const el=n=>document.getElementById(n);
  if(el('cs-sub'))  el('cs-sub').textContent='$'+sub.toFixed(2);
  if(el('cs-ship')) el('cs-ship').textContent=sub===0?'—':ship===0?'FREE ✓':'$'+ship.toFixed(2);
  if(el('cs-tax'))  el('cs-tax').textContent='$'+tax.toFixed(2);
  if(el('cs-total'))el('cs-total').textContent='$'+tot.toFixed(2);
  const msg=el('ship-msg');
  if(msg){
    if(sub>0&&sub<50){msg.className='free-ship-msg';msg.innerHTML=`<i class="fas fa-truck"></i> Add $${(50-sub).toFixed(2)} more for FREE shipping!`;}
    else if(sub>=50){msg.className='free-ship-msg';msg.innerHTML=`<i class="fas fa-check-circle"></i> You qualify for free shipping!`;}
    else msg.innerHTML='';
  }
}

function updateQty(id,d){const c=getCart();const it=c.find(i=>i.id===id);if(it){it.qty=Math.max(1,it.qty+d);saveCart(c);renderCart();}}
function setQty(id,v){const c=getCart();const it=c.find(i=>i.id===id);if(it){it.qty=Math.max(1,parseInt(v)||1);saveCart(c);renderCart();}}
function removeItem(id){saveCart(getCart().filter(i=>i.id!==id));renderCart();showToast('<i class="fas fa-times-circle"></i> Item removed from bag.');}
function clearCart(){if(confirm('Remove all items from your bag?')){saveCart([]);renderCart();}}
function applyCoupon(){
  const v=document.getElementById('coupon')?.value.trim().toUpperCase();
  if(v==='MARWICK10')showToast('<i class="fas fa-tag"></i> MARWICK10 applied — 10% off!','success');
  else showToast('<i class="fas fa-times-circle"></i> Invalid code. Try MARWICK10');
}

/* ============================================================
   CHECKOUT — Improved 3-Step with validation & animations
============================================================ */
function buildCheckoutPage(){
  const cart=getCart();
  window._ckPayMethod = window._ckPayMethod || 'card';
  const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);
  window._ckDiscount = window._ckDiscount || 0;
  const disc=Math.min(window._ckDiscount, sub);
  const ship=(sub-disc)>=50||sub===0?0:5.99;
  const tax=(sub-disc)*0.08;
  const tot=(sub-disc+ship+tax).toFixed(2);

  if(!cart.length){
    document.body.innerHTML=`<nav id="navbar"></nav>
      <section id="checkout-page">
        <div style="text-align:center;padding:100px 20px">
          <i class="fas fa-shopping-bag" style="font-size:54px;color:var(--border);margin-bottom:20px;display:block"></i>
          <h3>Your bag is empty</h3>
          <p style="margin:8px 0 4px">Add a few things you love, then come back to check out.</p>
          <a href="shop.html" class="btn btn-accent" style="margin-top:16px;display:inline-flex">Shop Now</a>
        </div>
      </section><footer></footer>`;
    buildNavbar('');buildFooter();return;
  }

  document.body.innerHTML=`
    <nav id="navbar"></nav>
    <div class="page-header">
      <h2>Checkout</h2>
      <div class="breadcrumb">
        <a href="index.html">Home</a> &rsaquo;
        <a href="cart.html">Bag</a> &rsaquo;
        Checkout
      </div>
    </div>
    <section id="checkout-page">
      <div class="checkout-layout">

        <!-- LEFT FORM -->
        <div class="checkout-form-wrap">
          <div class="checkout-steps">
            <div class="ck-step active clickable" id="si1" onclick="tryGoStep(1)"><span class="step-num">1</span>Shipping</div>
            <div class="ck-step" id="si2"><span class="step-num">2</span>Payment</div>
            <div class="ck-step" id="si3"><span class="step-num">3</span>Review</div>
          </div>

          <!-- STEP 1: SHIPPING -->
          <div class="ck-section" id="ck1">
            <h4><i class="fas fa-truck"></i> Shipping Information</h4>

            <div class="checkout-tabs">
              <div class="checkout-tab active" id="tab-guest" onclick="setCkTab('guest')">Guest Checkout</div>
              <div class="checkout-tab" id="tab-login" onclick="setCkTab('login')">Sign In</div>
            </div>

            <div id="ckGuestPanel">
              <div class="form-grid">
                <div class="form-group">
                  <label>First Name * <i class="fas fa-check-circle field-ok"></i></label>
                  <input class="form-control" id="ck-fn" type="text" placeholder="Arpan" onblur="validateField('ck-fn')">
                  <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Required</div>
                </div>
                <div class="form-group">
                  <label>Last Name * <i class="fas fa-check-circle field-ok"></i></label>
                  <input class="form-control" id="ck-ln" type="text" placeholder="Dey" onblur="validateField('ck-ln')">
                  <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Required</div>
                </div>
              </div>
              <div class="form-group">
                <label>Email * <i class="fas fa-check-circle field-ok"></i></label>
                <input class="form-control" id="ck-em" type="email" placeholder="you@example.com" onblur="validateField('ck-em')">
                <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Enter a valid email</div>
              </div>
              <div class="form-group">
                <label>Phone * <i class="fas fa-check-circle field-ok"></i></label>
                <input class="form-control" id="ck-ph" type="tel" placeholder="+91 98765 43210" onblur="validateField('ck-ph')">
                <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Enter a valid phone number</div>
              </div>
              <div class="form-group">
                <label>Street Address * <i class="fas fa-check-circle field-ok"></i></label>
                <input class="form-control" id="ck-ad" type="text" placeholder="12 Rashbehari Avenue" onblur="validateField('ck-ad')">
                <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Required</div>
              </div>
              <div class="form-grid">
                <div class="form-group">
                  <label>City * <i class="fas fa-check-circle field-ok"></i></label>
                  <input class="form-control" id="ck-ci" type="text" placeholder="Kolkata" onblur="validateField('ck-ci')">
                  <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Required</div>
                </div>
                <div class="form-group">
                  <label>PIN / ZIP * <i class="fas fa-check-circle field-ok"></i></label>
                  <input class="form-control" id="ck-zp" type="text" placeholder="700001" onblur="validateField('ck-zp')">
                  <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Required</div>
                </div>
              </div>
              <div class="form-group">
                <label>Country</label>
                <select class="form-control" id="ck-co">
                  <option>India</option><option>United States</option>
                  <option>United Kingdom</option><option>Canada</option>
                  <option>Australia</option><option>Germany</option>
                  <option>France</option><option>UAE</option><option>Singapore</option>
                </select>
              </div>
              <div class="form-group">
                <label>Delivery Notes (optional)</label>
                <input class="form-control" id="ck-notes" type="text" placeholder="E.g. leave with security guard">
              </div>
              <div style="padding:12px 14px;background:var(--bg2);border-radius:var(--radius);margin-bottom:4px">
                <label style="display:flex;align-items:center;gap:10px;cursor:pointer;font-size:13px;font-weight:600;color:var(--primary);text-transform:none;letter-spacing:0">
                  <input type="checkbox" style="accent-color:var(--accent);width:15px;height:15px"> Save this address for future orders
                </label>
              </div>
            </div>

            <div id="ckLoginPanel" style="display:none">
              <div class="form-group">
                <label>Email</label>
                <input class="form-control" type="email" placeholder="you@example.com">
              </div>
              <div class="form-group">
                <label>Password</label>
                <input class="form-control" type="password" placeholder="••••••••">
              </div>
              <button class="btn btn-accent" style="width:100%;justify-content:center;margin-bottom:8px" onclick="showToast('<i class=\'fas fa-info-circle\'></i> Demo store — sign-in is for show, continue as guest below.')">
                Sign In
              </button>
              <p style="text-align:center;font-size:12px">
                <a href="#" onclick="setCkTab('guest');return false" style="color:var(--accent);font-weight:700">Continue as guest instead</a>
              </p>
            </div>

            <button class="btn btn-accent" style="margin-top:12px;width:100%;justify-content:center" onclick="tryGoStep(2)">
              Continue to Payment <i class="fas fa-arrow-right"></i>
            </button>
          </div>

          <!-- STEP 2: PAYMENT -->
          <div class="ck-section" id="ck2" style="display:none">
            <h4><i class="fas fa-credit-card"></i> Payment Method</h4>
            <div class="payment-methods">
              ${[
                {id:'card',icon:'fa-credit-card',label:'Credit / Debit Card'},
                {id:'upi', icon:'fa-mobile-alt',  label:'UPI / GPay'},
                {id:'cod', icon:'fa-money-bill-wave',label:'Cash on Delivery'},
              ].map((m,i)=>`
                <div class="pay-method ${i===0?'active':''}" onclick="selPay(this,'${m.id}')">
                  <i class="fas ${m.icon}"></i><span>${m.label}</span>
                </div>`).join('')}
            </div>

            <div id="panel-card">
              <div class="form-group">
                <label>Name on Card * <i class="fas fa-check-circle field-ok"></i></label>
                <input class="form-control" id="ck-cn" placeholder="Arpan Dey" onblur="validateField('ck-cn')">
                <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Required</div>
              </div>
              <div class="form-group">
                <label>Card Number * <i class="fas fa-check-circle field-ok"></i></label>
                <div class="card-input-wrap">
                  <input class="form-control" id="ck-num" placeholder="•••• •••• •••• ••••" maxlength="19" oninput="fmtCard(this)" onblur="validateField('ck-num')">
                  <i class="fab fa-cc-visa card-brand" id="card-brand-icon"></i>
                </div>
                <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Enter a valid 16-digit card number</div>
              </div>
              <div class="card-row">
                <div class="form-group">
                  <label>Expiry * <i class="fas fa-check-circle field-ok"></i></label>
                  <input class="form-control" id="ck-exp" placeholder="MM / YY" maxlength="7" oninput="fmtExp(this)" onblur="validateField('ck-exp')">
                  <div class="error-msg"><i class="fas fa-exclamation-circle"></i> Enter a valid future date</div>
                </div>
                <div class="form-group">
                  <label>CVV * <i class="fas fa-check-circle field-ok"></i></label>
                  <input class="form-control" id="ck-cvv" placeholder="•••" maxlength="4" type="password" oninput="this.value=this.value.replace(/\\D/g,'')" onblur="validateField('ck-cvv')">
                  <div class="error-msg"><i class="fas fa-exclamation-circle"></i> 3–4 digits</div>
                </div>
              </div>
            </div>
            <div id="panel-upi" style="display:none">
              <div class="form-group">
                <label>UPI ID</label>
                <input class="form-control" id="ck-upi" placeholder="yourname@upi">
              </div>
              <div style="background:var(--bg2);border-radius:var(--radius);padding:14px;font-size:12px;color:var(--muted)">
                <i class="fas fa-info-circle" style="color:var(--accent)"></i>
                You'll receive a payment request notification on your UPI app to approve.
              </div>
            </div>
            <div id="panel-cod" style="display:none">
              <div style="background:var(--bg2);border-radius:var(--radius);padding:16px;font-size:13px;color:var(--muted);border-left:3px solid var(--accent)">
                <i class="fas fa-info-circle" style="color:var(--accent)"></i>
                Pay with cash when your order arrives. A nominal ₹50 handling fee applies for COD orders.
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;margin-top:18px;font-size:12px;color:var(--muted)">
              <i class="fas fa-lock" style="color:var(--accent)"></i> Your payment info is encrypted and never stored on our servers.
            </div>

            <div style="display:flex;gap:12px;margin-top:18px">
              <button class="btn-outline btn" onclick="goStep(1)"><i class="fas fa-arrow-left"></i> Back</button>
              <button class="btn btn-accent" style="flex:1;justify-content:center" onclick="tryGoStep(3)">
                Review Order <i class="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>

          <!-- STEP 3: REVIEW -->
          <div class="ck-section" id="ck3" style="display:none">
            <h4><i class="fas fa-clipboard-check"></i> Review Your Order</h4>
            <p class="ck-subtext">Double-check everything below, then place your order.</p>

            <div class="review-card-section">
              <div class="review-card-head">
                <h6><i class="fas fa-truck"></i> Shipping Address</h6>
                <span class="edit-link" onclick="goStep(1)"><i class="fas fa-pen"></i> Edit</span>
              </div>
              <div class="review-card-body" id="review-ship"></div>
            </div>

            <div class="review-card-section">
              <div class="review-card-head">
                <h6><i class="fas fa-credit-card"></i> Payment Method</h6>
                <span class="edit-link" onclick="goStep(2)"><i class="fas fa-pen"></i> Edit</span>
              </div>
              <div class="review-card-body" id="review-pay"></div>
            </div>

            <div class="review-card-section">
              <div class="review-card-head">
                <h6><i class="fas fa-box"></i> Items (${cart.reduce((a,i)=>a+i.qty,0)})</h6>
                <span class="edit-link" onclick="window.location='cart.html'"><i class="fas fa-pen"></i> Edit</span>
              </div>
              <div class="review-card-body">
                ${cart.map(i=>`${i.qty}× ${i.name} — $${(i.price*i.qty).toFixed(2)}`).join('<br>')}
              </div>
            </div>

            <div id="promo-zone"></div>

            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <button class="btn-outline btn" onclick="goStep(2)"><i class="fas fa-arrow-left"></i> Back</button>
              <button class="btn btn-accent" style="flex:1;justify-content:center;font-size:14px;padding:14px" onclick="placeOrder()" id="place-order-btn">
                <i class="fas fa-lock"></i> Place Order — $<span id="place-order-total">${tot}</span>
              </button>
            </div>
            <p style="text-align:center;font-size:11px;color:var(--muted);margin-top:10px">
              By placing your order you agree to our
              <a href="#" style="color:var(--accent)">Terms</a> &amp;
              <a href="#" style="color:var(--accent)">Privacy Policy</a>.
            </p>
          </div>
        </div>

        <!-- ORDER SUMMARY PANEL -->
        <div class="ck-order-summary">
          <h4 onclick="toggleCkSummary()">
            <span>Your Bag (${cart.reduce((a,i)=>a+i.qty,0)} items)</span>
            <button class="ck-summary-toggle" id="ck-summary-arrow"><i class="fas fa-chevron-down"></i></button>
          </h4>
          <div class="ck-summary-body" id="ck-summary-body">
            ${cart.map(item=>`
              <div class="ck-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="ck-item-info">
                  <h6>${item.name}</h6>
                  <p>Qty: ${item.qty} &bull; Size: M</p>
                </div>
                <span class="ck-item-price">$${(item.price*item.qty).toFixed(2)}</span>
              </div>`).join('')}
            <div style="height:1px;background:var(--border);margin:16px 0"></div>
            <div class="s-row"><span>Subtotal</span><span id="ck-sub">$${sub.toFixed(2)}</span></div>
            <div class="s-row discount" id="ck-disc-row" style="display:${disc>0?'flex':'none'}"><span>Discount</span><span id="ck-disc">-$${disc.toFixed(2)}</span></div>
            <div class="s-row"><span>Shipping</span><span id="ck-ship">${ship===0?'FREE ✓':'$'+ship.toFixed(2)}</span></div>
            <div class="s-row"><span>Tax (8%)</span><span id="ck-tax">$${tax.toFixed(2)}</span></div>
            <div class="s-row total"><span>Total</span><span id="ck-total" style="color:var(--accent)">$${tot}</span></div>
            <div style="margin-top:18px;padding:12px 14px;background:var(--bg2);border-radius:var(--radius);font-size:12px;color:var(--muted)">
              <i class="fas fa-shield-alt" style="color:var(--accent)"></i>
              Encrypted and secured. We never store your card details.
            </div>
          </div>
        </div>
      </div>
    </section>
    <footer></footer>`;

  buildNavbar('');
  buildFooter();
  renderCheckoutPromoZone();
}

/* Mobile collapsible order summary */
function toggleCkSummary(){
  const body=document.getElementById('ck-summary-body');
  const arrow=document.getElementById('ck-summary-arrow');
  if(!body||window.innerWidth>768) return;
  body.classList.toggle('open');
  if(arrow) arrow.innerHTML = body.classList.contains('open')
    ? '<i class="fas fa-chevron-up"></i>' : '<i class="fas fa-chevron-down"></i>';
}

/* Guest / Sign-in tab toggle (step 1) */
function setCkTab(which){
  document.getElementById('tab-guest')?.classList.toggle('active', which==='guest');
  document.getElementById('tab-login')?.classList.toggle('active', which==='login');
  const g=document.getElementById('ckGuestPanel'), l=document.getElementById('ckLoginPanel');
  if(g) g.style.display = which==='guest' ? 'block' : 'none';
  if(l) l.style.display = which==='login' ? 'block' : 'none';
}

/* ============================================================
   FIELD VALIDATION
============================================================ */
const CK_VALIDATORS = {
  'ck-fn':  v => v.trim().length>0,
  'ck-ln':  v => v.trim().length>0,
  'ck-em':  v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  'ck-ph':  v => v.replace(/\D/g,'').length>=7,
  'ck-ad':  v => v.trim().length>0,
  'ck-ci':  v => v.trim().length>0,
  'ck-zp':  v => v.trim().length>=3,
  'ck-cn':  v => v.trim().length>0,
  'ck-num': v => v.replace(/\s/g,'').length===16,
  'ck-exp': v => {
    const m=v.match(/^(\d{2})\s*\/\s*(\d{2})$/);
    if(!m) return false;
    const mm=parseInt(m[1]), yy=parseInt(m[2]);
    if(mm<1||mm>12) return false;
    const now=new Date(), curYY=now.getFullYear()%100, curMM=now.getMonth()+1;
    return yy>curYY || (yy===curYY && mm>=curMM);
  },
  'ck-cvv': v => /^\d{3,4}$/.test(v.trim()),
};
function validateField(id){
  const el=document.getElementById(id);
  if(!el) return true;
  const pg=el.closest('.form-group');
  const test=CK_VALIDATORS[id];
  const ok = test ? test(el.value) : true;
  if(pg){
    pg.classList.toggle('has-error', !ok && el.value.trim().length>0);
    pg.classList.toggle('is-valid', ok && el.value.trim().length>0);
  }
  return ok || el.value.trim().length===0 ? ok : false;
}
function validateGroup(ids){
  let ok=true;
  ids.forEach(id=>{
    const el=document.getElementById(id);
    if(!el) return;
    const pg=el.closest('.form-group');
    const test=CK_VALIDATORS[id];
    const valid = test ? test(el.value) : el.value.trim().length>0;
    if(!valid){
      pg?.classList.add('has-error');
      pg?.classList.remove('is-valid');
      ok=false;
      el.addEventListener('input',()=>{pg?.classList.remove('has-error');},{once:true});
    } else {
      pg?.classList.remove('has-error');
      pg?.classList.add('is-valid');
    }
  });
  return ok;
}

/* ============================================================
   STEP NAVIGATION
============================================================ */
function tryGoStep(n){
  if(n===2){
    const ok=validateGroup(['ck-fn','ck-ln','ck-em','ck-ph','ck-ad','ck-ci','ck-zp']);
    if(!ok){
      showToast('<i class="fas fa-exclamation-circle"></i> Please fix the highlighted fields.');
      document.querySelector('.has-error')?.scrollIntoView({behavior:'smooth',block:'center'});
      return;
    }
  }
  if(n===3){
    const activeMethod = window._ckPayMethod || 'card';
    if(activeMethod==='card'){
      const ok=validateGroup(['ck-cn','ck-num','ck-exp','ck-cvv']);
      if(!ok){
        showToast('<i class="fas fa-exclamation-circle"></i> Please check your card details.');
        document.querySelector('.has-error')?.scrollIntoView({behavior:'smooth',block:'center'});
        return;
      }
    }
  }
  goStep(n);
}

function goStep(n){
  // Build review summary content when entering step 3
  if(n===3){
    const fn=document.getElementById('ck-fn')?.value||'';
    const ln=document.getElementById('ck-ln')?.value||'';
    const em=document.getElementById('ck-em')?.value||'';
    const ph=document.getElementById('ck-ph')?.value||'';
    const ad=document.getElementById('ck-ad')?.value||'';
    const ci=document.getElementById('ck-ci')?.value||'';
    const zp=document.getElementById('ck-zp')?.value||'';
    const co=document.getElementById('ck-co')?.value||'';
    const notes=document.getElementById('ck-notes')?.value||'';
    const rs=document.getElementById('review-ship');
    if(rs) rs.innerHTML=`<strong>${fn} ${ln}</strong>${ad}, ${ci} ${zp}, ${co}<br>${em} &bull; ${ph}${notes?`<br><em style="color:var(--muted)">Note: ${notes}</em>`:''}`;

    const activeMethod = window._ckPayMethod || 'card';
    const rp=document.getElementById('review-pay');
    if(rp){
      if(activeMethod==='card'){
        const num=document.getElementById('ck-num')?.value||'';
        const last4=num.replace(/\s/g,'').slice(-4) || '••••';
        const brand=detectCardBrand(num);
        rp.innerHTML=`<strong>${brand.label} ending in ${last4}</strong>Expires ${document.getElementById('ck-exp')?.value||''}`;
      } else if(activeMethod==='upi'){
        rp.innerHTML=`<strong>UPI / GPay</strong>${document.getElementById('ck-upi')?.value||'UPI ID to be confirmed'}`;
      } else {
        rp.innerHTML=`<strong>Cash on Delivery</strong>₹50 handling fee applies`;
      }
    }
  }
  for(let i=1;i<=3;i++){
    const s=document.getElementById('ck'+i);
    if(s) s.style.display=i===n?'block':'none';
    const ind=document.getElementById('si'+i);
    if(ind){
      ind.classList.remove('active','done');
      if(i<n) ind.classList.add('done');
      else if(i===n) ind.classList.add('active');
    }
  }
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ============================================================
   PAYMENT METHOD / CARD HELPERS
============================================================ */
function selPay(el,id){
  document.querySelectorAll('.pay-method').forEach(m=>m.classList.remove('active'));
  el.classList.add('active');
  window._ckPayMethod = id;
  ['card','upi','cod'].forEach(p=>{
    const panel=document.getElementById('panel-'+p);
    if(panel) panel.style.display=p===id?'block':'none';
  });
}
function detectCardBrand(num){
  const n=num.replace(/\s/g,'');
  if(/^4/.test(n)) return {key:'visa',label:'Visa',icon:'fa-cc-visa'};
  if(/^5[1-5]/.test(n)) return {key:'mastercard',label:'Mastercard',icon:'fa-cc-mastercard'};
  if(/^3[47]/.test(n)) return {key:'amex',label:'American Express',icon:'fa-cc-amex'};
  return {key:'',label:'Card',icon:'fa-credit-card'};
}
function fmtCard(el){
  let v=el.value.replace(/\D/g,'').substring(0,16);
  el.value=v.replace(/(.{4})/g,'$1 ').trim();
  const brand=detectCardBrand(el.value);
  const icon=document.getElementById('card-brand-icon');
  if(icon){
    icon.className='fab '+brand.icon+' card-brand'+(brand.key?' '+brand.key:'');
  }
}
function fmtExp(el){
  let v=el.value.replace(/\D/g,'');
  if(v.length>=2) v=v.substring(0,2)+' / '+v.substring(2,4);
  el.value=v;
}

/* ============================================================
   INLINE PROMO CODE (checkout review step)
============================================================ */
function renderCheckoutPromoZone(){
  const zone=document.getElementById('promo-zone');
  if(!zone) return;
  if(window._ckDiscount>0){
    zone.innerHTML=`<div class="promo-applied"><i class="fas fa-check-circle"></i> Code "MARWICK10" applied — 10% off your order</div>`;
  } else {
    zone.innerHTML=`
      <div class="promo-inline">
        <input type="text" id="ck-promo" placeholder="Have a promo code?">
        <button onclick="applyCheckoutPromo()">Apply</button>
      </div>`;
  }
}
function applyCheckoutPromo(){
  const v=document.getElementById('ck-promo')?.value.trim().toUpperCase();
  const cart=getCart();
  const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);
  if(v==='MARWICK10'){
    window._ckDiscount = +(sub*0.10).toFixed(2);
    showToast('<i class="fas fa-tag"></i> Promo applied — 10% off!','success');
    refreshCheckoutTotals();
    renderCheckoutPromoZone();
  } else {
    showToast('<i class="fas fa-times-circle"></i> Invalid code. Try MARWICK10');
  }
}
function refreshCheckoutTotals(){
  const cart=getCart();
  const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);
  const disc=Math.min(window._ckDiscount||0, sub);
  const ship=(sub-disc)>=50||sub===0?0:5.99;
  const tax=(sub-disc)*0.08;
  const tot=(sub-disc+ship+tax).toFixed(2);
  const el=n=>document.getElementById(n);
  if(el('ck-sub'))  el('ck-sub').textContent='$'+sub.toFixed(2);
  if(el('ck-disc-row')) el('ck-disc-row').style.display = disc>0?'flex':'none';
  if(el('ck-disc'))  el('ck-disc').textContent='-$'+disc.toFixed(2);
  if(el('ck-ship')) el('ck-ship').textContent=ship===0?'FREE ✓':'$'+ship.toFixed(2);
  if(el('ck-tax'))  el('ck-tax').textContent='$'+tax.toFixed(2);
  if(el('ck-total'))el('ck-total').textContent='$'+tot;
  if(el('place-order-total')) el('place-order-total').textContent=tot;
}

/* ============================================================
   PLACE ORDER
============================================================ */
function placeOrder(){
  const cart=getCart();
  if(!cart.length){showToast('<i class="fas fa-exclamation-circle"></i> Your bag is empty!');return;}

  const btn=document.getElementById('place-order-btn');
  if(btn){
    btn.disabled=true;
    btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Processing…';
  }

  setTimeout(()=>{
    const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);
    const disc=Math.min(window._ckDiscount||0, sub);
    const ship=(sub-disc)>=50?0:5.99;
    const tax=(sub-disc)*0.08;
    const tot=(sub-disc+ship+tax).toFixed(2);
    const orderNum='LUX-'+Date.now().toString().slice(-6);
    const em=document.getElementById('ck-em')?.value||'your email';
    const deliveryDate=new Date(Date.now()+5*24*60*60*1000)
      .toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});

    const section=document.getElementById('checkout-page');
    if(section) section.innerHTML=`
      <div class="order-success">
        <div class="icon-circle"><i class="fas fa-check"></i></div>
        <h3>Order Placed Successfully!</h3>
        <p>Thank you for shopping with Marwick & Co. A confirmation has been sent to <strong>${em}</strong>.</p>
        <div class="order-number"><i class="fas fa-receipt"></i> Order #${orderNum}</div>

        <div class="order-timeline">
          <div class="ot-step active"><div class="ot-dot"><i class="fas fa-check"></i></div><span>Confirmed</span></div>
          <div class="ot-step"><div class="ot-dot"><i class="fas fa-box"></i></div><span>Processing</span></div>
          <div class="ot-step"><div class="ot-dot"><i class="fas fa-truck"></i></div><span>Shipped</span></div>
          <div class="ot-step"><div class="ot-dot"><i class="fas fa-home"></i></div><span>Delivered</span></div>
        </div>

        <p style="font-size:13px;color:var(--muted)">
          Estimated delivery: <strong style="color:var(--primary)">${deliveryDate}</strong><br>
          Total charged: <strong style="color:var(--primary)">$${tot}</strong><br>
          You'll receive tracking info once your order ships.
        </p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px">
          <a href="shop.html" class="btn">Continue Shopping</a>
          <a href="index.html" class="btn btn-accent">Back to Home</a>
        </div>
      </div>`;
    saveCart([]);
    window._ckDiscount=0;
    showToast('<i class="fas fa-check-circle"></i> Order placed! Thank you.','success');
    window.scrollTo({top:0,behavior:'smooth'});
  }, 900);
}

/* ============================================================
   ABOUT PAGE
============================================================ */
function buildAboutPage(){
  document.body.innerHTML=`
    <nav id="navbar"></nav>
    <div class="page-header">
      <h2>About Us</h2>
      <div class="breadcrumb"><a href="index.html">Home</a> &rsaquo; About</div>
    </div>
    <section id="about-section">
      <div class="about-flex">
        <div class="about-img-wrap">
          <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80" alt="About Marwick & Co.">
          <div class="about-badge"><span>7+</span><span>YEARS</span></div>
        </div>
        <div class="about-text">
          <span class="sec-eyebrow">Our Story</span>
          <h2>Fashion Rooted in Purpose &amp; Craft</h2>
          <p>Marwick & Co. was founded in 2018 with one simple belief: great style doesn't have to cost the earth — financially or environmentally. We partner with ethical manufacturers and source sustainable materials to bring you fashion that feels as good as it looks.</p>
          <p>Every piece in our collection is thoughtfully designed, rigorously tested, and crafted to last. We believe in slow fashion done beautifully — quality over quantity, always.</p>
          <div class="about-values">
            ${[
              {icon:'fa-leaf',     title:'Sustainable', desc:'Eco-friendly materials and ethical supply chains.'},
              {icon:'fa-handshake',title:'Fair Trade',  desc:'Every worker in our supply chain is fairly paid.'},
              {icon:'fa-gem',      title:'Premium',     desc:'Uncompromising quality that outlasts trends.'},
              {icon:'fa-globe',    title:'Global',      desc:'Shipped to 50+ countries worldwide.'},
            ].map(v=>`
              <div class="value-item">
                <i class="fas ${v.icon}"></i>
                <div><h6>${v.title}</h6><p>${v.desc}</p></div>
              </div>`).join('')}
          </div>
          <a href="shop.html" class="btn btn-accent" style="margin-top:24px">Shop the Collection <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </section>
    <section class="team-section">
      <div class="sec-head center">
        <span class="sec-eyebrow">The Team</span>
        <h2>Meet the People Behind Marwick & Co.</h2>
        <p>The creative minds behind every stitch</p>
      </div>
      <div class="team-grid">
        ${[
          {name:'Aarav Mehta',  role:'Founder & CEO',        img:'https://i.pravatar.cc/150?img=12'},
          {name:'Sneha Kapoor', role:'Creative Director',     img:'https://i.pravatar.cc/150?img=47'},
          {name:'Rohan Das',    role:'Head of Operations',    img:'https://i.pravatar.cc/150?img=15'},
          {name:'Lena Müller',  role:'Lead Designer',         img:'https://i.pravatar.cc/150?img=49'},
        ].map(m=>`
          <div class="team-card">
            <img src="${m.img}" alt="${m.name}">
            <h5>${m.name}</h5>
            <p>${m.role}</p>
            <div class="social-links">
              <a href="#"><i class="fab fa-linkedin-in"></i></a>
              <a href="#"><i class="fab fa-instagram"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
            </div>
          </div>`).join('')}
      </div>
    </section>
    <section id="newsletter">
      <div class="newstext">
        <h4>Stay in the Loop</h4>
        <p>Be the first to know about new arrivals and exclusive offers.</p>
      </div>
      <div class="news-form">
        <input type="email" placeholder="Your email address" id="nl-email">
        <button onclick="subscribeNL()">Subscribe <i class="fas fa-paper-plane"></i></button>
      </div>
    </section>
    <footer></footer>`;
  buildNavbar('About');
  buildFooter();
}

/* ============================================================
   BLOG PAGE
============================================================ */
function buildBlogPage(){
  document.body.innerHTML=`
    <nav id="navbar"></nav>
    <div class="page-header">
      <h2>The Marwick & Co. Edit</h2>
      <div class="breadcrumb"><a href="index.html">Home</a> &rsaquo; Blog</div>
    </div>
    <section id="blog-section">
      <div class="sec-head center" style="margin-bottom:36px">
        <span class="sec-eyebrow">Stories & Guides</span>
        <h2>Style, Craft &amp; Culture</h2>
        <p>Editorials, how-tos and deep dives into fashion</p>
      </div>
      <div class="blog-grid">
        ${BLOGS.map(b=>`
          <article class="blog-card">
            <div class="blog-card-img"><img src="${b.img}" alt="${b.title}" loading="lazy"></div>
            <div class="blog-card-body">
              <div class="blog-meta">
                <span><i class="fas fa-tag"></i>${b.cat}</span>
                <span><i class="fas fa-calendar-alt"></i>${b.date}</span>
              </div>
              <h5>${b.title}</h5>
              <p>${b.excerpt}</p>
              <a href="#" class="read-more">Read More <i class="fas fa-arrow-right"></i></a>
            </div>
          </article>`).join('')}
      </div>
    </section>
    <section id="newsletter">
      <div class="newstext">
        <h4>Never Miss a Post</h4>
        <p>Subscribe for weekly style edits and exclusive content.</p>
      </div>
      <div class="news-form">
        <input type="email" placeholder="Your email address" id="nl-email">
        <button onclick="subscribeNL()">Subscribe <i class="fas fa-paper-plane"></i></button>
      </div>
    </section>
    <footer></footer>`;
  buildNavbar('Blog');
  buildFooter();
}

/* ============================================================
   CONTACT PAGE
============================================================ */
function buildContactPage(){
  document.body.innerHTML=`
    <nav id="navbar"></nav>
    <div class="page-header">
      <h2>Contact Us</h2>
      <div class="breadcrumb"><a href="index.html">Home</a> &rsaquo; Contact</div>
    </div>
    <section id="contact-section">
      <div class="contact-flex">
        <div class="contact-info">
          <h3>Get in Touch</h3>
          <p>We'd love to hear from you. Whether it's a question about an order, a product, or a collaboration — our team is here and happy to help.</p>
          ${[
            {icon:'fa-map-marker-alt',title:'Visit Us',   text:'12 Fashion Street, Kolkata 700001, India'},
            {icon:'fa-phone-alt',     title:'Call Us',    text:'+91 98765 43210'},
            {icon:'fa-envelope',      title:'Email Us',   text:'hello@marwickandco.store'},
            {icon:'fa-clock',         title:'Hours',      text:'Mon–Sat: 9 AM – 6 PM IST'},
          ].map(i=>`
            <div class="info-item">
              <div class="info-icon"><i class="fas ${i.icon}"></i></div>
              <div><h6>${i.title}</h6><p>${i.text}</p></div>
            </div>`).join('')}
          <div class="social-links" style="margin-top:22px">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
          </div>
        </div>
        <div class="contact-form-wrap">
          <h3>Send a Message</h3>
          <div class="form-row-2">
            <div class="form-group"><label>First Name</label><input class="form-control" type="text" placeholder="Arpan"></div>
            <div class="form-group"><label>Last Name</label><input class="form-control" type="text" placeholder="Ghosh"></div>
          </div>
          <div class="form-group"><label>Email</label><input class="form-control" type="email" placeholder="you@example.com"></div>
          <div class="form-group"><label>Subject</label><input class="form-control" type="text" placeholder="How can we help?"></div>
          <div class="form-group">
            <label>Message</label>
            <textarea class="form-control" rows="5" placeholder="Tell us more…" style="resize:vertical"></textarea>
          </div>
          <button class="btn btn-accent" onclick="submitContact(this)">
            <i class="fas fa-paper-plane"></i> Send Message
          </button>
        </div>
      </div>
    </section>
    <footer></footer>`;
  buildNavbar('Contact');
  buildFooter();
}
function submitContact(btn){
  btn.innerHTML='<i class="fas fa-check"></i> Sent!';
  btn.style.background='var(--success)';btn.style.borderColor='var(--success)';
  showToast('<i class="fas fa-check-circle"></i> Message sent — we\'ll reply within 24 hours.','success');
  setTimeout(()=>{btn.innerHTML='<i class="fas fa-paper-plane"></i> Send Message';btn.style.cssText='';},3200);
}

/* ============================================================
   ROUTER
============================================================ */
function init(){
  const page=window.location.pathname.split('/').pop()||'index.html';
  if(!page||page==='index.html')   buildIndexPage();
  else if(page==='shop.html')      buildShopPage();
  else if(page==='sproduct.html')  buildSproductPage();
  else if(page==='cart.html')      buildCartPage();
  else if(page==='checkout.html')  buildCheckoutPage();
  else if(page==='about.html')     buildAboutPage();
  else if(page==='blog.html')      buildBlogPage();
  else if(page==='contact.html')   buildContactPage();
  else                             buildIndexPage();
  initBackToTop();
}
document.addEventListener('DOMContentLoaded', init);
