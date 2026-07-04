const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const projectRoutes = require('./routes/projectRoutes');
const authRoutes = require('./routes/authRoutes'); // 1. Import Auth Routes

dotenv.config();
const app = express();
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGODB_URI)
    .then(() => console.log('🍃 MongoDB connected smoothly and beautifully!'))
    .catch((err) => console.error('❌ Database connection error:', err.message));

// Link Routes
app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes); // 2. Mount Auth Routes

app.get('/api/health', (req, res) => {
    res.json({ status: "success", message: "TaskFlow Backend API is running smoothly!" });
});

app.listen(PORT, () => {
    console.log(`🚀 Server spinning up beautifully on port ${PORT}`);
});