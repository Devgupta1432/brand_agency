const chatbotResponses = {
  'how much does a website cost': 'Our websites start at ₹15,000 for a landing page and ₹35,000+ for a full business website. Final price depends on complexity. <a href="#contact" style="color:var(--accent)">Book a free call</a> for an exact quote!',
  'website pricing': 'Our websites start at ₹15,000 for a landing page and ₹35,000+ for a full business website. Final price depends on complexity. <a href="#contact" style="color:var(--accent)">Book a free call</a> for an exact quote!',
  'how long does a project take': 'Landing page: 5–7 days. Full website: 10–14 days. Brand identity: 7–10 days. Timelines depend on how quickly you provide feedback.',
  'timelines': 'Landing page: 5–7 days. Full website: 10–14 days. Brand identity: 7–10 days. Timelines depend on how quickly you provide feedback.',
  'what services do you offer': 'We offer: 🎨 Brand Identity, 💻 Web Design & Dev, 📱 UI/UX Design, and 📸 Social Media Design. See our <a href="#services" style="color:var(--accent)">Services section</a>!',
  'services': 'We offer: 🎨 Brand Identity, 💻 Web Design & Dev, 📱 UI/UX Design, and 📸 Social Media Design. See our <a href="#services" style="color:var(--accent)">Services section</a>!',
  'do you provide source files': 'Yes! After payment is cleared you get all source files — Figma, logo files (SVG, PNG, PDF), and full website code.',
  'source files': 'Yes! After payment is cleared you get all source files — Figma, logo files (SVG, PNG, PDF), and full website code.',
  'revisions': 'We offer unlimited revisions within the project scope. Major scope changes may be quoted separately.',
  'how many revisions': 'We offer unlimited revisions within the project scope. Major scope changes may be quoted separately.',
  'redesign': "Yes! We love redesign projects. We'll audit your current site and rebuild it with a fresh, conversion-focused design.",
  'branding only': 'Absolutely! We offer standalone branding packages — logo only, full brand identity, or social media design.',
  'contact': "Reach us at hello@pixorastudio.in or <a href='#' class='open-contact' style='color:var(--accent)'>fill out our contact form</a>. We reply within 24 hours!",
  'book a call': "You can <a href='#' class='open-contact' style='color:var(--accent)'>book a free consultation</a> through our contact form. We'll get back within 24 hours!",
  'hello': 'Hey there! 👋 How can I help you today?',
  'hi': 'Hi! 👋 What can I help you with?',
  'pricing': "Quick overview: Landing Page ₹15,000+ · Business Website ₹35,000+ · Brand Identity ₹12,000+ · Social Media custom. <a href='#pricing' style='color:var(--accent)'>See full pricing</a>.",
};

function getBotReply(msg) {
  const lower = msg.toLowerCase().trim();
  for (const key in chatbotResponses) {
    if (lower.includes(key)) return chatbotResponses[key];
  }
  return "Great question! I don't have a specific answer for that, but you can <a href='#contact' style='color:var(--accent)'>reach out directly</a> and we'll get back within 24 hours. 😊";
}

function initChatbot() {
  const widget = document.createElement('div');
  widget.className = 'chat-widget';
  widget.id = 'chat-widget';
  widget.innerHTML = `
    <button class="chat-widget-btn" id="chat-widget-btn" aria-label="Open chat">
      <span class="chat-widget-icon open-icon"><i data-lucide="message-circle" width="22" height="22"></i></span>
      <span class="chat-widget-icon close-icon"><i data-lucide="x" width="20" height="20"></i></span>
      <span class="chat-widget-badge">1</span>
    </button>
    <div class="chat-panel" id="chat-panel">
      <div class="chat-panel-header">
        <div class="chat-panel-avatar"><i data-lucide="bot" width="16" height="16"></i></div>
        <div>
          <div class="chat-panel-name">Pixora Assistant</div>
          <div class="chat-panel-status"><span class="chat-panel-dot"></span>Online · replies instantly</div>
        </div>
        <button class="chat-panel-close" id="chat-panel-close" aria-label="Close"><i data-lucide="x" width="16" height="16"></i></button>
      </div>
      <div class="chatbot-messages" id="chatbot-messages">
        <div class="chat-msg bot"><div class="chat-bubble">Hey! 👋 I'm Pixora's assistant. Ask me anything about our services, pricing, or timelines!</div></div>
      </div>
      <div class="chatbot-suggestions" id="chatbot-suggestions">
        <button class="chat-suggest" data-q="How much does a website cost?">💰 Website pricing</button>
        <button class="chat-suggest" data-q="How long does a project take?">⏱ Timelines</button>
        <button class="chat-suggest" data-q="What services do you offer?">🎨 Services</button>
        <button class="chat-suggest" data-q="Do you provide source files?">📁 Source files</button>
      </div>
      <div class="chatbot-input-row">
        <input type="text" id="chatbot-input" placeholder="Type your question..." autocomplete="off" />
        <button id="chatbot-send" aria-label="Send"><i data-lucide="send" width="15" height="15"></i></button>
      </div>
    </div>
  `;
  document.body.appendChild(widget);
  if (window.lucide) lucide.createIcons();

  const toggleBtn   = widget.querySelector('#chat-widget-btn');
  const closeBtn    = widget.querySelector('#chat-panel-close');
  const input       = widget.querySelector('#chatbot-input');
  const sendBtn     = widget.querySelector('#chatbot-send');
  const messages    = widget.querySelector('#chatbot-messages');
  const suggestions = widget.querySelector('#chatbot-suggestions');

  // ── Toggle ──
  toggleBtn.addEventListener('click', () => {
    const isOpen = widget.classList.toggle('open');
    if (isOpen) setTimeout(() => input.focus(), 280);
  });
  closeBtn.addEventListener('click', () => widget.classList.remove('open'));

  // ── Helpers ──
  function scrollToBottom() {
    requestAnimationFrame(() => { messages.scrollTop = messages.scrollHeight; });
  }

  function appendMsg(html, type) {
    const div = document.createElement('div');
    div.className = 'chat-msg ' + type;
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.innerHTML = html;
    div.appendChild(bubble);
    messages.appendChild(div);
    scrollToBottom();
    return div;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'chat-msg bot chat-typing';
    div.innerHTML = '<div class="chat-bubble"><span></span><span></span><span></span></div>';
    messages.appendChild(div);
    scrollToBottom();
    return div;
  }

  // ── Send ──
  function sendMessage(text) {
    text = text.trim();
    if (!text) return;

    appendMsg(text, 'user');
    input.value = '';
    suggestions.style.display = 'none';

    const typing = showTyping();
    setTimeout(() => {
      typing.remove();
      appendMsg(getBotReply(text), 'bot');
      suggestions.style.display = 'flex';
    }, 700 + Math.random() * 500);
  }

  // ── Events ──
  sendBtn.addEventListener('click', () => sendMessage(input.value));

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage(input.value);
  });

  // Use event delegation on suggestions container so it works even after display:none toggle
  suggestions.addEventListener('click', e => {
    const btn = e.target.closest('.chat-suggest');
    if (btn) sendMessage(btn.dataset.q);
  });
}
