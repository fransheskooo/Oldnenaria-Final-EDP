/* ──────────────────────────────────────────────────────────────
   MENU DATA
────────────────────────────────────────────────────────────── */
const menuItems = [
    { name: 'Classic Espresso', desc: 'A concentrated shot pulled from single-origin Benguet beans.', price: '₱110', cat: 'espresso', img: 'https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=600&q=80' },
    { name: 'Café Americano', desc: 'Double ristretto diluted with hot water for a balanced cup.', price: '₱130', cat: 'espresso', img: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=600&q=80' },
    { name: 'Flat White', desc: 'Velvety microfoam on a strong double shot. Smooth &amp; bold.', price: '₱165', cat: 'espresso', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLdXjJ-Jf9jm4Ti-J-VLBLn2SwCrEvVh2INg&s' },
    { name: 'Caramel Macchiato', desc: 'Vanilla, steamed milk, espresso, and caramel drizzle.', price: '₱185', cat: 'espresso', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQESoCM08oJ5oLnpB6opT9lTMyh77wOBlFSpw&s' },
    { name: 'Classic Cold Brew', desc: '18-hour cold steeped for a smooth, low-acid finish.', price: '₱155', cat: 'cold', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80' },
    { name: 'Salted Cream Cold', desc: 'Cold brew crowned with a salted cream topping. Dangerously good.', price: '₱185', cat: 'cold', img: 'https://thebigmansworld.com/wp-content/uploads/2021/11/salted-caramel-cream-cold-brew3.jpeg' },
    { name: 'Butter Croissant', desc: 'Freshly baked, golden, and impossibly flaky.', price: '₱95', cat: 'pastry', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80' },
    { name: 'Blueberry Muffin', desc: 'Plump blueberries baked into a tender, golden dome.', price: '₱85', cat: 'pastry', img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80' },
    { name: 'Ube Latte', desc: 'Filipino ube meets specialty espresso — a match made in heaven.', price: '₱195', cat: 'seasonal', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE8Hh58NWtJP5twcSxh_deU4b317pNg3ctlg&s' },
    { name: 'Pandan Cold Brew', desc: 'Earthy pandan-infused cold brew over ice. Aromatic &amp; refreshing.', price: '₱185', cat: 'seasonal', img: 'https://rezelkealoha.com/wp-content/uploads/2019/03/Cold-Brew-Pandan-Coffee-11.jpg' },
];

/* ──────────────────────────────────────────────────────────────
   PAGE LOAD EVENT
────────────────────────────────────────────────────────────── */
window.addEventListener('load', function () {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('f-date').setAttribute('min', today);

    renderMenu('all');

    setTimeout(function () {
        document.getElementById('loader').classList.add('hidden');
        document.getElementById('hero-content').classList.add('visible');
        updateResizeLabel();
    }, 1200);
});

/* ──────────────────────────────────────────────────────────────
   RENDER MENU (BUTTON CLICK → filterMenu)
────────────────────────────────────────────────────────────── */
function renderMenu(category) {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = '';

    document.querySelectorAll('.tab-btn').forEach(function (btn) {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(category) || (category === 'all' && btn.textContent === 'All')) {
            btn.classList.add('active');
        }
    });

    menuItems.forEach(function (item, i) {
        const show = category === 'all' || item.cat === category;
        const card = document.createElement('div');
        card.className = 'menu-card reveal' + (show ? ' show' : '');
        card.style.transitionDelay = (i * 0.07) + 's';
        card.innerHTML = `
        <img class="menu-card-img" src="${item.img}" alt="${item.name}" loading="lazy" />
        <div class="menu-card-body">
          <div class="menu-card-name">${item.name}</div>
          <div class="menu-card-desc">${item.desc}</div>
          <div class="menu-card-footer">
            <span class="menu-card-price">${item.price}</span>
            <button class="add-btn" onclick="addToCart('${item.name}','${item.price}')" aria-label="Add ${item.name} to cart">+</button>
          </div>
        </div>`;
        grid.appendChild(card);
    });

    setTimeout(triggerReveal, 50);
}

function filterMenu(category) {
    renderMenu(category);
}

/* ──────────────────────────────────────────────────────────────
   CART & TOAST
────────────────────────────────────────────────────────────── */
var cartCount = 0;

function addToCart(name, price) {
    cartCount++;
    const el = document.getElementById('cart-count');
    el.textContent = cartCount;
    el.classList.add('bump');
    setTimeout(function () { el.classList.remove('bump'); }, 200);
    showToast('Added to Cart ✓', name + ' — ' + price + ' added to your order.');
}

var toastTimer;
function showToast(title, msg, isError) {
    const t = document.getElementById('toast');
    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-msg').textContent = msg;
    t.classList.toggle('error', !!isError);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
}

/* ──────────────────────────────────────────────────────────────
   SCROLL EVENT
────────────────────────────────────────────────────────────── */
var parallaxBg = document.getElementById('parallax-bg');
var parallaxStrip = document.getElementById('parallax-strip-bg');
var navbar = document.getElementById('navbar');
var progressBar = document.getElementById('progress-bar');

var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

function triggerReveal() {
    document.querySelectorAll('.reveal:not(.visible)').forEach(function (el) {
        revealObserver.observe(el);
    });
}

window.addEventListener('scroll', function () {
    var scrollY = window.scrollY;
    var docH = document.documentElement.scrollHeight - window.innerHeight;

    parallaxBg.style.transform = 'translateY(' + (scrollY * 0.35) + 'px)';

    var stripTop = document.getElementById('parallax-strip').getBoundingClientRect().top + scrollY;
    var stripOffset = (scrollY - stripTop + window.innerHeight / 2) * 0.25;
    parallaxStrip.style.transform = 'translateY(' + stripOffset + 'px)';

    progressBar.style.width = ((scrollY / docH) * 100).toFixed(1) + '%';

    navbar.classList.toggle('scrolled', scrollY > 60);
});

window.addEventListener('DOMContentLoaded', triggerReveal);

/* ──────────────────────────────────────────────────────────────
   WINDOW RESIZE EVENT
────────────────────────────────────────────────────────────── */
function updateResizeLabel() {
    var w = window.innerWidth;
    var mode = w >= 900 ? 'Desktop 🖥️' : w >= 600 ? 'Tablet 📱' : 'Mobile 📲';
    document.getElementById('win-size').textContent = w + 'px';
    document.getElementById('layout-mode').textContent = mode;
}

window.addEventListener('resize', function () {
    updateResizeLabel();
});

/* ──────────────────────────────────────────────────────────────
   KEYBOARD EVENT
────────────────────────────────────────────────────────────── */
var kbHint = document.getElementById('kb-hint');
var kbHintTimer;

document.addEventListener('keydown', function (e) {
    var key = e.key.toUpperCase();

    if (e.key === 'Escape') {
        closeSidebar();
    } else if (key === 'M' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        openSidebar();
    }

    if (isSidebarOpen) {
        kbHint.classList.add('show');
        clearTimeout(kbHintTimer);
        kbHintTimer = setTimeout(function () { kbHint.classList.remove('show'); }, 2500);
    }
});

/* ──────────────────────────────────────────────────────────────
   SIDEBAR OPEN / CLOSE
────────────────────────────────────────────────────────────── */
var isSidebarOpen = false;

function openSidebar() {
    isSidebarOpen = true;
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('overlay').classList.add('active');
    document.getElementById('hamburger').classList.add('active');
    document.getElementById('hamburger').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    isSidebarOpen = false;
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('hamburger').classList.remove('active');
    document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    kbHint.classList.remove('show');
}

document.getElementById('hamburger').addEventListener('click', function () {
    isSidebarOpen ? closeSidebar() : openSidebar();
});

document.getElementById('sidebar-close').addEventListener('click', closeSidebar);
document.getElementById('overlay').addEventListener('click', closeSidebar);

document.querySelectorAll('[data-nav]').forEach(function (link) {
    link.addEventListener('click', closeSidebar);
});

/* ──────────────────────────────────────────────────────────────
   HOVER EVENT
────────────────────────────────────────────────────────────── */
document.querySelectorAll('.menu-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
        this.style.borderColor = 'var(--accent)';
    });
    card.addEventListener('mouseleave', function () {
        this.style.borderColor = '';
    });
});

/* ──────────────────────────────────────────────────────────────
   VIDEO EVENTS — play, pause, ended
────────────────────────────────────────────────────────────── */
var video = document.getElementById('promo-video');
var playBtn = document.getElementById('play-btn');
var videoStat = document.getElementById('video-status');
var videoBadge = document.getElementById('video-badge');

playBtn.addEventListener('click', function () {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

video.addEventListener('play', function () {
    playBtn.textContent = '⏸';
    videoStat.textContent = 'Now playing — Our Story';
    videoBadge.classList.add('show');
});

video.addEventListener('pause', function () {
    playBtn.textContent = '▶';
    videoStat.textContent = 'Paused — click to resume';
    videoBadge.classList.remove('show');
});

video.addEventListener('ended', function () {
    playBtn.textContent = '↺';
    videoStat.textContent = 'Finished — click to replay';
    videoBadge.classList.remove('show');
    showToast('Video Ended', 'Thanks for watching our story!');
});

/* ──────────────────────────────────────────────────────────────
   FORM SUBMISSION EVENT — validation
────────────────────────────────────────────────────────────── */
document.getElementById('reservation-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var valid = true;

    function validate(inputId, errId, checkFn) {
        var inp = document.getElementById(inputId);
        var err = document.getElementById(errId);
        if (!checkFn(inp.value.trim())) {
            inp.classList.add('error');
            err.classList.add('show');
            valid = false;
        } else {
            inp.classList.remove('error');
            err.classList.remove('show');
        }
    }

    validate('f-name', 'err-name', function (v) { return v.length >= 2; });
    validate('f-email', 'err-email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
    validate('f-date', 'err-date', function (v) { return v !== ''; });
    validate('f-guests', 'err-guests', function (v) { return v !== ''; });

    if (valid) {
        var name = document.getElementById('f-name').value.trim();
        var guests = document.getElementById('f-guests').value;
        var date = document.getElementById('f-date').value;
        showToast('Reservation Confirmed! ✓', 'Thank you, ' + name + '! We\'ll see you on ' + date + ' with ' + guests + ' guest(s).');
        this.reset();
    } else {
        showToast('Oops! Check your form.', 'Please fill in all required fields correctly.', true);
    }
});

['f-name', 'f-email', 'f-date', 'f-guests'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var events = el.tagName === 'SELECT' ? ['change'] : ['input', 'change'];
    events.forEach(function (evt) {
        el.addEventListener(evt, function () {
            el.classList.remove('error');
            var errId = 'err-' + id.replace('f-', '');
            var errEl = document.getElementById(errId);
            if (errEl) errEl.classList.remove('show');
        });
    });
});

/* ──────────────────────────────────────────────────────────────
   SCROLL TO SECTION UTILITY (BUTTON CLICK)
────────────────────────────────────────────────────────────── */
function scrollToSection(selector) {
    var target = document.querySelector(selector);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}