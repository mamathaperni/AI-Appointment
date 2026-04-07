const mongoose = require('mongoose');
const User = require('./models/User');

async function checkUsers() {
  try {
    await mongoose.connect('mongodb://localhost:27017/hospital_management');
    console.log('Connected to MongoDB');

    const users = await User.find({}).select('name email phone role');
    console.log('\n=== REGISTERED USERS ===');
    console.log(`Total users: ${users.length}\n`);

    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Phone: ${user.phone}`);
      console.log(`   Role: ${user.role}`);
      console.log('');
    });

    // Count users with phones
    const usersWithPhones = users.filter(u => u.phone && u.phone.trim() !== '');
    console.log(`Users with phone numbers: ${usersWithPhones.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkUsers();