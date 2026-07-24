// models/Notification.js
const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', // Matches your user schema name
    required: true 
  },
  type: { 
    type: String, 
    enum: ['evaluation', 'achievement', 'wellbeing', 'alert'], 
    default: 'alert' 
  },
  title: { type: String, required: true },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt

module.exports = mongoose.model('Notification', NotificationSchema);