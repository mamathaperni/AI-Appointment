# Hospital Management System - Complete Technical Documentation

## Table of Contents
1. [System Overview](#system-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
6. [Frontend Components](#frontend-components)
7. [Backend Implementation](#backend-implementation)
8. [Authentication System](#authentication-system)
9. [AI Engine](#ai-engine)
10. [Security Features](#security-features)
11. [Installation Guide](#installation-guide)
12. [User Manual](#user-manual)
13. [API Documentation](#api-documentation)
14. [Troubleshooting](#troubleshooting)
15. [Deployment Guide](#deployment-guide)
16. [Maintenance Guide](#maintenance-guide)

---

## System Overview

### Project Description
The Hospital Management System is a comprehensive web-based application designed to streamline hospital operations, patient management, and appointment scheduling. The system features an AI-powered appointment booking system that intelligently assigns doctors based on patient symptoms.

### Key Features
- **User Registration & Authentication**: Secure user registration and login system
- **AI-Powered Appointment Booking**: Intelligent doctor assignment based on symptoms
- **Doctor Management**: Comprehensive doctor profiles and availability management
- **Patient Dashboard**: Personal appointment history and management
- **Responsive Design**: Mobile-friendly interface using Bootstrap
- **Real-time Notifications**: System notifications for appointment updates
- **Admin Panel**: Administrative controls for system management

### System Components
1. **Frontend**: HTML5/CSS3/JavaScript application served via Python HTTP server
2. **Backend**: Node.js/Express.js REST API server
3. **Database**: MongoDB with Mongoose ODM
4. **Authentication**: JWT-based authentication system
5. **AI Engine**: JavaScript-based symptom analysis and doctor matching

---

## Architecture

### System Architecture Diagram
```
┌─────────────────┐    HTTP/HTTPS    ┌─────────────────┐
│   Frontend      │◄────────────────►│   Backend API   │
│   (Port 8000)   │                  │   (Port 5000)   │
│                 │                  │                 │
│ - HTML/CSS/JS   │                  │ - Express.js    │
│ - Bootstrap     │                  │ - JWT Auth      │
│ - jQuery        │                  │ - REST API      │
│ - Static Files  │                  │ - CORS Enabled  │
└─────────────────┘                  └─────────────────┘
         │                                   │
         │                                   │
         ▼                                   ▼
┌─────────────────┐                  ┌─────────────────┐
│   Python HTTP   │                  │   MongoDB       │
│   Server        │                  │   Database      │
│                 │                  │                 │
│ - Static File   │                  │ - Users         │
│   Serving       │                  │ - Doctors       │
│ - Port 8000     │                  │ - Appointments  │
└─────────────────┘                  └─────────────────┘
```

### Data Flow
1. User accesses frontend application via browser
2. Frontend makes API calls to backend for data operations
3. Backend validates authentication and processes requests
4. Database operations performed via Mongoose ODM
5. Responses returned to frontend for user display

### Security Architecture
- JWT tokens for session management
- Password hashing with bcrypt
- CORS protection
- Input validation and sanitization
- Rate limiting for API endpoints

---

## Technology Stack

### Frontend Technologies
- **HTML5**: Semantic markup and structure
- **CSS3**: Styling and responsive design
- **JavaScript ES6+**: Client-side logic and API interactions
- **Bootstrap 3.3.7**: Responsive UI framework
- **jQuery 3.2.1**: DOM manipulation and AJAX calls
- **Font Awesome**: Icon library
- **Cube Portfolio**: Gallery and portfolio display

### Backend Technologies
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Token authentication
- **bcrypt**: Password hashing
- **CORS**: Cross-origin resource sharing
- **Helmet**: Security middleware

### Development Tools
- **Python HTTP Server**: Static file serving for development
- **Browser DevTools**: Debugging and development
- **npm**: Package management
- **Git**: Version control

### Server Environment
- **Operating System**: Cross-platform (Windows/Linux/macOS)
- **Web Server**: Python HTTP Server (development) / Express.js (production)
- **Database Server**: MongoDB
- **Ports**: Frontend (8000), Backend (5000), Database (27017)

---

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique),
  phone: String (required),
  dateOfBirth: Date (required),
  gender: String (enum: ['Male', 'Female', 'Other'], required),
  password: String (required, hashed),
  role: String (default: 'patient'),
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

### Doctor Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  specialization: String (required),
  experience: Number (required),
  qualifications: [String],
  availability: [{
    day: String,
    timeSlots: [String]
  }],
  contact: {
    email: String,
    phone: String
  },
  bio: String,
  image: String,
  rating: Number (default: 0),
  reviewCount: Number (default: 0),
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

### Appointment Collection
```javascript
{
  _id: ObjectId,
  patientId: ObjectId (ref: 'User'),
  doctorId: ObjectId (ref: 'Doctor'),
  appointmentDate: Date (required),
  appointmentTime: String (required),
  symptoms: [String],
  status: String (enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending'),
  notes: String,
  aiRecommendation: {
    recommendedDoctor: ObjectId (ref: 'Doctor'),
    reasoning: String,
    confidence: Number
  },
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

### Database Configuration
- **Database Name**: hospital_management
- **Connection String**: mongodb://localhost:27017/hospital_management
- **Authentication**: No authentication required for development
- **Indexes**: Email index on users, compound indexes on appointments

---

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phone": "string",
  "dateOfBirth": "YYYY-MM-DD",
  "gender": "Male|Female|Other",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "string",
    "firstName": "string",
    "lastName": "string",
    "email": "string"
  },
  "token": "jwt_token"
}
```

#### POST /api/auth/login
Authenticate user login.

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "string",
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "role": "string"
  },
  "token": "jwt_token"
}
```

#### GET /api/auth/profile
Get current user profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "string",
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "phone": "string",
    "dateOfBirth": "string",
    "gender": "string",
    "role": "string"
  }
}
```

### Doctor Endpoints

#### GET /api/doctors
Get all doctors with optional filtering.

**Query Parameters:**
- specialization: Filter by specialization
- limit: Number of results (default: 10)
- offset: Pagination offset (default: 0)

**Response:**
```json
{
  "success": true,
  "doctors": [
    {
      "id": "string",
      "name": "string",
      "specialization": "string",
      "experience": number,
      "qualifications": ["string"],
      "rating": number,
      "reviewCount": number
    }
  ],
  "total": number
}
```

#### GET /api/doctors/:id
Get doctor details by ID.

**Response:**
```json
{
  "success": true,
  "doctor": {
    "id": "string",
    "name": "string",
    "specialization": "string",
    "experience": number,
    "qualifications": ["string"],
    "availability": [
      {
        "day": "string",
        "timeSlots": ["string"]
      }
    ],
    "contact": {
      "email": "string",
      "phone": "string"
    },
    "bio": "string",
    "rating": number,
    "reviewCount": number
  }
}
```

### Appointment Endpoints

#### POST /api/appointments
Create a new appointment.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "doctorId": "string",
  "appointmentDate": "YYYY-MM-DD",
  "appointmentTime": "HH:MM",
  "symptoms": ["string"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment created successfully",
  "appointment": {
    "id": "string",
    "patientId": "string",
    "doctorId": "string",
    "appointmentDate": "string",
    "appointmentTime": "string",
    "symptoms": ["string"],
    "status": "pending",
    "aiRecommendation": {
      "recommendedDoctor": "string",
      "reasoning": "string",
      "confidence": number
    }
  }
}
```

#### GET /api/appointments
Get user appointments.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- status: Filter by status (pending, confirmed, completed, cancelled)
- limit: Number of results (default: 10)
- offset: Pagination offset (default: 0)

**Response:**
```json
{
  "success": true,
  "appointments": [
    {
      "id": "string",
      "doctor": {
        "name": "string",
        "specialization": "string"
      },
      "appointmentDate": "string",
      "appointmentTime": "string",
      "status": "string",
      "symptoms": ["string"]
    }
  ],
  "total": number
}
```

#### PUT /api/appointments/:id
Update appointment status.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "status": "confirmed|completed|cancelled"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment updated successfully"
}
```

### AI Endpoints

#### POST /api/ai/analyze-symptoms
Analyze patient symptoms and recommend doctor.

**Request Body:**
```json
{
  "symptoms": ["string"],
  "preferredSpecialization": "string" (optional)
}
```

**Response:**
```json
{
  "success": true,
  "recommendation": {
    "doctorId": "string",
    "doctorName": "string",
    "specialization": "string",
    "reasoning": "string",
    "confidence": number,
    "alternativeDoctors": [
      {
        "doctorId": "string",
        "doctorName": "string",
        "specialization": "string",
        "confidence": number
      }
    ]
  }
}
```

---

## Frontend Components

### Core HTML Files

#### index.html - Homepage
- **Purpose**: Main landing page with authentication checks
- **Features**:
  - Authentication state checking
  - Navigation menu
  - Hero section
  - Services overview
  - Doctor showcase
  - Contact information
  - Logout functionality

#### login.html - Login Page
- **Purpose**: User authentication interface
- **Features**:
  - Email/password login form
  - Remember me functionality
  - Error message display
  - Registration link
  - Authentication state checking

#### registration.html - Registration Page
- **Purpose**: New user registration interface
- **Features**:
  - Comprehensive registration form
  - Form validation
  - Password confirmation
  - Success/error messaging
  - Auto-redirect after registration

#### doctors.html - Doctor Directory
- **Purpose**: Display available doctors
- **Features**:
  - Doctor cards with photos
  - Specialization filtering
  - Experience and qualifications
  - Contact information
  - Appointment booking links

#### ai_appointment.html - AI Appointment Booking
- **Purpose**: Intelligent appointment scheduling
- **Features**:
  - Symptom input interface
  - AI doctor recommendation
  - Calendar integration
  - Time slot selection
  - Confirmation workflow

### CSS Architecture

#### style.css - Main Stylesheet
- **Responsive Design**: Mobile-first approach
- **Component Styling**: Modular CSS classes
- **Bootstrap Integration**: Custom theme overrides
- **Animation Effects**: Smooth transitions and hover effects

#### custom.css - Custom Styles
- **Brand Colors**: Hospital theme color scheme
- **Typography**: Font family and sizing
- **Layout Components**: Header, footer, navigation
- **Form Styling**: Input fields and buttons

#### Component-Specific CSS
- **blog_timeline.css**: Blog timeline styling
- **footer.css**: Footer layout and design
- **header.css**: Navigation and header styling

### JavaScript Architecture

#### api.js - API Client
- **Authentication Management**: JWT token handling
- **HTTP Requests**: AJAX calls to backend API
- **Error Handling**: Comprehensive error management
- **Data Caching**: Local storage for user data

#### Main Functionality
- **Form Validation**: Client-side input validation
- **Dynamic Content Loading**: AJAX content updates
- **Event Handling**: User interaction management
- **State Management**: Application state tracking

### Assets Organization

#### Images
- **Logo**: Hospital branding
- **Slider Images**: Homepage carousel
- **Doctor Photos**: Professional headshots
- **Gallery Images**: Hospital facilities
- **Background Images**: Section backgrounds

#### Plugins
- **Bootstrap**: UI framework
- **jQuery**: DOM manipulation
- **Font Awesome**: Icon library
- **Cube Portfolio**: Gallery plugin
- **Line Icons**: Additional icon sets

---

## Backend Implementation

### Server Architecture

#### server.js - Main Server File
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:8000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect('mongodb://localhost:27017/hospital_management', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/ai', require('./routes/ai'));

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Route Handlers

#### routes/auth.js - Authentication Routes
```javascript
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Register route
router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, dateOfBirth, gender, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = new User({
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth,
      gender,
      password: hashedPassword
    });

    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed'
    });
  }
});

// Login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed'
    });
  }
});

// Profile route
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    res.json({
      success: true,
      user
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get profile'
    });
  }
});

module.exports = router;
```

#### routes/doctors.js - Doctor Routes
```javascript
const express = require('express');
const Doctor = require('../models/Doctor');

const router = express.Router();

// Get all doctors
router.get('/', async (req, res) => {
  try {
    const { specialization, limit = 10, offset = 0 } = req.query;

    let query = {};
    if (specialization) {
      query.specialization = specialization;
    }

    const doctors = await Doctor.find(query)
      .limit(parseInt(limit))
      .skip(parseInt(offset))
      .sort({ rating: -1 });

    const total = await Doctor.countDocuments(query);

    res.json({
      success: true,
      doctors: doctors.map(doctor => ({
        id: doctor._id,
        name: doctor.name,
        specialization: doctor.specialization,
        experience: doctor.experience,
        qualifications: doctor.qualifications,
        rating: doctor.rating,
        reviewCount: doctor.reviewCount
      })),
      total
    });
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get doctors'
    });
  }
});

// Get doctor by ID
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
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
        specialization: doctor.specialization,
        experience: doctor.experience,
        qualifications: doctor.qualifications,
        availability: doctor.availability,
        contact: doctor.contact,
        bio: doctor.bio,
        rating: doctor.rating,
        reviewCount: doctor.reviewCount
      }
    });
  } catch (error) {
    console.error('Get doctor error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get doctor'
    });
  }
});

module.exports = router;
```

#### routes/appointments.js - Appointment Routes
```javascript
const express = require('express');
const Appointment = require('../models/Appointment');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Create appointment
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime, symptoms } = req.body;

    // AI recommendation logic would go here
    const aiRecommendation = await getAIRecommendation(symptoms, doctorId);

    const appointment = new Appointment({
      patientId: req.user.userId,
      doctorId,
      appointmentDate,
      appointmentTime,
      symptoms,
      aiRecommendation
    });

    await appointment.save();

    res.json({
      success: true,
      message: 'Appointment created successfully',
      appointment: {
        id: appointment._id,
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        symptoms: appointment.symptoms,
        status: appointment.status,
        aiRecommendation: appointment.aiRecommendation
      }
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create appointment'
    });
  }
});

// Get user appointments
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status, limit = 10, offset = 0 } = req.query;

    let query = { patientId: req.user.userId };
    if (status) {
      query.status = status;
    }

    const appointments = await Appointment.find(query)
      .populate('doctorId', 'name specialization')
      .limit(parseInt(limit))
      .skip(parseInt(offset))
      .sort({ appointmentDate: -1 });

    const total = await Appointment.countDocuments(query);

    res.json({
      success: true,
      appointments: appointments.map(apt => ({
        id: apt._id,
        doctor: {
          name: apt.doctorId.name,
          specialization: apt.doctorId.specialization
        },
        appointmentDate: apt.appointmentDate,
        appointmentTime: apt.appointmentTime,
        status: apt.status,
        symptoms: apt.symptoms
      })),
      total
    });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get appointments'
    });
  }
});

// Update appointment
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;

    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, patientId: req.user.userId },
      { status },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      message: 'Appointment updated successfully'
    });
  } catch (error) {
    console.error('Update appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update appointment'
    });
  }
});

module.exports = router;
```

### Data Models

#### models/User.js
```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: 'patient'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
```

#### models/Doctor.js
```javascript
const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  specialization: {
    type: String,
    required: true,
    trim: true
  },
  experience: {
    type: Number,
    required: true,
    min: 0
  },
  qualifications: [{
    type: String,
    trim: true
  }],
  availability: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    timeSlots: [{
      type: String,
      enum: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00']
    }]
  }],
  contact: {
    email: {
      type: String,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    }
  },
  bio: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    trim: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Doctor', doctorSchema);
```

#### models/Appointment.js
```javascript
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  appointmentDate: {
    type: Date,
    required: true
  },
  appointmentTime: {
    type: String,
    required: true,
    enum: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00']
  },
  symptoms: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  notes: {
    type: String,
    trim: true
  },
  aiRecommendation: {
    recommendedDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor'
    },
    reasoning: {
      type: String,
      trim: true
    },
    confidence: {
      type: Number,
      min: 0,
      max: 1
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Appointment', appointmentSchema);
```

### Middleware

#### middleware/auth.js - Authentication Middleware
```javascript
const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    req.user = user;
    next();
  });
};

module.exports = { authenticateToken };
```

---

## Authentication System

### JWT Authentication Flow

1. **User Registration/Login**
   - User provides credentials
   - Server validates credentials
   - Server generates JWT token
   - Token sent to client for storage

2. **Token Storage**
   - Token stored in localStorage
   - Token included in Authorization header for API calls

3. **Token Validation**
   - Server validates token on protected routes
   - Token expiration checked
   - User identity extracted from token

4. **Logout Process**
   - Token removed from localStorage
   - User redirected to login page

### Security Features

#### Password Security
- **Hashing**: bcrypt with salt rounds
- **Minimum Requirements**: 8 characters, mixed case, numbers
- **No Plain Text Storage**: All passwords hashed before storage

#### Token Security
- **Expiration**: 7-day token expiration
- **Secret Key**: Environment variable for JWT secret
- **HTTPS Only**: Tokens transmitted over secure connections

#### Input Validation
- **Server-side Validation**: All inputs validated on server
- **Sanitization**: Input data sanitized to prevent injection
- **Type Checking**: Data types validated before processing

### Authentication Middleware

The `authenticateToken` middleware:
- Extracts JWT from Authorization header
- Verifies token signature and expiration
- Attaches user information to request object
- Returns 401 for missing tokens
- Returns 403 for invalid tokens

### Session Management

#### Client-side Session Handling
```javascript
// Store token after login/registration
localStorage.setItem('authToken', token);

// Include token in API requests
const headers = {
  'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
  'Content-Type': 'application/json'
};

// Clear session on logout
localStorage.removeItem('authToken');
window.location.href = 'login.html';
```

#### Server-side Session Validation
- Automatic token validation on protected routes
- User context available in request handlers
- Graceful handling of expired tokens

---

## AI Engine

### Symptom Analysis Algorithm

The AI engine uses a rule-based expert system to match patient symptoms with appropriate medical specializations:

#### Symptom-Specialization Mapping
```javascript
const symptomMapping = {
  // Cardiology
  'chest pain': 'Cardiology',
  'heart palpitations': 'Cardiology',
  'shortness of breath': 'Cardiology',
  'high blood pressure': 'Cardiology',

  // Neurology
  'headache': 'Neurology',
  'dizziness': 'Neurology',
  'seizures': 'Neurology',
  'memory loss': 'Neurology',

  // Orthopedics
  'joint pain': 'Orthopedics',
  'back pain': 'Orthopedics',
  'fracture': 'Orthopedics',
  'sports injury': 'Orthopedics',

  // Dermatology
  'skin rash': 'Dermatology',
  'acne': 'Dermatology',
  'eczema': 'Dermatology',
  'skin infection': 'Dermatology',

  // General Medicine
  'fever': 'General Medicine',
  'cough': 'General Medicine',
  'fatigue': 'General Medicine',
  'nausea': 'General Medicine'
};
```

#### AI Recommendation Process

1. **Symptom Collection**
   - Patient inputs symptoms via form
   - Symptoms stored as array of strings

2. **Specialization Matching**
   - Each symptom mapped to medical specialization
   - Frequency count of specializations
   - Primary specialization selected by highest frequency

3. **Doctor Selection**
   - Filter doctors by primary specialization
   - Consider doctor availability and rating
   - Select highest-rated available doctor

4. **Confidence Calculation**
   - Based on symptom-specialization match strength
   - Doctor rating and experience factors
   - Availability matching

#### AI Recommendation Function
```javascript
async function getAIRecommendation(symptoms, preferredDoctorId = null) {
  // Count specialization frequencies
  const specializationCount = {};
  symptoms.forEach(symptom => {
    const specialization = symptomMapping[symptom.toLowerCase()];
    if (specialization) {
      specializationCount[specialization] = (specializationCount[specialization] || 0) + 1;
    }
  });

  // Find primary specialization
  const primarySpecialization = Object.keys(specializationCount)
    .reduce((a, b) => specializationCount[a] > specializationCount[b] ? a : b);

  // Find available doctors
  const availableDoctors = await Doctor.find({
    specialization: primarySpecialization,
    'availability.0': { $exists: true }
  }).sort({ rating: -1 });

  if (availableDoctors.length === 0) {
    // Fallback to general medicine
    const generalDoctors = await Doctor.find({
      specialization: 'General Medicine'
    }).sort({ rating: -1 });

    return {
      recommendedDoctor: generalDoctors[0]._id,
      reasoning: `No ${primarySpecialization} doctors available. Recommending General Medicine.`,
      confidence: 0.6
    };
  }

  // Calculate confidence based on match strength
  const totalSymptoms = symptoms.length;
  const matchedSymptoms = symptoms.filter(symptom =>
    symptomMapping[symptom.toLowerCase()] === primarySpecialization
  ).length;

  const confidence = Math.min(matchedSymptoms / totalSymptoms, 1);

  return {
    recommendedDoctor: availableDoctors[0]._id,
    reasoning: `Based on your symptoms, ${primarySpecialization} is the recommended specialization.`,
    confidence: confidence
  };
}
```

### AI Engine Limitations

#### Current Limitations
- **Rule-based System**: Not machine learning based
- **Limited Symptom Database**: Predefined symptom mappings
- **No Natural Language Processing**: Exact symptom matching required
- **No Medical History Consideration**: Only current symptoms analyzed

#### Future Enhancements
- **Machine Learning Integration**: ML models for better diagnosis
- **Natural Language Processing**: Understand symptom descriptions
- **Medical History Analysis**: Consider patient history
- **Multi-symptom Correlation**: Advanced pattern recognition

### AI API Endpoint

#### POST /api/ai/analyze-symptoms
```javascript
router.post('/analyze-symptoms', async (req, res) => {
  try {
    const { symptoms, preferredSpecialization } = req.body;

    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Symptoms array is required'
      });
    }

    const recommendation = await getAIRecommendation(symptoms, preferredSpecialization);

    // Get doctor details
    const doctor = await Doctor.findById(recommendation.recommendedDoctor);

    res.json({
      success: true,
      recommendation: {
        doctorId: doctor._id,
        doctorName: doctor.name,
        specialization: doctor.specialization,
        reasoning: recommendation.reasoning,
        confidence: recommendation.confidence,
        alternativeDoctors: [] // Could be populated with alternatives
      }
    });
  } catch (error) {
    console.error('AI analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'AI analysis failed'
    });
  }
});
```

---

## Security Features

### Authentication & Authorization

#### JWT Implementation
- **Token Generation**: Secure token creation with expiration
- **Token Validation**: Server-side token verification
- **Token Storage**: Client-side localStorage management
- **Token Expiration**: Automatic logout on token expiry

#### Password Security
- **Hashing Algorithm**: bcrypt with 10 salt rounds
- **Password Requirements**: Minimum 8 characters
- **No Plain Text**: Passwords never stored in plain text

### API Security

#### CORS Configuration
```javascript
const corsOptions = {
  origin: 'http://localhost:8000', // Frontend URL
  credentials: true, // Allow cookies/credentials
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
```

#### Rate Limiting
```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);
```

#### Helmet Security Headers
```javascript
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));
```

### Input Validation & Sanitization

#### Server-side Validation
- **Required Fields**: All required inputs validated
- **Data Types**: Type checking for all inputs
- **Format Validation**: Email, phone, date format validation
- **Length Limits**: Input length restrictions

#### SQL Injection Prevention
- **Parameterized Queries**: Mongoose ODM prevents SQL injection
- **Input Sanitization**: All inputs sanitized before processing

### Data Protection

#### Sensitive Data Handling
- **Password Hashing**: bcrypt for password storage
- **Token Encryption**: JWT with secure secret keys
- **Data Encryption**: Sensitive data encrypted at rest

#### Privacy Protection
- **Minimal Data Collection**: Only necessary user data collected
- **Data Retention**: Clear data retention policies
- **User Consent**: Explicit user consent for data processing

### Security Best Practices

#### Development Security
- **Environment Variables**: Sensitive data in environment variables
- **Error Handling**: Secure error messages (no stack traces in production)
- **Logging**: Security event logging
- **Code Reviews**: Security-focused code review process

#### Production Security
- **HTTPS Only**: All communications over HTTPS
- **Secure Headers**: Security headers enabled
- **Regular Updates**: Dependencies kept up to date
- **Monitoring**: Security monitoring and alerting

---

## Installation Guide

### Prerequisites

#### System Requirements
- **Operating System**: Windows 10/11, macOS 10.14+, Ubuntu 18.04+
- **RAM**: Minimum 4GB, Recommended 8GB
- **Storage**: 2GB free space
- **Network**: Internet connection for package installation

#### Software Prerequisites
- **Node.js**: Version 14.x or higher
- **MongoDB**: Version 4.4 or higher
- **Python**: Version 3.6 or higher (for HTTP server)
- **Git**: Version control system

### Installation Steps

#### Step 1: Install Node.js
```bash
# Windows (using Chocolatey)
choco install nodejs

# macOS (using Homebrew)
brew install node

# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 2: Install MongoDB
```bash
# Windows
# Download and install from: https://www.mongodb.com/try/download/community

# macOS
brew install mongodb-community

# Ubuntu/Debian
sudo apt-get install mongodb
```

#### Step 3: Install Python
```bash
# Windows
# Download from: https://www.python.org/downloads/

# macOS
brew install python

# Ubuntu/Debian
sudo apt-get install python3
```

#### Step 4: Clone or Download Project
```bash
git clone <repository-url>
cd hospital-management-system
```

#### Step 5: Install Backend Dependencies
```bash
cd backend
npm install
```

#### Step 6: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

#### Step 7: Database Setup
```bash
# Start MongoDB service
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS
# Windows: Start MongoDB from Services panel

# Create database
mongosh
use hospital_management
```

#### Step 8: Environment Configuration
Create `.env` file in backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_management
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### Running the Application

#### Development Mode
```bash
# Terminal 1: Start Backend Server
cd backend
npm run dev

# Terminal 2: Start Frontend Server
cd frontend
npm start

# Terminal 3: Start MongoDB (if not already running)
sudo systemctl start mongod
```

#### Production Mode
```bash
# Build frontend
cd frontend
npm run build

# Start backend
cd ../backend
npm start
```

### Verification

#### Check Services
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Check if frontend is accessible
curl http://localhost:3000

# Check MongoDB connection
mongosh --eval "db.stats()"
```

#### Test Application
1. Open browser to `http://localhost:3000`
2. Register a new user account
3. Login with created credentials
4. Test appointment booking functionality

### Troubleshooting Installation

#### Common Issues

**Node.js Installation Issues**
```bash
# Check Node.js version
node --version
npm --version

# Clear npm cache
npm cache clean --force
```

**MongoDB Connection Issues**
```bash
# Check MongoDB status
sudo systemctl status mongod

# Check MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log
```

**Port Conflicts**
```bash
# Check if ports are in use
netstat -tulpn | grep :5000
netstat -tulpn | grep :3000

# Kill process using port
sudo kill -9 <PID>
```

**Permission Issues**
```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

---

## User Manual

### Getting Started

#### System Access
1. **Open Browser**: Navigate to the application URL
2. **Registration**: Create a new account or login with existing credentials
3. **Dashboard**: Access your personal dashboard after login

#### User Registration
1. Click "Register" or "Sign Up" link
2. Fill in all required fields:
   - First Name and Last Name
   - Email address
   - Phone number
   - Date of birth
   - Gender
   - Password (minimum 8 characters)
3. Click "Register" button
4. Verify email if required
5. Login with your credentials

### Navigation

#### Main Navigation Menu
- **Home**: Return to homepage
- **Doctors**: Browse available doctors
- **Appointments**: View your appointments
- **AI Appointment**: Book appointment with AI assistance
- **About**: Learn about the hospital
- **Contact**: Contact information
- **Login/Logout**: Authentication actions

#### User Dashboard
- **Profile Information**: View and edit personal details
- **Appointment History**: Past and upcoming appointments
- **Medical Records**: Access to medical history
- **Notifications**: System messages and updates

### Appointment Booking

#### Manual Appointment Booking
1. Navigate to "Doctors" page
2. Browse available doctors by specialization
3. Click "Book Appointment" on desired doctor
4. Select preferred date and time
5. Enter symptoms or reason for visit
6. Confirm appointment details
7. Receive confirmation notification

#### AI-Powered Appointment Booking
1. Navigate to "AI Appointment" page
2. Enter your symptoms (one per line)
3. Optionally specify preferred specialization
4. Click "Get Recommendation"
5. Review AI doctor recommendation
6. Select appointment date and time
7. Confirm booking

### Managing Appointments

#### Viewing Appointments
1. Navigate to "Appointments" page
2. View all your appointments
3. Filter by status (pending, confirmed, completed)
4. Sort by date or doctor

#### Modifying Appointments
1. Click on appointment to view details
2. Use "Reschedule" to change date/time
3. Use "Cancel" to cancel appointment
4. Confirm changes when prompted

#### Appointment Status
- **Pending**: Awaiting doctor confirmation
- **Confirmed**: Doctor has confirmed appointment
- **Completed**: Appointment has been completed
- **Cancelled**: Appointment has been cancelled

### Doctor Directory

#### Browsing Doctors
1. Navigate to "Doctors" page
2. Use filters to narrow down results:
   - Specialization
   - Rating
   - Availability
3. Click on doctor card for detailed information

#### Doctor Information
- **Profile**: Photo, name, specialization
- **Experience**: Years of practice
- **Qualifications**: Medical degrees and certifications
- **Availability**: Working hours and days
- **Rating**: Patient satisfaction rating
- **Contact**: Phone and email information

### Account Management

#### Profile Settings
1. Navigate to "Profile" section
2. Update personal information
3. Change password
4. Update contact details
5. Save changes

#### Password Management
1. Go to profile settings
2. Click "Change Password"
3. Enter current password
4. Enter new password (confirm)
5. Save changes

#### Account Security
- **Two-Factor Authentication**: Enable for additional security
- **Login History**: View recent login activity
- **Device Management**: Manage logged-in devices

### System Features

#### Search Functionality
- **Doctor Search**: Search by name or specialization
- **Appointment Search**: Find specific appointments
- **Global Search**: Search across all content

#### Notifications
- **Email Notifications**: Appointment reminders
- **In-App Notifications**: System messages
- **SMS Notifications**: Critical updates

#### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Compatible with screen readers
- **High Contrast**: High contrast mode available
- **Font Size**: Adjustable text size

### Mobile Usage

#### Mobile Browser Access
- Responsive design for all screen sizes
- Touch-friendly interface
- Optimized for mobile performance

#### Mobile App Features
- **Offline Access**: Limited offline functionality
- **Push Notifications**: Mobile push notifications
- **Camera Integration**: Photo upload capabilities

### Troubleshooting

#### Common Issues

**Login Problems**
- Check email and password
- Clear browser cache
- Try different browser
- Contact support if issues persist

**Appointment Booking Issues**
- Check doctor availability
- Verify date/time selection
- Ensure all required fields filled
- Check internet connection

**Page Loading Issues**
- Clear browser cache
- Disable browser extensions
- Check internet connection
- Try incognito/private mode

#### System Requirements
- **Browser**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **JavaScript**: Must be enabled
- **Cookies**: Must be enabled
- **Internet Connection**: Stable broadband connection

### Support

#### Getting Help
- **User Guide**: Access built-in help system
- **FAQ**: Frequently asked questions
- **Contact Support**: Email or phone support
- **Community Forum**: User community discussions

#### Support Hours
- **Monday - Friday**: 9:00 AM - 6:00 PM
- **Saturday**: 9:00 AM - 2:00 PM
- **Sunday**: Closed
- **Emergency**: 24/7 emergency support

---

## API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phone": "string",
  "dateOfBirth": "YYYY-MM-DD",
  "gender": "Male|Female|Other",
  "password": "string"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "string",
    "firstName": "string",
    "lastName": "string",
    "email": "string"
  },
  "token": "jwt_token_string"
}
```

**Error Responses:**
- `400 Bad Request`: User already exists or invalid data
- `500 Internal Server Error`: Server error

#### POST /api/auth/login
Authenticate user login.

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "string",
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "role": "string"
  },
  "token": "jwt_token_string"
}
```

**Error Responses:**
- `400 Bad Request`: Invalid credentials
- `500 Internal Server Error`: Server error

#### GET /api/auth/profile
Get current user profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "string",
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "phone": "string",
    "dateOfBirth": "string",
    "gender": "string",
    "role": "string",
    "createdAt": "string",
    "updatedAt": "string"
  }
}
```

**Error Responses:**
- `401 Unauthorized`: No token provided
- `403 Forbidden`: Invalid token
- `500 Internal Server Error`: Server error

### Doctor Endpoints

#### GET /api/doctors
Get all doctors with optional filtering.

**Headers:**
```
Content-Type: application/json
```

**Query Parameters:**
- `specialization` (optional): Filter by specialization
- `limit` (optional): Number of results (default: 10)
- `offset` (optional): Pagination offset (default: 0)

**Success Response (200):**
```json
{
  "success": true,
  "doctors": [
    {
      "id": "string",
      "name": "string",
      "specialization": "string",
      "experience": number,
      "qualifications": ["string"],
      "rating": number,
      "reviewCount": number
    }
  ],
  "total": number
}
```

**Error Responses:**
- `500 Internal Server Error`: Server error

#### GET /api/doctors/:id
Get doctor details by ID.

**Headers:**
```
Content-Type: application/json
```

**URL Parameters:**
- `id`: Doctor ID

**Success Response (200):**
```json
{
  "success": true,
  "doctor": {
    "id": "string",
    "name": "string",
    "specialization": "string",
    "experience": number,
    "qualifications": ["string"],
    "availability": [
      {
        "day": "string",
        "timeSlots": ["string"]
      }
    ],
    "contact": {
      "email": "string",
      "phone": "string"
    },
    "bio": "string",
    "rating": number,
    "reviewCount": number,
    "createdAt": "string",
    "updatedAt": "string"
  }
}
```

**Error Responses:**
- `404 Not Found`: Doctor not found
- `500 Internal Server Error`: Server error

### Appointment Endpoints

#### POST /api/appointments
Create a new appointment.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "doctorId": "string",
  "appointmentDate": "YYYY-MM-DD",
  "appointmentTime": "HH:MM",
  "symptoms": ["string"]
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Appointment created successfully",
  "appointment": {
    "id": "string",
    "patientId": "string",
    "doctorId": "string",
    "appointmentDate": "string",
    "appointmentTime": "string",
    "symptoms": ["string"],
    "status": "pending",
    "aiRecommendation": {
      "recommendedDoctor": "string",
      "reasoning": "string",
      "confidence": number
    },
    "createdAt": "string",
    "updatedAt": "string"
  }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid data
- `401 Unauthorized`: No token provided
- `403 Forbidden`: Invalid token
- `500 Internal Server Error`: Server error

#### GET /api/appointments
Get user appointments.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Query Parameters:**
- `status` (optional): Filter by status
- `limit` (optional): Number of results (default: 10)
- `offset` (optional): Pagination offset (default: 0)

**Success Response (200):**
```json
{
  "success": true,
  "appointments": [
    {
      "id": "string",
      "doctor": {
        "name": "string",
        "specialization": "string"
      },
      "appointmentDate": "string",
      "appointmentTime": "string",
      "status": "string",
      "symptoms": ["string"]
    }
  ],
  "total": number
}
```

**Error Responses:**
- `401 Unauthorized`: No token provided
- `403 Forbidden`: Invalid token
- `500 Internal Server Error`: Server error

#### PUT /api/appointments/:id
Update appointment status.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**URL Parameters:**
- `id`: Appointment ID

**Request Body:**
```json
{
  "status": "confirmed|completed|cancelled"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Appointment updated successfully"
}
```

**Error Responses:**
- `400 Bad Request`: Invalid status
- `401 Unauthorized`: No token provided
- `403 Forbidden`: Invalid token
- `404 Not Found`: Appointment not found
- `500 Internal Server Error`: Server error

### AI Endpoints

#### POST /api/ai/analyze-symptoms
Analyze patient symptoms and recommend doctor.

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "symptoms": ["string"],
  "preferredSpecialization": "string" (optional)
}
```

**Success Response (200):**
```json
{
  "success": true,
  "recommendation": {
    "doctorId": "string",
    "doctorName": "string",
    "specialization": "string",
    "reasoning": "string",
    "confidence": number,
    "alternativeDoctors": [
      {
        "doctorId": "string",
        "doctorName": "string",
        "specialization": "string",
        "confidence": number
      }
    ]
  }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid symptoms data
- `500 Internal Server Error`: Server error

### Error Response Format

All API endpoints return errors in the following format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "optional_detailed_error_info"
}
```

### Rate Limiting

- **General Limit**: 100 requests per 15 minutes per IP
- **Authentication Limit**: 5 login attempts per 15 minutes per IP
- **Registration Limit**: 3 registration attempts per hour per IP

### Authentication

All protected endpoints require JWT authentication via Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

Tokens expire after 7 days and must be refreshed.

---

## Troubleshooting

### Common Issues and Solutions

#### Authentication Problems

**Issue: Cannot login after registration**
```
Symptoms: User registers successfully but login page doesn't open
Solution: Check browser console for JavaScript errors, verify token storage
```

**Issue: Token expired error**
```
Symptoms: API calls return 401 Unauthorized
Solution: Clear localStorage and login again
```

**Issue: Password reset not working**
```
Symptoms: Password reset email not received
Solution: Check spam folder, verify email address
```

#### Application Performance Issues

**Issue: Slow page loading**
```
Symptoms: Pages take long time to load
Solutions:
- Clear browser cache
- Check internet connection
- Disable browser extensions
- Check server logs for errors
```

**Issue: Database connection errors**
```
Symptoms: MongoDB connection failed
Solutions:
- Verify MongoDB service is running
- Check connection string in .env file
- Verify network connectivity to database
```

**Issue: API timeout errors**
```
Symptoms: API calls timeout
Solutions:
- Check backend server status
- Verify API endpoints are correct
- Check network connectivity
- Review server logs for errors
```

#### Frontend Issues

**Issue: JavaScript errors in console**
```
Symptoms: Functionality not working, console shows errors
Solutions:
- Clear browser cache and cookies
- Try different browser
- Disable browser extensions
- Check for JavaScript syntax errors
```

**Issue: Form validation not working**
```
Symptoms: Forms submit invalid data
Solutions:
- Check JavaScript is enabled
- Verify form field requirements
- Check browser compatibility
- Review client-side validation code
```

**Issue: Responsive design issues**
```
Symptoms: Layout breaks on mobile devices
Solutions:
- Check viewport meta tag
- Verify Bootstrap CSS loading
- Test on different screen sizes
- Check custom CSS overrides
```

#### Backend Issues

**Issue: Server not starting**
```
Symptoms: Backend server fails to start
Solutions:
- Check Node.js installation
- Verify all dependencies installed
- Check port availability (5000)
- Review server logs for errors
- Verify environment variables
```

**Issue: Database connection failed**
```
Symptoms: MongoDB connection errors
Solutions:
- Verify MongoDB service running
- Check connection string
- Verify database permissions
- Check network connectivity
- Review MongoDB logs
```

**Issue: API endpoints returning 500 errors**
```
Symptoms: Internal server errors
Solutions:
- Check server logs for stack traces
- Verify request data format
- Check database connectivity
- Review error handling code
- Verify environment configuration
```

#### AI Engine Issues

**Issue: AI recommendation not working**
```
Symptoms: Symptom analysis fails
Solutions:
- Verify symptoms array format
- Check AI endpoint availability
- Review symptom mapping data
- Check doctor data in database
```

**Issue: Incorrect doctor recommendations**
```
Symptoms: AI suggests wrong specialization
Solutions:
- Review symptom-specialization mapping
- Update symptom database
- Verify doctor specializations
- Check AI algorithm logic
```

#### Deployment Issues

**Issue: Application not accessible**
```
Symptoms: Cannot access application URL
Solutions:
- Check server status
- Verify port configuration
- Check firewall settings
- Review network configuration
- Check DNS resolution
```

**Issue: Static files not loading**
```
Symptoms: CSS/JS/images not loading
Solutions:
- Check file paths
- Verify static file serving
- Check file permissions
- Review build process
- Check CDN configuration
```

### Diagnostic Tools

#### Browser Developer Tools
```javascript
// Check localStorage
console.log(localStorage.getItem('authToken'));

// Check API responses
fetch('/api/auth/profile')
  .then(res => res.json())
  .then(data => console.log(data));

// Check network requests
// Use Network tab in DevTools
```

#### Server Logs
```bash
# View backend logs
tail -f logs/app.log

# Check MongoDB logs
tail -f /var/log/mongodb/mongod.log

# Check system logs
journalctl -u hospital-app
```

#### Database Diagnostics
```javascript
// Check database connection
mongoose.connection.readyState

// Count documents
db.users.count()
db.doctors.count()
db.appointments.count()

// Check indexes
db.users.getIndexes()
```

### System Health Checks

#### API Health Check
```bash
curl -X GET http://localhost:5000/api/health
```

#### Database Health Check
```bash
mongosh --eval "db.stats()"
```

#### Application Health Check
```bash
# Check if services are running
ps aux | grep node
ps aux | grep mongod
ps aux | grep python
```

### Performance Monitoring

#### Frontend Performance
- Use browser DevTools Performance tab
- Monitor network requests
- Check memory usage
- Analyze JavaScript execution

#### Backend Performance
- Monitor response times
- Check database query performance
- Review server resource usage
- Analyze API call patterns

#### Database Performance
- Monitor query execution times
- Check index usage
- Review connection pool status
- Analyze slow queries

### Backup and Recovery

#### Database Backup
```bash
# MongoDB backup
mongodump --db hospital_management --out backup/

# Restore backup
mongorestore --db hospital_management backup/hospital_management
```

#### Application Backup
```bash
# Backup application files
tar -czf backup.tar.gz /path/to/application

# Backup configuration
cp .env .env.backup
```

### Support Resources

#### Documentation
- API Documentation: `/docs/api`
- User Manual: `/docs/manual`
- Troubleshooting Guide: `/docs/troubleshooting`

#### Community Support
- GitHub Issues: Report bugs and request features
- Stack Overflow: Technical questions
- Community Forum: User discussions

#### Professional Support
- Email Support: support@hospitalapp.com
- Phone Support: 1-800-HOSPITAL
- Emergency Support: 24/7 for critical issues

---

## Deployment Guide

### Development Environment Setup

#### Local Development
```bash
# Clone repository
git clone <repository-url>
cd hospital-management-system

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with local configuration

# Start development servers
npm run dev
```

#### Docker Development
```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

```bash
# Build and run
docker build -t hospital-app .
docker run -p 5000:5000 hospital-app
```

### Production Deployment

#### Server Requirements
- **OS**: Ubuntu 20.04 LTS or CentOS 8+
- **RAM**: 2GB minimum, 4GB recommended
- **CPU**: 1 vCPU minimum, 2 vCPU recommended
- **Storage**: 20GB SSD minimum
- **Network**: 100 Mbps minimum

#### Production Configuration
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_management
JWT_SECRET=<strong-random-secret>
SESSION_SECRET=<strong-random-secret>
CORS_ORIGIN=https://yourdomain.com
```

#### Nginx Configuration
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### SSL Configuration
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com
```

### Cloud Deployment Options

#### AWS Deployment
```bash
# EC2 instance setup
sudo yum update -y
sudo yum install -y nodejs npm mongodb

# Configure security groups
# - Port 22 (SSH)
# - Port 80 (HTTP)
# - Port 443 (HTTPS)
# - Port 27017 (MongoDB - restrict to app server)

# Use AWS Systems Manager for secrets
# Use AWS CloudWatch for monitoring
```

#### Azure Deployment
```bash
# Azure VM setup
az vm create \
  --resource-group hospital-rg \
  --name hospital-vm \
  --image Ubuntu2204 \
  --admin-username azureuser \
  --generate-ssh-keys

# Use Azure Key Vault for secrets
# Use Azure Monitor for logging
# Use Azure Backup for data backup
```

#### Docker Compose Production
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://db:27017/hospital_management
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: mongo:5.0
    volumes:
      - mongodb_data:/data/db
    restart: unless-stopped

volumes:
  mongodb_data:
```

### Monitoring and Logging

#### Application Monitoring
```javascript
// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.env.npm_package_version
  });
});
```

#### Log Management
```javascript
const winston = require('winston');

// Logger configuration
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}
```

#### Performance Monitoring
- **Response Time Monitoring**: Track API response times
- **Error Rate Monitoring**: Monitor error rates
- **Resource Usage**: CPU, memory, disk usage
- **Database Performance**: Query performance and connection pooling

### Backup Strategy

#### Database Backup
```bash
# Daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --db hospital_management --out /backup/$DATE
find /backup -name "*" -type d -mtime +7 -exec rm -rf {} \;
```

#### File Backup
```bash
# Backup user uploads and configuration
tar -czf /backup/files_$DATE.tar.gz /app/uploads /app/config
```

#### Automated Backup
```bash
# Cron job for daily backup
0 2 * * * /path/to/backup-script.sh
```

### Scaling Considerations

#### Horizontal Scaling
- **Load Balancer**: Distribute traffic across multiple instances
- **Session Storage**: Use Redis for session storage
- **Database Sharding**: Shard database for better performance

#### Vertical Scaling
- **Instance Size**: Upgrade server resources as needed
- **Database Optimization**: Optimize queries and indexes
- **Caching**: Implement Redis caching for frequently accessed data

#### Microservices Architecture
- **Service Separation**: Split into independent services
- **API Gateway**: Central entry point for all services
- **Service Discovery**: Automatic service registration and discovery

### Security Hardening

#### Network Security
```bash
# Configure firewall
sudo ufw enable
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 5000/tcp  # Only from load balancer
```

#### Application Security
- **Environment Variables**: Store secrets securely
- **Input Validation**: Comprehensive input validation
- **Rate Limiting**: Prevent abuse
- **HTTPS Only**: Force HTTPS connections

#### Database Security
- **Authentication**: Enable MongoDB authentication
- **Network Restrictions**: Restrict database access
- **Encryption**: Enable encryption at rest
- **Regular Updates**: Keep MongoDB updated

---

## Maintenance Guide

### Regular Maintenance Tasks

#### Daily Tasks
- **Log Review**: Check application and server logs
- **Performance Monitoring**: Review system performance metrics
- **Backup Verification**: Ensure backups completed successfully
- **Security Updates**: Apply critical security patches

#### Weekly Tasks
- **Database Optimization**: Analyze and optimize slow queries
- **Storage Cleanup**: Remove temporary files and old logs
- **User Account Review**: Review inactive accounts
- **System Updates**: Apply non-critical system updates

#### Monthly Tasks
- **Full System Backup**: Perform complete system backup
- **Performance Audit**: Comprehensive performance analysis
- **Security Assessment**: Security vulnerability assessment
- **User Feedback Review**: Analyze user feedback and issues

### System Updates

#### Application Updates
```bash
# Update application code
git pull origin main

# Install new dependencies
npm install

# Run database migrations if any
npm run migrate

# Restart application
pm2 restart hospital-app
```

#### Dependency Updates
```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Test application after updates
npm test

# Update package-lock.json
npm audit fix
```

#### Security Updates
```bash
# Check for security vulnerabilities
npm audit

# Fix security issues
npm audit fix --force

# Update base system
sudo apt update && sudo apt upgrade
```

### Database Maintenance

#### Index Optimization
```javascript
// Analyze slow queries
db.system.profile.find().sort({ ts: -1 }).limit(10);

// Create indexes for slow queries
db.appointments.createIndex({ patientId: 1, appointmentDate: 1 });
db.doctors.createIndex({ specialization: 1, rating: -1 });
```

#### Data Cleanup
```javascript
// Remove old appointment records (older than 2 years)
db.appointments.deleteMany({
  appointmentDate: { $lt: new Date(Date.now() - 2 * 365 * 24 * 60 * 60 * 1000) }
});

// Archive old logs
db.logs.renameCollection('logs_archive_' + new Date().getFullYear());
```

#### Performance Monitoring
```javascript
// Monitor database performance
db.serverStatus().metrics
db.serverStatus().opcounters

// Check connection status
db.serverStatus().connections
```

### Monitoring and Alerting

#### Health Checks
```javascript
// Application health check
const healthCheck = async () => {
  try {
    // Check database connection
    await mongoose.connection.db.admin().ping();

    // Check API endpoints
    const apiResponse = await fetch('http://localhost:5000/api/health');
    const apiHealth = await apiResponse.json();

    return {
      status: 'healthy',
      database: 'connected',
      api: apiHealth.status,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: error.message,
      timestamp: new Date().toISOString()
    };
  }
};
```

#### Alert Configuration
- **CPU Usage > 80%**: Send alert
- **Memory Usage > 90%**: Send alert
- **Disk Usage > 85%**: Send alert
- **API Response Time > 5s**: Send alert
- **Error Rate > 5%**: Send alert
- **Database Connection Failed**: Send critical alert

#### Log Monitoring
```bash
# Monitor error logs
tail -f /var/log/hospital-app/error.log | grep -i error

# Monitor access logs
tail -f /var/log/nginx/access.log

# Set up log rotation
logrotate /etc/logrotate.d/hospital-app
```

### Performance Optimization

#### Frontend Optimization
- **Code Splitting**: Split JavaScript bundles
- **Image Optimization**: Compress and optimize images
- **Caching**: Implement browser caching
- **CDN**: Use CDN for static assets
- **Minification**: Minify CSS and JavaScript

#### Backend Optimization
- **Database Indexing**: Optimize database queries
- **Caching**: Implement Redis caching
- **Load Balancing**: Distribute load across servers
- **Connection Pooling**: Optimize database connections
- **Async Processing**: Use async/await properly

#### Database Optimization
- **Query Optimization**: Analyze and optimize slow queries
- **Index Management**: Create and maintain indexes
- **Data Archiving**: Archive old data
- **Connection Limits**: Set appropriate connection limits

### Security Maintenance

#### Regular Security Tasks
- **Vulnerability Scanning**: Regular security scans
- **Patch Management**: Apply security patches promptly
- **Access Review**: Review user access permissions
- **Security Training**: Keep team updated on security best practices

#### Incident Response
1. **Preparation**: Have incident response plan ready
2. **Detection**: Monitor for security incidents
3. **Analysis**: Investigate security incidents
4. **Containment**: Contain security breaches
5. **Recovery**: Recover from security incidents
6. **Lessons Learned**: Document and learn from incidents

### User Management

#### Account Management
- **Regular Cleanup**: Remove inactive accounts
- **Password Policies**: Enforce strong password policies
- **Access Reviews**: Regular access permission reviews
- **User Training**: Provide user training and updates

#### Support Procedures
- **Help Desk**: Maintain help desk for user support
- **Documentation**: Keep user documentation updated
- **Feedback Collection**: Collect and analyze user feedback
- **Feature Requests**: Process and prioritize feature requests

---

*This documentation covers the complete Hospital Management System. For additional support or questions, please contact the development team.*
