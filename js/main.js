// ============================================
// CTD Africa — Main JavaScript
// ============================================

// ---- NAV SCROLL ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ---- MOBILE MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
function closeMenu() {
  mobileMenu.classList.remove('open');
}

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.service-card, .package-card, .sub-card, .stat, .contact-form-wrap, .contact-copy'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

document.addEventListener('animationend', () => {}, false);
const style = document.createElement('style');
style.textContent = `.revealed { opacity: 1 !important; transform: none !important; }`;
document.head.appendChild(style);

// ---- CONTACT FORM ----
async function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const status = document.getElementById('formStatus');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  const data = {
    fname: document.getElementById('fname').value,
    lname: document.getElementById('lname').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    service: document.getElementById('service').value,
    message: document.getElementById('message').value,
  };

  // Use Formspree for serverless form handling
  try {
    const response = await fetch('https://formspree.io/f/xjkveplv', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: `${data.fname} ${data.lname}`,
        email: data.email,
        phone: data.phone,
        service: data.service,
        message: data.message,
        _replyto: data.email,
        _subject: `New Enquiry from ${data.fname} ${data.lname} — CTD Africa`,
      }),
    });

    if (response.ok) {
      status.textContent = '✓ Message sent! We\'ll get back to you within 24 hours.';
      status.className = 'form-status success';
      document.getElementById('contactForm').reset();
    } else {
      throw new Error('Form submission failed');
    }
  } catch (err) {
    // Fallback: open mailto
    const subject = encodeURIComponent(`Enquiry from ${data.fname} ${data.lname}`);
    const body = encodeURIComponent(
      `Name: ${data.fname} ${data.lname}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\n\nMessage:\n${data.message}`
    );
    window.location.href = `mailto:info@ctd-africa.com?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email client…';
    status.className = 'form-status success';
  }

  btn.textContent = 'Send Message →';
  btn.disabled = false;
}

// ---- EMAIL SUBSCRIBE ----
async function subscribeEmail(e) {
  e.preventDefault();
  const email = document.getElementById('subEmail').value;
  const status = document.getElementById('subscribeStatus');

  try {
    const response = await fetch('https://formspree.io/f/xjkveplv', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email,
        _subject: 'New Newsletter Subscriber — CTD Africa',
        message: 'Newsletter subscription request',
      }),
    });
    if (response.ok) {
      status.textContent = '✓ You\'re subscribed! Welcome to the CTD Africa community.';
      document.getElementById('subscribeForm').reset();
    } else {
      throw new Error();
    }
  } catch {
    status.textContent = '✓ Thanks! We\'ll add you to our list.';
    document.getElementById('subscribeForm').reset();
  }
}

// ---- PAYFAST MODAL ----
let currentPlan = null;
const PLANS = {
  consultancy: { amount: '350.00', label: 'Consultancy Session', display: 'R350' },
  gold:         { amount: '499.00', label: 'GOLD Brand Management', display: 'R499/mo' },
  social:       { amount: '1500.00', label: 'Social Media Boost', display: 'R1,500/mo' },
  platinum:     { amount: '5500.00', label: 'PLATINUM Brand Management', display: 'R5,500/mo' },
};

function payfast(plan) {
  currentPlan = PLANS[plan];
  document.getElementById('modalPlan').textContent = currentPlan.label;
  document.getElementById('payfastAmount').textContent = currentPlan.display;
  document.getElementById('pf_amount').value = currentPlan.amount;
  document.getElementById('pf_item').value = currentPlan.label;
  document.getElementById('payfastModal').classList.add('open');
  document.getElementById('modalBg').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('payfastModal').classList.remove('open');
  document.getElementById('modalBg').classList.remove('open');
  document.body.style.overflow = '';
}

function prefillPayfast() {
  const first = document.getElementById('pfFirstInput').value;
  const last = document.getElementById('pfLastInput').value;
  const email = document.getElementById('pfEmailInput').value;
  document.getElementById('pf_first').value = first;
  document.getElementById('pf_last').value = last;
  document.getElementById('pf_email').value = email;
}

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ---- SMOOTH NAV LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
