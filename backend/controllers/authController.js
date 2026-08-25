const User = require('../models/User');
const Seed = require('../models/Seed'); // 👇 1. IMPORT THE SEED MODEL HERE
// const nodemailer = require('nodemailer');
const brevo = require('@getbrevo/brevo');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const appleSigninAuth = require('apple-signin-auth');

// 👈 2. INITIALIZE BREVO API CLIENT
const defaultClient = brevo.ApiClient.instance;
const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = process.env.BREVO_API_KEY;
const apiInstance = new brevo.TransactionalEmailsApi();

// Reusable Helper to Send Emails via Brevo API
const sendBrevoEmail = async ({ to, subject, textContent }) => {
    const sendSmtpEmail = new brevo.SendSmtpEmail();
    sendSmtpEmail.sender = { 
        name: "HeyColugo", 
        email: "aaswacontact@gmail.com" // 👈 YOUR VERIFIED SENDER EMAIL
    };
    sendSmtpEmail.to = [{ email: to }];
    sendSmtpEmail.subject = subject;
    sendSmtpEmail.textContent = textContent;

    return await apiInstance.sendTransacEmail(sendSmtpEmail);
};

// const transporter = nodemailer.createTransport({
//     host: 'smtp.gmail.com',
//     port: 465,             // 👈 Change to 465
//     secure: true,          // 👈 MUST be true for port 465
//     family: 4,             // 👈 CRITICAL FOR RENDER: Forces IPv4 instead of IPv6
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//     },
//     // 👇 Add these timeout extensions so Render doesn't drop the connection
//     connectionTimeout: 20000, // 20 seconds
//     greetingTimeout: 20000,
//     socketTimeout: 20000,
// });


// Initialize the Google client with credentials
const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    'postmessage' // Vital for using auth-code stream flow safely
);

// 1. REGISTRATION LOGIC (With Overwrite Protection)
// const registerUser = async (req, res) => {
//     try {
//         const { fullName, email, password, referenceCode } = req.body;
//         const normalizedEmail = email.toLowerCase(); // Matches schema lowercase constraint

//         // Check if user already exists
//         const existingUser = await User.findOne({ email: normalizedEmail });

//         // Block registration ONLY if they are already fully verified
//         if (existingUser && existingUser.isVerified) {
//             return res.status(400).json({ message: "Email already registered and verified!" });
//         }

//         // Generate 6-digit OTP
//         const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
//         const otpExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour window

//         const istExpiryString = otpExpiry.toLocaleString("en-IN", {
//             timeZone: "Asia/Kolkata",
//             hour: "2-digit",
//             minute: "2-digit",
//             hour12: true
//         });

//         if (existingUser && !existingUser.isVerified) {
//             // Update their record instead of stacking duplicates
//             existingUser.fullName = fullName;
//             existingUser.password = password; 
//             existingUser.referenceCode = referenceCode;
//             existingUser.otp = generatedOtp;
//             existingUser.otpExpires = otpExpiry;
//             await existingUser.save();
//         } else {
//             // Create brand new unverified profile if they don't exist at all
//             const newUser = new User({
//                 fullName,
//                 email: normalizedEmail,
//                 password,
//                 referenceCode,
//                 otp: generatedOtp,
//                 otpExpires: otpExpiry
//             });
//             await newUser.save();
//         }

//         // Send OTP via Email
//         const mailOptions = {
//             from: process.env.EMAIL_USER,
//             to: normalizedEmail,
//             subject: 'Welcome to HeyColugo - Verify Your Email',
//             text: `Hello ${fullName},\n\nYour OTP code for verification is: ${generatedOtp}.\n\nIt is valid for 1 hour (until ${istExpiryString} IST).`
//         };

//         await transporter.sendMail(mailOptions);
//         res.status(201).json({ message: "Registration successful! OTP sent to your email." });

//     } catch (error) {
//         res.status(500).json({ message: "Server error", error: error.message });
//     }
// };

// 2. OTP VERIFICATION LOGIC (With explicit selection)
// const verifyOtp = async (req, res) => {
//     try {
//         const { email, otp } = req.body;
//         const normalizedEmail = email.toLowerCase();

