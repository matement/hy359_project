# Ready-made code and AI help (Person B: goals B1, B2)

## Packages

| Package | Version | Used for | Why |
|---|---|---|---|
| `mysql2` | ^3.14.1 | Connecting to MySQL, parameterized queries (`?` placeholders) | Already used by the course code (`course_db/`), so we kept it |
| `express` | ^5.3.0 | Web server and routes (B2: `routes/hospitals.js`, `dev-server.js`) | The framework agreed in the work split |

No other package was added. Password hashing uses Node's **built-in** `crypto` module
(`crypto.scrypt`, `crypto.randomBytes`, `crypto.timingSafeEqual`), so it needs no install.

## Course code we built on

| Our file | Based on | What changed |
|---|---|---|
| `db/schema.js` | `course_db/database.js` | Same tables plus the changes in `docs/schema-changes.md` |
| `db/insert.js` | `course_db/databaseInsert.js` | Same functions; hash passwords, fill new columns, return the new id, plus `insertAdmin` |
| `db/config.js` | `getConnection()` in the course files | One shared connection, settings from environment variables, `utf8mb4` |
| `db/seedData.js` | Structure of `course_db/resources.js` | All data replaced with invented data |

## Other ready-made knowledge

- **Haversine formula** (`straightLineKm` in `db/seed.js`): the standard formula for the distance between two
  latitude/longitude points. Used only to make believable test distances.
- **Blood compatibility table** (`db/bloodTypes.js`): the standard red blood cell donor/recipient table.

## AI assistance

An AI assistant (Claude, by Anthropic) was used for goal B1:

- **Wrote:** the first version of every file in `db/` (`config.js`, `schema.js`, `reset.js`, `insert.js`,
  `seedData.js`, `seed.js`, `check.js`, `passwords.js`, `bloodTypes.js`), `README.md`, and these two docs.
- **Helped with:** reading the course database and finding what was missing, proposing the schema changes
  (we made the final decisions), inventing the test data, and running the checks.

And for goal B2 (hospital sign-up and profile):

- **Wrote:** the first version of `routes/hospitals.js`, `public/hospital/` (pages, CSS, `hospitalRules.js`,
  `forms.js`, `signup.js`, `profile.js`), `dev-server.js`, and the temporary fakes `middleware/auth.js`,
  `middleware/errors.js`, `services/geocode.js` (A replaces these with the real ones).
- **Helped with:** choosing the validation rules and testing the endpoints (24 checks).
- **Not used for:** any other part of the project so far.

We reviewed, ran and tested all of this code, and can explain it.
