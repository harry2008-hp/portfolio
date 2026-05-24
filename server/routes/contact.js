const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { protect } = require('../middleware/auth');

// POST submit contact form
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Please provide a valid email address' });
  }

  try {
    // Save to Database
    const result = await db.query(
      'INSERT INTO messages (name, email, message) VALUES ($1, $2, $3) RETURNING *',
      [name, email, message]
    );

    // Simulate sending email notification (prints to console log gracefully)
    console.log('\n--- 📧 SIMULATED EMAIL NOTIFICATION SENT ---');
    console.log(`To: ${process.env.CONTACT_EMAIL || 'your_personal_email@domain.com'}`);
    console.log(`From: portfolio-system@localhost`);
    console.log(`Subject: New Portfolio Contact from ${name}`);
    console.log(`Message Details:`);
    console.log(`- Sender Name: ${name}`);
    console.log(`- Sender Email: ${email}`);
    console.log(`- Content: "${message}"`);
    console.log('-----------------------------------------\n');

    res.status(201).json({
      message: 'Message submitted successfully. Thank you!',
      submitted: result.rows[0]
    });
  } catch (error) {
    console.error('Submit contact message error:', error.message);
    res.status(500).json({ message: 'Server error sending contact message' });
  }
});

// GET all contact messages (admin only, for the admin portal monitoring!)
router.get('/', protect, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM messages');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Fetch contact messages error:', error.message);
    res.status(500).json({ message: 'Server error retrieving contact messages' });
  }
});

module.exports = router;
