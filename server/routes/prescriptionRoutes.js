const express = require('express');
const router = express.Router();
const {
  getPrescriptions,
  getPrescriptionByPatient,
  createPrescription,
  deletePrescription,
} = require('../controllers/prescriptionController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/patient/:patientId', getPrescriptionByPatient);

router.route('/')
  .get(getPrescriptions)
  .post(authorize('doctor'), createPrescription);

router.route('/:id')
  .delete(authorize('admin', 'doctor'), deletePrescription);

module.exports = router;
