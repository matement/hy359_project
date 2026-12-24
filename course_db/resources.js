
const donors = [
  {
    username: "jdoe1",
    email: "jdoe1@example.com",
    password: "P@ssw0rd123",
    firstname: "John",
    lastname: "Doakis",
    birthdate: "1990-05-14",
    gender: "male",
    blood_group: "O+",
    last_donation_date: "2025-09-10",
    country: "Greece",
    city: "Heraklion",
    address: "Pl. Kiprou 5",
    telephone: "+30 2810 123456",
    lat: 35.3332276,
    lon: 25.1162213
  },
  {
    username: "asmith2",
    email: "asmith2@example.com",
    password: "P@ssw0rd123",
    firstname: "Alice",
    lastname: "Papadaki",
    birthdate: "1985-08-23",
    gender: "female",
    blood_group: "A-",
    last_donation_date: null,
    country: "Greece",
    city: "Heraklion",
    address: "CSD Voutes",
    telephone: "+30 2810 654321",
    lat: 35.3053121,
    lon: 25.0722869
  },
  {
    username: "mnikos3",
    email: "mnikos3@example.com",
    password: "P@ssw0rd123",
    firstname: "Nikos",
    lastname: "Makris",
    birthdate: "1992-01-12",
    gender: "male",
    blood_group: "AB+",
    last_donation_date: "2026-01-05",
    country: "Greece",
    city: "Heraklion",
    address: "Dimokratias 99",
    telephone: "+30 2810 777888",
    lat: 35.3401097,
    lon: 25.1562301
  },
  {
    username: "eleni4",
    email: "eleni4@example.com",
    password: "P@ssw0rd123",
    firstname: "Eleni",
    lastname: "Pappa",
    birthdate: "1995-11-30",
    gender: "female",
    blood_group: "B+",
    last_donation_date: "2025-11-12",
    country: "Greece",
    city: "Chersonisos",
    address: "Limenas Chersonisou",
    telephone: "+30 2810 998877",
    lat: 35.318761,
    lon: 25.3715371
  },
  {
    username: "gsarris5",
    email: "gsarris5@example.com",
    password: "Pass@2026",
    firstname: "Giorgos",
    lastname: "Sarris",
    birthdate: "1988-07-09",
    gender: "male",
    blood_group: "O-",
    last_donation_date: "2025-06-15",
    country: "Greece",
    city: "Heraklion",
    address: "77 Kalokairinou Ave",
    telephone: "+30 2810 111222",
    lat: 35.3383846,
    lon: 25.1275827
  },
  {
    username: "mariachania",
    email: "maria.chania@example.com",
    password: "Mari@1234XX",
    firstname: "Maria",
    lastname: "Kefalogianni",
    birthdate: "1993-03-21",
    gender: "female",
    blood_group: "O-",
    last_donation_date: "2026-02-20",
    country: "Greece",
    city: "Chania",
    address: "Apostolidou 20",
    telephone: "+30 2821 445566",
    lat: 35.5383431,
    lon: 23.9755019
  },
  {
    username: "panoschania",
    email: "panos@example.com",
    password: "$2b$10$@",
    firstname: "Panos",
    lastname: "Lykos",
    birthdate: "1987-10-17",
    gender: "male",
    blood_group: "A+",
    last_donation_date: "2025-12-01",
    country: "Greece",
    city: "Chania",
    address: "88 Apokoronou St",
    telephone: "+30 2821 334455",
    lat: 35.5098241,
    lon: 24.0198088
  },
  {
    username: "eirinireth",
    email: "eirini@example.com",
    password: "$2b$10$@",
    firstname: "Eirini",
    lastname: "Kontou",
    birthdate: "1998-04-03",
    gender: "female",
    blood_group: "B-",
    last_donation_date: null,
    country: "Greece",
    city: "Rethymnon",
    address: "45 Arkadiou St",
    telephone: "+30 2831 667788",
    lat: 35.3669844,
    lon: 24.4601031
  },
  {
    username: "steliosreth",
    email: "stelios@example.com",
    password: "$2b$10$@aA",
    firstname: "Stelios",
    lastname: "Tzoumakas",
    birthdate: "1991-06-15",
    gender: "male",
    blood_group: "AB-",
    last_donation_date: "2025-08-30",
    country: "Greece",
    city: "Rethymnon",
    address: "101 Eleftheriou Venizelou",
    telephone: "+30 2831 556677",
    lat: 35.3697727,
    lon: 24.4583494
  },
  {
    username: "dimitraiera",
    email: "dimitra@example.com",
    password: "$2b$10$@AA",
    firstname: "Dimitra",
    lastname: "Argyri",
    birthdate: "1996-09-29",
    gender: "female",
    blood_group: "O+",
    last_donation_date: "2026-04-10",
    country: "Greece",
    city: "Ierapetra",
    address: "Kalimeraki 34",
    telephone: "+30 2842 334455",
    lat: 35.0133561,
    lon: 25.7370137
  }
];

