// TEMPORARY server so Person B's pages run before A1's server.js exists.
// When server.js is ready, it only needs these lines, then this file can go:
//   app.use(express.json());
//   app.use(express.static('public'));
//   app.use('/api/hospitals', require('./routes/hospitals'));
//   app.use('/api', notFound);  app.use(errorHandler);
const path = require('path');
const express = require('express');
const { notFound, errorHandler } = require('./middleware/errors');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/hospitals', require('./routes/hospitals'));

app.use('/api', notFound);
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Dev server: http://localhost:${PORT}/hospital/signup.html`);
});
