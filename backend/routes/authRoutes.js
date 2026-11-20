const express = require('express');
const router = express.Router();

// 👇 1. Import your existing verifyToken middleware
const verifyToken = require('../middleware/authMiddleware');

const { registerUser, verifyOtp,loginUser,googleLoginUser,facebookLoginUser ,instagramLoginUser,appleLoginUser,forgotPassword,
    resetPassword,setUserRole,requestChildLinkOtp,verifyChildLink,getMyChildren, getParentProfile, updateParentProfile} = require('../controllers/authController');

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
// 👇 2. Use verifyToken on the new route
router.post('/set-role', verifyToken, setUserRole);
router.post('/request-child-link', verifyToken, requestChildLinkOtp);
router.post('/verify-child-link', verifyToken, verifyChildLink);
router.get('/my-children', verifyToken, getMyChildren);
router.get('/parent-profile', verifyToken, getParentProfile);
router.put('/update-profile', verifyToken, updateParentProfile);

module.exports = router;