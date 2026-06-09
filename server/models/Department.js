const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  headDoctor: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  createdAt: { type: Date, default: Date.now }
});

departmentSchema.pre('find', function(next) {
  this.populate('headDoctor', 'name specialization');
  next();
});

module.exports = mongoose.model('Department', departmentSchema);
