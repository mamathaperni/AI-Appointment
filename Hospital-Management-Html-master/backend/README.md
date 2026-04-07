# Hospital Management System - Backend API

## 🚀 Overview
Node.js/Express backend API for the AI-Powered Hospital Management System with MongoDB database integration.

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Express Validator
- **Security:** Helmet, CORS, Rate Limiting
- **Password Hashing:** bcryptjs

## 📋 Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the backend directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_management
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
```

### 3. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# On Windows
net start MongoDB

# On macOS
brew services start mongodb/brew/mongodb-community

# On Linux
sudo systemctl start mongod
```

### 4. Seed Database with Doctors
```bash
npm run seed
```

### 5. Start the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The API will be available at: `http://localhost:5000`

## � Running the Full System

To run both the backend API and frontend together:

### Option 1: Using the Batch Script (Windows)
```bash
# From the project root directory
run_full_system.bat
```
This will start:
- Backend API server on `http://localhost:5000`
- Frontend server on `http://localhost:8000`

### Option 2: Manual Setup
1. **Start Backend:**
   ```bash
   cd backend
   npm start
   ```

2. **Start Frontend (in a new terminal):**
   ```bash
   # From project root
   python -m http.server 8000
   ```

3. **Access the Application:**
   - Frontend: `http://localhost:8000`
   - Backend API: `http://localhost:5000`

## �📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "dateOfBirth": "1990-01-01",
  "gender": "male",
  "address": {
    "street": "123 Main St",
    "city": "Hyderabad",
    "state": "Telangana",
    "zipCode": "500001"
  },
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "9876543211",
    "relationship": "wife"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Appointment Endpoints

#### Book Appointment (AI-Powered)
```http
POST /api/appointments/book
Authorization: Bearer <token>
Content-Type: application/json

{
  "symptoms": "chest pain and difficulty breathing"
}
```

#### Get User Appointments
```http
GET /api/appointments
Authorization: Bearer <token>
```

### Doctor Endpoints

#### Get All Doctors
```http
GET /api/doctors?page=1&limit=10&specialization=Cardiology
```

#### Get Doctor Specializations
```http
GET /api/doctors/specializations/list
```

## 🤖 AI Doctor Assignment Logic

The system uses intelligent symptom analysis to assign appropriate doctors:

| Symptoms | Assigned Doctor | Specialization |
|----------|----------------|----------------|
| heart, chest pain, cardiac | Dr. Jeel Patel | CCU & ICU |
| accident, injury, trauma | Dr. Dhruv Shah | General Surgery |
| breathing, lung, headache | Dr. Sahil Achhava | Neurology |
| skin, rash, dermatology | Dr. Yagnesh Patel | Dermatology |
| eye, vision, blurred | Dr. Namita Bhoj | Eye Specialist |
| child, pediatric, baby | Dr. Harshil Patel | Child Care |
| fever, cold, cough | Dr. Vijeta Kumari | Health Checkup |

## 🗄️ Database Models

### User Model
- Personal information (name, email, phone, DOB, gender)
- Address and emergency contact
- Medical history
- Authentication data (password, role, login tracking)

### Doctor Model
- Professional details (specialization, qualification, experience)
- Contact information and availability
- Ratings and reviews
- Department and license information

### Appointment Model
- Patient and doctor references
- Symptoms and AI recommendation
- Scheduling details (date, time, duration)
- Status tracking and medical notes

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcryptjs for secure password storage
- **Rate Limiting** - Protection against brute force attacks
- **CORS Protection** - Cross-origin resource sharing control
- **Helmet Security** - Security headers and protections
- **Input Validation** - Comprehensive data validation
- **Role-based Access** - Patient and admin role separation

## 📊 API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "pagination": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ]
}
```

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/hospital_prod
JWT_SECRET=your_production_jwt_secret
JWT_EXPIRE=7d
```

### PM2 Process Management
```bash
npm install -g pm2
pm2 start server.js --name "hospital-api"
pm2 startup
pm2 save
```

## 🧪 Testing the API

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Register a Test User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "9876543210",
    "dateOfBirth": "1990-01-01",
    "gender": "male"
  }'
```

## 📝 Available Scripts

```json
{
  "start": "node server.js",
  "dev": "nodemon server.js",
  "seed": "node seedDoctors.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

## 🔗 Integration with Frontend

The backend is designed to work seamlessly with the existing HTML/CSS/JavaScript frontend. Update your frontend JavaScript to make API calls instead of using localStorage:

```javascript
// Example: Replace localStorage with API calls
async function loginUser(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  if (data.success) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  }
  return data;
}
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill process using the port

3. **JWT Token Errors**
   - Verify JWT_SECRET is set
   - Check token expiration

4. **CORS Errors**
   - Add frontend URL to CORS origins in server.js

## 📞 Support

For API documentation and support, contact the development team.

---
**Hospital Management System API v1.0**