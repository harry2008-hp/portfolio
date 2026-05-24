const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'portfolio_jwt_secret_token_change_in_production_98765');
      
      // Attach admin identity to request
      req.admin = decoded;
      return next();
    } catch (error) {
      console.error('JWT validation error:', error.message);
      return res.status(401).json({ message: 'Not authorised, token verification failed.' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorised, no token provided.' });
  }
};

module.exports = { protect };
