const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { protect } = require('../middleware/auth');

// GET all blog posts
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM posts');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Fetch blog posts error:', error.message);
    res.status(500).json({ message: 'Server error retrieving blog posts' });
  }
});

// GET single blog post by slug
router.get('/:slug', async (req, res) => {
  const { slug } = req.params;
  try {
    const result = await db.query('SELECT * FROM posts WHERE slug = $1', [slug]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Fetch blog post error:', error.message);
    res.status(500).json({ message: 'Server error retrieving blog post' });
  }
});

// POST create blog post (admin only)
router.post('/', protect, async (req, res) => {
  const { title, slug, summary, content } = req.body;

  if (!title || !slug || !summary || !content) {
    return res.status(400).json({ message: 'Title, slug, summary, and content are required' });
  }

  try {
    const result = await db.query(
      `INSERT INTO posts (title, slug, summary, content)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [title, slug.toLowerCase(), summary, content]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create blog post error:', error.message);
    res.status(500).json({ message: 'Server error publishing blog post' });
  }
});

module.exports = router;
