const nodemailer = require('nodemailer');
const Appointment = require('../models/Appointment');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER || 'unityhospital@gmail.com',
    pass: process.env.SMTP_PASS || 'unitypass2026'
  }
});

// Verify transporter on startup (optional)
transporter.verify((error, success) => {
  if (error) {
console.error('Email transporter error - add real SMTP_USER/SMTP_PASS:', error.message);
  } else {
    console.log('Email server ready');
  }
});

async function sendAppointmentConfirmation(userEmail, appointment) {
  const doctor = appointment.doctor;
  const patient = appointment.patient; // populated

  const appointmentDateTime = new Date(`${appointment.appointmentDate.toISOString().split('T')[0]}T${appointment.appointmentTime}:00`);
  const formattedDate = appointmentDateTime.toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });

  const mailOptions = {
    from: `"Unity Hospital" <${process.env.FROM_EMAIL || process.env.SMTP_USER}>`,
    to: userEmail,
    replyTo: process.env.FROM_EMAIL || process.env.SMTP_USER,
    subject: `Appointment Confirmation #${appointment._id.toString().slice(-6).toUpperCase()} - Unity Hospital`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #28a745; color: white; padding: 20px; text-align: center; }
    .content { padding: 20px; background: #f9f9f9; }
    .appointment-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
    .doctor-info { background: #e8f5e8; padding: 15px; border-left: 5px solid #28a745; }
    .hospital-info { background: #f0f8ff; padding: 15px; border-radius: 5px; }
    .footer { text-align: center; padding: 20px; font-size: 0.9em; color: #666; }
    .emergency { border-left-color: #dc3545 !important; background: #fff5f5 !important; }
  </style>
</head>
<body>
  <div class="header">
    <h1>🩺 Unity Hospital</h1>
    <p>Appointment Confirmation</p>
  </div>
  
  <div class="content">
    <p>Dear <strong>${patient.name}</strong>,</p>
    
    <p>Your appointment has been successfully booked!</p>
    
    <div class="appointment-details ${appointment.priority === 'emergency' ? 'emergency' : ''}">
      <h2>📅 Appointment Details</h2>
      <p><strong>Confirmation ID:</strong> ${appointment._id.toString().slice(-6).toUpperCase()}</p>
      <p><strong>Date &amp; Time:</strong> ${formattedDate}</p>
      <p><strong>Doctor:</strong> ${doctor.name}</p>
      <p><strong>Specialization:</strong> ${doctor.specialization}</p>
      <p><strong>Priority:</strong> <span style="color: ${appointment.priority === 'emergency' ? '#dc3545' : '#28a745'};">${appointment.priority.toUpperCase()}${appointment.priority === 'emergency' ? ' 🚨' : ''}</span></p>
      <p><strong>Consultation Fee:</strong> ₹${appointment.consultationFee}</p>
      <p><strong>Symptoms Reported:</strong> ${appointment.symptoms}</p>
      <p><strong>Status:</strong> ${appointment.status.toUpperCase()}</p>
    </div>
    
    <div class="doctor-info">
      <h3>👨‍⚕️ Doctor Contact</h3>
      <p><strong>Dr. ${doctor.name}</strong><br>
      ${doctor.phone ? `Phone: ${doctor.phone}<br>` : ''}${doctor.email ? `Email: ${doctor.email}` : ''}</p>
    </div>
    
    <div class="hospital-info">
      <h3>🏥 Hospital Information</h3>
      <p><strong>Unity Hospital</strong><br>
      Hyderabad, India<br>
      Phone: 886 666 00555<br>
      Email: unityhospital@gmail.com</p>
    </div>
    
    <p>Please arrive 15 minutes early. Bring valid ID and any relevant medical reports.</p>
    <p>You can view/manage your appointment in your patient dashboard.</p>
    
    ${appointment.priority === 'emergency' ? '<p style="color: #dc3545; font-weight: bold;">🚨 EMERGENCY APPOINTMENT - Please proceed to the hospital immediately!</p>' : ''}
  </div>
  
  <div class="footer">
    <p>This is an automated message from Unity Hospital. Please do not reply to this email.</p>
    <p>© 2026 Unity Hospital. All rights reserved.</p>
  </div>
</body>
</html>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Appointment email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send appointment email:', error);
    // Don't fail booking on email error
    return { success: false, error: error.message };
  }
}

module.exports = { sendAppointmentConfirmation };
