const Patient = require('../models/Patient');
const User = require('../models/User');
const Appointment = require('../models/Appointment');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    // Total patients
    const totalPatients = await Patient.countDocuments();

    // Total doctors
    const totalDoctors = await User.countDocuments({ role: 'doctor', status: 'active' });

    // Today's appointments
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayAppointments = await Appointment.countDocuments({
      date: { $gte: today, $lt: tomorrow }
    });

    // Completed today
    const completedToday = await Appointment.countDocuments({
      date: { $gte: today, $lt: tomorrow },
      status: 'completed'
    });

    // Recent appointments
    const recentAppointments = await Appointment.find()
      .populate('patientId', 'name')
      .populate('doctorId', 'name specialization')
      .sort({ createdAt: -1 })
      .limit(5);

    // Pending appointments count
    const pendingAppointments = await Appointment.countDocuments({ status: 'pending' });

    res.json({
      totalPatients,
      totalDoctors,
      todayAppointments,
      completedToday,
      pendingAppointments,
      recentAppointments,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getDashboardStats };
