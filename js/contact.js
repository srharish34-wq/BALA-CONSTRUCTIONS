// ===== Contact / enquiry form =====
const form = document.getElementById('enquiryForm');
const msgBox = document.getElementById('formMsg');
const $ = id => document.getElementById(id);

function setMsg(text, type) {
  msgBox.textContent = text;
  msgBox.className = 'form-msg ' + (type || '');
}

function validate() {
  let ok = true;
  [$('eName'), $('ePhone'), $('eService'), $('eEmail')].forEach(f => f.classList.remove('err'));

  if ($('eName').value.trim().length < 2) { $('eName').classList.add('err'); ok = false; }

  const phone = $('ePhone').value.replace(/[\s-]/g, '');
  if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(phone)) { $('ePhone').classList.add('err'); ok = false; }

  if (!$('eService').value) { $('eService').classList.add('err'); ok = false; }

  const mail = $('eEmail').value.trim();
  if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { $('eEmail').classList.add('err'); ok = false; }

  if (!ok) setMsg('Please check the highlighted fields (valid name, 10-digit mobile number and service are required).', 'bad');
  return ok;
}

function buildText() {
  return [
    'Hello Bala Constructions, I would like to enquire.',
    'Name: ' + $('eName').value.trim(),
    'Phone: ' + $('ePhone').value.trim(),
    'Email: ' + ($('eEmail').value.trim() || '-'),
    'Service: ' + $('eService').value,
    'Location: ' + ($('eLocation').value.trim() || '-'),
    'Area (sq ft): ' + ($('eArea').value || '-'),
    'Message: ' + ($('eMsg').value.trim() || '-')
  ].join('\n');
}

// Send on WhatsApp (submit button / Enter key)
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;
  window.open('https://wa.me/918056053309?text=' + encodeURIComponent(buildText()), '_blank');
  setMsg('Thank you! WhatsApp is opening with your enquiry. Please press Send there.', 'good');
});

// Send by email (opens the visitor's mail app)
$('sendMail').addEventListener('click', () => {
  if (!validate()) return;
  const subject = 'Enquiry: ' + $('eService').value + ' – ' + $('eName').value.trim();
  location.href = 'mailto:balaconstructionkanchi@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(buildText());
  setMsg('Your email app is opening with the enquiry. Please press Send there.', 'good');
});

// Clear error style while typing
form.querySelectorAll('input,select,textarea').forEach(f => f.addEventListener('input', () => f.classList.remove('err')));

// ===== Pre-select service from URL, e.g. contact.html?service=Kerala%20Style%20Roofing =====
const wanted = new URLSearchParams(location.search).get('service');
if (wanted) {
  [...$('eService').options].forEach(o => { if (o.text.toLowerCase() === wanted.toLowerCase()) o.selected = true; });
}

// ===== Highlight the form when arriving from an "Enquiry Now" button =====
if (location.hash === '#enquiry') {
  const f = $('enquiryForm');
  setTimeout(() => { f.animate([{ boxShadow: '0 0 0 0 rgba(201,151,43,.8)' }, { boxShadow: '0 0 0 18px rgba(201,151,43,0)' }], { duration: 1400 }); }, 500);
}