const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all skills
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM skills');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Fetch skills error:', error.message);
    res.status(500).json({ message: 'Server error retrieving skills' });
  }
});

module.exports = router;
