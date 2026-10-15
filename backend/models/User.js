const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    fullName: { type: String, required: true ,trim: true  },// Removes accidental leading/trailing spaces
    email: { type: String, required: true, unique: true ,lowercase: true},
    password: { type: String, required: true }, // Added password field


    // 🌟 NEW: Added role field
    role: { 
        type: String, 
        enum: ['student', 'parent'], 
        default: 'student' // Defaulting to student, but will be set in onboarding
    },

    // 🌟 NEW: Array to store connected children IDs
    linkedChildren: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' 
    }],
    
    phone: { type: String, default: "" }, 
    avatarUrl: { type: String, default: "" },
    
    referenceCode: { type: String, default: "" },
    isVerified: { type: Boolean, default: false }, // Becomes true after OTP success
    otp: { type: String ,select: false},
    otpExpires: { type: Date ,select: false}
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);