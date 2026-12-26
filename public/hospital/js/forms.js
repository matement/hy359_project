'use strict';

// Sends JSON and reads JSON back. Never throws for HTTP errors:
// returns { ok, status, data }; data.error = { code, message, fields? } on failure.
async function sendJson(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }
  let response;
  try {
    response = await fetch(url, options);
  } catch (e) {
    return { ok: false, status: 0, data: { error: { code: 'NETWORK', message: 'Could not reach the server.' } } };
  }
  let data = {};
  try {
    data = await response.json();
  } catch (e) {
    data = { error: { code: 'BAD_RESPONSE', message: 'The server sent an unexpected answer.' } };
  }
  return { ok: response.ok, status: response.status, data };
}

// The form's fields as a plain object (FormData -> JSON, as in the 9.1 slides).
function formToObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

// Shows a message under each input, in the <small class="field-error" data-for="name">.
function showFieldErrors(form, errors) {
  form.querySelectorAll('.field-error').forEach((el) => {
    const message = errors[el.dataset.for] || '';
    el.textContent = message;
    const input = form.elements[el.dataset.for];
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  });
}

// One message for the whole form; kind is "error" or "success".
function showFormMessage(box, text, kind) {
  box.textContent = text;
  box.className = 'form-message ' + (text ? kind : '');
}