//         // Force selection of the hidden model fields explicitly
//         const user = await User.findOne({ email: normalizedEmail }).select('+otp +otpExpires');
//         if (!user) return res.status(404).json({ message: "User not found" });

//         const dbExpiryTime = new Date(user.otpExpires).getTime();
//         const serverTime = Date.now();

//         if (user.otp === otp && dbExpiryTime > serverTime) {
//             user.isVerified = true;
//             user.otp = undefined; // Strip tokens on verification success
//             user.otpExpires = undefined;
//             await user.save();

//             let token;
//             try {
//                 if (!process.env.JWT_SECRET) {
//                     console.error("⚠️ WARNING: JWT_SECRET is undefined!");
//                 }
//                 token = jwt.sign(
//                     { userId: user._id, email: user.email },
//                     process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026',
//                     { expiresIn: '7d' }
//                 );
//             } catch (jwtError) {
//                 console.error("❌ JWT Generation failed:", jwtError.message);
//             }

//             // Note: Since this is a brand new verification, hasOnboarded is always false
//             return res.status(200).json({
//                 message: "Email verified successfully!",
//                 token: token,
//                 hasOnboarded: false, 
//                 user: {
//                     id: user._id,
//                     fullName: user.fullName,
//                     email: user.email
//                 }
//             });
//         } else {
//             return res.status(400).json({ message: "Invalid or expired OTP." });
//         }
//     } catch (error) {
//         console.error("🔥 verifyOtp Controller Crashed:", error.message);
//         res.status(500).json({ message: "Verification failed", error: error.message });
//     }
// };

// ==========================================
// 1. INITIATE FORGOT PASSWORD (SEND OTP)
// ==========================================
// const forgotPassword = async (req, res) => {
//     try {
//         const { email } = req.body;
//         const normalizedEmail = email.toLowerCase();

//         // 1. Check if user exists
//         const user = await User.findOne({ email: normalizedEmail });
//         if (!user) {
//             return res.status(404).json({ message: "No account found with that email." });
//         }

//         // 2. Generate new 6-digit OTP
//         const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
//         const otpExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes validity

//         // 3. Save OTP to database
//         user.otp = generatedOtp;
//         user.otpExpires = otpExpiry;
//         await user.save();

//         // 4. Send the email
//         const mailOptions = {
//             from: process.env.EMAIL_USER,
//             to: normalizedEmail,
//             subject: 'HeyColugo - Password Reset Request',
//             text: `Hello ${user.fullName},\n\nWe received a request to reset your password.\n\nYour reset OTP is: ${generatedOtp}\n\nThis OTP is valid for 15 minutes. If you did not request this, please ignore this email.`
//         };

//         await transporter.sendMail(mailOptions);

//         res.status(200).json({ message: "Password reset OTP sent to your email." });

//     } catch (error) {
//         console.error("Forgot Password Error:", error);
//         res.status(500).json({ message: "Server error processing request." });
//     }
// };

