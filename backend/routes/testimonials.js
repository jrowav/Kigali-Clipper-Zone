const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET /api/testimonials - Fetch all visible testimonials
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, customer_name, review, rating, created_at FROM testimonials WHERE is_visible = 1 ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch testimonials' });
  }
});

module.exports = router;
