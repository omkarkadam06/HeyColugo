const express = require('express');
const router = express.Router();
const { registerUser, verifyOtp,loginUser,googleLoginUser,facebookLoginUser ,instagramLoginUser,appleLoginUser,forgotPassword,
    resetPassword} = require('../controllers/authController');

// Route for Registration: POST http://localhost:5000/api/auth/register
router.post('/register', registerUser);

// Route for OTP Verification: POST http://localhost:5000/api/auth/verify-otp
router.post('/verify-otp', verifyOtp);

router.post('/login', loginUser);
router.post('/google-login', googleLoginUser);
router.post('/facebook-login', facebookLoginUser);
router.post('/instagram-login', instagramLoginUser);
router.post('/apple-login', appleLoginUser);

router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;