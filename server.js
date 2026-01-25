require('dotenv').config()

const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT;

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Serve the main page
app.get('/about',(req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen (port, () => {
  console.log('server running on http:localhost:${PORT}');
});