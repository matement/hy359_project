const mysql = require('mysql2/promise');

// The database name is fixed on purpose (not read from the environment),
// so the reset script can never drop any other database.
const DB_NAME = 'HY359_2026';

// XAMPP defaults; override with environment variables if your setup differs.
const settings = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  charset: 'utf8mb4' // so Greek text is sent and read back correctly
};

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '::1'];

// reset and seed delete data, so they only run against this computer.
function assertLocalHost() {
  if (!LOCAL_HOSTS.includes(settings.host)) {
    throw new Error(`Refusing to run: DB_HOST is "${settings.host}", not this computer.`);
  }
}

let connection;

// One shared connection to HY359_2026, like getConnection() in the course code.
async function getConnection() {
  if (!connection) {
    connection = await mysql.createConnection({ ...settings, database: DB_NAME });
  }
  return connection;
}

// A connection without a selected database, needed to drop and create it.
async function getServerConnection() {
  return mysql.createConnection(settings);
}

async function closeConnection() {
  if (connection) {
    await connection.end();
    connection = null;
  }
}

module.exports = { DB_NAME, settings, assertLocalHost, getConnection, getServerConnection, closeConnection };