// 2. Hospitals Sample Data
const hospitals = [
  {
    username: "pagni_hosp",
    email: "info@pagni.gr",
    password: "atww121&xCCsA",
    hospital_name: "PAGNI (University General Hospital of Heraklion)",
    telephone: "+30 2813 402111",
    country: "Greece",
    city: "Heraklion",
    address: "Voutes Heraklion",
    webpage: "https://www.pagni.gr",
    lat: 35.3040104,
    lon: 25.0817891,
    approved: true
  },
  {
    username: "venizelio_hosp",
    email: "contact@venizelio.gr",
    password: "atww121&xCCsA",
    hospital_name: "Venizelio General Hospital of Heraklion",
    telephone: "+30 2813 408000",
    country: "Greece",
    city: "Heraklion",
    address: "Knossos Ave.",
    webpage: "https://www.venizelio.gr",
    lat: 35.3057502,
    lon: 25.1515675,
    approved: true
  },
  {
    username: "chania_hosp",
    email: "blood@chaniahospital.gr",
    password: "atww121&xCCsA",
    hospital_name: "General Hospital of Chania 'St. George'",
    telephone: "+30 2821 022000",
    country: "Greece",
    city: "Chania",
    address: "Mournies Chania",
    webpage: "https://www.chaniahospital.gr",
    lat: 35.4787001,
    lon: 24.0137838,
    approved: true
  },
  {
    username: "rethymno_hosp",
    email: "info@rethymnohospital.gr",
    password: "atww121&xCCsA",
    hospital_name: "General Hospital of Rethymno",
    telephone: "+30 2831 342100",
    country: "Greece",
    city: "Rethymnon",
    address: "Trantallidou 17",
    webpage: "https://www.rethymnohospital.gr",
    lat: 35.3654123,
    lon: 24.468925,
    approved: true
  },
  {
    username: "agiosnikolaos_hosp",
    email: "aimodosia@agnikolaoshosp.gr",
    password: "atww121&xCCsA",
    hospital_name: "General Hospital of Agios Nikolaos",
    telephone: "+30 2841 343000",
    country: "Greece",
    city: "Agios Nikolaos",
    address: "Knossos 3",
    webpage: "https://www.agnikolaoshosp.gr",
    lat: 35.1943865,
    lon: 25.7109929,
    approved: false
  },
  {
    username: "ierapetra_hosp",
    email: "info@ierapetrahosp.gr",
    password: "atww121&xCCsA",
    hospital_name: "General Hospital - Health Center of Ierapetra",
    telephone: "+30 2842 340100",
    country: "Greece",
    city: "Ierapetra",
    address: "Kalimeraki 6",
    webpage: "https://www.ierapetrahosp.gr",
    lat: 35.0133586,
    lon: 25.7393769,
    approved: true
  }
];

