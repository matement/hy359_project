// The HealthBridge tables. Based on course_db/database.js.
// Lines marked NEW or CHANGED differ from the course version;
// docs/schema-changes.md lists every change with its reason.

// 1. donors
const createDonorsTable = `
  CREATE TABLE donors (
    donor_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,          -- CHANGED: holds a scrypt "salt:hash", never plain text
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
    lon DOUBLE NOT NULL,
    failed_logins INT NOT NULL DEFAULT 0,    -- NEW: failed logins in a row
    locked_until DATETIME NULL               -- NEW: login refused until this time
  )
`;

// 2. hospitals
const createHospitalsTable = `
  CREATE TABLE hospitals (
    hospital_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,          -- CHANGED: holds a scrypt "salt:hash"
    hospital_name VARCHAR(150) NOT NULL,
    telephone VARCHAR(30),
    country VARCHAR(50) NOT NULL,
    city VARCHAR(50) NOT NULL,
    address VARCHAR(150) NOT NULL,
    webpage VARCHAR(255),
    lat DOUBLE NOT NULL,
    lon DOUBLE NOT NULL,
    approved BOOLEAN DEFAULT FALSE,          -- new hospitals wait for the admin
    failed_logins INT NOT NULL DEFAULT 0,    -- NEW
    locked_until DATETIME NULL               -- NEW
  )
`;

// 3. admins (NEW table)
const createAdminsTable = `
  CREATE TABLE admins (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,          -- scrypt "salt:hash"
    failed_logins INT NOT NULL DEFAULT 0,
    locked_until DATETIME NULL
  )
`;

// 4. donor_availability (unchanged)
const createDonorAvailabilityTable = `
  CREATE TABLE donor_availability (
    availability_id INT AUTO_INCREMENT PRIMARY KEY,
    donor_id INT NOT NULL,
    start_datetime DATETIME NOT NULL,
    end_datetime DATETIME NOT NULL,
    status VARCHAR(20) DEFAULT 'available',  -- 'available' or 'unavailable'
    FOREIGN KEY (donor_id) REFERENCES donors(donor_id)
      ON DELETE CASCADE
      ON UPDATE CASCADE
  )
`;

// 5. blood_requests
const createBloodRequestsTable = `
  CREATE TABLE blood_requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    hospital_id INT NOT NULL,
    blood_group VARCHAR(5) NOT NULL,
    required_units INT NOT NULL,
    covered_units INT DEFAULT 0,             -- = number of COMPLETED responses
    urgency VARCHAR(20) NOT NULL,            -- 'urgent' or 'normal'
    search_radius_km INT DEFAULT 0,
    request_datetime DATETIME NOT NULL,      -- when the hospital posted it
    needed_from DATETIME NOT NULL,           -- NEW: start of the needed period
    needed_until DATETIME NOT NULL,          -- CHANGED: was NULL; end of the needed period
    description VARCHAR(500),
    status VARCHAR(20) DEFAULT 'active',     -- 'active', 'completed' or 'cancelled'
    FOREIGN KEY (hospital_id) REFERENCES hospitals(hospital_id)
      ON DELETE CASCADE
      ON UPDATE CASCADE
  )
`;

// 6. request_responses: one row per donor notified about a request
const createRequestResponsesTable = `
  CREATE TABLE request_responses (
    response_id INT AUTO_INCREMENT PRIMARY KEY,
    request_id INT NOT NULL,
    donor_id INT NULL,                       -- CHANGED: was NOT NULL; NULL once the donor is deleted
    response_datetime DATETIME NULL,
    status VARCHAR(20) NOT NULL,             -- NOTIFIED, ACCEPTED, REJECTED, COMPLETED, NO_SHOW, CANCELLED
    donated_units INT DEFAULT 0,             -- 1 when COMPLETED, otherwise 0
    completion_datetime DATETIME NULL,
    distance_km DECIMAL(7,2) NULL,           -- NEW: driving distance donor -> hospital
    duration_min INT NULL,                   -- NEW: driving time in minutes
    read_at DATETIME NULL,                   -- NEW: when the donor opened it; NULL = unread
    FOREIGN KEY (request_id) REFERENCES blood_requests(request_id)
      ON DELETE CASCADE
      ON UPDATE CASCADE,
    -- CHANGED: was ON DELETE CASCADE. Keeps the hospital's record of past
    -- donations, so covered_units still matches after a donor is deleted.
    FOREIGN KEY (donor_id) REFERENCES donors(donor_id)
      ON DELETE SET NULL
      ON UPDATE CASCADE
  )
`;

// 7. messages (unchanged). sender_id/recipient_id point to a donor or a hospital
// depending on sender_type/recipient_type, so they cannot have a foreign key.
const createMessagesTable = `
  CREATE TABLE messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,
    request_id INT NOT NULL,
    sender_type VARCHAR(10) NOT NULL,        -- 'hospital' or 'donor'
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

// Parents before children, because of the foreign keys.
async function createTables(conn) {
  await conn.query(createDonorsTable);
  await conn.query(createHospitalsTable);
  await conn.query(createAdminsTable);
  await conn.query(createDonorAvailabilityTable);
  await conn.query(createBloodRequestsTable);
  await conn.query(createRequestResponsesTable);
  await conn.query(createMessagesTable);
}

// Children before parents; used by the seed to empty everything.
const TABLES = [
  'messages', 'request_responses', 'blood_requests',
  'donor_availability', 'admins', 'hospitals', 'donors'
];

module.exports = { createTables, TABLES };
