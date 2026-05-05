const express = require('express');
const authroutes = require('./routes/auth.routes');

const app = express();

app.use(express.json());

module.exports = app;