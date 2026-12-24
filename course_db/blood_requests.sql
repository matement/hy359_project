USE HY359_2026;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS blood_requests;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE blood_requests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  hospital_id INT NOT NULL,
  blood_group VARCHAR(3) NOT NULL,
  required_units INT NOT NULL,
  covered_units INT NOT NULL DEFAULT 0,
  urgency VARCHAR(20) NOT NULL,
  search_radius_km INT NOT NULL,
  request_datetime DATETIME NOT NULL,
  needed_until DATETIME NOT NULL,
  description TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  FOREIGN KEY (hospital_id) REFERENCES hospitals(hospital_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);
