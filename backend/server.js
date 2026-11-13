const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Loads your secret keys from the .env file

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows your UI frontend folder to talk to this backend
// app.use(express.json()); // Allows your server to read incoming JSON data from the UI team


// 👇 UPDATED: Increased limits to handle large Base64 image strings from your Admin Panel
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));


// Base Test Route
app.get('/', (req, res) => {
    res.send('MERN Backend Server is up and running smoothly!');
});

// Connect to MongoDB Atlas using your secure URI variable
mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000, // 5 second mein fail ho jayega agar net nahi hai (Default 10s hota hai)
    socketTimeoutMS: 45000, // Active query ke liye timeout
  })
    .then(() => console.log('🚀 Connected to MongoDB Atlas successfully!'))
    .catch((err) => console.error('❌ MongoDB connection error:', err));

// Auth Link
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/trees', require('./routes/treeRoutes'));

// 1. Import your new route files
const studentRoutes = require('./routes/studentRoutes');
const testRoutes = require('./routes/testRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

// 2. Mount them to the URLs your frontend is calling
app.use('/api/students', studentRoutes); // Fixes the /api/students/profile 404 error
app.use('/api/tests', testRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api', uploadRoutes);
app.use('/api/admin/questions', require('./routes/adminQuestionRoutes'));
app.use('/api/admin/tests', require('./routes/adminTestRoutes'));
// Add this near your other app.use statements
app.use('/api/admin/analytics', require('./routes/adminAnalyticsRoutes'));
app.use('/api/admin/growth', require('./routes/adminGrowthRoutes'));

// 👇 ADD THIS LINE: Initialize your background cron jobs
require('./cron/testScheduler');

// Start the server listening for requests
app.listen(PORT, () => {
    console.log(`📡 Server is live on port ${PORT}`);
});