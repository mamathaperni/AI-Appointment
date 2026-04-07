const express = require('express');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all patients (Admin only)
// @route   GET /api/patients
// @access  Private/Admin
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const patients = await User.find({ role: 'patient' })
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments({ role: 'patient' });

    res.json({
      success: true,
      count: patients.length,
      total,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        limit
      },
      patients: patients.map(patient => ({
        id: patient._id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        dateOfBirth: patient.dateOfBirth,
        gender: patient.gender,
        address: patient.address,
        emergencyContact: patient.emergencyContact,
        medicalHistory: patient.medicalHistory,
        isActive: patient.isActive,
        lastLogin: patient.lastLogin,
        createdAt: patient.createdAt
      }))
    });
  } catch (error) {
    console.error('Get patients error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting patients'
    });
  }
});

// @desc    Get single patient
// @route   GET /api/patients/:id
// @access  Private (Own profile or Admin)
router.get('/:id', protect, async (req, res) => {
  try {
    const patient = await User.findById(req.params.id).select('-password');

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    // Check if user can access this profile
    if (patient._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this patient profile'
      });
    }

    // Get patient's appointment statistics
    const appointmentStats = await Appointment.aggregate([
      { $match: { patient: patient._id } },
      {
        $group: {
          _id: null,
          totalAppointments: { $sum: 1 },
          completedAppointments: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          upcomingAppointments: {
            $sum: { $cond: [{ $eq: ['$status', 'confirmed'] }, 1, 0] }
          }
        }
      }
    ]);

    const stats = appointmentStats[0] || {
      totalAppointments: 0,
      completedAppointments: 0,
      upcomingAppointments: 0
    };

    res.json({
      success: true,
      patient: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        dateOfBirth: patient.dateOfBirth,
        gender: patient.gender,
        address: patient.address,
        emergencyContact: patient.emergencyContact,
        medicalHistory: patient.medicalHistory,
        isActive: patient.isActive,
        lastLogin: patient.lastLogin,
        createdAt: patient.createdAt,
        age: patient.age,
        statistics: stats
      }
    });
  } catch (error) {
    console.error('Get patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting patient'
    });
  }
});

// @desc    Update patient profile
// @route   PUT /api/patients/:id
// @access  Private (Own profile or Admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const patient = await User.findById(req.params.id);

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    // Check if user can update this profile
    if (patient._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this patient profile'
      });
    }

    // Fields that can be updated
    const allowedFields = [
      'name', 'phone', 'address', 'emergencyContact', 'medicalHistory'
    ];

    const updates = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const updatedPatient = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    }).select('-password');

    res.json({
      success: true,
      message: 'Patient profile updated successfully',
      patient: {
        id: updatedPatient._id,
        name: updatedPatient.name,
        email: updatedPatient.email,
        phone: updatedPatient.phone,
        address: updatedPatient.address,
        emergencyContact: updatedPatient.emergencyContact,
        medicalHistory: updatedPatient.medicalHistory
      }
    });
  } catch (error) {
    console.error('Update patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating patient'
    });
  }
});

// @desc    Add medical history entry
// @route   POST /api/patients/:id/medical-history
// @access  Private (Own profile or Admin)
router.post('/:id/medical-history', protect, async (req, res) => {
  try {
    const patient = await User.findById(req.params.id);

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    // Check if user can update this profile
    if (patient._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this patient profile'
      });
    }

    const { condition, diagnosisDate, notes } = req.body;

    if (!condition || !diagnosisDate) {
      return res.status(400).json({
        success: false,
        message: 'Condition and diagnosis date are required'
      });
    }

    const newEntry = {
      condition,
      diagnosisDate: new Date(diagnosisDate),
      notes: notes || ''
    };

    patient.medicalHistory.push(newEntry);
    await patient.save();

    res.status(201).json({
      success: true,
      message: 'Medical history entry added successfully',
      entry: newEntry
    });
  } catch (error) {
    console.error('Add medical history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error adding medical history'
    });
  }
});

// @desc    Get patient's appointments
// @route   GET /api/patients/:id/appointments
// @access  Private (Own profile or Admin)
router.get('/:id/appointments', protect, async (req, res) => {
  try {
    const patient = await User.findById(req.params.id);

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    // Check if user can access this data
    if (patient._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this patient\'s appointments'
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const appointments = await Appointment.find({ patient: req.params.id })
      .populate('doctor', 'name specialization qualification')
      .sort({ appointmentDate: -1, appointmentTime: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Appointment.countDocuments({ patient: req.params.id });

    res.json({
      success: true,
      count: appointments.length,
      total,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        limit
      },
      appointments: appointments.map(apt => ({
        id: apt._id,
        symptoms: apt.symptoms,
        appointmentDate: apt.appointmentDate,
        appointmentTime: apt.appointmentTime,
        status: apt.status,
        priority: apt.priority,
        diagnosis: apt.diagnosis,
        prescription: apt.prescription,
        doctor: apt.doctor,
        createdAt: apt.createdAt
      }))
    });
  } catch (error) {
    console.error('Get patient appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting patient appointments'
    });
  }
});

// @desc    Deactivate patient account (Admin only)
// @route   DELETE /api/patients/:id
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const patient = await User.findById(req.params.id);

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    patient.isActive = false;
    await patient.save();

    res.json({
      success: true,
      message: 'Patient account deactivated successfully'
    });
  } catch (error) {
    console.error('Deactivate patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deactivating patient'
    });
  }
});

module.exports = router;