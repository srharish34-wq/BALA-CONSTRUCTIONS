// ===== Mission / Vision tabs (shown as tabs on tablet & mobile) =====
const mvBtns = document.querySelectorAll('.mv-btn');
const mvCards = document.querySelectorAll('.mv-card');
mvBtns.forEach(btn => btn.addEventListener('click', () => {
  mvBtns.forEach(b => b.classList.toggle('on', b === btn));
  mvCards.forEach(c => c.classList.toggle('on', c.id === btn.dataset.t));
}));

// ===== Journey timeline: gold line fills as you scroll =====
const tl = document.getElementById('timeline');
const fill = document.getElementById('tlFill');
function updateTimeline() {
  if (!tl || !fill) return;
  const r = tl.getBoundingClientRect();
  const progress = (window.innerHeight * 0.6 - r.top) / r.height;
  fill.style.height = Math.min(1, Math.max(0, progress)) * 100 + '%';
}
window.addEventListener('scroll', updateTimeline, { passive: true });
window.addEventListener('resize', updateTimeline);
updateTimeline();

// ===== Only one "What sets us apart" item open at a time =====
document.querySelectorAll('.acc details').forEach(d => d.addEventListener('toggle', () => {
  if (d.open) document.querySelectorAll('.acc details').forEach(o => { if (o !== d) o.open = false; });
}));