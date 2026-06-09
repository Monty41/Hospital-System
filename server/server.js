const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/patients', require('./routes/patientRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/prescriptions', require('./routes/prescriptionRoutes'));
app.use('/api/departments', require('./routes/departmentRoutes'));

// Dashboard route
const { getDashboardStats } = require('./controllers/dashboardController');
const { protect } = require('./middleware/authMiddleware');
app.get('/api/dashboard/stats', protect, getDashboardStats);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Hospital API is running', status: 'OK' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🏥 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});
