document.addEventListener('DOMContentLoaded', () => {
  initHamburgerMenu();
  initAccordion();
  initFormValidation();
});

function initHamburgerMenu() {
  const hamburger = document.querySelector('.header__hamburger');
  const nav = document.getElementById('main-nav');

  if (!hamburger || !nav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.header') && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

function initAccordion() {
  const accordion = document.getElementById('accordion');
  if (!accordion) return;

  const items = accordion.querySelectorAll('.accordion__item');

  accordion.addEventListener('click', e => {
    const trigger = e.target.closest('.accordion__trigger');
    if (!trigger) return;

    const clickedItem = trigger.closest('.accordion__item');
    const isCurrentlyOpen = clickedItem.classList.contains('accordion__item--open');

    items.forEach(item => {
      item.classList.remove('accordion__item--open');
      item.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
    });

    if (!isCurrentlyOpen) {
      clickedItem.classList.add('accordion__item--open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
}

function initFormValidation() {
  const form = document.getElementById('act-now-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let isValid = true;

    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(field => {
      const group = field.closest('.form__group');
      if (group && getComputedStyle(group).display === 'none') return;

      clearFieldError(field);

      const value = field.value.trim();

      if (!value) {
        showFieldError(field, 'This field is required.');
        isValid = false;
      } else if (field.type === 'email' && !isValidEmail(value)) {
        showFieldError(field, 'Please enter a valid email address.');
        isValid = false;
      }
    });

    if (isValid) {
      showSuccessBanner(form);
      form.reset();
    }
  });

  form.querySelectorAll('.form__input').forEach(input => {
    input.addEventListener('input', () => clearFieldError(input));
  });
}

function showFieldError(field, message) {
  field.classList.add('form__input--error');
  const errorEl = field.parentElement.querySelector('.form__error');
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(field) {
  field.classList.remove('form__input--error');
  const errorEl = field.parentElement.querySelector('.form__error');
  if (errorEl) errorEl.textContent = '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showSuccessBanner(form) {
  const existing = form.querySelector('.form__success');
  if (existing) existing.remove();

  const banner = document.createElement('p');
  banner.className = 'form__success';
  banner.setAttribute('role', 'status');
  banner.textContent = 'Thank you! Your details have been submitted.';

  Object.assign(banner.style, {
    marginTop: '12px',
    padding: '10px 14px',
    background: '#e6f7ee',
    border: '1px solid #00A651',
    color: '#006b33',
    fontSize: '0.875rem',
    borderRadius: '2px',
  });

  form.appendChild(banner);

  setTimeout(() => banner.remove(), 5000);
}
