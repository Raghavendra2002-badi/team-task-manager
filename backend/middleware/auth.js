const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    // 1. Get token from header (Bearer <token>)
    const token = req.header('Authorization')?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    // 2. Verify token
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Add user ID to request object
    req.user = verified;
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid" });
  }
};

module.exports = auth;