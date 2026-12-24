# Changes to the course database (HY359_2026)

The starting point is the course code in `course_db/database.js` (Assignment 3).
The final schema is in `db/schema.js`. Everything not listed here is unchanged.

| # | Table | Column | Change | Reason |
|---|---|---|---|---|
| 1 | *(database)* | - | Created with `CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`; connection uses `charset: 'utf8mb4'` | Greek text (names, addresses, messages) must be stored and read back correctly |
| 2 | `admins` | *(new table)* `admin_id`, `username`, `password`, `failed_logins`, `locked_until` | New table with one row: `admin` / `admiN12@*` (hashed) | The assignment requires an admin account with fixed credentials; the course database had none. Lockout columns let the same login code work for all three account types |
| 3 | `donors` | `password` | Same type (VARCHAR(255)); now holds `salt:hash` from `crypto.scrypt` instead of plain text | Passwords must not be stored in plain text. The hash is 161 characters, so 255 is enough |
| 4 | `hospitals` | `password` | Same as #3 | Same as #3 |
| 5 | `donors` | `failed_logins` | New, `INT NOT NULL DEFAULT 0` | Count failed logins in a row; lock after 3 |
| 6 | `donors` | `locked_until` | New, `DATETIME NULL` | Login is refused until this time (1 minute after the 3rd failure); NULL = not locked |
| 7 | `hospitals` | `failed_logins`, `locked_until` | New, same as #5 and #6 | Same lockout for hospitals |
| 8 | `blood_requests` | `needed_from` | New, `DATETIME NOT NULL` | Start of the needed period. A request can be posted now for a surgery next week, so `request_datetime` (when it was posted) is not the same thing. Matching compares donor availability with `needed_from` - `needed_until` |
| 9 | `blood_requests` | `needed_until` | `NULL` → `NOT NULL` | The needed period needs an end for matching. Matches `course_db/blood_requests.sql` |
| 10 | `request_responses` | `distance_km` | New, `DECIMAL(7,2) NULL` | Driving distance donor → hospital, shown in the donor inbox. Saved once at notification time, so the distance API is not called again on every page load |
| 11 | `request_responses` | `duration_min` | New, `INT NULL` | Driving time in minutes, saved with the distance |
| 12 | `request_responses` | `read_at` | New, `DATETIME NULL` | When the donor opened the notification; NULL = unread. Unread count = `WHERE donor_id = ? AND read_at IS NULL`. Each notification is one response row, so this is where it belongs |
| 13 | `request_responses` | `status` | New allowed value `NOTIFIED` (column type unchanged) | The donor has been notified but has not answered. The other five values (`ACCEPTED`, `REJECTED`, `COMPLETED`, `NO_SHOW`, `CANCELLED`) keep the course data's UPPERCASE spelling |
| 14 | `request_responses` | `donor_id` | `NOT NULL` → `NULL`; foreign key `ON DELETE CASCADE` → `ON DELETE SET NULL` | When the admin deletes a donor, their past donations stay on the hospital's record (without the name), so `covered_units` still equals the number of `COMPLETED` responses |

## Rules that are not in the schema

- **`donated_units`** is 1 for a `COMPLETED` response and 0 for every other status (one donation is one unit).
- **`covered_units`** = number of `COMPLETED` responses for the request. The seed computes it with an `UPDATE`.
- **Deleting a donor** (admin): `messages` has no foreign key to donors, because `sender_id`/`recipient_id`
  can point to a donor or a hospital. So the delete must run, in one transaction:
  ```sql
  DELETE FROM messages
  WHERE (sender_type = 'donor' AND sender_id = ?) OR (recipient_type = 'donor' AND recipient_id = ?);
  DELETE FROM donors WHERE donor_id = ?;
  ```
  `donor_availability` rows are removed by `ON DELETE CASCADE`; responses keep `donor_id = NULL` (#14).
- **Deleting a hospital** (admin): unchanged `ON DELETE CASCADE` removes its requests, and through them
  their responses and messages. Every message belongs to a request of that hospital, so nothing is left behind.
- **Hospital approval:** `hospitals.approved BOOLEAN DEFAULT FALSE` already existed. New hospitals start as not approved.

## Not changed on purpose

- Names kept: `blood_group`, `required_units`, `covered_units`, `search_radius_km`, `donor_availability`, `request_responses`, lowercase `active`.
- No CHECK or ENUM constraints on status columns, as in the course code.
- `course_db/` itself is left untouched; the new code is in `db/`.
- The course test data (`course_db/resources.js`) is replaced by `db/seedData.js`, because it used real hospital names
  and web addresses, plain-text passwords, and records that broke the "one donation = one unit" rule.
