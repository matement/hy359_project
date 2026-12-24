// npm run db:check
// Checks the seeded database: every rule query must return no bad rows.
// The delete test runs inside a transaction and is rolled back, so the data stays as seeded.
const { DB_NAME, getConnection, closeConnection } = require('./config');
const { verifyPassword } = require('./passwords');
const { CAN_RECEIVE_FROM, BLOOD_GROUPS } = require('./bloodTypes');
const data = require('./seedData');

let failures = 0;

function report(name, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  -> ' + detail : ''}`);
  if (!ok) failures++;
}

async function expectNoRows(conn, name, sql, params = []) {
  const [rows] = await conn.query(sql, params);
  report(name, rows.length === 0, rows.length ? JSON.stringify(rows) : '0 bad rows');
}

async function expectSet(conn, name, sql, expected) {
  const [rows] = await conn.query(sql);
  const found = rows.map((r) => Object.values(r)[0]).sort();
  const ok = JSON.stringify(found) === JSON.stringify([...expected].sort());
  report(name, ok, found.join(', '));
}

async function count(conn, sql, params = []) {
  const [[row]] = await conn.query(sql, params);
  return Number(Object.values(row)[0]);
}

// Same SQL the admin's "delete donor" endpoint must run (B6).
const DELETE_DONOR_MESSAGES = `
  DELETE FROM messages
  WHERE (sender_type = 'donor' AND sender_id = ?) OR (recipient_type = 'donor' AND recipient_id = ?)`;

const COVERED_RULE = `
  SELECT br.request_id, br.covered_units, COUNT(rr.response_id) AS completed
  FROM blood_requests br
  LEFT JOIN request_responses rr ON rr.request_id = br.request_id AND rr.status = 'COMPLETED'
  GROUP BY br.request_id, br.covered_units
  HAVING br.covered_units <> COUNT(rr.response_id)`;

