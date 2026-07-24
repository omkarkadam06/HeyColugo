const TestSchedule = require('../models/TestSchedule');

// @desc    Save or update a student's test schedule
// @route   POST /api/tests/schedule
// @access  Private (Requires JWT)
exports.saveSchedule = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      frequency,
      days,
      time,
      subjects,
      dayAssignments,
      subjectConfigs
    } = req.body;

    // 1. Basic Backend Validation
    if (!days || days.length !== frequency) {
      return res.status(400).json({ 
        success: false, 
        message: `Frequency (${frequency}) must match the exact number of selected days (${days ? days.length : 0}).` 
      });
    }

    if (frequency > 6) {
      return res.status(400).json({
        success: false,
        message: "You must leave at least 1 day off for rest! Maximum 6 tests per week."
      });
    }

    // 2. Build the schedule payload
    const scheduleData = {
      userId,
      frequency,
      days,
      time: time || 'Evening',
      subjects: Array.isArray(subjects) ? subjects : [],
      dayAssignments: dayAssignments || {},
      subjectConfigs: subjectConfigs || {},
      isActive: true
    };

    // 3. Atomic Upsert: Update their existing active schedule or create a new one
    const updatedSchedule = await TestSchedule.findOneAndUpdate(
      { userId: userId, isActive: true },
      scheduleData,
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Test schedule successfully saved to database!",
      data: updatedSchedule
    });

  } catch (error) {
    console.error("Error saving test schedule:", error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: "Server error while saving schedule." });
  }
};

// @desc    Get the student's active schedule
// @route   GET /api/tests/schedule
// @access  Private (Requires JWT)
exports.getSchedule = async (req, res) => {
  try {
    const schedule = await TestSchedule.findOne({ userId: req.user._id, isActive: true });
    if (!schedule) {
      return res.status(404).json({ success: false, message: "No active schedule found." });
    }
    res.status(200).json({ success: true, data: schedule });
  } catch (error) {
    console.error("Error fetching test schedule:", error);
    res.status(500).json({ success: false, message: "Server error while loading schedule." });
  }
};