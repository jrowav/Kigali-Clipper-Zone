const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../../middleware/auth');
const { pool } = require('../../config/db');

router.use(isAuthenticated);

// GET /api/admin/appointments - List with search, filter, pagination
router.get('/', async (req, res) => {
  try {
    const {
      search,
      status,
      service,
      dateFrom,
      dateTo,
      page = 1,
      limit = 20,
      sortBy = 'created_at',
      sortOrder = 'DESC',
    } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);
    let whereClause = [];
    let params = [];

    if (search) {
      whereClause.push('(full_name LIKE ? OR phone_number LIKE ? OR email LIKE ?)');
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (status) {
      whereClause.push('status = ?');
      params.push(status);
    }

    if (service) {
      whereClause.push('service = ?');
      params.push(service);
    }

    if (dateFrom) {
      whereClause.push('appointment_date >= ?');
      params.push(dateFrom);
    }

    if (dateTo) {
      whereClause.push('appointment_date <= ?');
      params.push(dateTo);
    }

    const whereSQL = whereClause.length > 0 ? 'WHERE ' + whereClause.join(' AND ') : '';

    const allowedSort = ['created_at', 'appointment_date', 'full_name', 'status', 'id'];
    const sortColumn = allowedSort.includes(sortBy) ? sortBy : 'created_at';
    const order = sortOrder === 'ASC' ? 'ASC' : 'DESC';

    const [countResult] = await pool.query(`SELECT COUNT(*) AS total FROM appointments ${whereSQL}`, params);
    const total = countResult[0].total;

    const [rows] = await pool.query(
      `SELECT * FROM appointments ${whereSQL} ORDER BY ${sortColumn} ${order} LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );

    const [services] = await pool.query('SELECT DISTINCT service FROM appointments ORDER BY service');

    res.json({
      success: true,
      data: rows,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
      filters: {
        services: services.map((s) => s.service),
      },
    });
  } catch (error) {
    console.error('Admin appointments error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch appointments' });
  }
});

// GET /api/admin/appointments/:id - Single appointment details
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    const [history] = await pool.query(
      'SELECT id, status, created_at FROM appointments WHERE full_name = ? AND id != ? ORDER BY created_at DESC LIMIT 5',
      [rows[0].full_name, req.params.id]
    );

    res.json({
      success: true,
      data: {
        ...rows[0],
        bookingHistory: history,
      },
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch appointment' });
  }
});

// PUT /api/admin/appointments/:id/status - Update appointment status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const [result] = await pool.query('UPDATE appointments SET status = ? WHERE id = ?', [status, req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    res.json({ success: true, message: `Appointment ${status} successfully` });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, message: 'Failed to update status' });
  }
});

// DELETE /api/admin/appointments/:id
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM appointments WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    res.json({ success: true, message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete appointment' });
  }
});

module.exports = router;
