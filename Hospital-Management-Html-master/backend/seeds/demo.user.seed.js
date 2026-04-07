const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');
const bcrypt = require('bcryptjs');

const seedDemoUser = async () => {
  try {
    await connectDB();
    
    // Clear demo user if exists
    await User.deleteOne({ email: 'demo@hospital.com' });
    
    const hashedPassword = await bcrypt.hash('demo123', 10);
    
    const demoUser = await User.create({
      name: 'Demo Patient',
      email: 'demo@hospital.com',
      phone: '6303991904',
      password: hashedPassword,
      dateOfBirth: new Date('1990-01-01'),
      gender: 'male',
      role: 'patient'
    });
    
    console.log('✅ Demo user created:', demoUser.name, demoUser.email, demoUser.phone);
    process.exit(0);
  } catch (error) {
    console.error('❌ Demo user seed error:', error);
    process.exit(1);
  }
};

seedDemoUser();
