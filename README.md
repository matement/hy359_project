# hy359_project: HealthBridge

HY-359 project (University of Crete): a web app that connects blood donors with hospitals.
Node.js, Express, MySQL (XAMPP), plain HTML/CSS/JavaScript.

## Database setup

You need [Node.js](https://nodejs.org/) (18 or newer) and [XAMPP](https://www.apachefriends.org/).

1. **Start MySQL.** Open the XAMPP Control Panel and press **Start** next to **MySQL**.
   (On Mac: XAMPP manager → Manage Servers → MySQL Database → Start.
   On Linux: `sudo /opt/lampp/lampp startmysql`.)
2. **Install the packages** once, in the project folder:
   ```
   npm install
   ```
3. **Build the database:**
   ```
   npm run db:reset    # drops HY359_2026 and creates it again with the final schema
   npm run db:seed     # fills it with the test data and the admin account
   ```
   Run these two again whenever you want a fresh database. They give everyone the same data and ids.
4. **Optional check:**
   ```
   npm run db:check    # checks counts, consistency rules, passwords, Greek text, deletes
   ```
   It should end with `All checks passed.`

### Connection settings

The defaults are the XAMPP ones: `localhost:3306`, user `root`, empty password.
If yours differ, set environment variables before the command:

| Variable | Default |
|---|---|
| `DB_HOST` | `localhost` |
| `DB_PORT` | `3306` |
| `DB_USER` | `root` |
| `DB_PASSWORD` | *(empty)* |

PowerShell: `$env:DB_PORT="3307"; npm run db:reset`. Mac/Linux: `DB_PORT=3307 npm run db:reset`.

`db:reset` and `db:seed` refuse to run unless `DB_HOST` is this computer (`localhost`, `127.0.0.1` or `::1`),
and `db:reset` only ever drops the database `HY359_2026`.

## Running the pages (temporary)

Until the main `server.js` (A1) exists, Person B's pages run on a small dev server:

```
npm run dev        # http://localhost:3000/hospital/signup.html and /hospital/profile.html
```

Login is still **fake** (`middleware/auth.js`): every request acts as hospital 1.
To act as another, e.g. the not-approved `patras_hill` (id 7):
PowerShell `$env:FAKE_HOSPITAL_ID="7"; npm run dev`, Mac/Linux `FAKE_HOSPITAL_ID=7 npm run dev`.
Geocoding is fake too (`services/geocode.js`): every address gets the same point in Heraklion.

## Test accounts

| Account | Username | Password |
|---|---|---|
| Admin | `admin` | `admiN12@*` |
| Every donor | e.g. `nikos_a`, `giorgos_m`, `kostas_p` (all 30 in `db/seedData.js`) | `Test@1234` |
| Every hospital | e.g. `heraklion_city`, `chania_harbour`; `patras_hill` and `ioannina_lake` are **not approved** | `Test@1234` |

Passwords are stored hashed. To check a login, use `verifyPassword` from `db/passwords.js`:

```js
const { hashPassword, verifyPassword } = require('./db/passwords');
const ok = await verifyPassword(typedPassword, row.password); // true or false
```

Never compare passwords in SQL (`WHERE password = ?`), as the course code did.

## Useful facts about the data

- Response statuses are UPPERCASE: `NOTIFIED`, `ACCEPTED`, `REJECTED`, `COMPLETED`, `NO_SHOW`, `CANCELLED`.
  Request statuses are lowercase: `active`, `completed`, `cancelled`. Urgency: `urgent`, `normal`.
- One `COMPLETED` response = one donated unit. `covered_units` = number of `COMPLETED` responses.
- Dates are relative to the day you seed. `kostas_p` donated exactly 90 days ago.
- Deleting a donor: first delete their messages (see `docs/schema-changes.md`), then the donor.

## Files

| File | What it does |
|---|---|
| `db/config.js` | Connection settings and the shared connection |
| `db/schema.js` | `CREATE TABLE` statements (final schema) |
| `db/reset.js` | `npm run db:reset` |
| `db/insert.js` | Insert functions (hash passwords before storing) |
| `db/seedData.js` | The invented test data |
| `db/seed.js` | `npm run db:seed` |
| `db/check.js` | `npm run db:check` |
| `db/passwords.js` | `hashPassword`, `verifyPassword` |
| `db/bloodTypes.js` | Which blood groups can give to which |
| `routes/hospitals.js` | B2: `POST /api/hospitals`, `GET`/`PATCH /api/hospitals/me` |
| `public/hospital/` | Hospital sign-up and profile pages; `js/hospitalRules.js` holds the validation used by both browser and server |
| `middleware/auth.js`, `middleware/errors.js`, `services/geocode.js` | Temporary fakes until A's real versions |
| `dev-server.js` | `npm run dev`, temporary until `server.js` |
| `course_db/` | The original course code, kept unchanged for reference |
| `docs/schema-changes.md` | Every change to the course database, for the report |
| `docs/ready-made.md` | Ready-made code and AI help, declared |
