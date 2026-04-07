const express = require('express');
const Doctor = require('../models/Doctor');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    // Build query
    let query = { isActive: true };

    // Search functionality
    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    // Filter by specialization
    if (req.query.specialization) {
      query.specialization = req.query.specialization;
    }

    // Filter by department
    if (req.query.department) {
      query.department = req.query.department;
    }

    // Sort options
    let sortOptions = {};
    if (req.query.sort === 'rating') {
      sortOptions = { rating: -1 };
    } else if (req.query.sort === 'experience') {
      sortOptions = { experience: -1 };
    } else if (req.query.sort === 'fee') {
      sortOptions = { consultationFee: 1 };
    } else {
      sortOptions = { name: 1 };
    }

    const doctors = await Doctor.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const total = await Doctor.countDocuments(query);

    res.json({
      success: true,
      count: doctors.length,
      total,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        limit
      },
      doctors: doctors.map(doctor => ({
        id: doctor._id,
        name: doctor.name,
        specialization: doctor.specialization,
        qualification: doctor.qualification,
        experience: doctor.experience,
        consultationFee: doctor.consultationFee,
        department: doctor.department,
        rating: doctor.rating,
        totalReviews: doctor.totalReviews,
        languages: doctor.languages,
        availability: doctor.availability,
        bio: doctor.bio
      }))
    });
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting doctors'
    });
  }
});

// @desc    Get single doctor
// @route   GET /api/doctors/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor || !doctor.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      doctor: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        phone: doctor.phone,
        specialization: doctor.specialization,
        qualification: doctor.qualification,
        experience: doctor.experience,
        licenseNumber: doctor.licenseNumber,
        department: doctor.department,
        consultationFee: doctor.consultationFee,
        languages: doctor.languages,
        availability: doctor.availability,
        bio: doctor.bio,
        achievements: doctor.achievements,
        rating: doctor.rating,
        totalReviews: doctor.totalReviews,
        profileImage: doctor.profileImage
      }
    });
  } catch (error) {
    console.error('Get doctor error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting doctor'
    });
  }
});

// @desc    Get doctor specializations
// @route   GET /api/doctors/specializations
// @access  Public
router.get('/specializations/list', async (req, res) => {
  try {
    const specializations = await Doctor.distinct('specialization', { isActive: true });

    res.json({
      success: true,
      specializations: specializations.sort()
    });
  } catch (error) {
    console.error('Get specializations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting specializations'
    });
  }
});

// @desc    Get doctor departments
// @route   GET /api/doctors/departments
// @access  Public
router.get('/departments/list', async (req, res) => {
  try {
    const departments = await Doctor.distinct('department', { isActive: true });

    res.json({
      success: true,
      departments: departments.sort()
    });
  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting departments'
    });
  }
});

// @desc    Add new doctor (Admin only)
// @route   POST /api/doctors
// @access  Private/Admin
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Doctor added successfully',
      doctor
    });
  } catch (error) {
    console.error('Add doctor error:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Doctor with this email or license number already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error adding doctor'
    });
  }
});

// @desc    Update doctor (Admin only)
// @route   PUT /api/doctors/:id
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      message: 'Doctor updated successfully',
      doctor
    });
  } catch (error) {
    console.error('Update doctor error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating doctor'
    });
  }
});

// @desc    Delete doctor (Admin only)
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Soft delete - mark as inactive
    doctor.isActive = false;
    await doctor.save();

    res.json({
      success: true,
      message: 'Doctor deactivated successfully'
    });
  } catch (error) {
    console.error('Delete doctor error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting doctor'
    });
  }
});

module.exports = router;