// ==========================================
// 1. REGISTRATION LOGIC (With Overwrite Protection)
// ==========================================
const registerUser = async (req, res) => {
    try {
        const { fullName, email, password, referenceCode } = req.body;
        const normalizedEmail = email.toLowerCase(); // Matches schema lowercase constraint

        // Check if user already exists
        const existingUser = await User.findOne({ email: normalizedEmail });

        // Block registration ONLY if they are already fully verified
        if (existingUser && existingUser.isVerified) {
            return res.status(400).json({ message: "Email already registered and verified!" });
        }

        // Generate 6-digit OTP
        const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour window

        const istExpiryString = otpExpiry.toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

        if (existingUser && !existingUser.isVerified) {
            // Update their record instead of stacking duplicates
            existingUser.fullName = fullName;
            existingUser.password = password; 
            existingUser.referenceCode = referenceCode;
            existingUser.otp = generatedOtp;
            existingUser.otpExpires = otpExpiry;
            await existingUser.save();
        } else {
            // Create brand new unverified profile if they don't exist at all
            const newUser = new User({
                fullName,
                email: normalizedEmail,
                password,
                referenceCode,
                otp: generatedOtp,
                otpExpires: otpExpiry
            });
            await newUser.save();
        }

        // 🌟 Send OTP via Brevo API 🌟
        await sendBrevoEmail({
            to: normalizedEmail,
            subject: 'Welcome to HeyColugo - Verify Your Email',
            textContent: `Hello ${fullName},\n\nYour OTP code for verification is: ${generatedOtp}.\n\nIt is valid for 1 hour (until ${istExpiryString} IST).`
        });

        res.status(201).json({ message: "Registration successful! OTP sent to your email." });

    } catch (error) {
        console.error("🔥 Registration Error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ==========================================
// 2. OTP VERIFICATION LOGIC (With explicit selection)
// ==========================================
const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const normalizedEmail = email.toLowerCase();

        // Force selection of the hidden model fields explicitly
        const user = await User.findOne({ email: normalizedEmail }).select('+otp +otpExpires');
        if (!user) return res.status(404).json({ message: "User not found" });

        const dbExpiryTime = new Date(user.otpExpires).getTime();
        const serverTime = Date.now();

        if (user.otp === otp && dbExpiryTime > serverTime) {
            user.isVerified = true;
            user.otp = undefined; // Strip tokens on verification success
            user.otpExpires = undefined;
            await user.save();

            let token;
            try {
                if (!process.env.JWT_SECRET) {
                    console.error("⚠️ WARNING: JWT_SECRET is undefined!");
                }
                token = jwt.sign(
                    { userId: user._id, email: user.email },
                    process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026',
                    { expiresIn: '7d' }
                );
            } catch (jwtError) {
                console.error("❌ JWT Generation failed:", jwtError.message);
            }

            // Note: Since this is a brand new verification, hasOnboarded is always false
            return res.status(200).json({
                message: "Email verified successfully!",
                token: token,
                hasOnboarded: false, 
                user: {
                    id: user._id,
                    fullName: user.fullName,
                    email: user.email
                }
            });
        } else {
            return res.status(400).json({ message: "Invalid or expired OTP." });
        }
    } catch (error) {
        console.error("🔥 verifyOtp Controller Crashed:", error.message);
        res.status(500).json({ message: "Verification failed", error: error.message });
    }
};

// ==========================================
// 3. INITIATE FORGOT PASSWORD (SEND OTP)
// ==========================================
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const normalizedEmail = email.toLowerCase();

        // 1. Check if user exists
        const user = await User.findOne({ email: normalizedEmail });
        if (!user) {
            return res.status(404).json({ message: "No account found with that email." });
        }

        // 2. Generate new 6-digit OTP
        const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes validity

        // 3. Save OTP to database
        user.otp = generatedOtp;
        user.otpExpires = otpExpiry;
        await user.save();

        // 4. 🌟 Send Password Reset OTP via Brevo API 🌟
        await sendBrevoEmail({
            to: normalizedEmail,
            subject: 'HeyColugo - Password Reset Request',
            textContent: `Hello ${user.fullName || 'Explorer'},\n\nWe received a request to reset your password.\n\nYour reset OTP is: ${generatedOtp}\n\nThis OTP is valid for 15 minutes. If you did not request this, please ignore this email.`
        });

        res.status(200).json({ message: "Password reset OTP sent to your email." });

    } catch (error) {
        console.error("🔥 Forgot Password Error:", error);
        res.status(500).json({ message: "Server error processing request." });
    }
};

// 3. STANDARD FORM LOGIN USER LOGIC
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const normalizedEmail = email.toLowerCase();

        // 1. Look up user by lowercase email string
        const user = await User.findOne({ email: normalizedEmail });
        if (!user) {
            return res.status(400).json({ message: "Invalid email credentials." });
        }

        // 2. Validate password matches exactly
        if (user.password !== password) {
            return res.status(400).json({ message: "Invalid password credentials." });
        }

        // 3. Block login attempts if email hasn't completed OTP processing yet!
        if (!user.isVerified) {
            return res.status(403).json({ message: "Account email not verified yet! Please sign up again to receive a fresh OTP code." });
        }

        // 👇 2. LOOK UP EXISTING SEED DOC FOR STANDARD LOGIN 👇
        const userSeed = await Seed.findOne({ userId: user._id });

        // 4. Verification clean: sign a long-term session validation token
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026',
            { expiresIn: '7d' }
        );

        // 5. Send back authorization token, metadata, and onboarding boolean flag status
        return res.status(200).json({
            message: "Login successful!",
            token: token,
            hasOnboarded: !!userSeed, // 👇 Converts to true if seed exists, false if null
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("🔥 loginUser Controller Crashed:", error.message);
        res.status(500).json({ message: "Server error during login transaction", error: error.message });
    }
};

