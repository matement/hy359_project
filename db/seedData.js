// Invented test data for HealthBridge. Replaces course_db/resources.js.
// No real people: invented names, example.com emails, made-up phone numbers.
//
// Dates are relative to the day the seed runs (at(-3) = 3 days ago),
// so cases like "donated exactly 90 days ago" stay true whenever you seed.
// Everything else is fixed, so everyone gets the same data.

// Every donor and hospital logs in with this password (see README).
const TEST_PASSWORD = 'Test@1234';

// Fixed by the assignment.
const ADMIN = { username: 'admin', password: 'admiN12@*' };

// "YYYY-MM-DD HH:MM:SS" for `days` days from today (negative = in the past).
function at(days, time = '10:00') {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const [hours, minutes] = time.split(':');
  d.setHours(Number(hours), Number(minutes), 0, 0);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
         `${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
}

// "YYYY-MM-DD" for `days` days from today.
function day(days) {
  return at(days).slice(0, 10);
}

// 1. Donors: 30, all 8 blood groups. Comments: who they are in the test data.
const donors = [
  // --- Heraklion and nearby (12) ---
  { username: 'nikos_a', email: 'nikos.andreadakis@example.com', firstname: 'Nikos', lastname: 'Andreadakis',
    birthdate: '1990-05-14', gender: 'male', blood_group: 'O-', last_donation_date: day(-2),
    country: 'Greece', city: 'Heraklion', address: 'Plateia Eleftherias 5', telephone: '+30 2810 000101',
    lat: 35.3392, lon: 25.1330 }, // completed R1 2 days ago
  { username: 'giorgos_m', email: 'giorgos.manolakis@example.com', firstname: 'Γιώργος', lastname: 'Μανωλάκης',
    birthdate: '1985-08-23', gender: 'male', blood_group: 'O-', last_donation_date: day(-1),
    country: 'Greece', city: 'Heraklion', address: 'Οδός Καλοκαιρινού 40', telephone: '+30 2810 000102',
    lat: 35.3335, lon: 25.1185 }, // completed R1 yesterday; Greek text
  { username: 'eleni_f', email: 'eleni.fragiadaki@example.com', firstname: 'Eleni', lastname: 'Fragiadaki',
    birthdate: '1995-11-30', gender: 'female', blood_group: 'O-', last_donation_date: day(-200),
    country: 'Greece', city: 'Gazi', address: 'Oditou 12', telephone: '+30 2810 000103',
    lat: 35.3255, lon: 25.0680 }, // accepted R1, not donated yet
  { username: 'kostas_p', email: 'kostas.petrakis@example.com', firstname: 'Kostas', lastname: 'Petrakis',
    birthdate: '1988-07-09', gender: 'male', blood_group: 'O-', last_donation_date: day(-90),
    country: 'Greece', city: 'Hersonissos', address: 'Paralia 8', telephone: '+30 2897 000104',
    lat: 35.3150, lon: 25.3880 }, // donated EXACTLY 90 days ago
  { username: 'maria_d', email: 'maria.daskalaki@example.com', firstname: 'Maria', lastname: 'Daskalaki',
    birthdate: '1993-03-21', gender: 'female', blood_group: 'A+', last_donation_date: day(-58),
    country: 'Greece', city: 'Heraklion', address: 'Odos 25is Avgoustou 30', telephone: '+30 2810 000105',
    lat: 35.3290, lon: 25.1405 }, // completed R2
  { username: 'manolis_t', email: 'manolis.tsagarakis@example.com', firstname: 'Manolis', lastname: 'Tsagarakis',
    birthdate: '1987-10-17', gender: 'male', blood_group: 'O+', last_donation_date: day(-57),
    country: 'Greece', city: 'Heraklion', address: 'Leoforos Dimokratias 70', telephone: '+30 2810 000106',
    lat: 35.3412, lon: 25.1520 }, // completed R2
  { username: 'sofia_v', email: 'sofia.vlachaki@example.com', firstname: 'Sofia', lastname: 'Vlachaki',
    birthdate: '1998-04-03', gender: 'female', blood_group: 'A-', last_donation_date: null,
    country: 'Greece', city: 'Heraklion', address: 'Odos Ikarou 15', telephone: '+30 2810 000107',
    lat: 35.3205, lon: 25.1290 }, // never donated; rejected R2
  { username: 'antonis_k', email: 'antonis.kalogerakis@example.com', firstname: 'Antonis', lastname: 'Kalogerakis',
    birthdate: '1991-06-15', gender: 'male', blood_group: 'A+', last_donation_date: day(-300),
    country: 'Greece', city: 'Gazi', address: 'Odos Kritis 3', telephone: '+30 2810 000108',
    lat: 35.3290, lon: 25.0750 }, // no-show on R2 (date unchanged)
  { username: 'katerina_s', email: 'katerina.spanaki@example.com', firstname: 'Katerina', lastname: 'Spanaki',
    birthdate: '1996-09-29', gender: 'female', blood_group: 'O+', last_donation_date: null,
    country: 'Greece', city: 'Hersonissos', address: 'Odos Minoos 22', telephone: '+30 2897 000109',
    lat: 35.3180, lon: 25.3950 }, // never donated; R2 notification cancelled
  { username: 'michalis_f', email: 'michalis.fountoulakis@example.com', firstname: 'Michalis', lastname: 'Fountoulakis',
    birthdate: '1983-02-11', gender: 'male', blood_group: 'B+', last_donation_date: day(-150),
    country: 'Greece', city: 'Archanes', address: 'Plateia Archanon 2', telephone: '+30 2810 000110',
    lat: 35.2365, lon: 25.1605 }, // notified for R3, unread
  { username: 'despina_m', email: 'despina.markaki@example.com', firstname: 'Despina', lastname: 'Markaki',
    birthdate: '2000-12-01', gender: 'female', blood_group: 'B-', last_donation_date: null,
    country: 'Greece', city: 'Heraklion', address: 'Odos Knossou 140', telephone: '+30 2810 000111',
    lat: 35.3360, lon: 25.1610 }, // notified for R3, read, no answer yet
  { username: 'yannis_s', email: 'yannis.stavrakakis@example.com', firstname: 'Yannis', lastname: 'Stavrakakis',
    birthdate: '1979-01-25', gender: 'male', blood_group: 'AB-', last_donation_date: day(-400),
    country: 'Greece', city: 'Moires', address: 'Odos Eleftherias 9', telephone: '+30 2892 000112',
    lat: 35.0515, lon: 24.8710 }, // R9 cancelled

  // --- Chania (4) ---
  { username: 'christina_p', email: 'christina.pateraki@example.com', firstname: 'Christina', lastname: 'Pateraki',
    birthdate: '1992-01-12', gender: 'female', blood_group: 'A+', last_donation_date: day(-4),
    country: 'Greece', city: 'Chania', address: 'Odos Chalidon 50', telephone: '+30 2821 000113',
    lat: 35.5150, lon: 24.0190 }, // completed R4
  { username: 'stavros_v', email: 'stavros.vardakis@example.com', firstname: 'Stavros', lastname: 'Vardakis',
    birthdate: '1986-05-05', gender: 'male', blood_group: 'O+', last_donation_date: day(-365),
    country: 'Greece', city: 'Chania', address: 'Odos Kydonias 18', telephone: '+30 2821 000114',
    lat: 35.5080, lon: 24.0350 }, // rejected R8, accepted R4
  { username: 'anna_m', email: 'anna.mylonaki@example.com', firstname: 'Anna', lastname: 'Mylonaki',
    birthdate: '1999-08-08', gender: 'female', blood_group: 'A-', last_donation_date: null,
    country: 'Greece', city: 'Chania', address: 'Odos Tzanakaki 7', telephone: '+30 2821 000115',
    lat: 35.5195, lon: 24.0050 }, // notified for R4, read
  { username: 'pavlos_c', email: 'pavlos.chalkiadakis@example.com', firstname: 'Pavlos', lastname: 'Chalkiadakis',
    birthdate: '1984-03-30', gender: 'male', blood_group: 'O-', last_donation_date: day(-10),
    country: 'Greece', city: 'Chania', address: 'Odos Apokoronou 61', telephone: '+30 2821 000116',
    lat: 35.5010, lon: 24.0410 }, // completed R8

  // --- Rethymno (3) ---
  { username: 'ioanna_p', email: 'ioanna.psaraki@example.com', firstname: 'Ioanna', lastname: 'Psaraki',
    birthdate: '1994-10-10', gender: 'female', blood_group: 'B-', last_donation_date: day(-130),
    country: 'Greece', city: 'Rethymno', address: 'Odos Arkadiou 45', telephone: '+30 2831 000117',
    lat: 35.3690, lon: 24.4750 }, // R5 cancelled
  { username: 'dimitris_k', email: 'dimitris.kokolakis@example.com', firstname: 'Dimitris', lastname: 'Kokolakis',
    birthdate: '1989-07-19', gender: 'male', blood_group: 'O-', last_donation_date: null,
    country: 'Greece', city: 'Rethymno', address: 'Odos Kountouriotou 12', telephone: '+30 2831 000118',
    lat: 35.3620, lon: 24.4880 }, // R5 cancelled
  { username: 'georgia_z', email: 'georgia.zacharaki@example.com', firstname: 'Georgia', lastname: 'Zacharaki',
    birthdate: '1997-02-14', gender: 'female', blood_group: 'AB+', last_donation_date: day(-75),
    country: 'Greece', city: 'Rethymno', address: 'Odos Gerakari 3', telephone: '+30 2831 000119',
    lat: 35.3570, lon: 24.5010 }, // donated 75 days ago, no responses

  // --- Agios Nikolaos (2) ---
  { username: 'vasilis_p', email: 'vasilis.perakis@example.com', firstname: 'Vasilis', lastname: 'Perakis',
    birthdate: '1982-11-02', gender: 'male', blood_group: 'B+', last_donation_date: null,
    country: 'Greece', city: 'Agios Nikolaos', address: 'Odos Koundourou 20', telephone: '+30 2841 000120',
    lat: 35.1905, lon: 25.7150 },
  { username: 'eva_s', email: 'eva.sfakianaki@example.com', firstname: 'Eva', lastname: 'Sfakianaki',
    birthdate: '1993-06-06', gender: 'female', blood_group: 'A-', last_donation_date: day(-95),
    country: 'Greece', city: 'Agios Nikolaos', address: 'Odos Paleologou 4', telephone: '+30 2841 000121',
    lat: 35.1870, lon: 25.7210 }, // donated 95 days ago

  // --- Athens (4) ---
  { username: 'alexandros_n', email: 'alexandros.nikolaou@example.com', firstname: 'Alexandros', lastname: 'Nikolaou',
    birthdate: '1980-04-18', gender: 'male', blood_group: 'O+', last_donation_date: day(-118),
    country: 'Greece', city: 'Athens', address: 'Odos Patision 100', telephone: '+30 210 0000122',
    lat: 37.9790, lon: 23.7330 }, // completed R6
  { username: 'konstantina_g', email: 'konstantina.georgiou@example.com', firstname: 'Konstantina', lastname: 'Georgiou',
    birthdate: '1991-09-09', gender: 'female', blood_group: 'O-', last_donation_date: day(-20),
    country: 'Greece', city: 'Athens', address: 'Odos Solonos 15', telephone: '+30 210 0000123',
    lat: 37.9920, lon: 23.7480 }, // completed R6 117 days ago, donated again 20 days ago (outside the app)
  { username: 'thanasis_n', email: 'thanasis.nikolaidis@example.com', firstname: 'Thanasis', lastname: 'Nikolaidis',
    birthdate: '1987-12-24', gender: 'male', blood_group: 'O+', last_donation_date: day(-250),
    country: 'Greece', city: 'Athens', address: 'Odos Syngrou 80', telephone: '+30 210 0000124',
    lat: 37.9650, lon: 23.7200 }, // no-show on R6
  { username: 'rena_s', email: 'rena.stathopoulou@example.com', firstname: 'Rena', lastname: 'Stathopoulou',
    birthdate: '2001-03-03', gender: 'female', blood_group: 'AB-', last_donation_date: null,
    country: 'Greece', city: 'Athens', address: 'Odos Kifisias 200', telephone: '+30 210 0000125',
    lat: 38.0020, lon: 23.7350 },

  // --- Thessaloniki (3) ---
  { username: 'lefteris_h', email: 'lefteris.hatzis@example.com', firstname: 'Lefteris', lastname: 'Hatzis',
    birthdate: '1994-05-27', gender: 'male', blood_group: 'AB+', last_donation_date: null,
    country: 'Greece', city: 'Thessaloniki', address: 'Odos Tsimiski 60', telephone: '+30 2310 000126',
    lat: 40.6320, lon: 22.9480 }, // notified for R7, unread
  { username: 'dimitris_i', email: 'dimitris.ioannidis@example.com', firstname: 'Δημήτρης', lastname: 'Ιωαννίδης',
    birthdate: '1986-08-16', gender: 'male', blood_group: 'B+', last_donation_date: day(-180),
    country: 'Greece', city: 'Thessaloniki', address: 'Οδός Εγνατίας 120', telephone: '+30 2310 000127',
    lat: 40.6200, lon: 22.9600 }, // accepted R7; Greek messages
  { username: 'natasa_k', email: 'natasa.kyriakidou@example.com', firstname: 'Natasa', lastname: 'Kyriakidou',
    birthdate: '1990-10-31', gender: 'female', blood_group: 'A-', last_donation_date: day(-400),
    country: 'Greece', city: 'Thessaloniki', address: 'Odos Agias Sofias 33', telephone: '+30 2310 000128',
    lat: 40.6400, lon: 22.9380 }, // rejected R7

  // --- Patras (2): near an unapproved hospital, so no requests reach them ---
  { username: 'panagiotis_r', email: 'panagiotis.raptis@example.com', firstname: 'Panagiotis', lastname: 'Raptis',
    birthdate: '1978-06-21', gender: 'male', blood_group: 'B-', last_donation_date: day(-20),
    country: 'Greece', city: 'Patras', address: 'Odos Maizonos 90', telephone: '+30 2610 000129',
    lat: 38.2480, lon: 21.7380 },
  { username: 'fotini_l', email: 'fotini.lekka@example.com', firstname: 'Fotini', lastname: 'Lekka',
    birthdate: '1996-01-07', gender: 'female', blood_group: 'AB+', last_donation_date: day(-100),
    country: 'Greece', city: 'Patras', address: 'Odos Korinthou 12', telephone: '+30 2610 000130',
    lat: 38.2400, lon: 21.7450 }
];

// 2. Hospitals: 8, the last 2 not approved (so they have no requests).
const hospitals = [
  { username: 'heraklion_city', email: 'heraklion.city@example.com', hospital_name: 'Heraklion City Hospital',
    telephone: '+30 2810 000901', country: 'Greece', city: 'Heraklion', address: 'Odos Iatrou 1',
    webpage: 'https://example.com/heraklion-city', lat: 35.3300, lon: 25.1350, approved: true },
  { username: 'archanes_clinic', email: 'archanes.clinic@example.com', hospital_name: 'Archanes Valley Clinic',
    telephone: '+30 2810 000902', country: 'Greece', city: 'Archanes', address: 'Odos Kliniki 4',
    webpage: 'https://example.com/archanes-clinic', lat: 35.2380, lon: 25.1600, approved: true },
  { username: 'chania_harbour', email: 'chania.harbour@example.com', hospital_name: 'Chania Harbour Hospital',
    telephone: '+30 2821 000903', country: 'Greece', city: 'Chania', address: 'Odos Limaniou 10',
    webpage: 'https://example.com/chania-harbour', lat: 35.5100, lon: 24.0300, approved: true },
  { username: 'rethymno_bay', email: 'rethymno.bay@example.com', hospital_name: 'Rethymno Bay Hospital',
    telephone: '+30 2831 000904', country: 'Greece', city: 'Rethymno', address: 'Odos Kolpou 2',
    webpage: 'https://example.com/rethymno-bay', lat: 35.3600, lon: 24.4900, approved: true },
  { username: 'athens_central', email: 'athens.central@example.com', hospital_name: 'Athens Central Hospital',
    telephone: '+30 210 0000905', country: 'Greece', city: 'Athens', address: 'Odos Kentrou 50',
    webpage: 'https://example.com/athens-central', lat: 37.9900, lon: 23.7400, approved: true },
  { username: 'thess_seaside', email: 'thess.seaside@example.com', hospital_name: 'Νοσοκομείο Παραλίας Θεσσαλονίκης',
    telephone: '+30 2310 000906', country: 'Greece', city: 'Thessaloniki', address: 'Οδός Παραλίας 8',
    webpage: 'https://example.com/thess-seaside', lat: 40.6250, lon: 22.9550, approved: true },
  { username: 'patras_hill', email: 'patras.hill@example.com', hospital_name: 'Patras Hill Clinic',
    telephone: '+30 2610 000907', country: 'Greece', city: 'Patras', address: 'Odos Lofou 6',
    webpage: 'https://example.com/patras-hill', lat: 38.2450, lon: 21.7400, approved: false },
  { username: 'ioannina_lake', email: 'ioannina.lake@example.com', hospital_name: 'Ioannina Lake Hospital',
    telephone: '+30 2651 000908', country: 'Greece', city: 'Ioannina', address: 'Odos Limnis 3',
    webpage: 'https://example.com/ioannina-lake', lat: 39.6600, lon: 20.8600, approved: false }
];

// 3. Donor availability: a mix of available and unavailable periods.
const availability = [
  { donor: 'nikos_a',       start_datetime: at(-30, '08:00'), end_datetime: at(60, '20:00'),  status: 'available' },
  { donor: 'giorgos_m',     start_datetime: at(-10, '09:00'), end_datetime: at(30, '18:00'),  status: 'available' },
  { donor: 'eleni_f',       start_datetime: at(-5, '08:00'),  end_datetime: at(20, '20:00'),  status: 'available' },
  { donor: 'kostas_p',      start_datetime: at(0, '08:00'),   end_datetime: at(90, '20:00'),  status: 'available' },
  { donor: 'maria_d',       start_datetime: at(-70, '09:00'), end_datetime: at(-40, '17:00'), status: 'available' },
  { donor: 'maria_d',       start_datetime: at(-2, '00:00'),  end_datetime: at(14, '23:00'),  status: 'unavailable' },
  { donor: 'manolis_t',     start_datetime: at(-70, '09:00'), end_datetime: at(30, '17:00'),  status: 'available' },
  { donor: 'sofia_v',       start_datetime: at(-70, '10:00'), end_datetime: at(45, '18:00'),  status: 'available' },
  { donor: 'antonis_k',     start_datetime: at(-70, '08:00'), end_datetime: at(-50, '14:00'), status: 'available' },
  { donor: 'katerina_s',    start_datetime: at(-70, '09:00'), end_datetime: at(10, '19:00'),  status: 'available' },
  { donor: 'michalis_f',    start_datetime: at(1, '08:00'),   end_datetime: at(40, '16:00'),  status: 'available' },
  { donor: 'despina_m',     start_datetime: at(-3, '08:00'),  end_datetime: at(20, '20:00'),  status: 'available' },
  { donor: 'yannis_s',      start_datetime: at(-20, '08:00'), end_datetime: at(5, '14:00'),   status: 'available' },
  { donor: 'christina_p',   start_datetime: at(-10, '08:00'), end_datetime: at(20, '18:00'),  status: 'available' },
  { donor: 'stavros_v',     start_datetime: at(-15, '09:00'), end_datetime: at(15, '21:00'),  status: 'available' },
  { donor: 'anna_m',        start_datetime: at(-10, '08:00'), end_datetime: at(30, '18:00'),  status: 'available' },
  { donor: 'pavlos_c',      start_datetime: at(-15, '08:00'), end_datetime: at(60, '18:00'),  status: 'available' },
  { donor: 'ioanna_p',      start_datetime: at(-40, '08:00'), end_datetime: at(-15, '18:00'), status: 'available' },
  { donor: 'dimitris_k',    start_datetime: at(-40, '08:00'), end_datetime: at(40, '18:00'),  status: 'available' },
  { donor: 'georgia_z',     start_datetime: at(-5, '00:00'),  end_datetime: at(25, '23:00'),  status: 'unavailable' },
  { donor: 'vasilis_p',     start_datetime: at(-5, '08:00'),  end_datetime: at(50, '20:00'),  status: 'available' },
  { donor: 'eva_s',         start_datetime: at(3, '08:00'),   end_datetime: at(33, '20:00'),  status: 'available' },
  { donor: 'alexandros_n',  start_datetime: at(-130, '08:00'),end_datetime: at(-100, '20:00'),status: 'available' },
  { donor: 'konstantina_g', start_datetime: at(-130, '08:00'),end_datetime: at(60, '20:00'),  status: 'available' },
  { donor: 'thanasis_n',    start_datetime: at(-130, '08:00'),end_datetime: at(-100, '20:00'),status: 'available' },
  { donor: 'thanasis_n',    start_datetime: at(-10, '00:00'), end_datetime: at(10, '23:00'),  status: 'unavailable' },
  { donor: 'rena_s',        start_datetime: at(-1, '08:00'),  end_datetime: at(30, '18:00'),  status: 'available' },
  { donor: 'lefteris_h',    start_datetime: at(-5, '08:00'),  end_datetime: at(25, '20:00'),  status: 'available' },
  { donor: 'dimitris_i',    start_datetime: at(-5, '08:00'),  end_datetime: at(25, '20:00'),  status: 'available' },
  { donor: 'natasa_k',      start_datetime: at(-5, '08:00'),  end_datetime: at(25, '20:00'),  status: 'available' },
  { donor: 'panagiotis_r',  start_datetime: at(0, '00:00'),   end_datetime: at(60, '23:00'),  status: 'unavailable' },
  { donor: 'fotini_l',      start_datetime: at(-10, '08:00'), end_datetime: at(80, '20:00'),  status: 'available' }
];

// 4. Blood requests. `key` (R1..R9) is only used to link responses and messages.
// covered_units is not written here: the seed counts the COMPLETED responses.
const requests = [
  { key: 'R1', hospital: 'heraklion_city', blood_group: 'O-', required_units: 4, urgency: 'urgent',
    search_radius_km: 40, request_datetime: at(-3, '08:30'), needed_from: at(-3, '08:30'), needed_until: at(7, '20:00'),
    description: 'Emergency surgery, O- needed. Partly covered.', status: 'active' },
  { key: 'R2', hospital: 'heraklion_city', blood_group: 'A+', required_units: 2, urgency: 'normal',
    search_radius_km: 30, request_datetime: at(-60, '09:00'), needed_from: at(-60, '09:00'), needed_until: at(-50, '18:00'),
    description: 'Scheduled transfusion for a patient.', status: 'completed' },
  { key: 'R3', hospital: 'archanes_clinic', blood_group: 'B+', required_units: 1, urgency: 'normal',
    search_radius_km: 25, request_datetime: at(-1, '11:00'), needed_from: at(5, '08:00'), needed_until: at(12, '18:00'),
    description: 'Planned operation next week.', status: 'active' },
  { key: 'R4', hospital: 'chania_harbour', blood_group: 'A+', required_units: 3, urgency: 'urgent',
    search_radius_km: 30, request_datetime: at(-5, '07:45'), needed_from: at(-5, '07:45'), needed_until: at(5, '20:00'),
    description: 'Intensive care unit needs A+.', status: 'active' },
  { key: 'R5', hospital: 'rethymno_bay', blood_group: 'B-', required_units: 1, urgency: 'normal',
    search_radius_km: 20, request_datetime: at(-30, '10:00'), needed_from: at(-30, '10:00'), needed_until: at(-20, '18:00'),
    description: 'Cancelled: the treatment plan changed.', status: 'cancelled' },
  { key: 'R6', hospital: 'athens_central', blood_group: 'O+', required_units: 2, urgency: 'urgent',
    search_radius_km: 15, request_datetime: at(-120, '08:00'), needed_from: at(-120, '08:00'), needed_until: at(-110, '20:00'),
    description: 'Road accident patient.', status: 'completed' },
  { key: 'R7', hospital: 'thess_seaside', blood_group: 'AB+', required_units: 1, urgency: 'normal',
    search_radius_km: 20, request_datetime: at(-2, '12:00'), needed_from: at(-2, '12:00'), needed_until: at(10, '18:00'),
    description: 'Προγραμματισμένη μετάγγιση για ασθενή της παθολογικής κλινικής.', status: 'active' },
  { key: 'R8', hospital: 'chania_harbour', blood_group: 'O+', required_units: 1, urgency: 'normal',
    search_radius_km: 25, request_datetime: at(-12, '09:00'), needed_from: at(-12, '09:00'), needed_until: at(-8, '18:00'),
    description: 'Scheduled orthopaedic surgery.', status: 'completed' },
  { key: 'R9', hospital: 'heraklion_city', blood_group: 'AB-', required_units: 2, urgency: 'urgent',
    search_radius_km: 60, request_datetime: at(-15, '14:00'), needed_from: at(-15, '14:00'), needed_until: at(-10, '20:00'),
    description: 'Cancelled: the patient was transferred.', status: 'cancelled' }
];

// 5. Responses: one row per notified donor. All six statuses appear.
// A COMPLETED response is one donated unit. read_at = null means unread.
const responses = [
  // R1 (O-, active, 2 of 4 covered)
  { request: 'R1', donor: 'nikos_a',   status: 'COMPLETED', read_at: at(-3, '09:00'), response_datetime: at(-3, '09:10'), completion_datetime: at(-2, '10:00') },
  { request: 'R1', donor: 'giorgos_m', status: 'COMPLETED', read_at: at(-3, '09:30'), response_datetime: at(-3, '09:40'), completion_datetime: at(-1, '11:00') },
  { request: 'R1', donor: 'eleni_f',   status: 'ACCEPTED',  read_at: at(-2, '08:00'), response_datetime: at(-2, '08:05') },
  // R2 (A+, completed 2 of 2)
  { request: 'R2', donor: 'maria_d',    status: 'COMPLETED', read_at: at(-60, '10:00'), response_datetime: at(-60, '10:05'), completion_datetime: at(-58, '09:00') },
  { request: 'R2', donor: 'manolis_t',  status: 'COMPLETED', read_at: at(-60, '11:00'), response_datetime: at(-60, '11:10'), completion_datetime: at(-57, '12:00') },
  { request: 'R2', donor: 'sofia_v',    status: 'REJECTED',  read_at: at(-59, '08:00'), response_datetime: at(-59, '08:02') },
  { request: 'R2', donor: 'antonis_k',  status: 'NO_SHOW',   read_at: at(-59, '09:00'), response_datetime: at(-59, '09:05') },
  { request: 'R2', donor: 'katerina_s', status: 'CANCELLED', read_at: null, response_datetime: null }, // request filled before she answered
  // R3 (B+, active, nobody answered yet)
  { request: 'R3', donor: 'michalis_f', status: 'NOTIFIED', read_at: null },
  { request: 'R3', donor: 'despina_m',  status: 'NOTIFIED', read_at: at(-1, '18:00') },
  // R4 (A+, active, 1 of 3 covered)
  { request: 'R4', donor: 'christina_p', status: 'COMPLETED', read_at: at(-5, '08:00'), response_datetime: at(-5, '08:10'), completion_datetime: at(-4, '09:30') },
  { request: 'R4', donor: 'stavros_v',   status: 'ACCEPTED',  read_at: at(-3, '19:00'), response_datetime: at(-3, '19:05') },
  { request: 'R4', donor: 'anna_m',      status: 'NOTIFIED',  read_at: at(-4, '12:00') },
  // R5 (B-, cancelled by the hospital)
  { request: 'R5', donor: 'ioanna_p',   status: 'CANCELLED', read_at: at(-30, '12:00'), response_datetime: at(-30, '12:05') },
  { request: 'R5', donor: 'dimitris_k', status: 'CANCELLED', read_at: null, response_datetime: null },
  // R6 (O+, completed 2 of 2)
  { request: 'R6', donor: 'alexandros_n',  status: 'COMPLETED', read_at: at(-120, '09:00'), response_datetime: at(-120, '09:05'), completion_datetime: at(-118, '10:00') },
  { request: 'R6', donor: 'konstantina_g', status: 'COMPLETED', read_at: at(-120, '10:00'), response_datetime: at(-120, '10:15'), completion_datetime: at(-117, '11:00') },
  { request: 'R6', donor: 'thanasis_n',    status: 'NO_SHOW',   read_at: at(-120, '12:00'), response_datetime: at(-120, '12:10') },
  // R7 (AB+, active)
  { request: 'R7', donor: 'lefteris_h', status: 'NOTIFIED', read_at: null },
  { request: 'R7', donor: 'dimitris_i', status: 'ACCEPTED', read_at: at(-2, '13:00'), response_datetime: at(-2, '13:10') },
  { request: 'R7', donor: 'natasa_k',   status: 'REJECTED', read_at: at(-2, '15:00'), response_datetime: at(-2, '15:02') },
  // R8 (O+, completed 1 of 1)
  { request: 'R8', donor: 'pavlos_c',  status: 'COMPLETED', read_at: at(-12, '10:00'), response_datetime: at(-12, '10:05'), completion_datetime: at(-10, '09:00') },
  { request: 'R8', donor: 'stavros_v', status: 'REJECTED',  read_at: at(-12, '20:00'), response_datetime: at(-12, '20:01') },
  // R9 (AB-, cancelled by the hospital)
  { request: 'R9', donor: 'yannis_s', status: 'CANCELLED', read_at: null, response_datetime: null }
];

// 6. Messages: only between a request's hospital and a donor who accepted it
// (status ACCEPTED, COMPLETED or NO_SHOW). `from` is 'hospital' or 'donor'.
const messages = [
  { request: 'R1', donor: 'eleni_f', from: 'hospital', date_time: at(-2, '08:30'),
    message: 'Thank you for accepting. Can you come tomorrow between 09:00 and 12:00?' },
  { request: 'R1', donor: 'eleni_f', from: 'donor', date_time: at(-2, '08:45'),
    message: 'Yes, I will be there at 10:00.' },
  { request: 'R1', donor: 'nikos_a', from: 'hospital', date_time: at(-2, '12:00'),
    message: 'Thank you for your donation today!' },
  { request: 'R2', donor: 'antonis_k', from: 'hospital', date_time: at(-58, '13:00'),
    message: 'We were expecting you this morning. Is everything OK?' },
  { request: 'R2', donor: 'antonis_k', from: 'donor', date_time: at(-58, '14:00'),
    message: 'Sorry, something came up at work and I could not come.' },
  { request: 'R4', donor: 'stavros_v', from: 'hospital', date_time: at(-3, '19:30'),
    message: 'Please bring an ID card. The blood bank is on the ground floor.' },
  { request: 'R4', donor: 'stavros_v', from: 'donor', date_time: at(-3, '19:40'),
    message: 'OK, see you on Monday morning.' },
  { request: 'R6', donor: 'alexandros_n', from: 'hospital', date_time: at(-118, '12:00'),
    message: 'Thank you, your donation helped a patient today.' },
  { request: 'R7', donor: 'dimitris_i', from: 'hospital', date_time: at(-2, '13:30'),
    message: 'Καλησπέρα Δημήτρη, ευχαριστούμε που δεχτήκατε. Μπορείτε να έρθετε αύριο στις 10:00;' },
  { request: 'R7', donor: 'dimitris_i', from: 'donor', date_time: at(-2, '13:45'),
    message: 'Καλησπέρα, ναι, θα είμαι εκεί στις 10:00.' }
];

module.exports = { TEST_PASSWORD, ADMIN, donors, hospitals, availability, requests, responses, messages };
