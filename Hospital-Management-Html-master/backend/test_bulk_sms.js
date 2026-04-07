const { sendBulkSMS } = require('./utils/sms');

async function testBulkSMS() {
  // Get some test phone numbers from the database
  const mongoose = require('mongoose');
  const User = require('./models/User');

  try {
    await mongoose.connect('mongodb://localhost:27017/hospital_management');
    console.log('Connected to MongoDB');

    const users = await User.find({}).select('phone name').limit(5);
    const phoneNumbers = users.map(u => u.phone).filter(p => p);

    console.log('Test phone numbers:', phoneNumbers);

    const testMessage = "TEST: Unity Hospital bulk SMS test message";

    console.log(`\n📤 Sending test bulk SMS to ${phoneNumbers.length} numbers...`);
    const result = await sendBulkSMS(phoneNumbers, testMessage);

    console.log('\n📊 Results:');
    console.log(`Total: ${result.total}`);
    console.log(`Success: ${result.success}`);
    console.log(`Failed: ${result.failed}`);

    console.log('\n📋 Details:');
    result.results.forEach((r, i) => {
      console.log(`${i+1}. ${r.phone}: ${r.success ? '✅' : '❌'} ${r.success ? r.sid : r.error}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Test error:', error);
    process.exit(1);
  }
}

testBulkSMS();