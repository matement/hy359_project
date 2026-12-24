const mysql = require('mysql2/promise');

let connection;

async function getConnection() {
  if (!connection) {
    connection = await mysql.createConnection({
      host: "localhost",
      port: 3306,
      user: "root",
      password: "",
      database: "HY359_2026"
    });
    console.log('MySQL connection established.');
  }
  return connection;
}

// 1. Insert donor
async function insertDonor(donor) {
  try {
    const conn = await getConnection();

    const insertQuery = `
      INSERT INTO donors (
        username, email, password, firstname, lastname,
        birthdate, gender, blood_group, last_donation_date,
        country, city, address, telephone, lat, lon
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await conn.execute(insertQuery, [
      donor.username,
      donor.email,
      donor.password,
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

    return 'Donor inserted successfully.';
  } catch (err) {
    console.log(err.message);
    throw new Error('DB error: ' + err.message);
  }
}

// 2. Insert hospital
async function insertHospital(hospital) {
  try {
    const conn = await getConnection();

    const insertQuery = `
      INSERT INTO hospitals (
        username, email, password, hospital_name, telephone,
        country, city, address, webpage, lat, lon, approved
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await conn.execute(insertQuery, [
      hospital.username,
      hospital.email,
      hospital.password,
      hospital.hospital_name,
      hospital.telephone || null,
      hospital.country,
      hospital.city,
      hospital.address,
      hospital.webpage || null,
      hospital.lat,
      hospital.lon,
      hospital.approved !== undefined ? hospital.approved : false
    ]);

    return 'Hospital inserted successfully.';
  } catch (err) {
    console.log(err.message);
    throw new Error('DB error: ' + err.message);
  }
}

// 3. Insert donor availability
async function insertDonorAvailability(availability) {
  try {
    const conn = await getConnection();

    const insertQuery = `
      INSERT INTO donor_availability (
        donor_id, start_datetime, end_datetime, status
      ) VALUES (?, ?, ?, ?)
    `;

    await conn.execute(insertQuery, [
      availability.donor_id,
      availability.start_datetime,
      availability.end_datetime,
      availability.status || 'available'
    ]);

    return 'Donor availability inserted successfully.';
  } catch (err) {
    console.log(err.message);
    throw new Error('DB error: ' + err.message);
  }
}

// 4. Insert blood request
async function insertBloodRequest(request) {
  try {
    const conn = await getConnection();

    const insertQuery = `
      INSERT INTO blood_requests (
        hospital_id, blood_group, required_units, covered_units,
        urgency, search_radius_km, request_datetime, needed_until,
        description, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await conn.execute(insertQuery, [
      request.hospital_id,
      request.blood_group,
      request.required_units,
      request.covered_units || 0,
      request.urgency,
      request.search_radius_km || 0,
      request.request_datetime,
      request.needed_until || null,
      request.description || null,
      request.status || 'active'
    ]);

    return 'Blood request inserted successfully.';
  } catch (err) {
    console.log(err.message);
    throw new Error('DB error: ' + err.message);
  }
}

// 5. Insert request response
async function insertRequestResponse(response) {
  try {
    const conn = await getConnection();

    const insertQuery = `
      INSERT INTO request_responses (
        request_id, donor_id, response_datetime, status,
        donated_units, completion_datetime
      ) VALUES (?, ?, ?, ?, ?, ?)
    `;

    await conn.execute(insertQuery, [
      response.request_id,
      response.donor_id,
      response.response_datetime || null,
      response.status,
      response.donated_units || 0,
      response.completion_datetime || null
    ]);

    return 'Request response inserted successfully.';
  } catch (err) {
    console.log(err.message);
    throw new Error('DB error: ' + err.message);
  }
}

// 6. Insert message
async function insertMessage(message) {
  try {
    const conn = await getConnection();

    const insertQuery = `
      INSERT INTO messages (
        request_id, sender_type, sender_id, recipient_type,
        recipient_id, message, date_time
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    await conn.execute(insertQuery, [
      message.request_id,
      message.sender_type,
      message.sender_id,
      message.recipient_type,
      message.recipient_id,
      message.message,
      message.date_time
    ]);

    return 'Message inserted successfully.';
  } catch (err) {
    console.log(err.message);
    throw new Error('DB error: ' + err.message);
  }
}

module.exports = {
  insertDonor,
  insertHospital,
  insertDonorAvailability,
  insertBloodRequest,
  insertRequestResponse,
  insertMessage
};