/* =========================================================
   Newton Adhikari — Portfolio script.js
   Plain JavaScript, no libraries.

   1) Mobile navigation (hamburger menu)
   2) Active nav link while scrolling
   3) Reveal elements on scroll
   4) Contact form validation (demo only — no backend)
   5) Back-to-top button
   6) Auto year in footer
========================================================= */

/* ---------- 1. MOBILE NAVIGATION ---------- */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Open / close the menu when the hamburger is clicked
navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close the menu after a link is clicked (mobile)
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- 2. ACTIVE NAV LINK ON SCROLL ---------- */
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  // Find the section currently in view (small offset for the sticky header)
  let currentId = 'home';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
  });
}

window.addEventListener('scroll', highlightNav);
highlightNav(); // run once on page load

/* ---------- 3. REVEAL ELEMENTS ON SCROLL ---------- */
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate each element only once
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Very old browser: just show everything
  revealElements.forEach((el) => el.classList.add('visible'));
}

/* ---------- 4. CONTACT FORM VALIDATION (DEMO ONLY) ---------- */
const form = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');

// Helper: show or clear the error message under a field
function setError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle('invalid', message !== '');
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); // no backend: never really submit anywhere

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  let isValid = true;

  // Name: at least 2 characters
  if (nameInput.value.trim().length < 2) {
    setError(nameInput, document.getElementById('name-error'),
      'Please enter your name (at least 2 characters).');
    isValid = false;
  } else {
    setError(nameInput, document.getElementById('name-error'), '');
  }

  // Email: simple pattern check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    setError(emailInput, document.getElementById('email-error'),
      'Please enter a valid email address.');
    isValid = false;
  } else {
    setError(emailInput, document.getElementById('email-error'), '');
  }

  // Message: at least 10 characters
  if (messageInput.value.trim().length < 10) {
    setError(messageInput, document.getElementById('message-error'),
      'Please write a message (at least 10 characters).');
    isValid = false;
  } else {
    setError(messageInput, document.getElementById('message-error'), '');
  }

  // IMPORTANT: this form has no backend, so we never claim the message was sent.
  if (isValid) {
    formNote.hidden = false;
    form.reset();
  } else {
    formNote.hidden = true;
  }
});

/* ---------- 5. BACK-TO-TOP BUTTON ---------- */
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 400);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- 6. CURRENT YEAR IN FOOTER ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
