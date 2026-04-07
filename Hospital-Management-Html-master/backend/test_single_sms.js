const { sendAppointmentSMS } = require('./utils/sms');

async function testSingleSMS() {
  try {
    console.log('📤 Testing single SMS to valid number...');

    // Test with a valid Indian number
    const result = await sendAppointmentSMS('9876543210', {
      doctor: { name: 'Dr. Test' },
      appointmentDate: new Date(),
      appointmentTime: '10:00',
      consultationFee: 500
    });

    console.log('📊 Result:', result);

  } catch (error) {
    console.error('❌ Test error:', error);
  }
}

testSingleSMS();