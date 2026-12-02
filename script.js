/* =====================================================
   MUSCLORA — Main Script
   ===================================================== */

'use strict';

/* ===== DATA ===== */
const PRODUCTS = [
    { id: 1, name: 'MUSCLORA Whey Isolate 2kg', category: 'protein', price: 4299, origPrice: 5999, rating: 4.9, reviews: 1420, badge: 'bestseller', icon: '🥛', image: 'images/whey-isolate.jpg', desc: 'Ultra-pure cold-filtered Whey Protein Isolate delivering 27g protein, 6g BCAAs, and 0g added sugar per scoop. Instant mixability in Chocolate Fudge and Vanilla Bean.', specs: [{ l: 'Protein', v: '27g / Scoop' }, { l: 'BCAA', v: '6.0g' }, { l: 'Servings', v: '66' }, { l: 'Sugar', v: '0g Added' }] },
    { id: 2, name: 'Gold Standard Whey 2.27kg', category: 'protein', price: 4899, origPrice: 6499, rating: 4.9, reviews: 2150, badge: 'hot', icon: '🥇', image: 'images/gold-whey.jpg', desc: '24g blended whey protein isolate & concentrate per serving with digestive enzymes for rapid absorption. Banned-substance tested and QR-verified authentic.', specs: [{ l: 'Protein', v: '24g / Scoop' }, { l: 'BCAA', v: '5.5g' }, { l: 'Servings', v: '74' }, { l: 'Weight', v: '2.27 kg' }] },
    { id: 3, name: 'Pre-Workout Ignite Xtreme 300g', category: 'preworkout', price: 1999, origPrice: 2999, rating: 4.8, reviews: 670, badge: 'hot', icon: '⚡', desc: 'High-stim pre-workout engineered with 300mg Caffeine, 6g L-Citrulline, 3.2g Beta-Alanine, and L-Tyrosine for explosive energy, razor focus, and intense muscle pumps.', specs: [{ l: 'Caffeine', v: '300mg' }, { l: 'Citrulline', v: '6g' }, { l: 'Beta-Alanine', v: '3.2g' }, { l: 'Servings', v: '60' }] },
    { id: 4, name: 'Micronized Creatine 500g', category: 'creatine', price: 899, origPrice: 1399, rating: 4.8, reviews: 980, badge: 'bestseller', icon: '💪', desc: '200-mesh Micronized Creatine Monohydrate for effortless dissolution and maximum ATP regeneration. 5g pure creatine per serving with zero fillers or additives.', specs: [{ l: 'Per Serving', v: '5g Pure' }, { l: 'Servings', v: '100' }, { l: 'Flavour', v: 'Unflavoured' }, { l: 'Tested', v: '3rd Party COA' }] },
    { id: 5, name: 'Plant Pea & Rice Protein 1kg', category: 'protein', price: 2199, origPrice: 2999, rating: 4.7, reviews: 540, badge: 'new', icon: '🌱', image: 'images/plant-protein.jpg', desc: 'Complete vegan amino acid profile combining organic pea protein isolate and brown rice protein. 25g plant protein per scoop with papain & bromelain enzymes.', specs: [{ l: 'Protein', v: '25g / Scoop' }, { l: 'Source', v: 'Pea & Rice' }, { l: 'Servings', v: '30' }, { l: 'Dairy', v: '100% Free' }] },
    { id: 6, name: 'Mass Gainer Pro Complex 5kg', category: 'protein', price: 3299, origPrice: 4499, rating: 4.6, reviews: 810, badge: 'sale', icon: '🔥', image: 'images/mass-gainer.jpg', desc: 'Clean high-calorie mass gainer packing 50g quality whey & casein protein with 1,250 calories from complex oat & sweet potato carbs. Zero maltodextrin spikes.', specs: [{ l: 'Protein', v: '50g / Serve' }, { l: 'Calories', v: '1,250 kcal' }, { l: 'Weight', v: '5 kg' }, { l: 'Added Sugar', v: 'Low' }] },
    { id: 7, name: 'BCAA + EAA Recovery Matrix 400g', category: 'recovery', price: 1499, origPrice: 2299, rating: 4.7, reviews: 756, badge: 'sale', icon: '🧬', desc: '7g fermented 2:1:1 BCAAs plus 3g full-spectrum EAAs and coconut water electrolytes to curb muscle breakdown and accelerate intra-workout hydration.', specs: [{ l: 'BCAA + EAA', v: '10g Total' }, { l: 'Ratio', v: '2:1:1' }, { l: 'Electrolytes', v: '1000mg' }, { l: 'Servings', v: '40' }] },
    { id: 8, name: 'Creatine HCL Ultra-Pure 250g', category: 'creatine', price: 1299, origPrice: 1799, rating: 4.8, reviews: 492, badge: 'new', icon: '🧪', desc: 'Concentrated Creatine Hydrochloride with superior water solubility. Requires no loading phase and causes zero stomach bloating. 750mg pure HCL per micro-scoop.', specs: [{ l: 'Per Serve', v: '750mg HCL' }, { l: 'Servings', v: '333' }, { l: 'Bloating', v: 'Zero' }, { l: 'Purity', v: '99.9%' }] },
    { id: 9, name: 'Pump Non-Stim Pre-Workout 350g', category: 'preworkout', price: 1799, origPrice: 2499, rating: 4.7, reviews: 388, badge: 'new', icon: '🩸', desc: 'Caffeine-free vasodilator formula with 8g L-Citrulline, 1.5g Nitrosigine, and Beetroot Extract. Ideal for late-night gym sessions without disrupting sleep.', specs: [{ l: 'Citrulline', v: '8g' }, { l: 'Stimulants', v: '0mg Caffeine' }, { l: 'Nitrosigine', v: '1.5g' }, { l: 'Servings', v: '35' }] },
    { id: 10, name: 'Micellar Casein Night Protein 1.8kg', category: 'protein', price: 3799, origPrice: 4999, rating: 4.8, reviews: 425, badge: 'sale', icon: '🌙', image: 'images/casein-protein.jpg', desc: 'Slow-digesting micellar casein feeding muscles a steady stream of amino acids for up to 8 hours overnight. Rich creamy chocolate shake texture.', specs: [{ l: 'Protein', v: '24g / Scoop' }, { l: 'Release', v: '8 Hours' }, { l: 'Servings', v: '52' }, { l: 'Glutamine', v: '5g' }] },
    { id: 11, name: 'Triple-Strength Omega-3 90 Caps', category: 'essentials', price: 699, origPrice: 1099, rating: 4.6, reviews: 1100, badge: '', icon: '🐟', desc: 'Molecularly distilled fish oil delivering 900mg EPA+DHA per softgel. Enteric-coated to eliminate fishy aftertaste while supporting joint and heart health.', specs: [{ l: 'EPA + DHA', v: '900mg' }, { l: 'Softgels', v: '90' }, { l: 'Coating', v: 'Enteric' }, { l: 'Purity', v: 'Heavy-Metal Free' }] },
    { id: 12, name: 'MUSCLORA Steel Shaker 700ml', category: 'essentials', price: 799, origPrice: 1199, rating: 4.8, reviews: 640, badge: 'hot', icon: '🥤', desc: 'Double-wall insulated 304 stainless steel protein shaker with silent spiral whisk ball, leak-proof flip cap, and odour-resistant interior.', specs: [{ l: 'Capacity', v: '700 ml' }, { l: 'Material', v: '304 Steel' }, { l: 'Whisk', v: 'Silent Spiral' }, { l: 'BPA Free', v: 'Yes' }] },
];

