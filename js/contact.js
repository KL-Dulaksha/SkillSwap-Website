// Contact page: validate the Send a Message form and open Gmail Compose with filled data
import { openGmailCompose } from './skills-ui.js';

const CONTACT_EMAIL = 'wwwkldulaksha@gmail.com';
const contactForm = document.getElementById('contact-form');

document.querySelectorAll('a[href*="mail.google.com/mail/"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openGmailCompose({ to: CONTACT_EMAIL });
  });
});

function setFieldValid(input, isValid) {
  input.classList.toggle('user-invalid-fallback', !isValid);
  input.classList.toggle('user-valid-fallback', isValid);
  input.setAttribute('aria-invalid', String(!isValid));
}

if (contactForm) {
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const fields = [nameInput, emailInput, subjectInput, messageInput];

  fields.forEach((field) => {
    field?.addEventListener('input', () => {
      if (field.classList.contains('user-invalid-fallback')) {
        setFieldValid(field, field.checkValidity() && field.value.trim().length > 0);
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    fields.forEach((field) => {
      const valid = Boolean(field && field.value.trim() && field.checkValidity());
      setFieldValid(field, valid);
      if (!valid && allValid) {
        field.focus();
        allValid = false;
      }
    });

    if (!allValid) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    openGmailCompose({
      to: CONTACT_EMAIL,
      subject: `[SkillSwap Contact] ${subject}`,
      body: [
        `Name: ${name}`,
        `Reply-to Email: ${email}`,
        '',
        message
      ].join('\n')
    });

    contactForm.reset();
    fields.forEach((field) => {
      field.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      field.setAttribute('aria-invalid', 'false');
    });
  });
}
