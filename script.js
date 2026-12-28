// Mobile navigation toggle
const toggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.classList.contains('open')) return;
    if (toggle.contains(e.target) || navLinks.contains(e.target)) return;
    navLinks.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}

// Header shadow on scroll
const header = document.getElementById('site-header');
const onScroll = () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 10);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll reveal
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  // Fallback: show everything
  revealItems.forEach((el) => el.classList.add('visible'));
}

// Contact form (Formspree) with graceful fallback
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!status) return;
    status.textContent = 'Sending...';
    status.className = 'form-status';

    const data = new FormData(form);
    const endpoint = form.getAttribute('action') || '';

    // If no real Formspree endpoint is configured, fall back to mailto
    if (endpoint.includes('mayvlgbn')) {
      const name = encodeURIComponent(data.get('name') || '');
      const email = encodeURIComponent(data.get('email') || '');
      const message = encodeURIComponent(data.get('message') || '');
      const subject = encodeURIComponent(`Portfolio inquiry from ${data.get('name') || 'Website visitor'}`);
      const body = encodeURIComponent(
        `Name: ${data.get('name') || ''}\nEmail: ${data.get('email') || ''}\n\n${data.get('message') || ''}`
      );
      window.location.href = `mailto:opetoisaac21@gmail.com?subject=${subject}&body=${body}`;
      status.textContent = 'Opening your email client...';
      form.reset();
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        status.textContent = 'Thank you — your message has been sent.';
        form.reset();
      } else {
        status.textContent = 'Something went wrong. Please email me directly.';
        status.className = 'form-status error';
      }
    } catch (err) {
      status.textContent = 'Could not send. Please email me directly.';
      status.className = 'form-status error';
    }
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