const SUPPLEMENTS = [
    { id: 21, name: 'MUSCLORA Nitro Whey 2kg', category: 'protein', price: 4499, origPrice: 5999, rating: 5.0, reviews: 2100, badge: 'bestseller', icon: '🥇', image: 'images/nitro-whey.jpg', desc: 'Flagship fast-absorbing whey blend fortified with 3g pure creatine monohydrate and 30g protein per scoop for rapid strength and lean muscle recovery.', specs: [{ l: 'Protein', v: '30g' }, { l: 'Creatine', v: '3g Added' }, { l: 'Servings', v: '44' }, { l: 'Brand', v: 'MUSCLORA' }] },
    { id: 22, name: 'Hydrolyzed Whey Clear 1kg', category: 'protein', price: 2999, origPrice: 3999, rating: 4.8, reviews: 945, badge: 'hot', icon: '🍹', image: 'images/clear-whey.jpg', desc: 'Refreshing juice-style clear whey isolate with 22g protein and only 90 calories. Zero milky heaviness — tastes like crisp Mango Limeade.', specs: [{ l: 'Protein', v: '22g' }, { l: 'Calories', v: '90 kcal' }, { l: 'Fat', v: '0g' }, { l: 'Servings', v: '33' }] },
    { id: 23, name: 'L-Glutamine Pure Recovery 300g', category: 'recovery', price: 1099, origPrice: 1599, rating: 4.7, reviews: 612, badge: 'new', icon: '🧬', desc: '100% pharmaceutical-grade fermented L-Glutamine to reduce post-leg-day soreness, support gut health, and speed up immune recovery.', specs: [{ l: 'Per Serve', v: '5g' }, { l: 'Servings', v: '60' }, { l: 'Source', v: 'Fermented' }, { l: 'Tested', v: 'COA Verified' }] },
    { id: 24, name: 'Whey Protein Bar Box (12 Bars)', category: 'protein', price: 1199, origPrice: 1699, rating: 4.7, reviews: 870, badge: 'sale', icon: '🍫', desc: '20g whey protein, 5g dietary fibre, and zero refined sugar per bar. Soft-baked Belgian Choco Almond crunch for on-the-go macros.', specs: [{ l: 'Protein', v: '20g / Bar' }, { l: 'Pack Size', v: '12 Bars' }, { l: 'Sugar', v: '0g Refined' }, { l: 'Fibre', v: '5g' }] },
    { id: 25, name: 'Multivitamin Athlete Pro 60 Tabs', category: 'essentials', price: 649, origPrice: 999, rating: 4.6, reviews: 1050, badge: '', icon: '💊', desc: 'High-potency daily athletic complex with 25 essential vitamins, chelated zinc, magnesium, Vitamin D3+K2, and ginseng for daily vitality.', specs: [{ l: 'Nutrients', v: '25 Active' }, { l: 'Tablets', v: '60' }, { l: 'Vitamin D3', v: '2000 IU' }, { l: 'Dosage', v: '1 / Day' }] },
    { id: 26, name: 'Ashwagandha KSM-66 600mg', category: 'recovery', price: 799, origPrice: 1299, rating: 4.8, reviews: 630, badge: 'hot', icon: '🌿', desc: 'Clinically studied KSM-66 Ashwagandha root extract. Helps manage workout cortisol, supports deep sleep recovery, and boosts natural strength output.', specs: [{ l: 'Extract', v: 'KSM-66' }, { l: 'Per Cap', v: '600mg' }, { l: 'Capsules', v: '60' }, { l: 'BioPerine', v: '5mg' }] },
];

