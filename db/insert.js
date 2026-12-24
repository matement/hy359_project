// Insert functions, based on course_db/databaseInsert.js.
// Changes: they use the shared connection from config.js, hash the password
// before storing it, fill the new columns, and return the new row's id.
const { getConnection } = require('./config');
const { hashPassword } = require('./passwords');

// 1. Insert donor
async function insertDonor(donor) {
  const conn = await getConnection();
  const [result] = await conn.execute(`
    INSERT INTO donors (
      username, email, password, firstname, lastname,
      birthdate, gender, blood_group, last_donation_date,
      country, city, address, telephone, lat, lon
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    donor.username,
    donor.email,
    await hashPassword(donor.password),
    donor.firstname,
    donor.lastname,
    donor.birthdate,
    donor.gender,
    donor.blood_group,
    donor.last_donation_date || null,
    donor.country,
    donor.city,
    donor.address,
    donor.telephone || null,
    donor.lat,
    donor.lon
  ]);
  return result.insertId;
}

// 2. Insert hospital
async function insertHospital(hospital) {
  const conn = await getConnection();
  const [result] = await conn.execute(`
    INSERT INTO hospitals (
      username, email, password, hospital_name, telephone,
      country, city, address, webpage, lat, lon, approved
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    hospital.username,
    hospital.email,
    await hashPassword(hospital.password),
    hospital.hospital_name,
    hospital.telephone || null,
    hospital.country,
    hospital.city,
    hospital.address,
    hospital.webpage || null,
    hospital.lat,
    hospital.lon,
    hospital.approved === true // anything else means "not approved yet"
  ]);
  return result.insertId;
}

// 3. Insert admin (NEW)
async function insertAdmin(admin) {
  const conn = await getConnection();
  const [result] = await conn.execute(
    'INSERT INTO admins (username, password) VALUES (?, ?)',
    [admin.username, await hashPassword(admin.password)]
  );
  return result.insertId;
}

// 4. Insert donor availability
async function insertDonorAvailability(availability) {
  const conn = await getConnection();
  const [result] = await conn.execute(`
    INSERT INTO donor_availability (donor_id, start_datetime, end_datetime, status)
    VALUES (?, ?, ?, ?)
  `, [
    availability.donor_id,
    availability.start_datetime,
    availability.end_datetime,
    availability.status || 'available'
  ]);
  return result.insertId;
}

// 5. Insert blood request
async function insertBloodRequest(request) {
  const conn = await getConnection();
  const [result] = await conn.execute(`
    INSERT INTO blood_requests (
      hospital_id, blood_group, required_units, covered_units,
      urgency, search_radius_km, request_datetime, needed_from, needed_until,
      description, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    request.hospital_id,
    request.blood_group,
    request.required_units,
    request.covered_units || 0,
    request.urgency,
    request.search_radius_km || 0,
    request.request_datetime,
    request.needed_from,
    request.needed_until,
    request.description || null,
    request.status || 'active'
  ]);
  return result.insertId;
}

// 6. Insert request response
async function insertRequestResponse(response) {
  const conn = await getConnection();
  const [result] = await conn.execute(`
    INSERT INTO request_responses (
      request_id, donor_id, response_datetime, status,
      donated_units, completion_datetime, distance_km, duration_min, read_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    response.request_id,
    response.donor_id,
    response.response_datetime || null,
    response.status,
    response.donated_units || 0,
    response.completion_datetime || null,
    response.distance_km ?? null,
    response.duration_min ?? null,
    response.read_at || null
  ]);
  return result.insertId;
}

// 7. Insert message
async function insertMessage(message) {
  const conn = await getConnection();
  const [result] = await conn.execute(`
    INSERT INTO messages (
      request_id, sender_type, sender_id, recipient_type,
      recipient_id, message, date_time
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `, [
    message.request_id,
    message.sender_type,
    message.sender_id,
    message.recipient_type,
    message.recipient_id,
    message.message,
    message.date_time
  ]);
  return result.insertId;
}

module.exports = {
  insertDonor,
  insertHospital,
  insertAdmin,
  insertDonorAvailability,
  insertBloodRequest,
  insertRequestResponse,
  insertMessage
};