// 4. GOOGLE SINGLE SIGN-ON LOGIN LOGIC
const googleLoginUser = async (req, res) => {
    try {
        const { code } = req.body;

        // 1. Trade the code from the frontend for active verification profile keys
        const { tokens } = await googleClient.getToken(code);
        googleClient.setCredentials(tokens);

        // 2. Extract profile payloads safely from the id_token wrapper
        const ticket = await googleClient.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        const { email, name } = payload;
        const normalizedEmail = email.toLowerCase();

        // 3. Search database for an existing match
        let user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            // Social Single Sign-on Registration: 
            user = new User({
                fullName: name,
                email: normalizedEmail,
                password: Math.random().toString(36).slice(-12), // Placeholder password
                isVerified: true // Google accounts bypass manual OTP checks
            });
            await user.save();
        } else if (!user.isVerified) {
            // If account was unverified via old manual registration form, elevate status
            user.isVerified = true;
            await user.save();
        }

        // 👇 3. LOOK UP EXISTING SEED DOC FOR GOOGLE LOGIN USER 👇
        const googleUserSeed = await Seed.findOne({ userId: user._id });

        // 4. Generate your internal JWT session access token
        const sessionToken = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026',
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Google login successful!",
            token: sessionToken,
            hasOnboarded: !!googleUserSeed, // 👇 Added true/false property tracking indicator
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("🔥 Google Auth Crash:", error.message);
        res.status(500).json({ message: "Google authentication failed.", error: error.message });
    }
};

const facebookLoginUser = async (req, res) => {
    try {
        const { accessToken } = req.body;

        if (!accessToken) {
            return res.status(400).json({ message: "Facebook access token missing." });
        }

        // 1. Trade the access token from the frontend for Facebook profile data
        // Facebook Graph API allows us to fetch id, name, and email directly.
        const fbResponse = await fetch(`https://graph.facebook.com/me?fields=id,name,email&access_token=${accessToken}`);
        const payload = await fbResponse.json();

        if (payload.error) {
            return res.status(401).json({ message: "Invalid Facebook token", error: payload.error.message });
        }

        // 2. Extract profile payloads securely
        // NOTE: Facebook allows phone-number only registrations. We add a fallback email just in case.
        const email = payload.email || `${payload.id}@facebook.placeholder.com`;
        const name = payload.name;
        const normalizedEmail = email.toLowerCase();

        // 3. Search database for an existing match
        let user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            // Social Single Sign-on Registration: 
            user = new User({
                fullName: name,
                email: normalizedEmail,
                password: Math.random().toString(36).slice(-12), // Placeholder password
                isVerified: true // Facebook accounts bypass manual OTP checks
            });
            await user.save();
        } else if (!user.isVerified) {
            // If account was unverified via old manual registration form, elevate status
            user.isVerified = true;
            await user.save();
        }

        // 👇 3. LOOK UP EXISTING SEED DOC FOR FACEBOOK LOGIN USER 👇
        const facebookUserSeed = await Seed.findOne({ userId: user._id });

        // 4. Generate your internal JWT session access token
        const sessionToken = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026',
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Facebook login successful!",
            token: sessionToken,
            hasOnboarded: !!facebookUserSeed, // 👇 Added true/false property tracking indicator
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("🔥 Facebook Auth Crash:", error.message);
        res.status(500).json({ message: "Facebook authentication failed.", error: error.message });
    }
};

