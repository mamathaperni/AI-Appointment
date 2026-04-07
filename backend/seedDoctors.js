const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
require('dotenv').config();

const doctors = [
  {
    name: "Dr. Jeel Patel",
    email: "jeel.patel@unityhospital.com",
    phone: "8866600001",
    specialization: "CCU & ICU",
    qualification: "MBBS",
    experience: 8,
    licenseNumber: "MCI123456",
    department: "Critical Care",
    consultationFee: 1500,
    languages: ["English", "Hindi"],
    availability: {
      monday: { start: "09:00", end: "17:00", available: true },
      tuesday: { start: "09:00", end: "17:00", available: true },
      wednesday: { start: "09:00", end: "17:00", available: true },
      thursday: { start: "09:00", end: "17:00", available: true },
      friday: { start: "09:00", end: "17:00", available: true },
      saturday: { start: "10:00", end: "14:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "Specialist in critical care and emergency medicine with 8 years of experience.",
    rating: 4.8,
    totalReviews: 156
  },
  {
    name: "Dr. Dhruv Shah",
    email: "dhruv.shah@unityhospital.com",
    phone: "8866600002",
    specialization: "General Surgery",
    qualification: "MBBS, MS, DNB",
    experience: 12,
    licenseNumber: "MCI123457",
    department: "Surgery",
    consultationFee: 2000,
    languages: ["English", "Hindi", "Gujarati"],
    availability: {
      monday: { start: "08:00", end: "16:00", available: true },
      tuesday: { start: "08:00", end: "16:00", available: true },
      wednesday: { start: "08:00", end: "16:00", available: true },
      thursday: { start: "08:00", end: "16:00", available: true },
      friday: { start: "08:00", end: "16:00", available: true },
      saturday: { start: "09:00", end: "13:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "Experienced general surgeon specializing in laparoscopic procedures.",
    rating: 4.9,
    totalReviews: 203
  },
  {
    name: "Dr. Sahil Achhava",
    email: "sahil.achhava@unityhospital.com",
    phone: "8866600003",
    specialization: "Neurology",
    qualification: "MBBS",
    experience: 10,
    licenseNumber: "MCI123458",
    department: "Neurology",
    consultationFee: 1800,
    languages: ["English", "Hindi"],
    availability: {
      monday: { start: "10:00", end: "18:00", available: true },
      tuesday: { start: "10:00", end: "18:00", available: true },
      wednesday: { start: "10:00", end: "18:00", available: true },
      thursday: { start: "10:00", end: "18:00", available: true },
      friday: { start: "10:00", end: "18:00", available: true },
      saturday: { start: "11:00", end: "15:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "Neurologist with expertise in stroke management and neurological disorders.",
    rating: 4.7,
    totalReviews: 128
  },
  {
    name: "Dr. Yagnesh Patel",
    email: "yagnesh.patel@unityhospital.com",
    phone: "8866600004",
    specialization: "Dermatology",
    qualification: "MD",
    experience: 7,
    licenseNumber: "MCI123459",
    department: "Dermatology",
    consultationFee: 1200,
    languages: ["English", "Hindi", "Gujarati"],
    availability: {
      monday: { start: "09:00", end: "17:00", available: true },
      tuesday: { start: "09:00", end: "17:00", available: true },
      wednesday: { start: "09:00", end: "17:00", available: true },
      thursday: { start: "09:00", end: "17:00", available: true },
      friday: { start: "09:00", end: "17:00", available: true },
      saturday: { start: "10:00", end: "14:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "Dermatologist specializing in cosmetic dermatology and skin disorders.",
    rating: 4.6,
    totalReviews: 95
  },
  {
    name: "Dr. Namita Bhoj",
    email: "namita.bhoj@unityhospital.com",
    phone: "8866600005",
    specialization: "Eye Specialist",
    qualification: "MBBS, MS, MD",
    experience: 9,
    licenseNumber: "MCI123460",
    department: "Ophthalmology",
    consultationFee: 1300,
    languages: ["English", "Hindi"],
    availability: {
      monday: { start: "09:00", end: "17:00", available: true },
      tuesday: { start: "09:00", end: "17:00", available: true },
      wednesday: { start: "09:00", end: "17:00", available: true },
      thursday: { start: "09:00", end: "17:00", available: true },
      friday: { start: "09:00", end: "17:00", available: true },
      saturday: { start: "10:00", end: "14:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "Ophthalmologist with expertise in cataract surgery and retinal disorders.",
    rating: 4.8,
    totalReviews: 142
  },
  {
    name: "Dr. Harshil Patel",
    email: "harshil.patel@unityhospital.com",
    phone: "8866600006",
    specialization: "Child Care",
    qualification: "Consultant",
    experience: 11,
    licenseNumber: "MCI123461",
    department: "Pediatrics",
    consultationFee: 1000,
    languages: ["English", "Hindi", "Gujarati"],
    availability: {
      monday: { start: "08:00", end: "16:00", available: true },
      tuesday: { start: "08:00", end: "16:00", available: true },
      wednesday: { start: "08:00", end: "16:00", available: true },
      thursday: { start: "08:00", end: "16:00", available: true },
      friday: { start: "08:00", end: "16:00", available: true },
      saturday: { start: "09:00", end: "13:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "Pediatrician specializing in child healthcare and development.",
    rating: 4.9,
    totalReviews: 178
  },
  {
    name: "Dr. Vijeta Kumari",
    email: "vijeta.kumari@unityhospital.com",
    phone: "8866600007",
    specialization: "Health Checkup",
    qualification: "MBBS",
    experience: 6,
    licenseNumber: "MCI123462",
    department: "General Medicine",
    consultationFee: 800,
    languages: ["English", "Hindi"],
    availability: {
      monday: { start: "09:00", end: "17:00", available: true },
      tuesday: { start: "09:00", end: "17:00", available: true },
      wednesday: { start: "09:00", end: "17:00", available: true },
      thursday: { start: "09:00", end: "17:00", available: true },
      friday: { start: "09:00", end: "17:00", available: true },
      saturday: { start: "10:00", end: "14:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "General physician providing comprehensive health checkups and primary care.",
    rating: 4.5,
    totalReviews: 87
  },
  {
    name: "Dr. Harman",
    email: "harman@unityhospital.com",
    phone: "8866600008",
    specialization: "Health Checkup",
    qualification: "MBBS",
    experience: 5,
    licenseNumber: "MCI123463",
    department: "General Medicine",
    consultationFee: 750,
    languages: ["English", "Hindi", "Punjabi"],
    availability: {
      monday: { start: "10:00", end: "18:00", available: true },
      tuesday: { start: "10:00", end: "18:00", available: true },
      wednesday: { start: "10:00", end: "18:00", available: true },
      thursday: { start: "10:00", end: "18:00", available: true },
      friday: { start: "10:00", end: "18:00", available: true },
      saturday: { start: "11:00", end: "15:00", available: true },
      sunday: { start: "00:00", end: "00:00", available: false }
    },
    bio: "General practitioner focused on preventive healthcare and wellness.",
    rating: 4.4,
    totalReviews: 64
  }
];

async function seedDoctors() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hospital_management');
    console.log('✅ Connected to MongoDB');

    // Clear existing doctors
    await Doctor.deleteMany({});
    console.log('🧹 Cleared existing doctors');

    // Insert new doctors
    const insertedDoctors = await Doctor.insertMany(doctors);
    console.log(`✅ Successfully seeded ${insertedDoctors.length} doctors`);

    // Log inserted doctors
    insertedDoctors.forEach(doctor => {
      console.log(`  - ${doctor.name} (${doctor.specialization})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding doctors:', error);
    process.exit(1);
  }
}

// Run seeder if called directly
if (require.main === module) {
  seedDoctors();
}

module.exports = { doctors, seedDoctors };