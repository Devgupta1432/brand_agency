function initContactModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'contact-backdrop';
  backdrop.id = 'contact-backdrop';
  backdrop.innerHTML = `
    <div class="contact-drawer" id="contact-drawer">
      <div class="contact-drawer-header">
        <div>
          <div class="contact-drawer-title">Let's Work Together</div>
          <div class="contact-drawer-sub">We'll get back to you within 24 hours</div>
        </div>
        <button class="contact-drawer-close" id="contact-drawer-close" aria-label="Close">
          <i data-lucide="x" width="16" height="16"></i>
        </button>
      </div>
      <div class="contact-drawer-body">
        <!-- Info strip -->
        <div class="contact-drawer-info">
          <div class="contact-drawer-info-item"><i data-lucide="mail" width="13" height="13"></i> hello@pixorastudio.in</div>
          <div class="contact-drawer-info-item"><i data-lucide="message-circle" width="13" height="13"></i> WhatsApp available</div>
          <div class="contact-drawer-info-item"><i data-lucide="map-pin" width="13" height="13"></i> India · Worldwide</div>
          <div class="contact-drawer-info-item"><i data-lucide="clock" width="13" height="13"></i> Mon–Sat, reply in 24 hrs</div>
        </div>

        <!-- Form view -->
        <div id="contact-form-view">
          <div class="form-title">Start Your Project</div>
          <form id="contact-form">
            <div class="form-grid">
              <div class="form-group">
                <label for="c-name">Your Name</label>
                <input type="text" id="c-name" name="name" placeholder="Rahul Sharma" required />
              </div>
              <div class="form-group">
                <label for="c-business">Business Name</label>
                <input type="text" id="c-business" name="business" placeholder="Your Company" />
              </div>
              <div class="form-group">
                <label for="c-email">Email Address</label>
                <input type="email" id="c-email" name="email" placeholder="you@example.com" required />
              </div>
              <div class="form-group">
                <label for="c-phone">Phone (Optional)</label>
                <input type="tel" id="c-phone" name="phone" placeholder="+91 98765 43210" />
              </div>
              <div class="form-group full">
                <label for="c-service">Service Interested In</label>
                <select id="c-service" name="service">
                  <option value="" disabled selected>Select a service</option>
                  <option>Branding / Logo Design</option>
                  <option>Website Design & Development</option>
                  <option>UI/UX Design</option>
                  <option>Social Media Design</option>
                  <option>Full Brand Package</option>
                  <option>Other</option>
                </select>
              </div>
              <div class="form-group full">
                <label for="c-budget">Budget Range</label>
                <select id="c-budget" name="budget">
                  <option value="" disabled selected>Select your budget</option>
                  <option>Under ₹15,000</option>
                  <option>₹15,000 – ₹35,000</option>
                  <option>₹35,000 – ₹75,000</option>
                  <option>₹75,000+</option>
                  <option>Let's discuss</option>
                </select>
              </div>
              <div class="form-group full">
                <label for="c-details">Project Details</label>
                <textarea id="c-details" name="details" placeholder="Tell us about your project, goals, and timeline..."></textarea>
              </div>
            </div>
            <button type="submit" class="btn btn-primary form-submit">
              <i data-lucide="send" width="16" height="16"></i>
              Send Message
            </button>
            <p class="form-note" id="form-note">🔒 Your information is safe. We never share your data.</p>
          </form>
        </div>

        <!-- Success view (hidden by default) -->
        <div id="contact-success-view" style="display:none;">
          <div class="contact-success">
            <div class="contact-success-icon">
              <i data-lucide="check-circle" width="48" height="48"></i>
            </div>
            <h3 class="contact-success-title">Message Sent!</h3>
            <p class="contact-success-msg">Thanks <strong id="success-name"></strong>, we've received your enquiry and will get back to you at <strong id="success-email"></strong> within 24 hours.</p>
            <div class="contact-success-details" id="success-details"></div>
            <button class="btn btn-outline contact-success-close">Close</button>
          </div>
        </div>

      </div>
    </div>
  `;
  document.body.appendChild(backdrop);
  if (window.lucide) lucide.createIcons();

  function openDrawer() {
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.lucide) lucide.createIcons();
  }

  function closeDrawer() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    // reset back to form view after close animation
    setTimeout(() => {
      document.getElementById('contact-form-view').style.display = '';
      document.getElementById('contact-success-view').style.display = 'none';
      backdrop.querySelector('#contact-form').reset();
      const note = document.getElementById('form-note');
      note.textContent = '🔒 Your information is safe. We never share your data.';
      note.style.color = '';
    }, 400);
  }

  backdrop.querySelector('#contact-drawer-close').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeDrawer(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  backdrop.querySelector('.contact-success-close').addEventListener('click', closeDrawer);

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.open-contact');
    if (!trigger) return;
    e.preventDefault();
    openDrawer();
  });

  // Form submit
  const form = backdrop.querySelector('#contact-form');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = form.querySelector('.form-submit');
    const note = document.getElementById('form-note');
    const orig = btn.innerHTML;

    const data = {
      name:     form.querySelector('#c-name').value.trim(),
      email:    form.querySelector('#c-email').value.trim(),
      phone:    form.querySelector('#c-phone').value.trim(),
      business: form.querySelector('#c-business').value.trim(),
      service:  form.querySelector('#c-service').value,
      budget:   form.querySelector('#c-budget').value,
      details:  form.querySelector('#c-details').value.trim(),
    };

    btn.innerHTML = '<i data-lucide="loader" width="16" height="16"></i> Sending...';
    btn.disabled  = true;
    note.style.color = '';
    note.textContent = '🔒 Your information is safe. We never share your data.';
    if (window.lucide) lucide.createIcons();

    try {
      const result = await sendEnquiry(data);
      console.log('EmailJS success:', result);

      // Show success screen
      document.getElementById('contact-form-view').style.display = 'none';
      const successView = document.getElementById('contact-success-view');
      successView.style.display = '';
      document.getElementById('success-name').textContent  = data.name;
      document.getElementById('success-email').textContent = data.email;

      // Summary of what they submitted
      const rows = [
        data.service && `<div class="success-row"><span>Service</span><strong>${data.service}</strong></div>`,
        data.budget  && `<div class="success-row"><span>Budget</span><strong>${data.budget}</strong></div>`,
        data.business && `<div class="success-row"><span>Business</span><strong>${data.business}</strong></div>`,
      ].filter(Boolean).join('');
      document.getElementById('success-details').innerHTML = rows;

      if (window.lucide) lucide.createIcons();

      // Reset button state for when drawer reopens
      btn.innerHTML = orig;
      btn.disabled  = false;

    } catch (err) {
      console.error('EmailJS error:', err);
      btn.innerHTML = orig;
      btn.disabled  = false;
      note.style.color = '#f87171';
      note.textContent = '❌ Failed to send. Please email us at hello@pixorastudio.in';
      if (window.lucide) lucide.createIcons();
      setTimeout(() => {
        note.style.color = '';
        note.textContent = '🔒 Your information is safe. We never share your data.';
      }, 6000);
    }
  });
}
