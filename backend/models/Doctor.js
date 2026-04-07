const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add doctor name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please add email'],
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Please add phone number']
  },
  specialization: {
    type: String,
    required: [true, 'Please add specialization'],
    enum: [
      'General Medicine',
      'Cardiology',
      'Neurology',
      'Orthopedics',
      'Dermatology',
      'Ophthalmology',
      'Pediatrics',
      'Emergency Medicine',
      'CCU & ICU',
      'General Surgery',
      'Eye Specialist',
      'Health Checkup',
      'Child Care'
    ]
  },
  qualification: {
    type: String,
    required: [true, 'Please add qualification']
  },
  experience: {
    type: Number,
    required: [true, 'Please add years of experience'],
    min: [0, 'Experience cannot be negative']
  },
  licenseNumber: {
    type: String,
    required: [true, 'Please add medical license number'],
    unique: true
  },
  department: {
    type: String,
    required: [true, 'Please add department']
  },
  consultationFee: {
    type: Number,
    required: [true, 'Please add consultation fee'],
    min: [0, 'Fee cannot be negative']
  },
  availability: {
    monday: { start: String, end: String, available: Boolean },
    tuesday: { start: String, end: String, available: Boolean },
    wednesday: { start: String, end: String, available: Boolean },
    thursday: { start: String, end: String, available: Boolean },
    friday: { start: String, end: String, available: Boolean },
    saturday: { start: String, end: String, available: Boolean },
    sunday: { start: String, end: String, available: Boolean }
  },
  languages: [{
    type: String,
    enum: ['English', 'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati', 'Punjabi']
  }],
  profileImage: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot be more than 500 characters']
  },
  achievements: [{
    title: String,
    year: Number,
    description: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full profile
doctorSchema.virtual('fullProfile').get(function() {
  return {
    name: this.name,
    specialization: this.specialization,
    qualification: this.qualification,
    experience: this.experience,
    rating: this.rating,
    consultationFee: this.consultationFee
  };
});

// Index for search
doctorSchema.index({ name: 'text', specialization: 'text', department: 'text' });

module.exports = mongoose.model('Doctor', doctorSchema);