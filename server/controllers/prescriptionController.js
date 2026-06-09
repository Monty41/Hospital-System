const Prescription = require('../models/Prescription');

// @desc    Get all prescriptions
// @route   GET /api/prescriptions
// @access  Private
const getPrescriptions = async (req, res) => {
  try {
    let query = {};
    
    // If doctor, only show their prescriptions
    if (req.user.role === 'doctor') {
      query.doctorId = req.user._id;
    }

    const prescriptions = await Prescription.find(query)
      .populate('patientId', 'name age gender')
      .populate('doctorId', 'name specialization')
      .populate('appointmentId', 'date time')
      .sort({ createdAt: -1 });

    res.json(prescriptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get prescription by patient ID
// @route   GET /api/prescriptions/patient/:patientId
// @access  Private
const getPrescriptionByPatient = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patientId: req.params.patientId })
      .populate('patientId', 'name age gender')
      .populate('doctorId', 'name specialization')
      .populate('appointmentId', 'date time')
      .sort({ createdAt: -1 });

    res.json(prescriptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor only)
const createPrescription = async (req, res) => {
  try {
    const { appointmentId, patientId, medicines, diagnosis, notes } = req.body;

    const prescription = await Prescription.create({
      appointmentId,
      patientId,
      doctorId: req.user._id,
      medicines,
      diagnosis,
      notes,
    });

    const populatedPrescription = await Prescription.findById(prescription._id)
      .populate('patientId', 'name age gender')
      .populate('doctorId', 'name specialization')
      .populate('appointmentId', 'date time');

    res.status(201).json({ 
      message: 'Prescription created successfully',
      prescription: populatedPrescription 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete prescription
// @route   DELETE /api/prescriptions/:id
// @access  Private (Admin, Doctor)
const deletePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id);

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    // Only allow doctors to delete their own prescriptions or admins
    if (req.user.role === 'doctor' && prescription.doctorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await prescription.deleteOne();

    res.json({ message: 'Prescription deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getPrescriptions,
  getPrescriptionByPatient,
  createPrescription,
  deletePrescription,
};
