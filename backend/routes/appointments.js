const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET /api/appointments - Fetch all appointments
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM appointments ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch appointments' });
  }
});

// GET /api/appointments/:id - Fetch single appointment
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching appointment:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch appointment' });
  }
});

// POST /api/appointments - Create new appointment
router.post('/', async (req, res) => {
  try {
    const { full_name, phone_number, email, service, preferred_barber, appointment_date, appointment_time, notes } = req.body;

    if (!full_name || !phone_number || !service || !appointment_date || !appointment_time) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields'
      });
    }

    // Check for time slot conflicts (40-minute slots)
    const [conflicts] = await pool.query(`
      SELECT id, appointment_time,
             appointment_time + INTERVAL 40 MINUTE AS end_time
      FROM appointments
      WHERE appointment_date = ?
        AND status IN ('pending', 'confirmed')
        AND (
          (appointment_time <= ? AND appointment_time + INTERVAL 40 MINUTE > ?)
          OR (? <= appointment_time AND ? + INTERVAL 40 MINUTE > appointment_time)
        )
      ORDER BY appointment_time ASC
      LIMIT 1
    `, [appointment_date, appointment_time, appointment_time, appointment_time, appointment_time]);

    if (conflicts.length > 0) {
      const conflict = conflicts[0];
      const endTime = conflict.end_time ? conflict.end_time.slice(0, 5) : null;
      return res.status(409).json({
        success: false,
        message: endTime
          ? `This time slot is already booked until ${endTime}. Please choose a time after ${endTime}.`
          : 'This time slot has already been booked. Please choose another time.',
        conflict: {
          id: conflict.id,
          end_time: conflict.end_time,
        },
      });
    }

    const [result] = await pool.query(
      `INSERT INTO appointments (full_name, phone_number, email, service, preferred_barber, appointment_date, appointment_time, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [full_name, phone_number, email || null, service, preferred_barber || null, appointment_date, appointment_time, notes || null]
    );

    const [newAppointment] = await pool.query('SELECT * FROM appointments WHERE id = ?', [result.insertId]);

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully! We look forward to serving you.',
      data: newAppointment[0]
    });
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ success: false, message: 'Failed to book appointment. Please try again.' });
  }
});

// PUT /api/appointments/:id - Update appointment status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const [result] = await pool.query('UPDATE appointments SET status = ? WHERE id = ?', [status, req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    res.json({ success: true, message: 'Appointment updated successfully' });
  } catch (error) {
    console.error('Error updating appointment:', error);
    res.status(500).json({ success: false, message: 'Failed to update appointment' });
  }
});

// DELETE /api/appointments/:id - Delete appointment
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM appointments WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    res.json({ success: true, message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Error deleting appointment:', error);
    res.status(500).json({ success: false, message: 'Failed to delete appointment' });
  }
});

module.exports = router;
