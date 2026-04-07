const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const connectDB = require('../config/db');

const doctorsData = [
  // From frontend doctors.html + AI logic
  {
    name: 'Dr. Jeel Patel',
    email: 'jeel.patel@unithospital.com',
    phone: '8866600555',
    specialization: 'CCU & ICU',
    qualification: 'MBBS',
    experience: 8,
    licenseNumber: 'LIC001',
    department: 'Cardiology',
    consultationFee: 800,
    availability: {
      monday: { start: '09:00', end: '17:00', available: true },
      tuesday: { start: '09:00', end: '17:00', available: true },
      // ... default others true
      sunday: { start: '', end: '', available: false }
    },
    languages: ['English', 'Hindi'],
    bio: 'Cardiac Care Specialist',
    isActive: true,
    rating: 4.8,
    totalReviews: 120
  },
  {
    name: 'Dr. Dhruv Shah',
    email: 'dhruv.shah@unithospital.com',
    phone: '8866600556',
    specialization: 'General Surgery',
    qualification: 'MBBS, MS, DNB',
    experience: 12,
    licenseNumber: 'LIC002',
    department: 'Surgery',
    consultationFee: 1000,
    availability: {
      monday: { start: '10:00', end: '18:00', available: true },
      // ... 
    },
    languages: ['English'],
    bio: 'Expert in trauma and general surgery',
    isActive: true
  },
  {
    name: 'Dr. Sahil Achhava',
    email: 'sahil.achhava@unithospital.com',
    phone: '8866600557',
    specialization: 'Neurology',
    qualification: 'MBBS',
    experience: 10,
    licenseNumber: 'LIC003',
    department: 'Neurology',
    consultationFee: 900,
    isActive: true
  },
  {
    name: 'Dr. Yagnesh Patel',
    email: 'yagnesh.patel@unithospital.com',
    phone: '8866600558',
    specialization: 'Dermatology',
    qualification: 'MD',
    experience: 7,
    licenseNumber: 'LIC004',
    department: 'Dermatology',
    consultationFee: 700,
    isActive: true
  },
  {
    name: 'Dr. Namita Bhoj',
    email: 'namita.bhoj@unithospital.com',
    phone: '8866600559',
    specialization: 'Eye Specialist',
    qualification: 'MBBS, MS, MD',
    experience: 15,
    licenseNumber: 'LIC005',
    department: 'Ophthalmology',
    consultationFee: 850,
    isActive: true
  },
  {
    name: 'Dr. Harshil Patel',
    email: 'harshil.patel@unithospital.com',
    phone: '8866600560',
    specialization: 'Child Care',
    qualification: 'MBBS, MD',
    experience: 9,
    licenseNumber: 'LIC006',
    department: 'Pediatrics',
    consultationFee: 750,
    isActive: true
  },
  {
    name: 'Dr. Vijeta Kumari',
    email: 'vijeta.kumari@unithospital.com',
    phone: '8866600561',
    specialization: 'Health Checkup',
    qualification: 'MBBS',
    experience: 6,
    licenseNumber: 'LIC007',
    department: 'General Medicine',
    consultationFee: 600,
    isActive: true
  },
  {
    name: 'Dr. Harman',
    email: 'harman@unithospital.com',
    phone: '8866600562',
    specialization: 'Health Checkup',
    qualification: 'MBBS',
    experience: 5,
    licenseNumber: 'LIC008',
    department: 'General Medicine',
    consultationFee: 550,
    isActive: true
  },
  // Fallback general doctor
  {
    name: 'Dr. General Physician',
    email: 'general@unithospital.com',
    phone: '8866600563',
    specialization: 'General Medicine',
    qualification: 'MBBS, MD',
    experience: 20,
    licenseNumber: 'LIC009',
    department: 'General Medicine',
    consultationFee: 500,
    isActive: true
  }
];

const seedDoctors = async () => {
  try {
    await connectDB();
    
    // Clear existing
    await Doctor.deleteMany({});
    
    await Doctor.insertMany(doctorsData);
    
    console.log('✅ Seeded', doctorsData.length, 'doctors successfully!');
    console.log('Specializations available:', [...new Set(doctorsData.map(d => d.specialization))]);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDoctors();

