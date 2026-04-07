const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { sendBulkSMS } = require('../utils/sms');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Send bulk SMS to all registered users
// @route   POST /api/notifications/bulk-sms
// @access  Private/Admin
router.post('/bulk-sms', [
  body('message').trim().isLength({ min: 1, max: 160 }).withMessage('Message must be 1-160 characters'),
  body('userType').optional().isIn(['all', 'patients']).withMessage('userType must be "all" or "patients"')
], protect, authorize('admin'), async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { message, userType = 'all' } = req.body;

    // Get all registered phone numbers
    let users;
    if (userType === 'patients') {
      // Filter by patients only (exclude admin users)
      users = await User.find({ role: 'patient' }).select('phone name');
    } else {
      // Send to all registered users
      users = await User.find({}).select('phone name');
    }

    if (!users || users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No registered users found'
      });
    }

    // Extract unique phone numbers (remove duplicates)
    const phoneNumbers = [...new Set(users.map(user => user.phone).filter(phone => phone && phone.trim() !== ''))];

    console.log(`📤 Found ${users.length} users, ${phoneNumbers.length} unique phone numbers`);

    if (phoneNumbers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No valid phone numbers found'
      });
    }

    console.log(`📤 Sending bulk SMS to ${phoneNumbers.length} users...`);

    // Send bulk SMS
    const smsResult = await sendBulkSMS(phoneNumbers, message);

    res.status(200).json({
      success: true,
      message: `Bulk SMS sent to ${smsResult.success} out of ${smsResult.total} users`,
      results: {
        total: smsResult.total,
        success: smsResult.success,
        failed: smsResult.failed
      }
    });

  } catch (error) {
    console.error('Bulk SMS error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error sending bulk SMS',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @desc    Get count of registered users with phone numbers
// @route   GET /api/notifications/user-count
// @access  Private/Admin
router.get('/user-count', protect, authorize('admin'), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const usersWithPhones = await User.countDocuments({ phone: { $exists: true, $ne: '' } });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        usersWithPhones
      }
    });

  } catch (error) {
    console.error('User count error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting user count'
    });
  }
});

module.exports = router;