// 3. Donor Availability Sample Data - 8 Records
const donor_availabilities = [
  {
    donor_id: 1, // John Doakis
    start_datetime: "2026-09-05 09:00:00",
    end_datetime: "2027-01-01 14:00:00",
    status: "available"
  },
  {
    donor_id: 2, // Alice Papadaki
    start_datetime: "2026-09-10 10:00:00",
    end_datetime: "2026-12-10 18:00:00",
    status: "available"
  },
  {
    donor_id: 5, // Giorgos Sarris (O-)
    start_datetime: "2026-09-02 08:30:00",
    end_datetime: "2026-12-02 13:30:00",
    status: "available"
  },
  {
    donor_id: 6, // Maria Kefalogianni (O-)
    start_datetime: "2026-09-15 08:00:00",
    end_datetime: "2027-09-15 12:00:00",
    status: "unavailable"
  },
  {
    donor_id: 7, // Panos Lykos
    start_datetime: "2026-09-03 11:00:00",
    end_datetime: "2027-01-03 16:00:00",
    status: "available"
  },
  {
    donor_id: 8, // Eirini Kontou
    start_datetime: "2026-09-08 09:00:00",
    end_datetime: "2027-05-08 15:00:00",
    status: "available"
  },
  {
    donor_id: 9, // Stelios Tzoumakas
    start_datetime: "2026-09-12 10:00:00",
    end_datetime: "2026-12-12 14:00:00",
    status: "available"
  },
  {
    donor_id: 10, // Dimitra Argyri
    start_datetime: "2026-09-06 09:00:00",
    end_datetime: "2027-09-06 13:00:00",
    status: "available"
  }
];

// 4. Blood Requests Sample Data - 6 Requests
const blood_requests = [
  {
    hospital_id: 1, // PAGNI
    blood_group: "O-",
    required_units: 4,
    covered_units: 2,
    urgency: "urgent",
    search_radius_km: 40,
    request_datetime: "2026-11-01 10:30:00",
    needed_until: "2026-12-12 23:59:59",
    description: "Emergency surgical case. Urgent need for 4 units of O-.",
    status: "active"
  },
  {
    hospital_id: 2, // Venizelio
    blood_group: "A-",
    required_units: 2,
    covered_units: 2,
    urgency: "normal",
    search_radius_km: 15,
    request_datetime: "2026-08-20 08:00:00",
    needed_until: "2026-12-22 12:00:00",
    description: "Scheduled patient transfusion.",
    status: "completed"
  },
  {
    hospital_id: 3, // Hospital of Chania
    blood_group: "A+",
    required_units: 3,
    covered_units: 1,
    urgency: "urgent",
    search_radius_km: 25,
    request_datetime: "2026-11-01 12:00:00",
    needed_until: "2026-12-31 18:00:00",
    description: "Needs for the ICU of Chania.",
    status: "active"
  },
  {
    hospital_id: 4, // Hospital of Rethymno
    blood_group: "B-",
    required_units: 1,
    covered_units: 0,
    urgency: "normal",
    search_radius_km: 20,
    request_datetime: "2026-09-01 14:15:00",
    needed_until: "2026-12-05 20:00:00",
    description: "Routine transfusion for the oncology department.",
    status: "active"
  },
  {
    hospital_id: 6, // Hospital of Ierapetra
    blood_group: "O+",
    required_units: 2,
    covered_units: 2,
    urgency: "normal",
    search_radius_km: 30,
    request_datetime: "2026-08-25 09:00:00",
    needed_until: "2026-12-28 14:00:00",
    description: "Surgical sector needs.",
    status: "completed"
  },
  {
    hospital_id: 1, // PAGNI
    blood_group: "AB+",
    required_units: 1,
    covered_units: 0,
    urgency: "normal",
    search_radius_km: 10,
    request_datetime: "2026-08-28 11:00:00",
    needed_until: "2026-08-30 15:00:00",
    description: "Request cancelled due to change in treatment plan.",
    status: "cancelled"
  }
];

