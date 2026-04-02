document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('partnerForm');
  if (!form) return;

  const successBox = document.getElementById('formSuccess');

  const validators = {
    fullName: (value) => value.trim().length >= 2 || 'Please enter your full name.',
    company: (value) => value.trim().length >= 2 || 'Please enter your company name.',
    role: (value) => value.trim().length >= 2 || 'Please enter your role.',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Please enter a valid work email.',
    website: (value) => /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/.test(value) || 'Please enter a valid company website.',
    monthlyVolume: (value) => value.trim() !== '' || 'Please choose an estimated monthly volume.',
    preferredOffering: (value) => value.trim() !== '' || 'Please choose a preferred offering.',
    message: (value) => value.trim().length >= 20 || 'Please add a short message (20+ characters).'
  };

  function setError(name, message) {
    const errorElement = document.querySelector(`[data-error-for="${name}"]`);
    const input = form.elements[name];
    if (errorElement) errorElement.textContent = message || '';
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  function validateField(name) {
    const input = form.elements[name];
    if (!input || !validators[name]) return true;
    const result = validators[name](input.value);
    if (result === true) {
      setError(name, '');
      return true;
    }
    setError(name, result);
    return false;
  }

  Object.keys(validators).forEach((fieldName) => {
    const field = form.elements[fieldName];
    if (!field) return;
    field.addEventListener('blur', () => validateField(fieldName));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(fieldName);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let allValid = true;
    Object.keys(validators).forEach((fieldName) => {
      const valid = validateField(fieldName);
      if (!valid) allValid = false;
    });

    if (!allValid) return;

    successBox?.classList.add('is-visible');
    form.reset();
  });
});
