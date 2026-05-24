const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { protect } = require('../middleware/auth');

// GET all projects
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM projects');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Fetch projects error:', error.message);
    res.status(500).json({ message: 'Server error listing projects' });
  }
});

// POST create project (admin only)
router.post('/', protect, async (req, res) => {
  const { title, description, tech_stack, live_url, github_url, image_url, featured } = req.body;

  if (!title || !description || !tech_stack) {
    return res.status(400).json({ message: 'Title, description and tech stack are required' });
  }

  try {
    const result = await db.query(
      `INSERT INTO projects (title, description, tech_stack, live_url, github_url, image_url, featured)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [
        title,
        description,
        Array.isArray(tech_stack) ? tech_stack : tech_stack.split(',').map(item => item.trim()),
        live_url || '',
        github_url || '',
        image_url || '',
        featured === true || featured === 'true'
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create project error:', error.message);
    res.status(500).json({ message: 'Server error creating project' });
  }
});

// PUT update project (admin only)
router.put('/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { title, description, tech_stack, live_url, github_url, image_url, featured } = req.body;

  if (!title || !description || !tech_stack) {
    return res.status(400).json({ message: 'Title, description and tech stack are required' });
  }

  try {
    const result = await db.query(
      `UPDATE projects 
       SET title = $1, description = $2, tech_stack = $3, live_url = $4, github_url = $5, image_url = $6, featured = $7
       WHERE id = $8 RETURNING *`,
      [
        title,
        description,
        Array.isArray(tech_stack) ? tech_stack : tech_stack.split(',').map(item => item.trim()),
        live_url || '',
        github_url || '',
        image_url || '',
        featured === true || featured === 'true',
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Update project error:', error.message);
    res.status(500).json({ message: 'Server error updating project' });
  }
});

// DELETE project (admin only)
router.delete('/:id', protect, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.query('DELETE FROM projects WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json({ message: 'Project deleted successfully', project: result.rows[0] });
  } catch (error) {
    console.error('Delete project error:', error.message);
    res.status(500).json({ message: 'Server error deleting project' });
  }
});

module.exports = router;