// 5. Request Responses Sample Data - 8 Responses
const request_responses = [
  {
    request_id: 1,
    donor_id: 5, // Giorgos Sarris (O-)
    response_datetime: "2026-09-01 11:00:00",
    status: "COMPLETED",
    donated_units: 1,
    completion_datetime: "2026-09-01 14:00:00"
  },
  {
    request_id: 1,
    donor_id: 6, // Maria Kefalogianni (O-)
    response_datetime: "2026-09-01 11:20:00",
    status: "ACCEPTED",
    donated_units: 1,
    completion_datetime: null
  },
  {
    request_id: 1,
    donor_id: 1, // John Doakis
    response_datetime: "2026-09-01 12:00:00",
    status: "REJECTED",
    donated_units: 0,
    completion_datetime: null
  },
  {
    request_id: 2,
    donor_id: 2, // Alice Papadaki (A-)
    response_datetime: "2026-08-20 09:30:00",
    status: "COMPLETED",
    donated_units: 2,
    completion_datetime: "2026-08-21 11:00:00"
  },
  {
    request_id: 3,
    donor_id: 7, // Panos Lykos (A+)
    response_datetime: "2026-09-01 13:00:00",
    status: "ACCEPTED",
    donated_units: 1,
    completion_datetime: null
  },
  {
    request_id: 4,
    donor_id: 8, // Eirini Kontou (B-)
    response_datetime: "2026-09-01 15:00:00",
    status: "NO_SHOW",
    donated_units: 0,
    completion_datetime: null
  },
  {
    request_id: 5,
    donor_id: 10, // Dimitra Argyri (O+)
    response_datetime: "2026-08-25 10:00:00",
    status: "COMPLETED",
    donated_units: 2,
    completion_datetime: "2026-08-26 12:30:00"
  },
  {
    request_id: 6,
    donor_id: 3, // Nikos Makris
    response_datetime: "2026-08-28 12:00:00",
    status: "CANCELLED",
    donated_units: 0,
    completion_datetime: null
  }
];

// 6. Messages Sample Data - 7 Messages
const messages = [
  {
    request_id: 1,
    sender_type: "hospital",
    sender_id: 1, // PAGNI
    recipient_type: "donor",
    recipient_id: 5, // Giorgos Sarris
    message: "Good morning Giorgos, there is an urgent need for O-. Can you come in right away?",
    date_time: "2026-09-01 10:35:00"
  },
  {
    request_id: 1,
    sender_type: "donor",
    sender_id: 5, // Giorgos Sarris
    recipient_type: "hospital",
    recipient_id: 1, // PAGNI
    message: "Good morning, I am leaving immediately. I will be there in 20 minutes.",
    date_time: "2026-09-01 10:40:00"
  },
  {
    request_id: 1,
    sender_type: "hospital",
    sender_id: 1, // PAGNI
    recipient_type: "donor",
    recipient_id: 6, // Maria Kefalogianni
    message: "Hello Maria, thank you for your response. We expect you until 16:00.",
    date_time: "2026-09-01 11:25:00"
  },
  {
    request_id: 3,
    sender_type: "hospital",
    sender_id: 3, // Hospital of Chania
    recipient_type: "donor",
    recipient_id: 7, // Panos Lykos
    message: "Panos good afternoon, please confirm your arrival time for the A+ blood donation.",
    date_time: "2026-09-01 13:10:00"
  },
  {
    request_id: 3,
    sender_type: "donor",
    sender_id: 7, // Panos Lykos
    recipient_type: "hospital",
    recipient_id: 3, // Hospital of Chania
    message: "I will be able to come tomorrow morning at 09:00.",
    date_time: "2026-09-01 13:15:00"
  },
  {
    request_id: 4,
    sender_type: "hospital",
    sender_id: 4, // Hospital of Rethymno
    recipient_type: "donor",
    recipient_id: 8, // Eirini Kontou
    message: "Eirini good afternoon, we were expecting you for the 15:00 appointment.",
    date_time: "2026-09-01 15:30:00"
  },
  {
    request_id: 4,
    sender_type: "donor",
    sender_id: 8, // Eirini Kontou
    recipient_type: "hospital",
    recipient_id: 4, // Hospital of Rethymno
    message: "I apologize, an urgent situation came up and I couldn't inform you earlier.",
    date_time: "2026-09-01 15:45:00"
  }
];

module.exports = {
  donors,
  hospitals,
  donor_availabilities,
  blood_requests,
  request_responses,
  messages
};