const EMAILJS_SERVICE_ID  = 'service_ubtgs6c';
const EMAILJS_ENQUIRY_TPL = 'template_x57lkwl';

async function sendEnquiry(data) {
  if (typeof emailjs === 'undefined') throw new Error('EmailJS not loaded');
  return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_ENQUIRY_TPL, {
    from_name:  data.name,
    from_email: data.email,
    phone:      data.phone    || 'Not provided',
    business:   data.business || 'Not provided',
    service:    data.service  || 'Not specified',
    budget:     data.budget   || 'Not specified',
    message:    data.details  || 'No details provided',
  });
}
