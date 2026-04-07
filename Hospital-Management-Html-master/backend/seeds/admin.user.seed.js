const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');
const bcrypt = require('bcryptjs');

const seedAdminUser = async () => {
  try {
    await connectDB();

    // Clear admin user if exists
    await User.deleteOne({ email: 'admin@hospital.com' });

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const adminUser = await User.create({
      name: 'Hospital Admin',
      email: 'admin@hospital.com',
      phone: '9999999999',
      password: hashedPassword,
      dateOfBirth: new Date('1980-01-01'),
      gender: 'male',
      role: 'admin'
    });

    console.log('✅ Admin user created:', adminUser.name, adminUser.email, adminUser.phone);
    console.log('Login credentials:');
    console.log('Email: admin@hospital.com');
    console.log('Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Admin user seed error:', error);
    process.exit(1);
  }
};

seedAdminUser();