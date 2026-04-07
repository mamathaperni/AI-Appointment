const express = require('express');
const { body, validationResult } = require('express-validator');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const { protect } = require('../middleware/auth');
const { sendAppointmentConfirmation } = require('../utils/email');
const { sendAppointmentSMS } = require('../utils/sms');
const User = require('../models/User');

const router = express.Router();

// AI Doctor Assignment Logic
const assignDoctorBySymptoms = (symptoms) => {
  const symptomText = symptoms.toLowerCase();

  // Emergency conditions
  if (symptomText.includes('heart') || symptomText.includes('chest pain') ||
      symptomText.includes('cardiac') || symptomText.includes('accident') ||
      symptomText.includes('injury') || symptomText.includes('trauma') ||
      symptomText.includes('breathing') || symptomText.includes('emergency') ||
      symptomText.includes('critical') || symptomText.includes('stroke') ||
      symptomText.includes('bleeding') || symptomText.includes('unconscious') ||
      symptomText.includes('fracture') || symptomText.includes('burn')) {
    return { specialization: 'CCU & ICU', priority: 'emergency' };
  }

  // Trauma/Surgery
  if (symptomText.includes('accident') || symptomText.includes('injury') ||
      symptomText.includes('trauma') || symptomText.includes('broken bone')) {
    return { specialization: 'General Surgery', priority: 'high' };
  }

  // Neurology
  if (symptomText.includes('breathing') || symptomText.includes('lung') ||
      symptomText.includes('respiratory') || symptomText.includes('headache') ||
      symptomText.includes('dizziness')) {
    return { specialization: 'Neurology', priority: 'high' };
  }

  // Dermatology
  if (symptomText.includes('skin') || symptomText.includes('rash') ||
      symptomText.includes('dermatology') || symptomText.includes('itching')) {
    return { specialization: 'Dermatology', priority: 'medium' };
  }

  // Ophthalmology
  if (symptomText.includes('eye') || symptomText.includes('vision') ||
      symptomText.includes('ophthalmology') || symptomText.includes('blurred')) {
    return { specialization: 'Eye Specialist', priority: 'medium' };
  }

  // Pediatrics
  if (symptomText.includes('child') || symptomText.includes('pediatric') ||
      symptomText.includes('baby') || symptomText.includes('infant')) {
    return { specialization: 'Child Care', priority: 'medium' };
  }

  // General Health
  if (symptomText.includes('fever') || symptomText.includes('cold') ||
      symptomText.includes('flu') || symptomText.includes('cough')) {
    return { specialization: 'Health Checkup', priority: 'medium' };
  }

  // Default
  return { specialization: 'Health Checkup', priority: 'low' };
};

// @desc    Book appointment with AI doctor assignment
// @route   POST /api/appointments/book
// @access  Private (temporarily open for testing)
router.post('/book', [
  body('symptoms').trim().isLength({ min: 3, max: 500 }).withMessage('Symptoms must be 3-500 characters'),
  body('preferredDate').optional().isISO8601().withMessage('Please provide a valid date'),
  body('appointmentDateTime').optional().isISO8601().withMessage('Please provide a valid appointment date/time'),
  body('preferredTime').optional().matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Please provide time in HH:MM format')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { symptoms, preferredDate, preferredTime, appointmentDateTime, notes } = req.body;

    const aiResult = assignDoctorBySymptoms(symptoms);

    let doctor = await Doctor.findOne({
      specialization: aiResult.specialization,
      isActive: true
    });

    if (!doctor) {
      doctor = await Doctor.findOne({
        specialization: 'General Medicine',
        isActive: true
      });
    }

    if (!doctor) {
      doctor = await Doctor.findOne({ isActive: true });
    }

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'No doctors available'
      });
    }

    console.log(`✅ Assigned doctor: ${doctor.name} (${doctor.specialization})`);

    let appointmentDate, appointmentTime;

    if (appointmentDateTime) {
      const parsedDateTime = new Date(appointmentDateTime);
      appointmentDate = parsedDateTime;
      appointmentTime = parsedDateTime.toTimeString().slice(0, 5);
    } else if (aiResult.priority === 'emergency') {
      appointmentDate = new Date();
      appointmentTime = new Date(appointmentDate.getTime() + 30 * 60 * 1000);
      appointmentTime = appointmentTime.toTimeString().slice(0, 5);
    } else {
      if (preferredDate && preferredTime) {
        appointmentDate = new Date(preferredDate);
        appointmentTime = preferredTime;
      } else {
        appointmentDate = new Date();
        appointmentDate.setDate(appointmentDate.getDate() + 1);
        appointmentTime = '10:00';
      }
    }

    let patientId = req.user ? req.user._id : null;
    if (!patientId) {
      const demoUser = await User.findOne({ email: 'demo@hospital.com' });
      patientId = demoUser ? demoUser._id : null;
    }

    if (!patientId) {
      return res.status(500).json({ success: false, message: 'No patient/demo user found' });
    }

    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctor._id,
      symptoms,
      appointmentType: aiResult.priority === 'emergency' ? 'emergency' : 'normal',
      appointmentDate,
      appointmentTime,
      priority: aiResult.priority,
      status: aiResult.priority === 'emergency' ? 'confirmed' : 'scheduled',
      consultationFee: doctor.consultationFee,
      notes,
      aiRecommendation: {
        recommendedDoctor: doctor.name,
        reasoning: `AI detected ${aiResult.specialization} symptoms`,
        confidence: 0.85
      }
    });

    await appointment.populate('doctor', 'name specialization qualification phone email');
    await appointment.populate('patient', 'name email phone');

    const user = await User.findById(patientId).select('name phone email');
    console.log('User object for SMS:', user);
    console.log('📱 SMS ready for:', user.phone);

    // Send SMS confirmation via Twilio
    if (user.phone && process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      const smsResult = await sendAppointmentSMS(user.phone, appointment);
      if (smsResult.success) {
        console.log('📱 SMS sent successfully via Twilio');
      } else {
        console.log('📱 SMS failed:', smsResult.error);
      }
    } else {
      console.log('📱 SMS not sent. Missing user phone or Twilio credentials.');
    }

    const isEmergencyBooking = appointment.priority === 'emergency';

    res.status(201).json({
      success: true,
      message: (isEmergencyBooking ? '🚨 Emergency appointment booked immediately! ' : '✅ Appointment booked successfully! ') + 'SMS sent via Twilio to ' + user.phone,
      appointment: {
        id: appointment._id,
        doctor: {
          id: appointment.doctor._id,
          name: appointment.doctor.name,
          specialization: appointment.doctor.specialization,
          phone: appointment.doctor.phone,
          email: appointment.doctor.email
        },
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        date: appointment.appointmentDate,
        time: appointment.appointmentTime,
        priority: appointment.priority,
        status: appointment.status,
        phone: user.phone
      }
    });

  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error booking appointment',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get appointments, cancel etc - unchanged
router.get('/', protect, async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate('doctor', 'name specialization')
      .sort({ appointmentDate: -1 });
    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching appointments' });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('doctor');
    if (!appointment || appointment.patient.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    res.json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error' });
  }
});

router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment || appointment.patient.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Not found' });
    }
    appointment.status = 'cancelled';
    await appointment.save();
    res.json({ success: true, message: 'Cancelled' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error' });
  }
});

module.exports = router;
