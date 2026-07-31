const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../../middleware/auth');
const { pool } = require('../../config/db');

router.use(isAuthenticated);

// GET /api/admin/customers - List all unique customers
router.get('/', async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    let params = [];
    let whereClause = '';

    if (search) {
      whereClause = 'WHERE (a.full_name LIKE ? OR a.phone_number LIKE ? OR a.email LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    const [countResult] = await pool.query(`
      SELECT COUNT(DISTINCT a.phone_number) AS total
      FROM appointments a ${whereClause}
    `, params);
    const total = countResult[0].total;

    const [rows] = await pool.query(`
      SELECT
        a.full_name,
        a.phone_number,
        a.email,
        COUNT(*) AS total_appointments,
        MAX(a.appointment_date) AS last_appointment,
        MAX(a.created_at) AS last_booking
      FROM appointments a
      ${whereClause}
      GROUP BY a.phone_number, a.full_name, a.email
      ORDER BY last_booking DESC
      LIMIT ? OFFSET ?
    `, [...params, parseInt(limit), offset]);

    res.json({
      success: true,
      data: rows,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error('Customers error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch customers' });
  }
});

// GET /api/admin/customers/:phone - Customer details with booking history
router.get('/:phone', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM appointments WHERE phone_number = ? ORDER BY created_at DESC',
      [req.params.phone]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }

    res.json({
      success: true,
      data: {
        full_name: rows[0].full_name,
        phone_number: rows[0].phone_number,
        email: rows[0].email,
        total_appointments: rows.length,
        last_appointment: rows[0].appointment_date,
        appointments: rows,
      },
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch customer details' });
  }
});

module.exports = router;
