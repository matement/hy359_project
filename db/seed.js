// npm run db:seed
// Empties every table and fills it with the test data from seedData.js.
// Safe to run again: ids start from 1 each time, so everyone gets the same ids.
const { assertLocalHost, getConnection, closeConnection } = require('./config');
const { TABLES } = require('./schema');
const {
  insertDonor, insertHospital, insertAdmin, insertDonorAvailability,
  insertBloodRequest, insertRequestResponse, insertMessage
} = require('./insert');
const data = require('./seedData');

// Straight-line distance between two points, in km (haversine formula).
function straightLineKm(a, b) {
  const rad = (deg) => deg * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 +
            Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// Test values only. The app gets the real driving distance from the distance API;
// here roads are assumed 30% longer than a straight line, at 50 km/h on average.
function estimateDrive(donor, hospital) {
  const km = straightLineKm(donor, hospital) * 1.3;
  return { distance_km: Number(km.toFixed(2)), duration_min: Math.max(1, Math.round(km / 50 * 60)) };
}

async function emptyTables(conn) {
  // TRUNCATE also resets AUTO_INCREMENT; foreign key checks would block it.
  await conn.query('SET FOREIGN_KEY_CHECKS = 0');
  for (const table of TABLES) {
    await conn.query(`TRUNCATE TABLE ${table}`);
  }
  await conn.query('SET FOREIGN_KEY_CHECKS = 1');
}

async function main() {
  assertLocalHost();
  const conn = await getConnection();
  await emptyTables(conn);

  // The data refers to rows by username / key; these maps turn them into ids.
  const donorIds = {}, hospitalIds = {}, requestIds = {};
  const donorsByName = {}, hospitalsByName = {}, requestsByKey = {};

  for (const donor of data.donors) {
    donorIds[donor.username] = await insertDonor({ ...donor, password: data.TEST_PASSWORD });
    donorsByName[donor.username] = donor;
  }

  for (const hospital of data.hospitals) {
    hospitalIds[hospital.username] = await insertHospital({ ...hospital, password: data.TEST_PASSWORD });
    hospitalsByName[hospital.username] = hospital;
  }

  await insertAdmin(data.ADMIN);

  for (const slot of data.availability) {
    await insertDonorAvailability({ ...slot, donor_id: donorIds[slot.donor] });
  }

  for (const request of data.requests) {
    requestIds[request.key] = await insertBloodRequest({ ...request, hospital_id: hospitalIds[request.hospital] });
    requestsByKey[request.key] = request;
  }

  for (const response of data.responses) {
    const hospital = hospitalsByName[requestsByKey[response.request].hospital];
    await insertRequestResponse({
      ...response,
      request_id: requestIds[response.request],
      donor_id: donorIds[response.donor],
      donated_units: response.status === 'COMPLETED' ? 1 : 0, // one donation = one unit
      ...estimateDrive(donorsByName[response.donor], hospital)
    });
  }

  for (const msg of data.messages) {
    const hospitalId = hospitalIds[requestsByKey[msg.request].hospital];
    const donorId = donorIds[msg.donor];
    const fromHospital = msg.from === 'hospital';
    await insertMessage({
      request_id: requestIds[msg.request],
      sender_type: fromHospital ? 'hospital' : 'donor',
      sender_id: fromHospital ? hospitalId : donorId,
      recipient_type: fromHospital ? 'donor' : 'hospital',
      recipient_id: fromHospital ? donorId : hospitalId,
      message: msg.message,
      date_time: msg.date_time
    });
  }

  // covered_units is derived from the data instead of typed by hand,
  // so it always equals the number of COMPLETED responses.
  await conn.query(`
    UPDATE blood_requests br
    SET covered_units = (
      SELECT COUNT(*) FROM request_responses rr
      WHERE rr.request_id = br.request_id AND rr.status = 'COMPLETED'
    )
  `);

  console.log('Seeded HY359_2026:');
  for (const table of [...TABLES].reverse()) {
    const [[row]] = await conn.query(`SELECT COUNT(*) AS n FROM ${table}`);
    console.log(`  ${table.padEnd(20)} ${row.n}`);
  }
}

main()
  .catch((err) => {
    console.error('db:seed failed: ' + err.message);
    if (err.code === 'ER_BAD_DB_ERROR' || err.code === 'ER_NO_SUCH_TABLE') {
      console.error('Run "npm run db:reset" first.');
    }
    process.exitCode = 1;
  })
  .finally(closeConnection);
