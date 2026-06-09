const User = require('../models/User');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Private (Admin only)
const getDoctors = async (req, res) => {
  try {
    const { search, specialization } = req.query;
    
    let query = { role: 'doctor' };
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (specialization && specialization !== 'all') {
      query.specialization = specialization;
    }

    const doctors = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json(doctors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create doctor
// @route   POST /api/doctors
// @access  Private (Admin only)
const createDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, phone } = req.body;

    // Check if doctor exists
    const doctorExists = await User.findOne({ email });

    if (doctorExists) {
      return res.status(400).json({ message: 'Doctor already exists' });
    }

    // Create doctor
    const doctor = await User.create({
      name,
      email,
      password,
      role: 'doctor',
      specialization,
      phone,
    });

    res.status(201).json({ 
      message: 'Doctor created successfully',
      doctor: {
        _id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        role: doctor.role,
        specialization: doctor.specialization,
        phone: doctor.phone,
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update doctor
// @route   PUT /api/doctors/:id
// @access  Private (Admin only)
const updateDoctor = async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    if (doctor.role !== 'doctor') {
      return res.status(400).json({ message: 'Not a doctor account' });
    }

    const { name, email, specialization, phone, status } = req.body;

    doctor.name = name || doctor.name;
    doctor.email = email || doctor.email;
    doctor.specialization = specialization || doctor.specialization;
    doctor.phone = phone || doctor.phone;
    doctor.status = status || doctor.status;

    const updatedDoctor = await doctor.save();

    res.json({ 
      message: 'Doctor updated successfully',
      doctor: {
        _id: updatedDoctor._id,
        name: updatedDoctor.name,
        email: updatedDoctor.email,
        role: updatedDoctor.role,
        specialization: updatedDoctor.specialization,
        phone: updatedDoctor.phone,
        status: updatedDoctor.status,
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete doctor
// @route   DELETE /api/doctors/:id
// @access  Private (Admin only)
const deleteDoctor = async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    if (doctor.role !== 'doctor') {
      return res.status(400).json({ message: 'Cannot delete non-doctor account' });
    }

    await doctor.deleteOne();

    res.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
};
