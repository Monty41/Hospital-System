const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Department = require('../models/Department');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Patient.deleteMany({});
    await Appointment.deleteMany({});
    await Department.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create users
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    const hashedDoctor1Password = await bcrypt.hash('doctor123', 10);
    const hashedDoctor2Password = await bcrypt.hash('rahul123', 10);
    const hashedReceptionistPassword = await bcrypt.hash('reception123', 10);

    const users = await User.create([
      {
        name: 'Dr. Admin',
        email: 'admin@hospital.com',
        password: hashedAdminPassword,
        role: 'admin',
        phone: '9876543210',
        status: 'active',
      },
      {
        name: 'Dr. Priya Sharma',
        email: 'doctor@hospital.com',
        password: hashedDoctor1Password,
        role: 'doctor',
        specialization: 'Cardiologist',
        phone: '9876543211',
        status: 'active',
      },
      {
        name: 'Dr. Rahul Mehta',
        email: 'rahul@hospital.com',
        password: hashedDoctor2Password,
        role: 'doctor',
        specialization: 'Neurologist',
        phone: '9876543212',
        status: 'active',
      },
      {
        name: 'Sneha Patel',
        email: 'reception@hospital.com',
        password: hashedReceptionistPassword,
        role: 'receptionist',
        phone: '9876543213',
        status: 'active',
      },
    ]);

    console.log('👥 Users created successfully');

    // Create patients
    const patients = await Patient.create([
      {
        name: 'Amit Patel',
        age: 35,
        gender: 'male',
        phone: '9999999991',
        email: 'amit@email.com',
        bloodGroup: 'A+',
        address: 'Ahmedabad',
        medicalHistory: 'No chronic conditions',
      },
      {
        name: 'Sneha Shah',
        age: 28,
        gender: 'female',
        phone: '9999999992',
        email: 'sneha@email.com',
        bloodGroup: 'B+',
        address: 'Surat',
        medicalHistory: 'Allergic to penicillin',
      },
      {
        name: 'Ravi Kumar',
        age: 45,
        gender: 'male',
        phone: '9999999993',
        email: 'ravi@email.com',
        bloodGroup: 'O+',
        address: 'Vadodara',
        medicalHistory: 'Diabetic since 2015',
      },
      {
        name: 'Meera Joshi',
        age: 32,
        gender: 'female',
        phone: '9999999994',
        email: 'meera@email.com',
        bloodGroup: 'AB+',
        address: 'Rajkot',
        medicalHistory: 'Hypertension',
      },
      {
        name: 'Kiran Desai',
        age: 50,
        gender: 'male',
        phone: '9999999995',
        email: 'kiran@email.com',
        bloodGroup: 'A-',
        address: 'Gandhinagar',
        medicalHistory: 'Heart condition - regular checkups needed',
      },
    ]);

    console.log('🏥 Patients created successfully');

    // Create departments
    const departments = await Department.create([
      {
        name: 'Cardiology',
        description: 'Heart and cardiovascular system treatment',
        headDoctor: users[1]._id, // Dr. Priya Sharma
      },
      {
        name: 'Neurology',
        description: 'Brain and nervous system disorders',
        headDoctor: users[2]._id, // Dr. Rahul Mehta
      },
      {
        name: 'Orthopedics',
        description: 'Bone, joint, and muscle disorders',
      },
      {
        name: 'General Medicine',
        description: 'Primary healthcare and general treatments',
      },
    ]);

    console.log('🏢 Departments created successfully');

    // Create appointments
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointments = await Appointment.create([
      {
        patientId: patients[0]._id,
        doctorId: users[1]._id,
        date: today,
        time: '10:00 AM',
        status: 'completed',
        symptoms: 'Chest pain, shortness of breath',
        notes: 'Regular follow-up',
      },
      {
        patientId: patients[1]._id,
        doctorId: users[2]._id,
        date: today,
        time: '11:30 AM',
        status: 'confirmed',
        symptoms: 'Severe headache, dizziness',
        notes: 'First consultation',
      },
      {
        patientId: patients[2]._id,
        doctorId: users[1]._id,
        date: tomorrow,
        time: '09:00 AM',
        status: 'pending',
        symptoms: 'Irregular heartbeat',
        notes: 'Needs ECG test',
      },
      {
        patientId: patients[3]._id,
        doctorId: users[2]._id,
        date: tomorrow,
        time: '02:00 PM',
        status: 'pending',
        symptoms: 'Migraine episodes',
        notes: 'Follow-up appointment',
      },
      {
        patientId: patients[4]._id,
        doctorId: users[1]._id,
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3),
        time: '03:30 PM',
        status: 'pending',
        symptoms: 'Routine cardiac checkup',
        notes: 'Annual examination',
      },
    ]);

    console.log('📅 Appointments created successfully');

    console.log('\n✨ SEEDING COMPLETED SUCCESSFULLY! ✨');
    console.log('\n📋 Login Credentials:');
    console.log('   👑 Admin: admin@hospital.com / admin123');
    console.log('   👨‍⚕️ Doctor: doctor@hospital.com / doctor123');
    console.log('   🧑‍💼 Receptionist: reception@hospital.com / reception123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

seedData();
