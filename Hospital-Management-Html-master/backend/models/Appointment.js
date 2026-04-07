const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Please specify patient']
  },
  doctor: {
    type: mongoose.Schema.ObjectId,
    ref: 'Doctor',
    required: [true, 'Please specify doctor']
  },
  symptoms: {
    type: String,
    required: [true, 'Please describe symptoms'],
    maxlength: [500, 'Symptoms description cannot exceed 500 characters']
  },
  appointmentType: {
    type: String,
    enum: ['emergency', 'normal', 'follow-up', 'consultation'],
    default: 'normal'
  },
  appointmentDate: {
    type: Date,
    required: [true, 'Please specify appointment date']
  },
  appointmentTime: {
    type: String,
    required: [true, 'Please specify appointment time']
  },
  duration: {
    type: Number,
    default: 30, // minutes
    min: [15, 'Appointment duration cannot be less than 15 minutes'],
    max: [120, 'Appointment duration cannot exceed 2 hours']
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'emergency'],
    default: 'medium'
  },
  consultationFee: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  diagnosis: {
    type: String,
    maxlength: [1000, 'Diagnosis cannot exceed 1000 characters']
  },
  prescription: [{
    medicine: {
      type: String,
      required: true
    },
    dosage: String,
    frequency: String,
    duration: String,
    instructions: String
  }],
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  followUpRequired: {
    type: Boolean,
    default: false
  },
  followUpDate: Date,
  aiRecommendation: {
    recommendedDoctor: String,
    reasoning: String,
    confidence: {
      type: Number,
      min: 0,
      max: 1
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for appointment end time
appointmentSchema.virtual('endTime').get(function() {
  const [hours, minutes] = this.appointmentTime.split(':').map(Number);
  const startDateTime = new Date(this.appointmentDate);
  startDateTime.setHours(hours, minutes, 0, 0);
  startDateTime.setMinutes(startDateTime.getMinutes() + this.duration);
  return startDateTime.toTimeString().slice(0, 5);
});

// Index for efficient queries
appointmentSchema.index({ patient: 1, appointmentDate: -1 });
appointmentSchema.index({ doctor: 1, appointmentDate: -1 });
appointmentSchema.index({ appointmentDate: 1, status: 1 });

// Pre-save middleware to set priority based on symptoms
appointmentSchema.pre('save', function(next) {
  const emergencyKeywords = ['heart', 'accident', 'breathing', 'emergency', 'critical', 'chest pain', 'stroke', 'bleeding', 'trauma', 'unconscious', 'fracture', 'burn', 'injury'];
  const highPriorityKeywords = ['fever', 'pain', 'injury', 'bleeding'];

  const symptoms = this.symptoms.toLowerCase();

  if (emergencyKeywords.some(keyword => symptoms.includes(keyword))) {
    this.priority = 'emergency';
    this.appointmentType = 'emergency';
    if (!this.status || this.status === 'scheduled') {
      this.status = 'confirmed';
    }
  } else if (highPriorityKeywords.some(keyword => symptoms.includes(keyword))) {
    this.priority = 'high';
  }

  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);