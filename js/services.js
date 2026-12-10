// ===== Highlight a service block when opened from a card/anchor =====
function flashTarget() {
  const id = location.hash.slice(1);
  const el = id && document.getElementById(id);
  if (!el || !el.classList.contains('svc')) return;
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}
window.addEventListener('hashchange', flashTarget);
window.addEventListener('load', flashTarget);
document.querySelectorAll('#overview .card').forEach(c => c.addEventListener('click', () => setTimeout(flashTarget, 50)));

// ===== Only one FAQ open at a time =====
document.querySelectorAll('.sfaq details').forEach(d => d.addEventListener('toggle', () => {
  if (d.open) document.querySelectorAll('.sfaq details').forEach(o => { if (o !== d) o.open = false; });
}));

// ===== Service enquiry form -> WhatsApp =====
const sf = document.getElementById('serviceForm');
if (sf) sf.addEventListener('submit', e => {
  e.preventDefault();
  const text = `Hello Bala Constructions,\nService: ${sService.value}\nName: ${sName.value}\nPhone: ${sPhone.value}\nDetails: ${sMsg.value || '-'}\nPlease contact me.`;
  window.open('https://wa.me/918056053309?text=' + encodeURIComponent(text), '_blank');
});