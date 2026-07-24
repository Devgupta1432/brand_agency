function initProjectModal() {
  // Create modal DOM and inject into body
  const backdrop = document.createElement('div');
  backdrop.className = 'project-modal-backdrop';
  backdrop.id = 'project-modal-backdrop';
  backdrop.innerHTML = `
    <div class="project-modal" id="project-modal">
      <button class="modal-close" id="modal-close" aria-label="Close">
        <i data-lucide="x" width="16" height="16"></i>
      </button>
      <div class="modal-hero" id="modal-hero"></div>
      <div class="modal-body">
        <div class="modal-meta">
          <span class="modal-industry" id="modal-industry"></span>
          <span class="modal-year" id="modal-year"></span>
        </div>
        <h2 class="modal-title" id="modal-title"></h2>
        <div class="modal-result" id="modal-result"></div>
        <div class="modal-divider"></div>
        <p class="modal-desc" id="modal-desc"></p>
        <div class="modal-services-label">Services Provided</div>
        <div class="modal-services" id="modal-services"></div>
        <div class="modal-gallery-label" id="modal-gallery-label" style="display:none">Project Images</div>
        <div class="modal-gallery" id="modal-gallery"></div>
        <div class="modal-cta">
          <a href="#contact" class="btn btn-primary" id="modal-cta-btn">
            <i data-lucide="arrow-right" width="15" height="15"></i>
            Start a Similar Project
          </a>
          <button class="btn btn-outline" id="modal-cta-close">Close</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);
  if (window.lucide) lucide.createIcons();

  const closeBtn     = backdrop.querySelector('#modal-close');
  const ctaClose     = backdrop.querySelector('#modal-cta-close');
  const ctaBtn       = backdrop.querySelector('#modal-cta-btn');

  // ── Open / Close ──
  function openModal(card) {
    const title    = card.dataset.title    || '';
    const industry = card.dataset.industry || '';
    const tag      = card.dataset.tag      || '';
    const result   = card.dataset.result   || '';
    const desc     = card.dataset.desc     || '';
    const services = card.dataset.services || '';
    const year     = card.dataset.year     || '';
    const images   = card.dataset.images   ? card.dataset.images.split(',').map(s => s.trim()) : [];

    // Hero image
    const hero = backdrop.querySelector('#modal-hero');
    hero.innerHTML = '';
    if (images.length > 0) {
      const img = document.createElement('img');
      img.src = images[0];
      img.alt = title;
      img.onerror = () => { hero.innerHTML = heroPlaceholder(); };
      hero.appendChild(img);
    } else {
      hero.innerHTML = heroPlaceholder();
    }

    backdrop.querySelector('#modal-industry').textContent = industry;
    backdrop.querySelector('#modal-year').textContent     = year;
    backdrop.querySelector('#modal-title').textContent    = title;
    backdrop.querySelector('#modal-result').textContent   = result;
    backdrop.querySelector('#modal-desc').textContent     = desc;

    // Services tags
    const servicesEl = backdrop.querySelector('#modal-services');
    servicesEl.innerHTML = services.split(',').map(s =>
      `<span class="modal-service-tag">${s.trim()}</span>`
    ).join('');

    // Gallery (images after the first)
    const gallery      = backdrop.querySelector('#modal-gallery');
    const galleryLabel = backdrop.querySelector('#modal-gallery-label');
    gallery.innerHTML  = '';
    const galleryImgs  = images.slice(1);
    if (galleryImgs.length > 0) {
      galleryLabel.style.display = 'block';
      galleryImgs.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = title;
        img.className = 'modal-gallery-img';
        gallery.appendChild(img);
      });
    } else {
      galleryLabel.style.display = 'none';
    }

    // CTA link closes modal too
    ctaBtn.onclick = () => closeModal();

    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.lucide) lucide.createIcons();
  }

  function closeModal() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function heroPlaceholder() {
    return `<div class="modal-hero-placeholder">
      <i data-lucide="image" width="32" height="32"></i>
      Add project images via data-images attribute
    </div>`;
  }

  // ── Event listeners ──
  closeBtn.addEventListener('click', closeModal);
  ctaClose.addEventListener('click', closeModal);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Attach to all overlay buttons via delegation
  document.addEventListener('click', e => {
    const btn = e.target.closest('.overlay-btn');
    if (!btn) return;
    const card = btn.closest('.portfolio-card');
    if (card) openModal(card);
  });
}
