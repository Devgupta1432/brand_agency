const sections = [
  'sections/navbar.html',
  'sections/hero.html',
  'sections/services.html',
  'sections/process.html',
  'sections/portfolio.html',
  'sections/faq.html',
  'sections/who.html',
  'sections/pricing.html',
  'sections/footer.html',
];

async function loadSections() {
  const app = document.getElementById('app');
  for (const src of sections) {
    try {
      const res = await fetch(src);
      const html = await res.text();
      app.insertAdjacentHTML('beforeend', html);
    } catch (e) {
      console.warn(`Could not load ${src}`, e);
    }
  }
  if (window.lucide) lucide.createIcons();
  if (typeof initApp === 'function') initApp();
  if (typeof initProjectModal === 'function') initProjectModal();
  if (typeof initChatbot === 'function') initChatbot();
  if (typeof initContactModal === 'function') initContactModal();
  if (typeof initWhatsApp === 'function') initWhatsApp();
}

loadSections();
