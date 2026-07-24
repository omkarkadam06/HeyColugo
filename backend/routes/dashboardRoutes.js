// routes/dashboardRoutes.js

const express = require('express');
const router = express.Router();

// 👇 Import your middleware and the new controller function
const  verifyToken  = require('../middleware/authMiddleware');      
const { getTopicStats } = require('../controllers/dashboardController');

// Define the route
router.get('/topic-stats', verifyToken, getTopicStats);

module.exports = router;