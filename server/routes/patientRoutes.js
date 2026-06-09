const express = require('express');
const router = express.Router();
const {
  getPatients,
  getPatient,
  createPatient,
  updatePatient,
  deletePatient,
} = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect); // All routes are protected

router.route('/')
  .get(getPatients)
  .post(authorize('admin', 'receptionist'), createPatient);

router.route('/:id')
  .get(getPatient)
  .put(authorize('admin', 'receptionist'), updatePatient)
  .delete(authorize('admin', 'receptionist'), deletePatient);

module.exports = router;
