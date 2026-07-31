const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../../middleware/auth');
const { pool } = require('../../config/db');

// All dashboard routes require authentication
router.use(isAuthenticated);

// GET /api/admin/dashboard/stats - Main dashboard analytics
router.get('/stats', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [totals] = await pool.query(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS confirmed,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled
      FROM appointments
    `);

    const [todayRows] = await pool.query(
      "SELECT COUNT(*) AS count FROM appointments WHERE appointment_date = ?",
      [today]
    );

    const [services] = await pool.query(`
      SELECT service, COUNT(*) AS count
      FROM appointments
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY service
      ORDER BY count DESC
    `);

    const [revenue] = await pool.query(`
      SELECT COALESCE(SUM(s.price), 0) AS total_revenue
      FROM appointments a
      LEFT JOIN services s ON TRIM(a.service) = TRIM(s.service_name)
      WHERE a.status IN ('confirmed', 'completed')
    `);

    const [todayRevenue] = await pool.query(`
      SELECT COALESCE(SUM(s.price), 0) AS today_revenue
      FROM appointments a
      LEFT JOIN services s ON TRIM(a.service) = TRIM(s.service_name)
      WHERE a.status IN ('confirmed', 'completed')
        AND a.appointment_date = ?
    `, [today]);

    const [recent] = await pool.query(`
      SELECT id, full_name, service, appointment_date, appointment_time, status, created_at
      FROM appointments
      ORDER BY created_at DESC
      LIMIT 10
    `);

    const [bookingsOverTime] = await pool.query(`
      SELECT
        DATE(created_at) AS date,
        COUNT(*) AS count
      FROM appointments
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    const [statusDistribution] = await pool.query(`
      SELECT status, COUNT(*) AS count
      FROM appointments
      GROUP BY status
    `);

    res.json({
      success: true,
      data: {
        totals: totals[0] || { total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 },
        today: todayRows[0]?.count || 0,
        popularServices: services,
        revenue: revenue[0]?.total_revenue || 0,
        todayRevenue: todayRevenue[0]?.today_revenue || 0,
        recentAppointments: recent,
        bookingsOverTime,
        statusDistribution,
      },
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard data' });
  }
});

// GET /api/admin/dashboard/daily-report - Today's detailed report
router.get('/daily-report', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [appointments] = await pool.query(`
      SELECT id, full_name, phone_number, email, service, preferred_barber,
             appointment_date, appointment_time, status, notes, created_at
      FROM appointments
      WHERE appointment_date = ?
      ORDER BY appointment_time ASC
    `, [today]);

    const [revenue] = await pool.query(`
      SELECT COALESCE(SUM(s.price), 0) AS total_revenue
      FROM appointments a
      LEFT JOIN services s ON TRIM(a.service) = TRIM(s.service_name)
      WHERE a.appointment_date = ? AND a.status IN ('confirmed', 'completed')
    `, [today]);

    const [counts] = await pool.query(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS confirmed,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled
      FROM appointments
      WHERE appointment_date = ?
    `, [today]);

    res.json({
      success: true,
      data: {
        date: today,
        appointments,
        revenue: revenue[0]?.total_revenue || 0,
        counts: counts[0] || { total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 },
      },
    });
  } catch (error) {
    console.error('Daily report error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch daily report' });
  }
});

// GET /api/admin/dashboard/appointments-by-date
router.get('/appointments-by-date', async (req, res) => {
  try {
    const { start, end } = req.query;
    let query = `
      SELECT DATE(created_at) AS date, COUNT(*) AS count
      FROM appointments
    `;
    const params = [];

    if (start && end) {
      query += ' WHERE DATE(created_at) BETWEEN ? AND ?';
      params.push(start, end);
    } else {
      query += ' WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)';
    }

    query += ' GROUP BY DATE(created_at) ORDER BY date ASC';

    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch data' });
  }
});

module.exports = router;
