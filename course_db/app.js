const express = require('express');
const path = require('path');
const { initDatabase, dropDatabase } = require('./database');
const {  insertDonor,
  insertHospital,
  insertDonorAvailability,
  insertBloodRequest,
  insertRequestResponse,
  insertMessage } = require('./databaseInsert');
const {  donors,
  hospitals,
  donor_availabilities,
  blood_requests,
  request_responses,
  messages} = require('./resources');
const { getAllUsers, getUserByCredentials, updateUser, deleteUser}=require('./databaseQueriesUsers');
const {getAllHospitals, getHospitalByCredentials, updateHospital, deleteHospital}=require('./databaseQueriesHospitals');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

// Route to serve index.html at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});


app.get('/initdb', async (req, res) => {
  try {
    const result = await initDatabase();
    res.send(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
});


app.get('/insertRecords', async (req, res) => {
  try {
    for(const user of donors)
      var result = await insertDonor(user);
    for(const hosp of hospitals)
      var result = await insertHospital(hosp);
    for(const don of donor_availabilities)
      var result = await insertDonorAvailability(don);    
    for(const req of blood_requests)
      var result = await insertBloodRequest(req);    
    for(const req_resp of request_responses)
      var result = await insertRequestResponse(req_resp);    
    for(const msg of messages)
      var result = await insertMessage(msg);
    res.send(result);
  } catch (error) {
    console.log(error.message)
    res.status(500).send(error.message);
  }
});


app.get('/dropdb', async (req, res) => {
  try {
    const message = await dropDatabase();
    res.send(message);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.get('/users', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).send(error.message);
  }
});


app.get('/users/details', async (req, res) => {
  const { username, password } = req.query;
  if (!username || !password) {
    return res.status(400).json({ error: 'Missing username or password' });
  }

  try {
    const users = await getUserByCredentials(username, password);

    if (users.length > 0) {
      res.json(users[0]);
    } else {
      res.status(401).json({ error: 'Invalid username or password' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});