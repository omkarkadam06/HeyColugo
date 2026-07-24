// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  // 1. Get token from the Authorization header (Format: Bearer <token>)
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  // 2. If no token is provided, block access
  if (!token) {
    return res.status(401).json({ message: "Access denied. No session token provided." });
  }

  try {
    // 3. Verify token using your secret key from the .env file
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'heycolugo_secret_session_key_2026');
    
    // 4. Inject the decoded user information (like id and email) into the request object
    req.user = decoded; 
    
    // 5. Move to the next function (your controller/route handler)
    next(); 
  } catch (error) {
    return res.status(403).json({ message: "Session expired or invalid token." });
  }
};

module.exports = verifyToken;