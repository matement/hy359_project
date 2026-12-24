const mysql = require('mysql2/promise');

let connection;

async function getConnection() {
  if (!connection) {
    connection = await mysql.createConnection({
      host: "localhost",
      port: 3306,
      user: "root",
      password: ""
    });
    console.log('MySQL connection established.');
  }
  return connection;
}

async function initDatabase() {
  try {
    const conn = await getConnection();

    await conn.query(`CREATE DATABASE IF NOT EXISTS HY359_2026`);
    await conn.query(`USE HY359_2026`);

    // 1. donors table
    const createDonorsTableQuery = `
      CREATE TABLE IF NOT EXISTS donors (
        donor_id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(30) NOT NULL UNIQUE,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        firstname VARCHAR(30) NOT NULL,
        lastname VARCHAR(30) NOT NULL,
        birthdate DATE NOT NULL,
        gender VARCHAR(10) NOT NULL,
        blood_group VARCHAR(5) NOT NULL,
        last_donation_date DATE NULL,
        country VARCHAR(50) NOT NULL,
        city VARCHAR(50) NOT NULL,
        address VARCHAR(150) NOT NULL,
        telephone VARCHAR(30),
        lat DOUBLE NOT NULL,
        lon DOUBLE NOT NULL
      )
    `;

    // 2. hospitals table
    const createHospitalsTableQuery = `
      CREATE TABLE IF NOT EXISTS hospitals (
        hospital_id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(30) NOT NULL UNIQUE,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        hospital_name VARCHAR(150) NOT NULL,
        telephone VARCHAR(30),
        country VARCHAR(50) NOT NULL,
        city VARCHAR(50) NOT NULL,
        address VARCHAR(150) NOT NULL,
        webpage VARCHAR(255),
        lat DOUBLE NOT NULL,
        lon DOUBLE NOT NULL,
        approved BOOLEAN DEFAULT FALSE
      )
    `;

    // 3. donor_availability table
    const createDonorAvailabilityTableQuery = `
      CREATE TABLE IF NOT EXISTS donor_availability (
        availability_id INT AUTO_INCREMENT PRIMARY KEY,
        donor_id INT NOT NULL,
        start_datetime DATETIME NOT NULL,
        end_datetime DATETIME NOT NULL,
        status VARCHAR(20) DEFAULT 'available',
        FOREIGN KEY (donor_id) REFERENCES donors(donor_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `;

    // 4. blood_requests table
    const createBloodRequestsTableQuery = `
      CREATE TABLE IF NOT EXISTS blood_requests (
        request_id INT AUTO_INCREMENT PRIMARY KEY,
        hospital_id INT NOT NULL,
        blood_group VARCHAR(5) NOT NULL,
        required_units INT NOT NULL,
        covered_units INT DEFAULT 0,
        urgency VARCHAR(20) NOT NULL,
        search_radius_km INT DEFAULT 0,
        request_datetime DATETIME NOT NULL,
        needed_until DATETIME NULL,
        description VARCHAR(500),
        status VARCHAR(20) DEFAULT 'active',
        FOREIGN KEY (hospital_id) REFERENCES hospitals(hospital_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `;

    // 5. request_responses table
    const createRequestResponsesTableQuery = `
      CREATE TABLE IF NOT EXISTS request_responses (
        response_id INT AUTO_INCREMENT PRIMARY KEY,
        request_id INT NOT NULL,
        donor_id INT NOT NULL,
        response_datetime DATETIME NULL,
        status VARCHAR(20) NOT NULL,
        donated_units INT DEFAULT 0,
        completion_datetime DATETIME NULL,
        FOREIGN KEY (request_id) REFERENCES blood_requests(request_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE,
        FOREIGN KEY (donor_id) REFERENCES donors(donor_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `;

    // 6. messages table
    const createMessagesTableQuery = `
      CREATE TABLE IF NOT EXISTS messages (
        message_id INT AUTO_INCREMENT PRIMARY KEY,
        request_id INT NOT NULL,
        sender_type VARCHAR(10) NOT NULL,
        sender_id INT NOT NULL,
        recipient_type VARCHAR(10) NOT NULL,
        recipient_id INT NOT NULL,
        message VARCHAR(400) NOT NULL,
        date_time DATETIME NOT NULL,
        FOREIGN KEY (request_id) REFERENCES blood_requests(request_id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `;

    // Run the CREATE queries (in the correct order because of the foreign keys)
    await conn.query(createDonorsTableQuery);
    await conn.query(createHospitalsTableQuery);
    await conn.query(createDonorAvailabilityTableQuery);
    await conn.query(createBloodRequestsTableQuery);
    await conn.query(createRequestResponsesTableQuery);
    await conn.query(createMessagesTableQuery);

    return `Database HY359_2026 initialized successfully (if it does not exist).`;
  } catch (err) {
    throw new Error('DB error: ' + err.message);
  }
}

async function dropDatabase() {
  try {
    const conn = await getConnection();
    await conn.query(`DROP DATABASE IF EXISTS HY359_2026`);
    return `Database HY359_2026 dropped successfully.`;
  } catch (err) {
    throw new Error('DB error: ' + err.message);
  }
}

module.exports = { initDatabase, dropDatabase };