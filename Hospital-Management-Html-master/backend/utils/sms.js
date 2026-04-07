const twilio = require('twilio');
const axios = require('axios');

async function sendAppointmentSMS(phoneNumber, appointment) {
  const doctor = appointment.doctor;

  const appointmentDateTime = new Date(
    `${appointment.appointmentDate.toISOString().split('T')[0]}T${appointment.appointmentTime}:00`
  );

  const formattedDate = appointmentDateTime.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const message = `Unity Hospital Appointment Confirmed
Dr ${doctor.name}
Date: ${formattedDate}
Fee: ₹${appointment.consultationFee}`;

  let formattedPhone = phoneNumber.trim();

  try {
    // ✅ Improved phone validation (supports +91 or normal number)
    if (!formattedPhone.startsWith('+')) {
      // Accept any 10-digit number and add +91 prefix
      if (/^[0-9]{10}$/.test(formattedPhone)) {
        formattedPhone = '+91' + formattedPhone;
      } else {
        console.error('❌ Invalid phone number:', phoneNumber);
        return { success: false, error: 'Invalid phone number format' };
      }
    }

    // ✅ Check SMS service config (Fast2SMS first, then Twilio)
    const hasFast2SMS = process.env.FAST2SMS_API_KEY;
    const hasTwilio = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER;

    if (!hasFast2SMS && !hasTwilio) {
      console.error('❌ No SMS service configured (neither Fast2SMS nor Twilio)');
      return { success: false, error: 'SMS service not configured' };
    }

    // ✅ DEMO MODE check (only logs, no SMS)
    if (process.env.DEMO_MODE === 'true') {
      console.log('📱 DEMO MODE: SMS would be sent');
      console.log('📥 To:', formattedPhone);
      console.log('📄 Message:', message);
      return { success: true, message: 'Demo mode - SMS not sent' };
    }

    let smsResult;

    // Try Fast2SMS first (free, India-only)
    if (hasFast2SMS) {
      try {
        console.log('📤 Sending via Fast2SMS...');
        const fast2smsResponse = await axios.post('https://www.fast2sms.com/dev/bulkV2', {
          route: 'q',
          message: message,
          language: 'english',
          flash: 0,
          numbers: formattedPhone.replace('+91', '') // Fast2SMS expects numbers without +91
        }, {
          headers: {
            'authorization': process.env.FAST2SMS_API_KEY,
            'Content-Type': 'application/json'
          }
        });

        if (fast2smsResponse.data.return) {
          console.log('✅ SMS sent via Fast2SMS');
          smsResult = {
            success: true,
            provider: 'Fast2SMS',
            message: 'SMS sent successfully via Fast2SMS'
          };
        } else {
          throw new Error('Fast2SMS API returned false');
        }
      } catch (fast2smsError) {
        console.error('❌ Fast2SMS failed:', fast2smsError.message);
        smsResult = null; // Will try Twilio as fallback
      }
    }

    // Fallback to Twilio if Fast2SMS failed or not configured
    if (!smsResult && hasTwilio) {
      try {
        console.log('📤 Sending via Twilio (fallback)...');
        const client = twilio(
          process.env.TWILIO_ACCOUNT_SID,
          process.env.TWILIO_AUTH_TOKEN
        );

        console.log("📤 From:", process.env.TWILIO_PHONE_NUMBER);
        console.log("📥 To:", formattedPhone);

        const smsResponse = await client.messages.create({
          body: message,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: formattedPhone
        });

        console.log("✅ SMS sent successfully via Twilio:", smsResponse.sid);
        smsResult = {
          success: true,
          provider: 'Twilio',
          sid: smsResponse.sid,
          message: 'SMS sent successfully via Twilio'
        };
      } catch (twilioError) {
        console.error('❌ Twilio failed:', twilioError.message);
        smsResult = {
          success: false,
          error: `Both Fast2SMS and Twilio failed. Fast2SMS: ${hasFast2SMS ? 'configured' : 'not configured'}, Twilio: ${twilioError.message}`
        };
      }
    }

    if (!smsResult) {
      return {
        success: false,
        error: 'No SMS provider available or all providers failed'
      };
    }

    return smsResult;

  } catch (error) {
    const errorMsg = error.message || error;
    console.error(`❌ SMS Error:`, errorMsg);

    return {
      success: false,
      error: errorMsg
    };
  }
}

