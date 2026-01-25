require('dotenv').config();
const express = require('express');

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

/* JSON parser */
app.use(express.json());

/* GET / */
app.get('/', (req, res) => {
  res.send('My Week 2 API!');
});

/* POST /user */
app.post('/user', (req, res) => {
  const name = req.body.name;
  const email = req.body.email;

  if (!name || !email) {
    return res.status(400).send('Name and email are required');
  }

  res.send(`Hello, ${name}!`);
});

/* GET /user/:id */
app.get('/user/:id', (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});