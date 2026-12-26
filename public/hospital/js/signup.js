'use strict';

const form = document.getElementById('signupForm');
const message = document.getElementById('formMessage');
const button = form.querySelector('button');

// Same rules as the server (hospitalRules.js), plus the repeat-password check,
// which only the form needs.
function checkForm(data) {
  const { values, errors } = hospitalRules.checkSignup(data);
  if (data.password2 !== data.password) errors.password2 = 'The two passwords are different.';
  return { values, errors };
}

// Check a field when the user leaves it, so mistakes show early.
form.addEventListener('focusout', (event) => {
  const name = event.target.name;
  if (!name) return;
  const { errors } = checkForm(formToObject(form));
  const el = form.querySelector(`.field-error[data-for="${name}"]`);
  if (el) {
    el.textContent = errors[name] || '';
    event.target.setAttribute('aria-invalid', errors[name] ? 'true' : 'false');
  }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  showFormMessage(message, '', '');

  const { values, errors } = checkForm(formToObject(form));
  showFieldErrors(form, errors);
  if (Object.keys(errors).length > 0) {
    showFormMessage(message, 'Please correct the marked fields.', 'error');
    return;
  }

  button.disabled = true;
  const result = await sendJson('POST', '/api/hospitals', values);
  button.disabled = false;

  if (!result.ok) {
    showFieldErrors(form, result.data.error.fields || {});
    showFormMessage(message, result.data.error.message, 'error');
    return;
  }

  const hospital = result.data.hospital;
  form.querySelector('fieldset').disabled = true;
  button.hidden = true;
  showFormMessage(message,
    `${hospital.hospital_name} is registered as "${hospital.username}". ` +
    'It is waiting for approval by the administrator; you can log in and see its status on your profile.',
    'success');
});
