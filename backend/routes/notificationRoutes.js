// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const  verifyToken  = require('../middleware/authMiddleware'); // Your JWT middleware

// 1. GET: Fetch user's notifications
router.get('/', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    
    // Fetch latest 20 notifications, newest first
    const notifications = await Notification.find({ userId: activeUserId })
      .sort({ createdAt: -1 }) 
      .limit(20);
      
    res.status(200).json(notifications);
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({ message: "Failed to load notifications" });
  }
});

// 2. PUT: Mark notifications as read
// 2. PUT: Mark notifications as read
router.put('/mark-read', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    const { notificationId } = req.body; 

    if (notificationId) {
      // 👈 SECURITY FIX: Ensure the notification belongs to the active user!
      await Notification.findOneAndUpdate(
        { _id: notificationId, userId: activeUserId }, 
        { isRead: true }
      );
    } else {
      // Mark ALL notifications as read for this user
      await Notification.updateMany(
        { userId: activeUserId, isRead: false }, 
        { isRead: true }
      );
    }
    
    res.status(200).json({ message: "Updated successfully" });
  } catch (error) {
    console.error("Error updating notification status:", error);
    res.status(500).json({ message: "Failed to update status" });
  }
});

module.exports = router;