async function main() {
  const conn = await getConnection();

  console.log('\n--- Row counts');
  for (const table of ['donors', 'hospitals', 'admins', 'donor_availability',
                       'blood_requests', 'request_responses', 'messages']) {
    console.log(`  ${table.padEnd(20)} ${await count(conn, `SELECT COUNT(*) FROM ${table}`)}`);
  }

  console.log('\n--- Coverage of values');
  await expectSet(conn, 'All 8 blood groups among donors',
    'SELECT DISTINCT blood_group FROM donors', BLOOD_GROUPS);
  await expectSet(conn, 'All 3 request statuses',
    'SELECT DISTINCT status FROM blood_requests', ['active', 'completed', 'cancelled']);
  await expectSet(conn, 'All 6 response statuses',
    'SELECT DISTINCT status FROM request_responses',
    ['NOTIFIED', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'NO_SHOW', 'CANCELLED']);
  const unapproved = await count(conn, 'SELECT COUNT(*) FROM hospitals WHERE approved = FALSE');
  report('At least 2 hospitals not approved', unapproved >= 2, `${unapproved}`);

  console.log('\n--- Consistency rules (each query lists the bad rows)');
  await expectNoRows(conn, 'covered_units = number of COMPLETED responses', COVERED_RULE);

  await expectNoRows(conn, 'A completed request is fully covered', `
    SELECT request_id, required_units, covered_units FROM blood_requests
    WHERE status = 'completed' AND covered_units <> required_units`);

  await expectNoRows(conn, 'last_donation_date is not older than the latest COMPLETED response', `
    SELECT d.username, d.last_donation_date, x.latest
    FROM donors d
    JOIN (SELECT donor_id, MAX(completion_datetime) AS latest
          FROM request_responses WHERE status = 'COMPLETED' GROUP BY donor_id) x
      ON x.donor_id = d.donor_id
    WHERE d.last_donation_date IS NULL OR d.last_donation_date < DATE(x.latest)`);

  // A temporary table of the allowed (request group, donor group) pairs.
  await conn.query('CREATE TEMPORARY TABLE compatible (recipient_group VARCHAR(5), donor_group VARCHAR(5))');
  for (const [recipient, givers] of Object.entries(CAN_RECEIVE_FROM)) {
    for (const giver of givers) {
      await conn.execute('INSERT INTO compatible VALUES (?, ?)', [recipient, giver]);
    }
  }
  await expectNoRows(conn, 'Every notified donor is blood-compatible with the request', `
    SELECT rr.response_id, d.username, d.blood_group AS donor_group, br.blood_group AS request_group
    FROM request_responses rr
    JOIN donors d ON d.donor_id = rr.donor_id
    JOIN blood_requests br ON br.request_id = rr.request_id
    WHERE NOT EXISTS (SELECT 1 FROM compatible c
                      WHERE c.recipient_group = br.blood_group AND c.donor_group = d.blood_group)`);

  await expectNoRows(conn, 'Messages are only between the hospital and a donor who accepted', `
    SELECT m.message_id
    FROM messages m
    JOIN blood_requests br ON br.request_id = m.request_id
    WHERE NOT (   (m.sender_type = 'hospital' AND m.sender_id = br.hospital_id AND m.recipient_type = 'donor')
               OR (m.sender_type = 'donor' AND m.recipient_type = 'hospital' AND m.recipient_id = br.hospital_id))
       OR NOT EXISTS (
            SELECT 1 FROM request_responses rr
            WHERE rr.request_id = m.request_id
              AND rr.donor_id = IF(m.sender_type = 'donor', m.sender_id, m.recipient_id)
              AND rr.status IN ('ACCEPTED', 'COMPLETED', 'NO_SHOW'))`);

  await expectNoRows(conn, 'Unapproved hospitals have no requests', `
    SELECT br.request_id, h.username FROM blood_requests br
    JOIN hospitals h ON h.hospital_id = br.hospital_id
    WHERE h.approved = FALSE`);

  console.log('\n--- Passwords');
  const [accounts] = await conn.query(`
    SELECT 'donor' AS type, username, password FROM donors
    UNION ALL SELECT 'hospital', username, password FROM hospitals
    UNION ALL SELECT 'admin', username, password FROM admins`);
  const plainTexts = [data.TEST_PASSWORD, data.ADMIN.password];
  const badFormat = accounts.filter((a) => !/^[0-9a-f]{32}:[0-9a-f]{128}$/.test(a.password)
                                         || plainTexts.includes(a.password));
  report('Every stored password is a salt:hash, none is plain text', badFormat.length === 0,
    `${accounts.length} accounts, ${badFormat.length} bad`);
  const salts = new Set(accounts.map((a) => a.password.split(':')[0]));
  report('Every password has its own salt', salts.size === accounts.length, `${salts.size} different salts`);

  const [[admin]] = await conn.query("SELECT password FROM admins WHERE username = 'admin'");
  report('Admin password admiN12@* verifies', await verifyPassword('admiN12@*', admin.password));
  report('Wrong admin password (admin12@*) fails', !(await verifyPassword('admin12@*', admin.password)));
  const [[donor]] = await conn.query("SELECT password FROM donors WHERE username = 'nikos_a'");
  report('Donor test password verifies', await verifyPassword(data.TEST_PASSWORD, donor.password));

  console.log('\n--- Greek text');
  const greekDonor = data.donors.find((d) => d.username === 'dimitris_i');
  const [[gd]] = await conn.query("SELECT firstname, lastname, address FROM donors WHERE username = 'dimitris_i'");
  report('Greek donor name reads back', gd.firstname === greekDonor.firstname && gd.lastname === greekDonor.lastname,
    `${gd.firstname} ${gd.lastname}, ${gd.address}`);
  const greekMessage = data.messages.find((m) => m.request === 'R7' && m.from === 'hospital').message;
  const found = await count(conn, 'SELECT COUNT(*) FROM messages WHERE message = ?', [greekMessage]);
  const [[gm]] = await conn.query("SELECT message FROM messages WHERE message LIKE 'Καλησπέρα Δημήτρη%'");
  report('Greek message reads back', found === 1 && gm.message === greekMessage, gm.message);
  await expectNoRows(conn, 'Every text column is utf8mb4', `
    SELECT table_name, column_name, character_set_name FROM information_schema.columns
    WHERE table_schema = ? AND character_set_name IS NOT NULL AND character_set_name <> 'utf8mb4'`, [DB_NAME]);

  console.log('\n--- Deleting users (inside a transaction, rolled back at the end)');
  await conn.beginTransaction();
  try {
    // Donor nikos_a has a COMPLETED response, a message and an availability row.
    const donorId = await count(conn, "SELECT donor_id FROM donors WHERE username = 'nikos_a'");
    const responsesBefore = await count(conn, 'SELECT COUNT(*) FROM request_responses WHERE donor_id = ?', [donorId]);
    const nullBefore = await count(conn, 'SELECT COUNT(*) FROM request_responses WHERE donor_id IS NULL');
    const msgsBefore = await count(conn,
      "SELECT COUNT(*) FROM messages WHERE (sender_type='donor' AND sender_id=?) OR (recipient_type='donor' AND recipient_id=?)",
      [donorId, donorId]);
    console.log(`  donor nikos_a (id ${donorId}): ${responsesBefore} response(s), ${msgsBefore} message(s) before delete`);

    await conn.execute(DELETE_DONOR_MESSAGES, [donorId, donorId]);
    await conn.execute('DELETE FROM donors WHERE donor_id = ?', [donorId]);

    report('Donor delete: no error, donor gone',
      (await count(conn, 'SELECT COUNT(*) FROM donors WHERE donor_id = ?', [donorId])) === 0);
    report('Donor delete: availability removed (CASCADE)',
      (await count(conn, 'SELECT COUNT(*) FROM donor_availability WHERE donor_id = ?', [donorId])) === 0);
    report('Donor delete: responses kept with donor_id NULL (SET NULL)',
      (await count(conn, 'SELECT COUNT(*) FROM request_responses WHERE donor_id IS NULL')) === nullBefore + responsesBefore);
    report('Donor delete: messages removed',
      (await count(conn,
        "SELECT COUNT(*) FROM messages WHERE (sender_type='donor' AND sender_id=?) OR (recipient_type='donor' AND recipient_id=?)",
        [donorId, donorId])) === 0);
    await expectNoRows(conn, 'Donor delete: covered_units still matches', COVERED_RULE);

    // Hospital heraklion_city has requests, responses and messages.
    const hospitalId = await count(conn, "SELECT hospital_id FROM hospitals WHERE username = 'heraklion_city'");
    const reqs = await count(conn, 'SELECT COUNT(*) FROM blood_requests WHERE hospital_id = ?', [hospitalId]);
    console.log(`  hospital heraklion_city (id ${hospitalId}): ${reqs} request(s) before delete`);
    await conn.execute('DELETE FROM hospitals WHERE hospital_id = ?', [hospitalId]);
    report('Hospital delete: no error, requests removed (CASCADE)',
      (await count(conn, 'SELECT COUNT(*) FROM blood_requests WHERE hospital_id = ?', [hospitalId])) === 0);
    report('Hospital delete: no responses or messages left for missing requests',
      (await count(conn, `SELECT (SELECT COUNT(*) FROM request_responses WHERE request_id NOT IN (SELECT request_id FROM blood_requests))
                             + (SELECT COUNT(*) FROM messages WHERE request_id NOT IN (SELECT request_id FROM blood_requests))`)) === 0);
    report('Hospital delete: no messages left to or from the hospital',
      (await count(conn,
        "SELECT COUNT(*) FROM messages WHERE (sender_type='hospital' AND sender_id=?) OR (recipient_type='hospital' AND recipient_id=?)",
        [hospitalId, hospitalId])) === 0);
  } finally {
    await conn.rollback();
  }
  report('Rollback restored the donor and the hospital',
    (await count(conn, "SELECT COUNT(*) FROM donors WHERE username = 'nikos_a'")) === 1 &&
    (await count(conn, "SELECT COUNT(*) FROM hospitals WHERE username = 'heraklion_city'")) === 1);

  console.log(failures === 0 ? '\nAll checks passed.' : `\n${failures} check(s) failed.`);
  process.exitCode = failures === 0 ? 0 : 1;
}

main()
  .catch((err) => {
    console.error('db:check failed: ' + err.message);
    process.exitCode = 1;
  })
  .finally(closeConnection);
