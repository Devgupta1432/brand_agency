function initApp() {

  // ── Page Loader ──
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });
  setTimeout(() => loader.classList.add('hidden'), 2000);

  // ── Scroll Progress Bar ──
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (window.scrollY / total * 100) + '%';
  }, { passive: true });

  // ── Navbar scroll ──
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    highlightNavLink();
  }, { passive: true });

  // ── Active nav link ──
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  function highlightNavLink() {
    const scrollY = window.scrollY + 120;
    navLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (!section) return;
      link.classList.toggle('active', scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight);
    });
  }

  // ── Mobile menu ──
  const hamburger  = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(l => l.addEventListener('click', closeMobileMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 900) closeMobileMenu(); }, { passive: true });

  // ── GSAP Hero Entrance ──
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ delay: 0.7 });
    tl.from('.hero-badge',   { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' })
      .from('.hero-title .line', { opacity: 0, y: 40, stagger: 0.12, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .from('.hero-desc',    { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .from('.hero-actions', { opacity: 0, y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .from('.hero-stats',   { opacity: 0, y: 16, duration: 0.5, ease: 'power3.out' }, '-=0.2')
      .from('.hero-card',    { opacity: 0, x: 40, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.floating-badge', { opacity: 0, scale: 0.8, stagger: 0.15, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.4');

    // Parallax on hero glow
    gsap.to('.hero::after', {
      scrollTrigger: { trigger: '.hero', scrub: true },
      y: 80, ease: 'none'
    });
  }

  // ── Fade-up on scroll (non-hero elements) ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ── Stagger delay for grid children ──
  document.querySelectorAll('.services-grid, .portfolio-grid, .process-steps').forEach(grid => {
    grid.querySelectorAll('.fade-up').forEach((el, i) => {
      el.style.transitionDelay = (i * 0.08) + 's';
    });
  });

  // ── Counter animation ──
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const steps  = 1600 / 16;
    const inc    = target / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = Math.floor(cur) + suffix;
    }, 16);
  }

  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); } });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-target]').forEach(el => counterObs.observe(el));

  // ── FAQ accordion (removed — replaced by chatbot) ──

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.portfolio-card').forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.opacity    = '0';
        card.style.transform  = 'translateY(12px)';
        card.style.display    = show ? '' : 'none';
        if (show) {
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            card.style.opacity    = '1';
            card.style.transform  = 'translateY(0)';
          });
        }
      });
    });
  });

  // ── Contact form (legacy fallback if contact section exists) ──
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      const orig = btn.innerHTML;
      btn.innerHTML = '<i data-lucide="check" width="16" height="16"></i> Message Sent!';
      btn.style.background = '#4ade80';
      btn.disabled = true;
      if (window.lucide) lucide.createIcons();
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
        if (window.lucide) lucide.createIcons();
      }, 3500);
    });
  }

  // ── Magnetic buttons (desktop only) ──
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn-primary').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r   = btn.getBoundingClientRect();
        const dx  = e.clientX - (r.left + r.width  / 2);
        const dy  = e.clientY - (r.top  + r.height / 2);
        btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px) translateY(-2px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
}
