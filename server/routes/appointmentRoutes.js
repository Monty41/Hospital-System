const express = require('express');
const router = express.Router();
const {
  getAppointments,
  getTodayAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/today', getTodayAppointments);

router.route('/')
  .get(getAppointments)
  .post(authorize('admin', 'receptionist'), createAppointment);

router.route('/:id')
  .put(updateAppointment)
  .delete(authorize('admin', 'receptionist'), deleteAppointment);

module.exports = router;
