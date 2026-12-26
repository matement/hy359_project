// Validation rules for a hospital's sign-up and profile.
// One file for both sides: the browser loads it with <script>, the server with require(),
// so the form and the API can never disagree. The server check is the one that counts.
(function (exports) {
  'use strict';

  const USERNAME = /^[A-Za-z0-9_]{3,30}$/;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE = /^\+?[0-9 ]{10,20}$/;

  // Fields the hospital fills in. max = column size in db/schema.js.
  const FIELDS = {
    hospital_name: { label: 'Hospital name', required: true, max: 150 },
    username: { label: 'Username', required: true, max: 30 },
    email: { label: 'Email', required: true, max: 100 },
    password: { label: 'Password', required: true, max: 64 },
    telephone: { label: 'Phone', required: false, max: 30 },
    country: { label: 'Country', required: true, max: 50 },
    city: { label: 'City', required: true, max: 50 },
    address: { label: 'Address', required: true, max: 150 },
    webpage: { label: 'Website', required: false, max: 255 }
  };

  // Fields a hospital may change later. Username and email are fixed (agreed in the split).
  const EDITABLE = ['hospital_name', 'telephone', 'country', 'city', 'address', 'webpage'];

  // Returns "" if the password is strong enough, otherwise what is missing.
  function passwordProblem(pw) {
    if (pw.length < 8) return 'Password must be at least 8 characters.';
    if (!/[a-z]/.test(pw)) return 'Password needs a lowercase letter.';
    if (!/[A-Z]/.test(pw)) return 'Password needs an uppercase letter.';
    if (!/[0-9]/.test(pw)) return 'Password needs a digit.';
    if (!/[^A-Za-z0-9]/.test(pw)) return 'Password needs a symbol, e.g. @ or !.';
    return '';
  }

  function isWebUrl(text) {
    try {
      const url = new URL(text);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (e) {
      return false;
    }
  }

  // Checks one field. value is already trimmed (passwords are not trimmed).
  function fieldProblem(name, value) {
    const field = FIELDS[name];
    if (value === '') return field.required ? field.label + ' is required.' : '';
    if (value.length > field.max) return field.label + ' can be at most ' + field.max + ' characters.';

    switch (name) {
      case 'username':
        return USERNAME.test(value) ? '' : 'Username: 3–30 letters, digits or _.';
      case 'email':
        return EMAIL.test(value) ? '' : 'Email is not valid.';
      case 'password':
        return passwordProblem(value);
      case 'telephone':
        return PHONE.test(value) ? '' : 'Phone: 10–20 digits, may start with +.';
      case 'webpage':
        return isWebUrl(value) ? '' : 'Website must start with http:// or https://.';
      default:
        return '';
    }
  }

  // Cleans the given fields: strings only, trimmed (except passwords).
  // Fields not in `names`, or not sent at all, are left out.
  function clean(data, names) {
    const out = {};
    for (const name of names) {
      if (data[name] === undefined || data[name] === null) continue;
      const value = String(data[name]);
      out[name] = name === 'password' ? value : value.trim();
    }
    return out;
  }

  // Sign-up: every field is checked; missing ones count as empty.
  // Returns { values, errors } where errors maps field name -> message.
  function checkSignup(data) {
    const values = clean(data, Object.keys(FIELDS));
    const errors = {};
    for (const name of Object.keys(FIELDS)) {
      if (values[name] === undefined) values[name] = '';
      const problem = fieldProblem(name, values[name]);
      if (problem) errors[name] = problem;
    }
    return { values, errors };
  }

  // Profile edit: only editable fields that were sent are checked and kept.
  function checkEdit(data) {
    const values = clean(data, EDITABLE);
    const errors = {};
    for (const name of Object.keys(values)) {
      const problem = fieldProblem(name, values[name]);
      if (problem) errors[name] = problem;
    }
    return { values, errors };
  }

  exports.FIELDS = FIELDS;
  exports.EDITABLE = EDITABLE;
  exports.fieldProblem = fieldProblem;
  exports.passwordProblem = passwordProblem;
  exports.checkSignup = checkSignup;
  exports.checkEdit = checkEdit;
})(typeof module !== 'undefined' ? module.exports : (window.hospitalRules = {}));
