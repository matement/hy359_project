const mysql = require('mysql2/promise');


let connection;

async function getConnection() {
  if (!connection) {
    connection = await mysql.createConnection({
      host: "localhost",
      port: 3306,
      user: "root",
      password: "",
      database: "HY359_2026",
    });
    console.log('MySQL connection established.');
  }
  return connection;
}


// New function to retrieve all hospitals
async function getAllHospitals() {
  try {
    const conn = await getConnection();
    const [rows] = await conn.query('SELECT * FROM hospitals');
    return rows;
  } catch (err) {
    throw new Error('DB error: ' + err.message);
  }
}

async function getHospitalByCredentials(username, password) {
  try {
    const conn = await getConnection();

    const selectQuery = `
      SELECT * FROM hospitals
      WHERE username = ? AND password = ?
    `;

    const [rows] = await conn.execute(selectQuery, [username, password]);

    return rows; // returns an array of matching hospitals (likely 0 or 1)
  } catch (err) {
    throw new Error('DB error: ' + err.message);
  }
}


async function updateHospital(username, newHospName) {
  try {
    const conn = await getConnection();

    const updateQuery = `
      UPDATE hospitals
      SET hospital_name = ?
      WHERE username = ?
    `;

    const [result] = await conn.execute(updateQuery, [newHospName, username]);

    if (result.affectedRows === 0) {
      return 'No hospital found with that username.';
    }

    return 'Firstname updated successfully.';
  } catch (err) {
    throw new Error('DB error: ' + err.message);
  }
}

async function deleteHospital(username) {
  try {
    const conn = await getConnection();

    const deleteQuery = `
      DELETE FROM hospitals
      WHERE username = ?
    `;

    const [result] = await conn.execute(deleteQuery, [username]);

    if (result.affectedRows === 0) {
      return 'No hospital found with that username.';
    }

    return 'User deleted successfully.';
  } catch (err) {
    throw new Error('DB error: ' + err.message);
  }
}


module.exports = {getAllHospitals, getHospitalByCredentials, updateHospital, deleteHospital};