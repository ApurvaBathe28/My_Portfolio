/* ============================================================
   APURVA BATHE — Portfolio JavaScript
   Features: Loader, Custom Cursor, Navbar, Typed Text,
             Scroll Reveal, Skill Bars, Tilt, Theme Toggle,
             Contact Form Validation, Back-to-Top
   ============================================================ */

// ── DOM Ready ──
document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. LOADER ── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('done');
      // Trigger hero reveal animations after load
      document.querySelectorAll('.hero .reveal-up, .hero .reveal-left, .hero .reveal-right')
        .forEach(el => el.classList.add('visible'));
    }, 1500);
  });

  /* ── 2. CUSTOM CURSOR ── */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  // Only activate on non-touch devices
  if (window.matchMedia('(hover: hover)').matches) {
    let followerX = 0, followerY = 0;
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    // Smooth follower with RAF
    (function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top  = followerY + 'px';
      requestAnimationFrame(animateFollower);
    })();

    // Hover states on interactive elements
    document.querySelectorAll('a, button, [data-tilt]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        follower.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        follower.classList.remove('hovered');
      });
    });
  }

  /* ── 3. NAVBAR SCROLL + ACTIVE SECTION ── */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Sticky style
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active section highlight
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });

    // Back-to-top visibility
    backToTop.classList.toggle('show', window.scrollY > 400);
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── 4. HAMBURGER MENU ── */
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    // Prevent body scroll when menu open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu on link click
  navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── 5. THEME TOGGLE ── */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon   = document.getElementById('themeIcon');
  const htmlEl      = document.documentElement;

  // Load saved preference
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    themeIcon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
  }

  /* ── 6. TYPED TITLE EFFECT ── */
  const titles = [
    'Full Stack Developer',
    'MERN Stack Developer',
    'Java Developer',
    'UI/UX Enthusiast',
    'Creative Problem Solver'
  ];
  const typedEl = document.getElementById('typedTitle');
  let titleIndex = 0, charIndex = 0, isDeleting = false;

  function typeLoop() {
    const current = titles[titleIndex];
    if (isDeleting) {
      typedEl.textContent = current.slice(0, --charIndex);
    } else {
      typedEl.textContent = current.slice(0, ++charIndex);
    }

    let delay = isDeleting ? 50 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      delay = 400;
    }

    setTimeout(typeLoop, delay);
  }
  // Start after loader
  setTimeout(typeLoop, 1700);

  /* ── 7. SCROLL REVEAL (IntersectionObserver) ── */
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  );
  // Exclude hero (handled by loader)
  const heroEls = new Set(
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-left, .hero .reveal-right')
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !heroEls.has(entry.target)) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => {
    if (!heroEls.has(el)) revealObserver.observe(el);
  });

  /* ── 8. SKILL BARS ── */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        // Small delay before animating
        setTimeout(() => {
          fill.style.width = width + '%';
          fill.classList.add('animated');
        }, 200);
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(fill => skillObserver.observe(fill));

  /* ── 9. CARD TILT EFFECT ── */
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -6;
      const tiltY  = dx *  6;
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── 10. CONTACT FORM VALIDATION ── */
  const form        = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  // Live input validation helpers
  function validateField(id, errorId, validator, message) {
    const input = document.getElementById(id);
    const error = document.getElementById(errorId);
    input.addEventListener('input', () => {
      if (!validator(input.value.trim())) {
        error.textContent = message;
        input.classList.add('error');
      } else {
        error.textContent = '';
        input.classList.remove('error');
      }
    });
  }

  validateField('fname',    'nameError',    v => v.length >= 2,                 'Please enter your full name.');
  validateField('femail',   'emailError',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.');
  validateField('fsubject', 'subjectError', v => v.length >= 3,                 'Subject must be at least 3 characters.');
  validateField('fmessage', 'messageError', v => v.length >= 10,                'Message must be at least 10 characters.');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('fname').value.trim();
    const email   = document.getElementById('femail').value.trim();
    const subject = document.getElementById('fsubject').value.trim();
    const message = document.getElementById('fmessage').value.trim();

    let valid = true;

    // Validate each field
    const checks = [
      { val: name,    id: 'fname',    errId: 'nameError',    test: v => v.length >= 2,  msg: 'Please enter your full name.' },
      { val: email,   id: 'femail',   errId: 'emailError',   test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email.' },
      { val: subject, id: 'fsubject', errId: 'subjectError', test: v => v.length >= 3,  msg: 'Subject is too short.' },
      { val: message, id: 'fmessage', errId: 'messageError', test: v => v.length >= 10, msg: 'Message is too short.' },
    ];

    checks.forEach(({ val, id, errId, test, msg }) => {
      const input = document.getElementById(id);
      const err   = document.getElementById(errId);
      if (!test(val)) {
        err.textContent = msg;
        input.classList.add('error');
        valid = false;
      }
    });

    if (!valid) return;

    // Simulate sending
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="ri-loader-4-line" style="animation:spin 1s linear infinite"></i> Sending...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Message <i class="ri-send-plane-fill"></i>';
      formSuccess.classList.add('show');
      form.reset();
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1800);
  });

  // Spin keyframe injection for loader icon
  const style = document.createElement('style');
  style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(style);

  /* ── 11. BACK TO TOP ── */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── 12. SMOOTH ANCHOR SCROLLING ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 20;
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