const TESTIMONIALS = [
    { name: 'Mr. Mohamad Zaid', role: 'Competitive Powerlifter', rating: 5, text: 'MUSCLORA Whey Isolate mixes in literally 5 seconds with zero clumps and zero bloating. Lab report QR matched batch numbers right on the site. Easily my daily staple.', avatar: '💪', verified: true },
    { name: 'Abhishek Sharma', role: 'CrossFit Coach', rating: 5, text: 'Switched my entire coaching roster to MUSCLORA Creatine and BCAA Recovery Matrix. Recovery between double sessions improved noticeably and delivery across India was super quick.', avatar: '⚡', verified: true },
    { name: 'Aman Shroti', role: 'Fitness Enthusiast', rating: 5, text: 'Ordered the Whey Isolate 2kg + Creatine stack and got a free stainless steel shaker. Every tub came sealed and 100% authentic. Best protein taste I have tried so far.', avatar: '🥛', verified: true },
    { name: 'Bhumi Kumari', role: 'Personal Trainer', rating: 4, text: 'The Plant Pea & Rice Protein is a game changer for my dairy-sensitive clients. Smooth texture, great digestion, and transparent macro labelling from MUSCLORA.', avatar: '🔥', verified: true },
    { name: 'Navdeep Nain', role: 'Marathon Runner', rating: 5, text: 'The Non-Stim Pump Pre-Workout and BCAA electrolytes keep me hydrated through 20km tempo runs without jitters or a crash afterwards. Cleanest formulas on the market.', avatar: '🏃', verified: true },
    { name: 'Ayush Sharma', role: 'Strength & Conditioning Coach', rating: 5, text: 'Love the Micellar Casein and Ashwagandha KSM-66 stack before bed. Deep sleep and much less soreness after heavy deadlift days. Highly recommend MUSCLORA.', avatar: '🧘', verified: true },
];

