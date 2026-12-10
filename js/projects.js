// ===== Reveal the 3 x 3 images one after another =====
const items = [...document.querySelectorAll('.p-item')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const i = items.indexOf(en.target);
    setTimeout(() => en.target.classList.add('show'), (i % 3) * 130);
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
items.forEach(el => io.observe(el));

// ===== Lightbox (click an image to view it large, use arrows / keyboard) =====
const viewable = items.filter(it => it.querySelector('img'));   // skip empty placeholders
const box = document.createElement('div');
box.className = 'plb';
box.setAttribute('role', 'dialog');
box.setAttribute('aria-label', 'Project image viewer');
box.innerHTML = '<button class="x" aria-label="Close">✕</button><button class="prev" aria-label="Previous">‹</button><img class="plb-img" alt=""><button class="next" aria-label="Next">›</button><div class="count"></div>';
document.body.appendChild(box);
const bigImg = box.querySelector('.plb-img');
const counter = box.querySelector('.count');
let idx = 0;

function open(i) {
  if (!viewable.length) return;
  idx = (i + viewable.length) % viewable.length;
  const img = viewable[idx].querySelector('img');
  bigImg.src = img.src;
  bigImg.alt = img.alt;
  counter.textContent = (idx + 1) + ' / ' + viewable.length;
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function close() { box.classList.remove('open'); document.body.style.overflow = ''; }

items.forEach(it => {
  it.setAttribute('tabindex', '0');
  it.addEventListener('click', () => { const k = viewable.indexOf(it); if (k > -1) open(k); });
  it.addEventListener('keydown', e => { if (e.key === 'Enter') it.click(); });
});
box.querySelector('.x').addEventListener('click', close);
box.querySelector('.prev').addEventListener('click', e => { e.stopPropagation(); open(idx - 1); });
box.querySelector('.next').addEventListener('click', e => { e.stopPropagation(); open(idx + 1); });
box.addEventListener('click', e => { if (e.target === box) close(); });
document.addEventListener('keydown', e => {
  if (!box.classList.contains('open')) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowRight') open(idx + 1);
  if (e.key === 'ArrowLeft') open(idx - 1);
});

// Touch swipe on mobile
let startX = 0;
box.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
box.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) open(idx + (dx < 0 ? 1 : -1));
});