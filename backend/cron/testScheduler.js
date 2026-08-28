const cron = require('node-cron');
const moment = require('moment-timezone');
const TestSchedule = require('../models/TestSchedule');
const Notification = require('../models/Notification');
const { BrevoClient } = require('@getbrevo/brevo'); 

const brevo = new BrevoClient({ 
    apiKey: process.env.BREVO_API_KEY 
});

const sendBrevoEmail = async ({ to, subject, textContent }) => {
    try {
        await brevo.transactionalEmails.sendTransacEmail({
            subject: subject,
            textContent: textContent,
            sender: { 
                name: "HeyColugo Support", 
                email: "aaswacontact@gmail.com" 
            },
            to: [{ email: to }]
        });
        console.log(`Daily Test Reminder sent to ${to}`);
    } catch (error) {
        console.error("Brevo Email Delivery Failed:", error);
    }
};

// 👇 SCHEDULE: Runs exactly at 06:00 AM every morning
// cron.schedule('* * * * *', async () => {
cron.schedule('0 6 * * *', async () => {
  try {
    const now = moment().tz('Asia/Kolkata'); 
    const todayStr = now.format('ddd'); // e.g., 'Mon', 'Tue'

    // Fetch ALL active schedules mapped to today's day, regardless of the time slot
    const activeSchedules = await TestSchedule.find({
      isActive: true,
      days: todayStr
    }).populate('userId', 'email fullName');

    for (const schedule of activeSchedules) {
      const subjectForToday = schedule.dayAssignments.get(todayStr);

      if (subjectForToday && schedule.userId) {
        const config = schedule.subjectConfigs.get(subjectForToday);
        const formatStr = config ? config.format : 'Mock Test';
        
        // Grab the time string directly from the DB (e.g., 'Evening', 'Morning')
        const scheduledTime = schedule.time; 
        
        const startOfDay = now.clone().startOf('day').toDate();
        const endOfDay = now.clone().endOf('day').toDate();

        // Prevent duplicate notifications if the server restarts during the day
        const existingNotif = await Notification.findOne({
          userId: schedule.userId._id,
          title: 'Upcoming Test Today 📝',
          message: { $regex: subjectForToday },
          createdAt: { $gte: startOfDay, $lte: endOfDay }
        });

        if (!existingNotif) {
          const messageText = `Good morning! Your ${subjectForToday} test (${formatStr}) is scheduled for this ${scheduledTime.toLowerCase()}. Take a deep breath and get your study space ready! 🌱`;

          // A. Save In-App Notification to MongoDB
          await Notification.create({
            userId: schedule.userId._id,
            title: 'Upcoming Test Today 📝',
            message: messageText,
            type: 'alert'
          });

          // B. Send Email via Brevo
          const firstName = schedule.userId.fullName.split(' ')[0];
          await sendBrevoEmail({
            to: schedule.userId.email,
            subject: `HeyColugo: You have a ${subjectForToday} test today! 📝`,
            textContent: `Hi ${firstName},\n\n${messageText}\n\nLog in to your dashboard to get started: https://heycolugo.com/dashboard\n\nHappy studying!`
          });
        }
      }
    }
  } catch (error) {
    console.error('Error generating daily test notifications:', error);
  }
}, {
  // 👇 2. ADD THIS SECONDS PARAMETER: Forces the cron job to strictly use IST
  scheduled: true,
  timezone: "Asia/Kolkata"
})