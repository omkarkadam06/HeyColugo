// utils/notificationHelper.js
const Notification = require('../models/Notification');

const createNotification = async (userId, type, title, message) => {
  try {
    await Notification.create({
      userId,
      type, // 'evaluation', 'achievement', 'wellbeing', or 'alert'
      title,
      message
    });
  } catch (error) {
    console.error("❌ Failed to create notification:", error);
  }
};

module.exports = { createNotification };