// Utility: DOM helpers
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// Navbar toggle (mobile)
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  // Close menu when a link is clicked (mobile UX)
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('show');
    navToggle.setAttribute('aria-expanded', 'false');
  }));
}

// Contact form simple handling
const contactForm = $('#contactForm');
const contactNote = $('#contactNote');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm).entries());
    // Simple validation demo
    if (!data.name || !data.email || !data.message) {
      showNote(contactNote, 'Please fill in all fields.', true);
      return;
    }
    // Mock send
    setTimeout(() => {
      contactForm.reset();
      showNote(contactNote, 'Thanks! We\'ll get back to you soon.');
    }, 500);
  });
}

function showNote(el, text, isError = false) {
  if (!el) return;
  el.textContent = text;
  el.style.color = isError ? '#dc2626' : '#16a34a';
}

// Footer year
$('#year').textContent = new Date().getFullYear();

// Sign In Modal
const openSignInBtn = $('#openSignIn');
const signInModal = $('#signInModal');
const closeBackdrop = $('#closeSignIn');
const xClose = $('#xClose');
const signInForm = $('#signInForm');
const signInNote = $('#signInNote');

function openModal() {
  signInModal.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  signInModal.hidden = true;
  document.body.style.overflow = '';
}

openSignInBtn?.addEventListener('click', openModal);
closeBackdrop?.addEventListener('click', closeModal);
xClose?.addEventListener('click', closeModal);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !signInModal.hidden) closeModal();
});

if (signInForm) {
  signInForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(signInForm).entries());
    if (!data.email || !data.password || String(data.password).length < 6) {
      showNote(signInNote, 'Enter a valid email and 6+ char password.', true);
      return;
    }
    setTimeout(() => {
      showNote(signInNote, 'Signed in successfully (demo).');
      setTimeout(() => {
        closeModal();
        signInForm.reset();
        showNote(signInNote, '');
      }, 700);
    }, 600);
  });
}

// Add to Cart demo
$$('.product .btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = 'Added';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.disabled = false;
    }, 1200);
  });
});