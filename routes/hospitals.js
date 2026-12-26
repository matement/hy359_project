// B2: hospital sign-up and profile.
//   POST  /api/hospitals     sign up (anyone). Starts not approved.
//   GET   /api/hospitals/me  the logged-in hospital's profile
//   PATCH /api/hospitals/me  change the profile; username and email are ignored
const express = require('express');
const { getConnection } = require('../db/config');
const { insertHospital } = require('../db/insert');
const { hashPassword, verifyPassword } = require('../db/passwords');
const { requireRole } = require('../middleware/auth');
const { ApiError } = require('../middleware/errors');
const { geocode } = require('../services/geocode');
const rules = require('../public/hospital/js/hospitalRules');

const router = express.Router();

// Columns safe to send to the browser (never password or lockout data).
const PUBLIC_COLUMNS = `hospital_id, username, email, hospital_name, telephone,
  country, city, address, webpage, lat, lon, approved`;

async function findHospital(id) {
  const conn = await getConnection();
  const [rows] = await conn.execute(
    `SELECT ${PUBLIC_COLUMNS} FROM hospitals WHERE hospital_id = ?`, [id]
  );
  if (rows.length === 0) return null;
  const hospital = rows[0];
  hospital.approved = hospital.approved === 1; // MySQL BOOLEAN comes back as 0/1
  return hospital;
}

function checkOrThrow({ values, errors }) {
  const names = Object.keys(errors);
  if (names.length > 0) {
    throw new ApiError(400, 'VALIDATION_ERROR', errors[names[0]], errors);
  }
  return values;
}

// Turns the address into coordinates; 400 if it can't be found.
async function locate(values) {
  const place = await geocode(`${values.address}, ${values.city}, ${values.country}`);
  if (!place) {
    throw new ApiError(400, 'ADDRESS_NOT_FOUND', 'This address could not be found on the map.',
      { address: 'This address could not be found on the map.' });
  }
  return place;
}

// 409 if the username or email is already used by another hospital.
// The comparison is case-insensitive (the column collation is utf8mb4_*_ci).
async function refuseDuplicates(username, email) {
  const conn = await getConnection();
  const [rows] = await conn.execute(
    'SELECT username, email FROM hospitals WHERE username = ? OR email = ?', [username, email]
  );
  const lower = (s) => s.toLowerCase();
  if (rows.some((r) => lower(r.username) === lower(username))) {
    throw new ApiError(409, 'USERNAME_TAKEN', 'This username is already taken.',
      { username: 'This username is already taken.' });
  }
  if (rows.length > 0) {
    throw new ApiError(409, 'EMAIL_TAKEN', 'This email is already registered.',
      { email: 'This email is already registered.' });
  }
}

router.post('/', async (req, res, next) => {
  try {
    const values = checkOrThrow(rules.checkSignup(req.body || {}));
    await refuseDuplicates(values.username, values.email);
    const { lat, lon } = await locate(values);

    let id;
    try {
      id = await insertHospital({
        ...values,
        telephone: values.telephone || null,
        webpage: values.webpage || null,
        lat,
        lon,
        approved: false // only the admin approves (B6)
      });
    } catch (err) {
      // Two sign-ups with the same name at the same moment: the UNIQUE key catches the second.
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ApiError(409, 'DUPLICATE', 'This username or email is already registered.');
      }
      throw err;
    }

    res.status(201).json({ hospital: await findHospital(id) });
  } catch (err) {
    next(err);
  }
});

router.get('/me', requireRole('hospital'), async (req, res, next) => {
  try {
    const hospital = await findHospital(req.user.id);
    if (!hospital) throw new ApiError(404, 'NOT_FOUND', 'This hospital no longer exists.');
    res.json({ hospital });
  } catch (err) {
    next(err);
  }
});

router.patch('/me', requireRole('hospital'), async (req, res, next) => {
  try {
    const body = req.body || {};
    const current = await findHospital(req.user.id);
    if (!current) throw new ApiError(404, 'NOT_FOUND', 'This hospital no longer exists.');

    // Only editable fields are kept: username, email, approved etc. are dropped here.
    const changes = checkOrThrow(rules.checkEdit(body));

    // New coordinates only when the address actually changed.
    const merged = { ...current, ...changes };
    if (['address', 'city', 'country'].some((f) => merged[f] !== current[f])) {
      Object.assign(changes, await locate(merged));
    }
    if ('telephone' in changes) changes.telephone = changes.telephone || null;
    if ('webpage' in changes) changes.webpage = changes.webpage || null;

    // Optional password change: needs the current password.
    if (body.new_password !== undefined && body.new_password !== '') {
      const problem = rules.passwordProblem(String(body.new_password));
      if (problem) throw new ApiError(400, 'VALIDATION_ERROR', problem, { new_password: problem });

      const conn = await getConnection();
      const [[row]] = await conn.execute('SELECT password FROM hospitals WHERE hospital_id = ?', [req.user.id]);
      if (!(await verifyPassword(String(body.current_password || ''), row.password))) {
        throw new ApiError(400, 'WRONG_PASSWORD', 'The current password is wrong.',
          { current_password: 'The current password is wrong.' });
      }
      changes.password = await hashPassword(String(body.new_password));
    }

    const columns = Object.keys(changes);
    if (columns.length > 0) {
      // Column names come from our own list (EDITABLE, lat, lon, password), never from the request.
      const conn = await getConnection();
      await conn.execute(
        `UPDATE hospitals SET ${columns.map((c) => c + ' = ?').join(', ')} WHERE hospital_id = ?`,
        [...columns.map((c) => changes[c]), req.user.id]
      );
    }

    res.json({ hospital: await findHospital(req.user.id) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
