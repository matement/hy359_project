'use strict';

const form = document.getElementById('profileForm');
const title = document.getElementById('title');
const statusBox = document.getElementById('status');
const loadMessage = document.getElementById('loadMessage');
const message = document.getElementById('formMessage');
const button = form.querySelector('button');

const SHOWN = ['username', 'email', ...hospitalRules.EDITABLE];

function showHospital(hospital) {
  title.textContent = hospital.hospital_name;
  for (const name of SHOWN) form.elements[name].value = hospital[name] || '';

  statusBox.hidden = false;
  if (hospital.approved) {
    statusBox.textContent = 'Approved: you can post blood requests.';
    statusBox.className = 'status approved';
  } else {
    statusBox.textContent = 'Waiting for approval: an administrator has to approve this hospital ' +
      'before it can post blood requests.';
    statusBox.className = 'status waiting';
  }
}

async function load() {
  const result = await sendJson('GET', '/api/hospitals/me');
  if (!result.ok) {
    // 401/403 once A's real login is in place: send them to the hospital login page.
    showFormMessage(loadMessage, result.data.error.message, 'error');
    return;
  }
  showHospital(result.data.hospital);
  form.hidden = false;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  showFormMessage(message, '', '');

  const data = formToObject(form);
  const { values, errors } = hospitalRules.checkEdit(data);
  const changingPassword = data.new_password !== '';
  if (changingPassword) {
    const problem = hospitalRules.passwordProblem(data.new_password);
    if (problem) errors.new_password = problem;
    if (data.current_password === '') errors.current_password = 'Enter your current password.';
  }
  showFieldErrors(form, errors);
  if (Object.keys(errors).length > 0) {
    showFormMessage(message, 'Please correct the marked fields.', 'error');
    return;
  }

  // username and email are not sent; the server would ignore them anyway.
  if (changingPassword) {
    values.current_password = data.current_password;
    values.new_password = data.new_password;
  }

  button.disabled = true;
  const result = await sendJson('PATCH', '/api/hospitals/me', values);
  button.disabled = false;

  if (!result.ok) {
    showFieldErrors(form, result.data.error.fields || {});
    showFormMessage(message, result.data.error.message, 'error');
    return;
  }

  showHospital(result.data.hospital);
  form.elements.current_password.value = '';
  form.elements.new_password.value = '';
  showFormMessage(message, changingPassword ? 'Changes and new password saved.' : 'Changes saved.', 'success');
});

load();
