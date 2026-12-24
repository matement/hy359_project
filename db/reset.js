// npm run db:reset
// Drops HY359_2026 (and nothing else) and creates it again, empty, with the final schema.
const { DB_NAME, settings, assertLocalHost, getServerConnection } = require('./config');
const { createTables } = require('./schema');

async function main() {
  assertLocalHost();
  const conn = await getServerConnection();
  try {
    await conn.query(`DROP DATABASE IF EXISTS ${DB_NAME}`);
    await conn.query(`CREATE DATABASE ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    await conn.query(`USE ${DB_NAME}`);
    await createTables(conn);
    console.log(`Database ${DB_NAME} recreated on ${settings.host}:${settings.port}.`);
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('db:reset failed: ' + err.message);
  process.exitCode = 1;
});
