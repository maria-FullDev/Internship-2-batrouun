const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();

// Middleware to parse incoming JSON bodies
app.use(express.json());

// Pull variables from process.env
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow';
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('🍃 MongoDB connected smoothly and beautifully!');
    })
    .catch((err) => {
        console.error('❌ Database connection error:', err.message);
    });

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ status: "success", message: "TaskFlow Backend API is running smoothly!" });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server spinning up beautifully on port ${PORT}`);
});