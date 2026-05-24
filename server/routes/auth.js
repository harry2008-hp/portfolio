const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Admin login route
router.post('/login', (req, res) => {
  const { password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  if (!password) {
    return res.status(400).json({ message: 'Password is required' });
  }

  if (password === adminPassword) {
    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET || 'portfolio_jwt_secret_token_change_in_production_98765',
      { expiresIn: '7d' }
    );
    return res.status(200).json({ token, message: 'Authentication successful' });
  } else {
    return res.status(401).json({ message: 'Invalid administrative password' });
  }
});

// Verify token validity
router.get('/verify', (req, res) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      jwt.verify(token, process.env.JWT_SECRET || 'portfolio_jwt_secret_token_change_in_production_98765');
      return res.status(200).json({ valid: true });
    } catch (error) {
      return res.status(401).json({ valid: false, message: 'Token invalid or expired' });
    }
  }
  return res.status(400).json({ valid: false, message: 'No token provided' });
});

module.exports = router;
