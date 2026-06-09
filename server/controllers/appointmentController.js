const Appointment = require('../models/Appointment');

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
  try {
    const { status, date, doctorId } = req.query;
    
    let query = {};
    
    // If not admin, only show their appointments
    if (req.user.role === 'doctor') {
      query.doctorId = req.user._id;
    } else if (req.user.role === 'receptionist' && doctorId) {
      query.doctorId = doctorId;
    }
    
    if (status && status !== 'all') {
      query.status = status;
    }
    
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const appointments = await Appointment.find(query)
      .populate('patientId', 'name phone age gender')
      .populate('doctorId', 'name specialization')
      .sort({ date: 1, time: 1 });
      
    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get today's appointments
// @route   GET /api/appointments/today
// @access  Private
const getTodayAppointments = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let query = {
      date: { $gte: today, $lt: tomorrow }
    };

    // If doctor, only show their appointments
    if (req.user.role === 'doctor') {
      query.doctorId = req.user._id;
    }

    const appointments = await Appointment.find(query)
      .populate('patientId', 'name phone')
      .populate('doctorId', 'name specialization')
      .sort({ time: 1 });

    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create appointment
// @route   POST /api/appointments
// @access  Private (Admin, Receptionist)
const createAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date, time, symptoms, notes } = req.body;

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date,
      time,
      symptoms,
      notes,
    });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patientId', 'name phone')
      .populate('doctorId', 'name specialization');

    res.status(201).json({ 
      message: 'Appointment created successfully',
      appointment: populatedAppointment 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update appointment
// @route   PUT /api/appointments/:id
// @access  Private
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Only allow doctors to update their own appointments or admins
    if (req.user.role === 'doctor' && appointment.doctorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { status, symptoms, notes } = req.body;

    appointment.status = status || appointment.status;
    appointment.symptoms = symptoms || appointment.symptoms;
    appointment.notes = notes || appointment.notes;

    const updatedAppointment = await appointment.save();

    const populatedAppointment = await Appointment.findById(updatedAppointment._id)
      .populate('patientId', 'name phone')
      .populate('doctorId', 'name specialization');

    res.json({ 
      message: 'Appointment updated successfully',
      appointment: populatedAppointment 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private (Admin, Receptionist)
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    await appointment.deleteOne();

    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAppointments,
  getTodayAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};