// Bulk SMS function for sending to multiple registered users
async function sendBulkSMS(phoneNumbers, message) {
  const results = [];
  let successCount = 0;
  let failCount = 0;

  console.log(`📤 Starting bulk SMS to ${phoneNumbers.length} numbers...`);

  for (const phoneNumber of phoneNumbers) {
    try {
      let formattedPhone = phoneNumber.trim();

      // Format phone number
      if (!formattedPhone.startsWith('+')) {
        if (/^[6-9][0-9]{9}$/.test(formattedPhone)) {
          formattedPhone = '+91' + formattedPhone;
        } else {
          console.error('❌ Invalid phone number:', phoneNumber);
          results.push({ phone: phoneNumber, success: false, error: 'Invalid phone number format' });
          failCount++;
          continue;
        }
      }

      // Check SMS service config
      const hasFast2SMS = process.env.FAST2SMS_API_KEY;
      const hasTwilio = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER;

      if (!hasFast2SMS && !hasTwilio) {
        console.error('❌ No SMS service configured');
        results.push({ phone: phoneNumber, success: false, error: 'SMS service not configured' });
        failCount++;
        continue;
      }

      // DEMO MODE check
      if (process.env.DEMO_MODE === 'true') {
        console.log('📱 DEMO MODE: SMS would be sent');
        console.log('📥 To:', formattedPhone);
        console.log('📄 Message:', message);
        results.push({ phone: phoneNumber, success: true, message: 'Demo mode - SMS not sent' });
        successCount++;
        continue;
      }

      let smsSent = false;
      let errorMsg = '';

      // Try Fast2SMS first
      if (hasFast2SMS && !smsSent) {
        try {
          console.log(`📤 Sending to ${formattedPhone} via Fast2SMS...`);
          const fast2smsResponse = await axios.post('https://www.fast2sms.com/dev/bulkV2', {
            route: 'q',
            message: message,
            language: 'english',
            flash: 0,
            numbers: formattedPhone.replace('+91', '')
          }, {
            headers: {
              'authorization': process.env.FAST2SMS_API_KEY,
              'Content-Type': 'application/json'
            }
          });

          if (fast2smsResponse.data.return) {
            console.log(`✅ SMS sent to ${formattedPhone} via Fast2SMS`);
            results.push({ phone: phoneNumber, success: true, provider: 'Fast2SMS' });
            successCount++;
            smsSent = true;
          } else {
            errorMsg = 'Fast2SMS API returned false';
          }
        } catch (fast2smsError) {
          errorMsg = `Fast2SMS: ${fast2smsError.message}`;
          console.error(`❌ Fast2SMS failed for ${phoneNumber}:`, fast2smsError.message);
        }
      }

      // Fallback to Twilio
      if (!smsSent && hasTwilio) {
        try {
          console.log(`📤 Sending to ${formattedPhone} via Twilio...`);
          const client = twilio(
            process.env.TWILIO_ACCOUNT_SID,
            process.env.TWILIO_AUTH_TOKEN
          );

          const smsResponse = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: formattedPhone
          });

          console.log(`✅ SMS sent to ${formattedPhone} via Twilio:`, smsResponse.sid);
          results.push({ phone: phoneNumber, success: true, provider: 'Twilio', sid: smsResponse.sid });
          successCount++;
          smsSent = true;
        } catch (twilioError) {
          errorMsg += ` Twilio: ${twilioError.message}`;
          console.error(`❌ Twilio failed for ${phoneNumber}:`, twilioError.message);
        }
      }

      if (!smsSent) {
        results.push({ phone: phoneNumber, success: false, error: errorMsg || 'All SMS providers failed' });
        failCount++;
      }

    } catch (error) {
      const errorMsg = error.message || error;
      console.error(`❌ SMS Error for ${phoneNumber}:`, errorMsg);
      results.push({ phone: phoneNumber, success: false, error: errorMsg });
      failCount++;
    }
  }

  console.log(`📊 Bulk SMS completed: ${successCount} success, ${failCount} failed`);

  return {
    total: phoneNumbers.length,
    success: successCount,
    failed: failCount,
    results: results
  };
}

module.exports = { sendAppointmentSMS, sendBulkSMS };