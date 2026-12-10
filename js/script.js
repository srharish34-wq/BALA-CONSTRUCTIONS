// ===== Header shadow on scroll =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 30));

// ===== Mobile menu =====
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => menu.classList.toggle('open'));

// Dropdown opens on tap for mobile
document.querySelectorAll('.dropdown .drop-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    if (window.innerWidth <= 860) {
      e.preventDefault();
      btn.parentElement.classList.toggle('open');
    }
  });
});

// ===== Scroll reveal =====
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en, i) => {
    if (en.isIntersecting) {
      setTimeout(() => en.target.classList.add('show'), (i % 4) * 100);
      revealObs.unobserve(en.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ===== Counters =====
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || (el.dataset.plus ? '+' : '');
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      n = Math.min(n + step, target);
      el.textContent = n + suffix;
      if (n >= target) clearInterval(timer);
    }, 30);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

// ===== Testimonial slider =====
(function(){ if(!document.getElementById('dots')) return;
const slides = document.querySelectorAll('.slide');
const dotsBox = document.getElementById('dots');
let current = 0, auto;
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Show review ' + (i + 1));
  b.addEventListener('click', () => { show(i); restart(); });
  dotsBox.appendChild(b);
});
function show(i) {
  current = i;
  slides.forEach((s, k) => s.classList.toggle('active', k === i));
  dotsBox.querySelectorAll('button').forEach((d, k) => d.classList.toggle('on', k === i));
}
function restart() { clearInterval(auto); auto = setInterval(() => show((current + 1) % slides.length), 5000); }
show(0); restart();

})();

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

(function(){ if(!document.getElementById('calcArea')) return;
// ===== Cost calculator (EDIT THESE RATES: ₹ per sq ft) =====
const RATES = { essential: 1800, signature: 2200, luxury: 2800 };
const ROOF_EXTRA = 150; // extra ₹ per sq ft for Kerala style roofing
const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN');
const area = document.getElementById('calcArea');
const pack = document.getElementById('calcPack');
const roof = document.getElementById('calcRoof');
function calc() {
  const sq = Math.max(0, +area.value || 0);
  const rate = RATES[pack.value] + (roof.checked ? ROOF_EXTRA : 0);
  const total = sq * rate;
  document.getElementById('calcResult').textContent = rupee(total);
  document.getElementById('calcRange').textContent = 'Approx. range: ' + rupee(total * 0.92) + ' – ' + rupee(total * 1.08);
  const msg = `Hello Bala Constructions, I used the estimate tool: ${sq} sq ft, ${pack.value} package${roof.checked ? ' with Kerala style roofing' : ''}, approx ${rupee(total)}. Please contact me.`;
  document.getElementById('calcWa').href = 'https://wa.me/918056053309?text=' + encodeURIComponent(msg);
}
[area, pack, roof].forEach(el => el.addEventListener('input', calc));
calc();

})();

// ===== Gallery filter + lightbox =====
document.querySelectorAll('.f').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.f').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.g').forEach(g => g.classList.toggle('hide', btn.dataset.f !== 'all' && g.dataset.c !== btn.dataset.f));
}));
const lb = document.createElement('div');
lb.className = 'lightbox';
document.body.appendChild(lb);
document.querySelectorAll('.g').forEach(g => g.addEventListener('click', () => {
  const img = g.querySelector('img');
  if (!img) return;
  lb.innerHTML = '';
  const big = document.createElement('img');
  big.src = img.src; big.alt = img.alt;
  lb.appendChild(big);
  lb.classList.add('open');
}));
lb.addEventListener('click', () => lb.classList.remove('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

// ===== Free site visit form -> WhatsApp =====
const vf = document.getElementById('visitForm');
if (vf) vf.addEventListener('submit', e => {
  e.preventDefault();
  const t = `Hello Bala Constructions,\nName: ${vName.value}\nPhone: ${vPhone.value}\nService: ${vType.value}\nDetails: ${vMsg.value || '-'}\nI would like a free site visit.`;
  window.open('https://wa.me/918056053309?text=' + encodeURIComponent(t), '_blank');
});