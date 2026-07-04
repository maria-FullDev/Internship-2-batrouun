const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// Middleware to read JSON incoming requests
app.use(express.json());

// Simple Test Route for Postman later
app.get('/api/health', (req, res) => {
    res.json({ status: "success", message: "TaskFlow Backend API is running smoothly!" });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server spinning up beautifully on port ${PORT}`);
});