/* ===== STATE ===== */
let cart = JSON.parse(localStorage.getItem('musclora_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('musclora_wishlist') || '[]');
let currentFilter = 'all';
let currentSort = 'default';
let visibleCount = 8;
let carouselIndex = 0;
let currentModalProduct = null;
let currentQty = 1;

/* ===== UTILS ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const fmt = (n) => '₹' + n.toLocaleString('en-IN');
const stars = (r) => '★'.repeat(Math.floor(r)) + (r % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(r));
const disc = (p, o) => Math.round(((o - p) / o) * 100);

function showToast(msg, type = 'success') {
    const t = $('#toast');
    t.textContent = msg;
    t.className = `toast ${type} show`;
    setTimeout(() => { t.className = 'toast'; }, 2800);
}

function saveCart() { localStorage.setItem('musclora_cart', JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('musclora_wishlist', JSON.stringify(wishlist)); }

/* ===== LOADER ===== */
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = $('#loader');
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.6s ease';
        setTimeout(() => { loader.style.display = 'none'; initAnimations(); }, 600);
    }, 2200);
});

/* ===== NAVBAR ===== */
const navbar = $('#navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const s = window.scrollY;
    navbar.classList.toggle('scrolled', s > 60);
    $('#scrollTop').classList.toggle('visible', s > 400);
    // Active nav link
    $$('.nav-link').forEach(link => {
        const sec = link.getAttribute('href').slice(1);
        const el = document.getElementById(sec);
        if (el) {
            const b = el.getBoundingClientRect();
            link.classList.toggle('active', b.top <= 80 && b.bottom > 80);
        }
    });
    lastScroll = s;
});

/* Hamburger */
const ham = $('#hamburger');
const mobileMenu = $('#mobileMenu');
ham.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open);
});
$$('.mobile-link').forEach(l => l.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    ham.classList.remove('open');
}));

/* Search */
const searchToggle = $('#searchToggle');
const searchBar = $('#searchBar');
const searchInput = $('#searchInput');
searchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('open');
    if (searchBar.classList.contains('open')) searchInput.focus();
});
$('#searchClear').addEventListener('click', () => { searchInput.value = ''; renderSearchResults(''); });
searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value.trim()));

function renderSearchResults(q) {
    const container = $('#searchResults');
    if (!q) { container.innerHTML = ''; return; }
    const all = [...PRODUCTS, ...SUPPLEMENTS];
    const res = all.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.category.includes(q.toLowerCase()));
    container.innerHTML = res.slice(0, 5).map(p => `
    <div class="search-result-item" onclick="openQuickView(${p.id}, true)">
      <div class="search-result-thumb">${p.image ? `<img src="${p.image}" alt="${p.name}" decoding="async" />` : p.icon}</div>
      <div><div>${p.name}</div><small style="color:var(--text-muted)">${fmt(p.price)}</small></div>
    </div>
  `).join('') || '<div class="search-result-item">No results found</div>';
}

