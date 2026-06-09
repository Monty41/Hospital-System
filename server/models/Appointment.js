const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Patient', 
    required: true 
  },
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  date: { type: Date, required: true },
  time: String,
  status: { 
    type: String, 
    enum: ['pending','confirmed','completed','cancelled'],
    default: 'pending' 
  },
  symptoms: String,
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

appointmentSchema.pre('find', function(next) {
  this.populate('patientId', 'name phone').populate('doctorId', 'name specialization');
  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
