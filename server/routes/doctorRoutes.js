const express = require('express');
const router = express.Router();
const {
  getDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
} = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All doctor routes are admin-only
router.use(protect);
router.use(authorize('admin'));

router.route('/')
  .get(getDoctors)
  .post(createDoctor);

router.route('/:id')
  .put(updateDoctor)
  .delete(deleteDoctor);

module.exports = router;