/* Scroll Top */
$('#scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
    $$('.stat-num').forEach(el => {
        const target = +el.dataset.target;
        let count = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
            count = Math.min(count + step, target);
            el.textContent = count.toLocaleString('en-IN');
            if (count >= target) clearInterval(timer);
        }, 25);
    });
}

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

function setupReveal() {
    $$('.reveal').forEach(el => revealObserver.observe(el));
}

/* ===== PARTICLE CANVAS ===== */
function initParticles() {
    const canvas = $('#particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5 + 0.3,
            dx: (Math.random() - 0.5) * 0.4,
            dy: (Math.random() - 0.5) * 0.4,
            o: Math.random() * 0.5 + 0.1
        });
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,240,0,${p.o})`;
            ctx.fill();
            p.x += p.dx; p.y += p.dy;
            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        });
        requestAnimationFrame(animate);
    }
    animate();
}

/* ===== PRODUCTS ===== */
function getFilteredProducts() {
    let list = [...PRODUCTS];
    if (currentFilter !== 'all') list = list.filter(p => p.category === currentFilter);
    switch (currentSort) {
        case 'price-asc': list.sort((a, b) => a.price - b.price); break;
        case 'price-desc': list.sort((a, b) => b.price - a.price); break;
        case 'rating': list.sort((a, b) => b.rating - a.rating); break;
        case 'newest': list.sort((a, b) => b.id - a.id); break;
    }
    return list;
}

function productMediaHTML(p, eager = false) {
    if (p.image) {
        return `<img src="${p.image}" alt="${p.name}" class="product-img-media" ${eager ? '' : 'loading="lazy"'} decoding="async" />`;
    }
    return p.icon;
}

function productCardHTML(p) {
    const inWish = wishlist.includes(p.id);
    return `
    <div class="product-card" data-id="${p.id}" data-category="${p.category}">
      <div class="product-img-wrap">
        <div class="product-img-placeholder" style="background:${getBgColor(p.category)}">${productMediaHTML(p)}</div>
        ${p.badge ? `<div class="product-badge badge-${p.badge}">${p.badge.toUpperCase()}</div>` : ''}
        <div class="product-actions">
          <button onclick="openQuickView(${p.id})">Quick View</button>
          <button class="wishlist-action ${inWish ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id}, this)" aria-label="Wishlist">${inWish ? '♥' : '♡'}</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category.toUpperCase()}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rating-count">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">${fmt(p.price)}</span>
          <span class="product-orig-price">${fmt(p.origPrice)}</span>
          <span class="product-discount">${disc(p.price, p.origPrice)}% off</span>
        </div>
        <button class="product-add-btn" onclick="addToCart(${p.id})">+ ADD TO CART</button>
      </div>
    </div>`;
}

function getBgColor(cat) {
    const map = {
        protein: 'linear-gradient(135deg,#0d1a00,#1a2f00)',
        preworkout: 'linear-gradient(135deg,#1a1000,#2f1c00)',
        creatine: 'linear-gradient(135deg,#000d1a,#001a2f)',
        recovery: 'linear-gradient(135deg,#1a000d,#2f0012)',
        essentials: 'linear-gradient(135deg,#0d0d1a,#1a1a2f)'
    };
    return map[cat] || 'var(--bg3)';
}

function renderProducts() {
    const grid = $('#productsGrid');
    const list = getFilteredProducts();
    const shown = list.slice(0, visibleCount);
    grid.innerHTML = shown.map(productCardHTML).join('');
    $('#loadMoreBtn').style.display = list.length > visibleCount ? '' : 'none';
}

/* Filter Tabs */
$$('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        $$('.filter-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        currentFilter = tab.dataset.filter;
        visibleCount = 8;
        renderProducts();
    });
});

$('#sortSelect').addEventListener('change', (e) => { currentSort = e.target.value; renderProducts(); });
$('#loadMoreBtn').addEventListener('click', () => { visibleCount += 4; renderProducts(); });

// Global filter function for category cards
window.filterProducts = function (cat) {
    const tab = $(`.filter-tab[data-filter="${cat}"]`);
    if (tab) { tab.click(); }
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
};

/* ===== SUPPLEMENTS CAROUSEL ===== */
function renderCarousel() {
    const track = $('#carouselTrack');
    track.innerHTML = SUPPLEMENTS.map(p => {
        const inWish = wishlist.includes(p.id);
        return `
    <div class="carousel-item">
      <div class="product-card" data-id="${p.id}">
        <div class="product-img-wrap">
          <div class="product-img-placeholder" style="background:${getBgColor(p.category)}">${productMediaHTML(p)}</div>
          ${p.badge ? `<div class="product-badge badge-${p.badge}">${p.badge.toUpperCase()}</div>` : ''}
          <div class="product-actions">
            <button onclick="openQuickView(${p.id}, true)">Quick View</button>
            <button class="wishlist-action ${inWish ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id}, this)" aria-label="Wishlist">${inWish ? '♥' : '♡'}</button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-category">${p.category.toUpperCase()}</div>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-rating">
            <span class="stars">${stars(p.rating)}</span>
            <span class="rating-count">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-price-row">
            <span class="product-price">${fmt(p.price)}</span>
            <span class="product-orig-price">${fmt(p.origPrice)}</span>
            <span class="product-discount">${disc(p.price, p.origPrice)}% off</span>
          </div>
          <button class="product-add-btn" onclick="addToCart(${p.id}, true)">+ ADD TO CART</button>
        </div>
      </div>
    </div>
  `;
    }).join('');

    // Dots
    const dots = $('#carouselDots');
    dots.innerHTML = SUPPLEMENTS.map((_, i) => `<button class="dot ${i === 0 ? 'active' : ''}" role="tab" aria-label="Slide ${i + 1}" onclick="goToSlide(${i})"></button>`).join('');
}

function getItemsPerView() {
    if (window.innerWidth < 480) return 1;
    if (window.innerWidth < 768) return 2;
    if (window.innerWidth < 1024) return 3;
    return 4;
}

function goToSlide(i) {
    const perView = getItemsPerView();
    const max = Math.max(0, SUPPLEMENTS.length - perView);
    carouselIndex = Math.max(0, Math.min(i, max));
    const itemW = $('#carouselTrack').children[0]?.offsetWidth + 24 || 0;
    $('#carouselTrack').style.transform = `translateX(-${carouselIndex * itemW}px)`;
    $$('.dot').forEach((d, i) => d.classList.toggle('active', i === carouselIndex));
}

$('#carouselPrev').addEventListener('click', () => goToSlide(carouselIndex - 1));
$('#carouselNext').addEventListener('click', () => goToSlide(carouselIndex + 1));
window.goToSlide = goToSlide;

// Auto-play
let carouselTimer = setInterval(() => {
    const perView = getItemsPerView();
    const max = SUPPLEMENTS.length - perView;
    goToSlide(carouselIndex >= max ? 0 : carouselIndex + 1);
}, 4000);

$('#carouselTrack').addEventListener('mouseenter', () => clearInterval(carouselTimer));
$('#carouselTrack').addEventListener('mouseleave', () => {
    carouselTimer = setInterval(() => {
        const perView = getItemsPerView();
        const max = SUPPLEMENTS.length - perView;
        goToSlide(carouselIndex >= max ? 0 : carouselIndex + 1);
    }, 4000);
});

/* ===== TESTIMONIALS ===== */
function renderTestimonials() {
    $('#testimonialsGrid').innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-quote">"</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.avatar}</div>
        <div>
          <div class="author-name">${t.name} ${t.verified ? '✅' : ''}</div>
          <div class="author-role">${t.role}</div>
          <div class="testimonial-stars">${'★'.repeat(t.rating)}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ===== CART ===== */
function addToCart(id, isSupp = false) {
    const all = [...PRODUCTS, ...SUPPLEMENTS];
    const p = all.find(x => x.id === id);
    if (!p) return;
    const existing = cart.find(c => c.id === id);
    if (existing) { existing.qty++; }
    else { cart.push({ ...p, qty: 1 }); }
    saveCart(); updateCartUI();
    showToast(`✅ ${p.name} added to cart!`);
}
window.addToCart = addToCart;

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart(); updateCartUI(); renderCartItems();
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else { saveCart(); updateCartUI(); renderCartItems(); }
}

function updateCartUI() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const countEl = $('#cartCount');
    const countDrawer = $('#cartCountDrawer');
    countEl.textContent = count;
    countDrawer.textContent = count;
    countEl.style.display = count > 0 ? '' : 'none';
    renderCartItems();
}

function renderCartItems() {
    const container = $('#cartItems');
    const footer = $('#cartFooter');
    if (cart.length === 0) {
        container.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty</p><span>Add some protein &amp; fuel to your stack!</span></div>';
        footer.style.display = 'none';
        return;
    }
    const all = [...PRODUCTS, ...SUPPLEMENTS];
    container.innerHTML = cart.map(item => {
        const imgSrc = all.find(x => x.id === item.id)?.image || item.image;
        return `
    <div class="cart-item">
      <div class="cart-item-img">${imgSrc ? `<img src="${imgSrc}" alt="${item.name}" decoding="async" />` : item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${fmt(item.price)}</div>
        <div class="cart-item-qty">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove">✕</button>
    </div>
  `;
    }).join('');
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    $('#cartTotal').textContent = fmt(total);
    footer.style.display = '';
}

// Cart drawer
$('#cartBtn').addEventListener('click', () => {
    $('#cartDrawer').classList.add('open');
    $('#cartOverlay').classList.add('open');
});
function closeCart() {
    $('#cartDrawer').classList.remove('open');
    $('#cartOverlay').classList.remove('open');
}
$('#closeCart').addEventListener('click', closeCart);
$('#cartOverlay').addEventListener('click', closeCart);
$('#clearCartBtn').addEventListener('click', () => {
    cart = []; saveCart(); updateCartUI();
    showToast('Cart cleared!', 'error');
});

/* ===== WISHLIST ===== */
window.toggleWishlist = function (id, btn) {
    const all = [...PRODUCTS, ...SUPPLEMENTS];
    const p = all.find(x => x.id === id);
    if (!p) return;
    const idx = wishlist.indexOf(id);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        if (btn) { btn.textContent = '♡'; btn.classList.remove('wishlisted'); }
        showToast(`Removed from wishlist`);
    } else {
        wishlist.push(id);
        if (btn) { btn.textContent = '♥'; btn.classList.add('wishlisted'); }
        showToast(`❤️ ${p.name} wishlisted!`);
    }
    saveWishlist();
    const wCount = $('#wishlistCount');
    wCount.textContent = wishlist.length;
    wCount.style.display = wishlist.length > 0 ? '' : 'none';
};

/* ===== QUICK VIEW MODAL ===== */
window.openQuickView = function (id, isSupp = false) {
    const all = [...PRODUCTS, ...SUPPLEMENTS];
    const p = all.find(x => x.id === id);
    if (!p) return;
    currentModalProduct = p;
    currentQty = 1;
    $('#qtyValue').textContent = 1;

    $('#modalCategory').textContent = p.category.toUpperCase();
    $('#modalTitle').textContent = p.name;
    $('#modalRating').innerHTML = `<span class="stars">${stars(p.rating)}</span> <span>${p.rating} (${p.reviews.toLocaleString()} reviews)</span>`;
    $('#modalPrice').textContent = fmt(p.price);
    $('#modalOrigPrice').textContent = fmt(p.origPrice);
    $('#modalDiscount').textContent = `${disc(p.price, p.origPrice)}% OFF`;
    $('#modalDesc').textContent = p.desc;
    $('#modalProductImg').innerHTML = productMediaHTML(p, true);
    $('#modalProductImg').style.background = getBgColor(p.category);
    if (p.badge) {
        $('#modalBadges').innerHTML = `<div class="product-badge badge-${p.badge}">${p.badge.toUpperCase()}</div>`;
    } else { $('#modalBadges').innerHTML = ''; }
    if (p.specs) {
        $('#modalSpecs').innerHTML = p.specs.map(s => `<div class="spec-item"><span class="spec-label">${s.l}</span><span class="spec-value">${s.v}</span></div>`).join('');
    }
    const inWish = wishlist.includes(p.id);
    const wishBtn = $('#modalWishlist');
    wishBtn.textContent = inWish ? '♥' : '♡';
    wishBtn.className = `btn-icon-lg${inWish ? ' wishlisted' : ''}`;

    $('#quickViewModal').classList.add('open');
    $('#modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
};

function closeModal() {
    $('#quickViewModal').classList.remove('open');
    $('#modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}
$('#closeModal').addEventListener('click', closeModal);
$('#modalOverlay').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeCart(); } });

$('#qtyMinus').addEventListener('click', () => { if (currentQty > 1) { currentQty--; $('#qtyValue').textContent = currentQty; } });
$('#qtyPlus').addEventListener('click', () => { currentQty++; $('#qtyValue').textContent = currentQty; });

$('#modalAddCart').addEventListener('click', () => {
    if (!currentModalProduct) return;
    for (let i = 0; i < currentQty; i++) addToCart(currentModalProduct.id);
    closeModal();
});

$('#modalWishlist').addEventListener('click', function () {
    if (!currentModalProduct) return;
    toggleWishlist(currentModalProduct.id, this);
});

/* ===== NEWSLETTER ===== */
window.handleNewsletter = function (e) {
    e.preventDefault();
    $('#newsletterForm').style.display = 'none';
    $('#newsletterSuccess').style.display = 'block';
    showToast('🎉 Welcome to the MUSCLORA family!');
};

/* ===== HERO TYPED TEXT ===== */
function initTypedHero() {
    const words = ['GAINS', 'STRENGTH', 'RECOVERY', 'PHYSIQUE'];
    let wi = 0; let ci = 0; let deleting = false;
    const el = $('#heroSpan');
    if (!el) return;
    function type() {
        const word = words[wi];
        el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
        if (!deleting && ci > word.length) { setTimeout(() => { deleting = true; type(); }, 2000); return; }
        if (deleting && ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
        setTimeout(type, deleting ? 60 : 100);
    }
    type();
}

/* ===== GSAP ANIMATIONS ===== */
function initAnimations() {
    if (typeof gsap === 'undefined') { fallbackAnimations(); return; }
    gsap.registerPlugin(ScrollTrigger);

    // Hero
    gsap.from('#heroText > *', { y: 40, opacity: 0, stagger: 0.15, duration: 0.9, ease: 'power3.out', delay: 0.2 });
    gsap.from('#heroVisual', { x: 60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.4 });

    // Scroll-triggered
    gsap.utils.toArray('.section-header').forEach(el => {
        gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 80%' }, y: 30, opacity: 0, duration: 0.7, ease: 'power2.out' });
    });
    gsap.utils.toArray('.category-card').forEach((el, i) => {
        gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%' }, y: 40, opacity: 0, duration: 0.6, delay: i * 0.08, ease: 'power2.out' });
    });
    gsap.utils.toArray('.why-card').forEach((el, i) => {
        gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%' }, y: 30, opacity: 0, duration: 0.5, delay: i * 0.1, ease: 'power2.out' });
    });

    // Counter on hero visible
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        ScrollTrigger.create({ trigger: heroStats, start: 'top 90%', once: true, onEnter: animateCounters });
    }

    setupReveal();
    initParticles();
    initTypedHero();
}

function fallbackAnimations() {
    setupReveal();
    initParticles();
    initTypedHero();
    animateCounters();
}

/* ===== WISHLIST COUNT INIT ===== */
function initWishlistCount() {
    const wCount = $('#wishlistCount');
    if (wishlist.length > 0) { wCount.textContent = wishlist.length; wCount.style.display = ''; }
}

/* ===== SMOOTH NAV SCROLL ===== */
$$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.getElementById(a.getAttribute('href').slice(1));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCarousel();
    renderTestimonials();
    updateCartUI();
    initWishlistCount();
});
