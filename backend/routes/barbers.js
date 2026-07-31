const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET /api/barbers - Fetch all active barbers
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, barber_name, specialty FROM barbers WHERE is_active = 1 ORDER BY id ASC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching barbers:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch barbers' });
  }
});

module.exports = router;