const instagramLoginUser = async (req, res) => {
    try {
        const { code } = req.body;

        if (!code) {
            return res.status(400).json({ message: "Instagram authorization code missing." });
        }

        // 1. Trade the Code for an Access Token
        const form = new URLSearchParams();
        form.append('client_id', process.env.INSTAGRAM_APP_ID);
        form.append('client_secret', process.env.INSTAGRAM_APP_SECRET);
        form.append('grant_type', 'authorization_code');
        form.append('redirect_uri', 'http://localhost:5173/login'); // Must match frontend exactly
        form.append('code', code);

        const tokenResponse = await fetch('https://api.instagram.com/oauth/access_token', {
            method: 'POST',
            body: form
        });
        const tokenData = await tokenResponse.json();

        if (tokenData.error_message) {
            return res.status(401).json({ message: "Invalid Instagram code", error: tokenData.error_message });
        }

        // 2. Fetch the User's Profile (Instagram only gives ID and Username)
        const userResponse = await fetch(`https://graph.instagram.com/me?fields=id,username&access_token=${tokenData.access_token}`);
        const igUser = await userResponse.json();

        // 3. Database Check & Creation
        // NOTE: We must generate a placeholder email since Instagram hides it
        const generatedEmail = `${igUser.username}@instagram.placeholder.com`.toLowerCase();

        let user = await User.findOne({ email: generatedEmail });

        if (!user) {
            user = new User({
                fullName: igUser.username, // Use their IG handle as their name
                email: generatedEmail,
                password: Math.random().toString(36).slice(-12),
                isVerified: true
            });
            await user.save();
        }

        // 4. Look up Onboarding Status
        const instagramUserSeed = await Seed.findOne({ userId: user._id });

        // 5. Generate Session Token
        const sessionToken = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026',
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Instagram login successful!",
            token: sessionToken,
            hasOnboarded: !!instagramUserSeed,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("🔥 Instagram Auth Crash:", error.message);
        res.status(500).json({ message: "Instagram authentication failed.", error: error.message });
    }
};



const appleLoginUser = async (req, res) => {
    try {
        const { id_token, user: rawAppleUser } = req.body;

        if (!id_token) {
            return res.status(400).json({ message: "Apple id_token missing." });
        }

        // 1. Verify the token securely with Apple's public keys
        const decodedToken = await appleSigninAuth.verifyIdToken(id_token, {
            audience: process.env.APPLE_CLIENT_ID, // Your Apple Service ID
            ignoreExpiration: false,
        });

        // 2. Extract Data. Apple generates a unique proxy email if the user hides theirs!
        const email = decodedToken.email.toLowerCase();
        
        // *CRITICAL APPLE QUIRK*: Apple ONLY sends the Name object the VERY FIRST time a user logs in. 
        // We have to grab it from req.body on the first try, otherwise fallback to "Apple User".
        let fullName = "Apple User";
        if (rawAppleUser && rawAppleUser.name) {
            fullName = `${rawAppleUser.name.firstName || ''} ${rawAppleUser.name.lastName || ''}`.trim();
        }

        // 3. Database Check
        let user = await User.findOne({ email });

        if (!user) {
            user = new User({
                fullName: fullName,
                email: email,
                password: Math.random().toString(36).slice(-12),
                isVerified: true
            });
            await user.save();
        }

        // 4. Look up Onboarding Status
        const appleUserSeed = await Seed.findOne({ userId: user._id });

        // 5. Generate Session Token
        const sessionToken = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026',
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Apple login successful!",
            token: sessionToken,
            hasOnboarded: !!appleUserSeed,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("🔥 Apple Auth Crash:", error.message);
        res.status(500).json({ message: "Apple authentication failed.", error: error.message });
    }
};



// ==========================================
// 2. VERIFY OTP & RESET PASSWORD (PLAIN TEXT)
// ==========================================
const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        const normalizedEmail = email.toLowerCase();

        // 1. Find user AND explicitly select the hidden OTP fields
        const user = await User.findOne({ email: normalizedEmail }).select('+otp +otpExpires');
        
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        // 2. Verify OTP exists and matches
        if (!user.otp || user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP." });
        }

        // 3. Check if OTP is expired
        if (new Date() > user.otpExpires) {
            return res.status(400).json({ message: "OTP has expired. Please request a new one." });
        }

        // 4. Save the new password in plain text (No hashing applied yet)
        user.password = newPassword;
        
        // 5. Clear out the OTP data so it can't be reused
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();

        res.status(200).json({ message: "Password has been successfully reset! You can now log in." });

    } catch (error) {
        console.error("Reset Password Error:", error);
        res.status(500).json({ message: "Server error resetting password." });
    }
};

module.exports = { registerUser, verifyOtp, loginUser, googleLoginUser ,facebookLoginUser,instagramLoginUser,appleLoginUser,forgotPassword,
    resetPassword};