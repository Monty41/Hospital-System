const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  appointmentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Appointment' 
  },
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Patient' 
  },
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  medicines: [{
    name: String,
    dosage: String,
    duration: String,
    instructions: String
  }],
  diagnosis: String,
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

prescriptionSchema.pre('find', function(next) {
  this.populate('patientId', 'name age gender')
      .populate('doctorId', 'name specialization')
      .populate('appointmentId', 'date time');
  next();
});

module.exports = mongoose.model('Prescription', prescriptionSchema);
