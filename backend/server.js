const express = require('express');
const cors = require('cors');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const cookieParser = require('cookie-parser');
require('dotenv').config();

const { pool, testConnection } = require('./config/db');
const appointmentRoutes = require('./routes/appointments');
const serviceRoutes = require('./routes/services');
const testimonialRoutes = require('./routes/testimonials');
const barberRoutes = require('./routes/barbers');
const authRoutes = require('./routes/auth');
const adminDashboardRoutes = require('./routes/admin/dashboard');
const adminAppointmentRoutes = require('./routes/admin/appointments');
const adminCustomerRoutes = require('./routes/admin/customers');
const adminSettingsRoutes = require('./routes/admin/settings');

const app = express();
const PORT = process.env.PORT || 5000;

// Session store in MySQL
const sessionStore = new MySQLStore({
  expiration: 86400000,
  createDatabaseTable: true,
  schema: {
    tableName: 'sessions',
    columnNames: {
      session_id: 'session_id',
      expires: 'expires',
      data: 'data',
    },
  },
}, pool);

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser(process.env.SESSION_SECRET || 'kcz-salon-secret-key'));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'kcz-salon-secret-key',
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  name: 'kcz_sid',
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  },
}));

// Public API Routes
app.use('/api/appointments', appointmentRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/barbers', barberRoutes);

// Admin Auth Routes (public for login)
app.use('/api/admin/auth', authRoutes);

// Protected Admin Routes
app.use('/api/admin/dashboard', adminDashboardRoutes);
app.use('/api/admin/appointments', adminAppointmentRoutes);
app.use('/api/admin/customers', adminCustomerRoutes);
app.use('/api/admin/settings', adminSettingsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Kigali Clipper Zone API is running', timestamp: new Date().toISOString() });
});

// Start server
const startServer = async () => {
  const dbConnected = await testConnection();

  app.listen(PORT, () => {
    console.log(`\n  Kigali Clipper Zone Salon API`);
    console.log(`  ─────────────────────────────`);
    console.log(`  Server:    http://localhost:${PORT}`);
    console.log(`  Database:  ${dbConnected ? 'Connected' : 'Disconnected'}`);
    console.log(`  Session:   MySQL Store`);
    console.log(`  Status:    ${dbConnected ? 'Ready' : 'Running (no DB)'}\n`);
  });
};

startServer();
