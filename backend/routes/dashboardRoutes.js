// routes/dashboardRoutes.js

const express = require('express');
const router = express.Router();

// 👇 Import your middleware and the new controller function
const  verifyToken  = require('../middleware/authMiddleware');      
const { getTopicStats } = require('../controllers/dashboardController');
const { giveBadgeToChild } = require('../controllers/dashboardController');

// Define the route
router.get('/topic-stats', verifyToken, getTopicStats);
// Add this with your other dashboard routes
router.post('/give-badge', verifyToken, giveBadgeToChild);

module.exports = router;