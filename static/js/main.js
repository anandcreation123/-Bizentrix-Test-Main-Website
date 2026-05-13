/* ============================================
   BIZENTRIX TECHNOLOGIES — Main JS
   Replaces React/framer-motion interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── INITIAL LOADER ──────────────────────────────────
  const loader = document.getElementById('initial-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hide');
      setTimeout(() => { loader.remove(); }, 900);
    }, 2000);
  }

  // ── BACKGROUND VIDEO ─────────────────────────────────
  const bgVideo = document.getElementById('bg-video');
  if (bgVideo) {
    bgVideo.addEventListener('canplay', () => bgVideo.classList.add('loaded'));
    // Fallback: show after 1s regardless
    setTimeout(() => bgVideo.classList.add('loaded'), 1000);
  }

  // ── MOUSE TRACKER ────────────────────────────────────
  const cursor = document.getElementById('mouse-cursor');
  const glow   = document.getElementById('mouse-glow');
  if (cursor && glow) {
    let mx = 0, my = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx - 16}px, ${my - 16}px)`;
      glow.style.transform   = `translate(${mx - 128}px, ${my - 128}px)`;
    });
    document.addEventListener('mouseover', (e) => {
      const t = e.target;
      if (t.tagName === 'A' || t.tagName === 'BUTTON' || t.closest('a') || t.closest('button')) {
        cursor.style.transform = `translate(${mx - 16}px, ${my - 16}px) scale(1.5)`;
        cursor.style.backgroundColor = 'rgba(62,147,182,0.2)';
      } else {
        cursor.style.backgroundColor = 'transparent';
        cursor.style.transform = `translate(${mx - 16}px, ${my - 16}px) scale(1)`;
      }
    });
  }

  // ── HEADER SCROLL ────────────────────────────────────
  const navPill = document.querySelector('.nav-pill');
  if (navPill) {
    const onScroll = () => {
      navPill.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── MOBILE MENU ───────────────────────────────────────
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu   = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose= document.getElementById('menu-icon-close');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuIconOpen && (menuIconOpen.style.display  = open ? 'none' : 'block');
      menuIconClose && (menuIconClose.style.display = open ? 'block' : 'none');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuIconOpen && (menuIconOpen.style.display = 'block');
        menuIconClose && (menuIconClose.style.display = 'none');
      });
    });
  }

  // ── ACTIVE NAV LINKS ─────────────────────────────────
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-link, .mobile-nav-link, .portfolio-link').forEach(link => {
    const href = link.getAttribute('href').replace(/\/$/, '') || '/';
    if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
      link.classList.add('active');
    }
  });

  // ── SCROLL-TRIGGERED ANIMATIONS ─────────────────────
  const animatedEls = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in-scale');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '-80px 0px', threshold: 0.05 });
    animatedEls.forEach(el => io.observe(el));
  } else {
    animatedEls.forEach(el => el.classList.add('visible'));
  }

  // ── CONTACT FORM ─────────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    initContactForm();
  }

});


// ── CONTACT FORM LOGIC ────────────────────────────────
function initContactForm() {
  const EMAILJS_SERVICE_ID  = 'service_299gq1o';
  const EMAILJS_TEMPLATE_ID = 'template_878sxmh';
  const EMAILJS_PUBLIC_KEY  = '3TDJiaqou1H78prVT';

  // Load EmailJS
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
  script.onload = () => {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  };
  document.head.appendChild(script);

  const form         = document.getElementById('contact-form');
  const formWrapper  = document.getElementById('form-wrapper');
  const successState = document.getElementById('success-state');
  const errorBanner  = document.getElementById('error-banner');
  const errorClose   = document.getElementById('error-close');
  const submitBtn    = document.getElementById('submit-btn');
  const submitLabel  = document.getElementById('submit-label');

  const PHONE_RE = /^[+]?[\d\s\-().]{7,20}$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const fields = ['fullName','email','contact','subject','message'];

  function validate() {
    let valid = true;
    fields.forEach(name => setError(name, ''));

    const fullName = form.fullName.value.trim();
    if (!fullName)                   { setError('fullName','Full name is required.'); valid=false; }
    else if (fullName.length < 2)    { setError('fullName','Must be at least 2 characters.'); valid=false; }

    const email = form.email.value.trim();
    if (!email)                      { setError('email','Email address is required.'); valid=false; }
    else if (!EMAIL_RE.test(email))  { setError('email','Enter a valid email address.'); valid=false; }

    const contact = form.contact.value.trim();
    if (!contact)                    { setError('contact','Contact number is required.'); valid=false; }
    else if (!PHONE_RE.test(contact)){ setError('contact','Enter a valid phone number.'); valid=false; }

    const subject = form.subject.value.trim();
    if (!subject)                    { setError('subject','Subject is required.'); valid=false; }
    else if (subject.length < 3)     { setError('subject','Subject must be at least 3 characters.'); valid=false; }

    return valid;
  }

  function setError(name, msg) {
    const el  = document.getElementById(`error-${name}`);
    const inp = form[name];
    if (!el || !inp) return;
    el.textContent = msg;
    el.style.display = msg ? 'flex' : 'none';
    inp.classList.toggle('error', !!msg);
  }

  // Live validation on blur
  fields.forEach(name => {
    const inp = form[name];
    if (inp) {
      inp.addEventListener('blur', () => validate());
      inp.addEventListener('input', () => {
        if (inp.classList.contains('error')) validate();
      });
    }
  });

  // Error banner close
  if (errorClose) {
    errorClose.addEventListener('click', () => {
      errorBanner.style.display = 'none';
    });
  }

  // Reset button (success state)
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      successState.style.display = 'none';
      formWrapper.style.display = 'block';
      form.reset();
    });
  }

  // Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    submitBtn.disabled = true;
    submitLabel.innerHTML = '<span class="spinner"></span>Sending...';
    if (errorBanner) errorBanner.style.display = 'none';

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      formWrapper.style.display = 'none';
      successState.style.display = 'flex';
    } catch (err) {
      console.error('EmailJS error:', err);
      if (errorBanner) errorBanner.style.display = 'flex';
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = 'Send Message';
    }
  });
}
