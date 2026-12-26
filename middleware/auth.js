// FAKE requireRole(role), as agreed in the work split. A replaces it in A2
// with the real session check.
//
// Contract both of us code against: after requireRole(role) passes,
// req.user = { role, id }, where id is donor_id, hospital_id or admin_id.
// Not logged in -> 401 NOT_LOGGED_IN; wrong role -> 403 FORBIDDEN.
//
// The fake "logs in" a fixed test user per role. To act as another one,
// set FAKE_DONOR_ID / FAKE_HOSPITAL_ID / FAKE_ADMIN_ID before starting the server
// (e.g. FAKE_HOSPITAL_ID=7 is patras_hill, which is not approved).

const FAKE_IDS = {
  donor: Number(process.env.FAKE_DONOR_ID) || 1,
  hospital: Number(process.env.FAKE_HOSPITAL_ID) || 1,
  admin: Number(process.env.FAKE_ADMIN_ID) || 1
};

function requireRole(role) {
  return function (req, res, next) {
    req.user = { role, id: FAKE_IDS[role] };
    next();
  };
}

module.exports = { requireRole };
