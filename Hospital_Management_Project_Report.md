# MediSmart AI Hospital: AI-Powered Appointment Booking and Hospital Management System

> **Note:** This report is prepared according to the **actual technologies used in this project**: **HTML5, CSS3, Bootstrap, JavaScript, jQuery, Node.js, Express.js, MongoDB, Mongoose, JWT, Nodemailer, and Twilio**.  
> It highlights the **AI-assisted appointment booking** feature implemented in the system and does **not** use Java, Spring Boot, Eureka, or microservices.

## Abstract

**MediSmart AI Hospital** is a web-based hospital management system developed to simplify and modernize the daily activities of hospitals, doctors, and patients. In many small and medium healthcare institutions, appointment booking, patient registration, doctor scheduling, and communication are still handled manually, which often leads to long waiting times, record errors, poor coordination, and inconvenience for patients. This project addresses these issues by providing a centralized digital platform that improves efficiency, accessibility, and service quality.

The system enables patients to register and log in securely, view doctor profiles, check specializations, and book appointments online through an **AI-assisted appointment booking module**. In this feature, patient symptoms are analyzed and matched with the most suitable doctor specialization, helping users make faster and more accurate booking decisions. The platform also supports patient data management, appointment tracking, search and filter functions, and automated notifications through email and SMS, making the overall process organized and user-friendly.

The frontend of the system is built using **HTML5, CSS3, Bootstrap, JavaScript, and jQuery**, while the backend is developed with **Node.js and Express.js**. **MongoDB** is used as the database to store user, doctor, and appointment information in a structured form. Security is improved through **JWT-based authentication**, encrypted password storage, and input validation, ensuring safe access to sensitive healthcare data. Additional integrations such as **Nodemailer** and **Twilio** further enhance communication and notification support.

The main objective of this project is to reduce manual workload, improve patient convenience, and create a reliable hospital management solution using modern web technologies. It demonstrates how digital transformation can make healthcare services more efficient, secure, and scalable. The project also provides a strong foundation for future improvements such as online payment integration, video consultation, medical history analytics, and advanced recommendation features.

---

*## Table of Contents

1. **Introduction**  
   1.1 General Introduction  
   1.2 Project Objectives  
   1.3 Problem Statement  
   1.4 Motivation  
   1.5 Organization of Report  

2. **System Proposal**  
   2.1 Existing System  
   2.2 Limitations of Existing System  
   2.3 Proposed System  
   2.4 Enhancements  
   2.5 Summary  

3. **System Design and Architecture**  
   3.1 Architecture Diagram  
   3.2 Use Case Diagram  
   3.3 Class Diagram  
   3.4 Entity-Relationship (ER) Diagram  
   3.5 Sequence Diagram  
   3.6 Workflow  

4. **Implementation**  
   4.1 Module Overview  
   4.2 User Registration and Login Module  
   4.3 Doctor Information Module  
   4.4 Appointment Booking Module  
   4.5 Patient Management Module  
   4.6 Search and Filter Module  
   4.7 Notification Module  
   4.8 Admin Panel Module  
   4.9 API and Integration Layer  
   4.10 Security and Authentication Module  
   4.11 Supporting Features and Enhancements  
   4.12 Technology Stack  
   4.13 Dependency Descriptions  

5. **System Requirements*  
   5.1 Hardware Requirements  
   5.2 Software Requirements  
   5.3 Software Description  

6. **Conclusion and Future Enhancement**  
   6.1 Conclusion  
   6.2 Future Enhancement  
   6.3 References  
   6.4 Bibliography  

---

## 1. Introduction

### 1.1 General Introduction
**MediSmart AI Hospital** is an AI-enhanced web-based hospital management application designed to improve the way hospitals, clinics, and patients interact in a digital environment. A key feature of this project is its **AI-powered appointment booking module**, where patient symptoms are analyzed and matched with the most relevant doctor specialization. In traditional healthcare environments, many routine activities such as appointment booking, patient data handling, doctor scheduling, and communication still depend on manual effort or fragmented tools. This project was developed to provide a centralized platform where these activities can be managed in a faster, more structured, and more reliable way.

The system combines a responsive website interface with a backend API and a database-driven architecture. The frontend is built using **HTML5, CSS3, Bootstrap, JavaScript, and jQuery**, allowing users to access the application through a simple browser-based interface. The backend is built with **Node.js and Express.js**, while **MongoDB** is used for storing patients, doctors, and appointment records. Additional integrations such as **JWT authentication**, **email notifications**, and **SMS alerts** make the system more practical and closer to a real hospital workflow.

The purpose of this project is not only to create a booking website, but to demonstrate how web technologies can be used to improve healthcare management. The project shows how digital systems can reduce waiting time, improve communication, secure data handling, and make hospital services more accessible to the public.

### 1.2 Project Objectives
The main objectives of this project are listed below, along with their practical importance:

- **To digitize hospital operations:** The system converts manual processes such as appointment booking and patient record handling into an online workflow.
- **To provide AI-assisted appointment booking:** The system analyzes symptoms and helps assign the most suitable doctor specialization automatically.
- **To reduce paperwork:** By storing patient and appointment data in a database, the project reduces dependency on paper-based records.
- **To improve accessibility:** Patients can access doctor information and request appointments through a web browser without physically visiting the hospital.
- **To provide secure user access:** Using JWT authentication and password encryption, the system ensures that user data is protected.
- **To improve communication:** Notifications through SMS and email help keep users informed about important actions such as booking confirmation.
- **To support scalability:** The modular design allows future features such as online payments, video consultation, and advanced analytics to be added later.

These objectives guided the development of the project and helped shape both the technical and functional requirements of the system.

### 1.3 Problem Statement
xamIn many small and medium healthcare institutions, patient registration, doctor scheduling, and appointment booking are still managed manually or through loosely connected tools. This often leads to long waiting times, duplicate records, poor coordination, and difficulty in tracking patient history. Manual systems are also more likely to introduce human error, such as incorrect bookings, missed updates, or misplaced records.

Another challenge is the lack of timely communication between hospitals and patients. Patients often need to visit in person or make repeated phone calls to know whether a doctor is available. In the absence of a centralized digital platform, hospital staff also face unnecessary workload while managing registrations, appointments, and inquiries.

This project addresses these issues by building a unified hospital management platform where essential operations can be performed quickly, securely, and with better visibility for both patients and administrators.

### 1.4 Motivation
The motivation behind **MediSmart AI Hospital** comes from the growing need for digital transformation in the healthcare sector. Healthcare services are one of the most important public services, yet many institutions still struggle with inefficient manual processes. The idea behind this project is to create a simple but effective digital solution that can improve operational efficiency without requiring expensive enterprise infrastructure.

A second motivation was to build a project that combines modern web development practices with a socially relevant real-world application. The hospital domain offers an excellent opportunity to apply concepts such as authentication, database design, REST APIs, user roles, notifications, and modular architecture in a meaningful context.

The project is also motivated by the need to enhance patient convenience. By giving users an online system for registration, doctor viewing, and appointment booking, the solution reduces effort and provides a smoother experience for healthcare access.

### 1.5 Organization of Report
This report is organized into multiple chapters so that the project can be understood in a structured way. The **Introduction** chapter presents the project background, objectives, and motivation. The **System Proposal** chapter explains the existing system, its limitations, and the proposed solution. The **System Design and Architecture** chapter shows the technical structure and design diagrams of the application.

The **Implementation** chapter describes the actual modules developed in the project, including authentication, doctor information, booking, notifications, and security. The **System Requirements** chapter describes the hardware and software needed to run the system. Finally, the **Conclusion and Future Enhancement** chapter summarizes the project outcome and suggests possible extensions for future work.

---

## 2. System Proposal

### 2.1 Existing System
The existing system in many small hospitals and clinics is usually semi-manual in nature. Patients often need to visit the hospital physically or contact staff by phone to register, enquire about doctors, or book appointments. Doctor details are not always organized in a searchable form, and patient information may be stored in notebooks, spreadsheets, or isolated software systems.

Such an approach creates inefficiency at multiple levels. Staff spend more time handling repeated administrative tasks, patients experience delays and inconvenience, and overall service quality is affected. Since data is not centralized, it becomes difficult to maintain a complete record of appointments, patient details, and communication history.

### 2.2 Limitations of Existing System
The traditional or existing system has several important limitations:

- **Slow appointment process:** Manual booking through calls or counters consumes more time.
- **Record inconsistency:** Paper-based or disconnected digital records can easily become outdated or duplicated.
- **Poor visibility:** Patients may not know doctor availability, specialization, or timing in advance.
- **Weak communication:** There is often no automatic system for appointment reminders or confirmation messages.
- **Limited security:** Manual systems do not provide proper user authentication or controlled data access.
- **Lack of analytics and scalability:** It is difficult to expand or analyze manual records for decision-making.

These limitations show the need for a better system that is organized, accessible, and secure.

### 2.3 Proposed System
To overcome the above problems, the proposed solution is **MediSmart AI Hospital**, a full-stack web-based hospital management system. The proposed system allows patients to register online, browse doctor information, book appointments, and receive notifications. At the same time, it enables administrators to manage data in a centralized and more efficient manner.

The proposed system is developed using the following technology stack:
- **Frontend:** HTML, CSS, Bootstrap, JavaScript, jQuery
- **Backend:** Node.js and Express.js
- **Database:** MongoDB with Mongoose
- **Security:** JWT, bcryptjs, Helmet, CORS, and rate limiting
- **Communication:** Nodemailer and Twilio SMS integration

The system follows a client-server model where the frontend acts as the user interface and the backend exposes REST APIs for data processing and storage. This makes the application structured, maintainable, and ready for future extension.

### 2.4 Enhancements
Compared to the traditional model, the proposed system introduces several useful enhancements:

- **AI-assisted appointment assignment:** Symptoms entered by the user are analyzed and mapped to an appropriate doctor specialization.
- **Centralized records:** User, doctor, and appointment details are stored in a structured MongoDB database.
- **Secure authentication:** Users can safely register and log in with protected credentials.
- **Search and filter capability:** Doctors can be sorted and filtered based on specialization, department, rating, or experience.
- **Automated communication:** SMS and email confirmations improve patient awareness and convenience.
- **Admin support:** Authorized users can handle management-oriented operations such as bulk notifications and doctor administration.
- **Responsive interface:** The design adapts to desktop and mobile devices, improving accessibility.

These enhancements make the system more user-friendly, efficient, and suitable for real deployment scenarios.

### 2.5 Summary
In summary, the proposed system replaces slow and fragmented manual workflows with a modern digital platform. It improves record management, provides better patient convenience, strengthens security, and increases automation. Therefore, the proposed model is more practical, scalable, and effective for modern healthcare environments than the existing manual system.

---

## 3. System Design and Architecture

### 3.1 Architecture Diagram
```mermaid
flowchart LR
    U[Patient / Admin User] --> F[Frontend UI\nHTML + CSS + Bootstrap + JS]
    F --> A[REST API\nNode.js + Express.js]
    A --> DB[(MongoDB)]
    A --> SMS[Twilio SMS Service]
    A --> MAIL[Nodemailer / SMTP]
```

The architecture of **MediSmart AI Hospital** follows a clean **client-server model**. The user interacts with the system through a browser-based frontend developed using HTML, CSS, Bootstrap, JavaScript, and jQuery. The frontend sends requests to the backend REST API, which is implemented using Node.js and Express.js. The backend performs validation, authentication, and business logic before interacting with the MongoDB database.

The architecture also includes optional external communication services such as **Twilio** for SMS and **SMTP/Nodemailer** for email notifications. This separation of presentation, logic, and data storage makes the system organized and easy to maintain. It also supports future scalability if additional modules are introduced later.

### 3.2 Use Case Diagram
```mermaid
flowchart TD
    Patient((Patient)) --> UC1[Register / Login]
    Patient --> UC2[View Doctors]
    Patient --> UC3[Book Appointment]
    Patient --> UC4[Manage Profile]
    Patient --> UC5[View / Cancel Appointment]

    Admin((Admin)) --> UC6[Manage Doctors]
    Admin --> UC7[View Users]
    Admin --> UC8[Send Bulk SMS]
```

The use case diagram represents the main actors of the system and the activities they can perform. In this project, the two major actors are **Patient** and **Admin**. Patients can register, log in, browse available doctors, book appointments, and manage their own profiles and appointment history. Admins have additional responsibilities such as managing doctor data and sending bulk communication messages.

This design ensures that the system remains role-based and organized. Functional separation between patient actions and admin actions helps reduce misuse and improves access control.

### 3.3 Class Diagram
```mermaid
classDiagram
    class User {
      +String name
      +String email
      +String password
      +String phone
      +String role
      +Date dateOfBirth
    }

    class Doctor {
      +String name
      +String specialization
      +String qualification
      +Number experience
      +Number consultationFee
      +String department
    }

    class Appointment {
      +ObjectId patient
      +ObjectId doctor
      +String symptoms
      +Date appointmentDate
      +String appointmentTime
      +String status
      +String priority
    }

    User "1" --> "many" Appointment : books
    Doctor "1" --> "many" Appointment : attends
```

The class diagram shows the core entities used in the backend implementation. The `User` class stores patient and admin details, the `Doctor` class stores professional and scheduling information, and the `Appointment` class connects patients with doctors through a booking record. Together, these classes form the basic data model of the application.

This diagram is useful because it highlights the relationships between entities and clarifies how object-oriented and schema-based design are applied in the project.

### 3.4 Entity-Relationship (ER) Diagram
```mermaid
erDiagram
    USER ||--o{ APPOINTMENT : books
    DOCTOR ||--o{ APPOINTMENT : handles

    USER {
        string id
        string name
        string email
        string phone
        string role
    }

    DOCTOR {
        string id
        string name
        string specialization
        string department
        number consultationFee
    }

    APPOINTMENT {
        string id
        date appointmentDate
        string appointmentTime
        string symptoms
        string status
        string priority
    }
```

The ER diagram describes the database-level relationship among users, doctors, and appointments. A single user can create multiple appointments, and a single doctor can handle multiple appointments. This relationship design makes it easy to maintain booking history, link patients to consultations, and perform future reporting or analytics.

The database design is intentionally simple and normalized enough for the project scope, which helps ensure easy querying and data consistency.

### 3.5 Sequence Diagram
```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant DB

    User->>Frontend: Enter symptoms and booking details
    Frontend->>API: POST /api/appointments/book
    API->>DB: Find suitable doctor
    DB-->>API: Doctor details
    API->>DB: Save appointment
    DB-->>API: Appointment created
    API-->>Frontend: Success response
    Frontend-->>User: Booking confirmation
```

The sequence diagram explains the order of operations during the appointment booking process. The user first interacts with the frontend, which sends the request to the backend API. The backend then checks the symptoms, selects the appropriate doctor, stores the appointment in the database, and returns the final confirmation.

This diagram shows that the system flow is logically structured and ensures a clear request-response cycle between user interaction and server processing.

### 3.6 Workflow
```mermaid
flowchart TD
    A[User opens website] --> B[Register / Login]
    B --> C[Browse doctors or services]
    C --> D[Enter symptoms and appointment data]
    D --> E[Backend validates request]
    E --> F[Doctor assigned and appointment saved]
    F --> G[SMS / Email notification sent]
    G --> H[Patient views appointment status]
```

The workflow summarizes the practical journey followed by a user in the system. It begins from entering the website, continues through authentication and browsing, and ends with booking and receiving confirmation. From a development perspective, this workflow helped guide the structure of frontend pages, API routes, and database operations.

Overall, the system design of this project is modular, understandable, and suitable for educational as well as small-scale real-world use. It provides a solid architecture that can be extended with more advanced hospital features in the future.

---

## 4. Implementation

### 4.1 Module Overview
The implementation of the **Hospital Management System** was carried out as a complete full-stack web application. In this project, we developed a responsive hospital website interface, connected it to a backend API, stored records in MongoDB, and added secure authentication and notification support. The frontend is responsible for user interaction and display, while the backend handles validation, business logic, and database communication.

The work completed in this project can be summarized as follows:
- Designed and organized multiple website pages such as home, about, doctors, gallery, contact, login, and registration.
- Built a backend API using **Express.js** for user management, doctor listing, appointment booking, and notifications.
- Created MongoDB models for **users**, **doctors**, and **appointments**.
- Added secure login using **JWT** and password encryption using **bcryptjs**.
- Implemented a symptom-based appointment booking flow that suggests the appropriate doctor specialization.
- Integrated **email** and **SMS** notification functionality.
- Prepared scripts for easy local setup, seeding, and running of the complete system.

Thus, the implementation phase covered both software development and system integration, turning a static design into a functional hospital service platform.

### 4.2 User Registration and Login Module
The **User Registration and Login Module** is one of the most important parts of the system because it controls how patients and administrators access the application. In this project, we created registration and login forms on the frontend and linked them with backend API routes. The registration form collects user details such as name, email, password, phone number, date of birth, gender, address, and emergency contact. Before saving the data, the backend validates the inputs using `express-validator` so that invalid or incomplete records are rejected.

During implementation, we ensured that passwords are never stored in plain text. Instead, they are encrypted using **bcryptjs**, which improves security. After successful login, the backend generates a **JWT token** and sends it to the client. The token is stored in `localStorage` by the frontend and then attached to protected API requests such as fetching profile details, viewing appointments, or updating user information.

This module also supports profile retrieval and profile update features. As a result, users can securely sign up, log in, stay authenticated, and manage their personal information within the system. This part of the implementation helped us establish a safe and reliable user access flow.

The actual login implementation lives in `backend/routes/auth.js`, where the `POST /api/auth/login` route retrieves the user by email, loads the hashed password with `.select('+password')`, checks credentials using `user.matchPassword(password)`, and issues a JWT via `generateToken(user._id)`. The registration route in the same file validates fields with `express-validator`, hashes passwords using `bcryptjs`, and saves the new `User` document only after validation succeeds.

Important implementation details:
```js
const user = await User.findOne({ email }).select('+password');
const isMatch = await user.matchPassword(password);
const token = generateToken(user._id);
res.json({
  success: true,
  message: 'Login successful',
  token,
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role
  }
});
```
Profile updates are handled by `PUT /api/auth/profile` with `protect` and `express-validator`.

**Screenshot:**
![Login Screen](Hospital-Management-Html-master/Screenshots/login.png)

### 4.3 Doctor Information Module
The **Doctor Information Module** was implemented to help users easily view and understand available medical specialists in the hospital. In this project, we created a doctor data model in MongoDB that stores each doctor’s name, specialization, department, qualification, consultation fee, years of experience, rating, and availability. This data is then displayed in the frontend as doctor cards or listings so that patients can quickly choose the right specialist.

We also implemented backend routes to fetch all doctors as well as individual doctor details. These routes support pagination and sorting, which makes the system more scalable when many doctors are added. To simplify development and demonstration, the project includes doctor seed scripts that pre-populate sample records in the database.

From the user’s perspective, this module improves transparency because patients can see details before booking an appointment. From the system perspective, it creates a structured and searchable dataset for future enhancements such as specialization-based dashboards and analytics.

Important implementation details:
```js
let query = { isActive: true };
if (req.query.search) {
  query.$text = { $search: req.query.search };
}
if (req.query.specialization) {
  query.specialization = req.query.specialization;
}
if (req.query.department) {
  query.department = req.query.department;
}
const doctors = await Doctor.find(query)
  .sort(sortOptions)
  .skip(skip)
  .limit(limit);
```
Admin routes in this module also use `protect` and `authorize('admin')` to add, update, and deactivate doctors.

**Screenshot:**
![Doctors Page](Hospital-Management-Html-master/Screenshots/Doctors.png)

### 4.4 Appointment Booking Module
The **Appointment Booking Module** is the core functionality of the application. In this module, patients can submit symptoms and optionally choose a preferred date and time. The backend then processes the request and uses a symptom-matching function to identify the most relevant doctor specialization. For example, symptoms related to chest pain or emergencies are mapped to critical care, while fever and cold symptoms are mapped to general health checkup.

Once the specialization is identified, the system searches for an active doctor with that specialization. If no exact match is found, it automatically selects a fallback doctor so that the booking process does not fail unnecessarily. The appointment is then saved in the database with the patient ID, doctor ID, date, time, symptoms, and booking priority.

In this project, we also handled emergency-type bookings by automatically assigning an earlier appointment time. In the improved frontend flow, emergency cases are now clearly highlighted with a **red priority status message** and are **booked immediately** without waiting for manual confirmation. The system marks these bookings with **emergency priority** and **confirmed status**, while normal cases continue through the regular green confirmation flow. This made the system more realistic and user-friendly. Overall, this module demonstrates the project’s smart booking behavior and its ability to automate a traditionally manual hospital process.

Important implementation details:
```js
const aiResult = assignDoctorBySymptoms(symptoms);
let doctor = await Doctor.findOne({
  specialization: aiResult.specialization,
  isActive: true
});
if (!doctor) {
  doctor = await Doctor.findOne({ specialization: 'General Medicine', isActive: true });
}
const appointment = await Appointment.create({
  patient: patientId,
  doctor: doctor._id,
  symptoms,
  appointmentType: aiResult.priority === 'emergency' ? 'emergency' : 'normal',
  appointmentDate,
  appointmentTime,
  priority: aiResult.priority,
  status: aiResult.priority === 'emergency' ? 'confirmed' : 'scheduled'
});
```
The route also populates doctor and patient details and sends an SMS via Twilio when credentials are configured.

The booking logic is implemented in `backend/routes/appointments.js`. It calls `assignDoctorBySymptoms(symptoms)` to determine the correct specialization, then uses `Doctor.findOne({ specialization: aiResult.specialization, isActive: true })` to select an available doctor. If no exact match exists, the route falls back to a default available clinician and saves the appointment with fields such as `patient`, `doctor`, `symptoms`, `appointmentDate`, `appointmentTime`, and `priority`.

**Screenshot:**
![Appointment Page](Hospital-Management-Html-master/Screenshots/appointment.png)

### 4.5 Patient Management Module
The **Patient Management Module** was implemented to store and organize all essential patient-related information in one place. When a user registers, the system creates a patient record with personal details such as name, phone number, date of birth, and gender. It can also store optional information like address, emergency contact, and medical history fields.

After login, the patient can access their profile and view their appointment records. The backend provides protected routes that ensure each patient can only access their own data. Appointment history is also linked to the patient account, making it easier to track past consultations and cancellations.

This module improves hospital record maintenance by reducing dependency on paper files and manual data entry. It also builds the foundation for future improvements such as digital prescriptions, test reports, and personal health dashboards.

Important implementation details:
```js
const appointments = await Appointment.find({ patient: req.user._id })
  .populate('doctor', 'name specialization')
  .sort({ appointmentDate: -1 });
```
This protected route ensures each patient only sees their own appointment data.

**Screenshot:**
![User Dashboard](Hospital-Management-Html-master/Screenshots/index.png)

### 4.6 Search and Filter Module
The **Search and Filter Module** improves the usability of the doctor listing feature. In a real hospital environment, patients may want to search by department, specialization, consultation fee, rating, or experience. To support this, we implemented search and filter parameters in the doctors API.

The backend accepts query parameters such as `search`, `specialization`, `department`, and `sort`. Using these parameters, the system can narrow down results and return only the most relevant doctors. This is especially useful when the hospital has multiple departments and a large doctor database.

On the frontend side, these options help users quickly identify suitable doctors instead of manually browsing through long lists. This feature improves user experience, reduces search time, and makes the application more professional and practical.

Important implementation details:
```js
let query = { isActive: true };
if (req.query.search) {
  query.$text = { $search: req.query.search };
}
if (req.query.specialization) {
  query.specialization = req.query.specialization;
}
if (req.query.department) {
  query.department = req.query.department;
}
const doctors = await Doctor.find(query)
  .sort(sortOptions)
  .skip(skip)
  .limit(limit);
```
These query patterns are the core of the doctor search and filter API.

**Main features included:**
- Search by keyword
- Filter by specialization
- Filter by department
- Sort by experience, rating, and consultation fee

**Screenshot:**
![Doctors Search and Filter](Hospital-Management-Html-master/Screenshots/Doctors.png)

### 4.7 Notification Module
The **Notification Module** was added to improve communication between the hospital system and its users. In this project, we integrated both **SMS** and **email** notification capabilities. When an appointment is booked successfully, the backend can send a confirmation message to the patient’s phone number using **Twilio**. Similarly, email functionality can be handled through **Nodemailer** with SMTP settings.

We also implemented a bulk SMS route for administrative use. This allows an admin to send a common message to all users or all patients, which can be useful for announcements, reminders, or emergency notices. The module first collects valid phone numbers from the user database, removes duplicates, and then sends the message through the configured SMS service.

This module makes the project more realistic by showing how hospital communication can be automated. Instead of relying only on manual phone calls, the system can instantly notify patients about appointments or important updates.

Important implementation details:
```js
const users = await User.find({ role: 'patient' }).select('phone name');
const phoneNumbers = [...new Set(users.map(user => user.phone).filter(phone => phone && phone.trim() !== ''))];
const smsResult = await sendBulkSMS(phoneNumbers, message);
```
This route filters valid phone numbers, removes duplicates, and sends notifications only to authorized admin users.

**Features implemented:**
- Appointment confirmation SMS
- Email support through `nodemailer`
- Admin bulk SMS sending
- User count and phone number availability check

**Screenshot:**
![Appointment Confirmation with SMS](Hospital-Management-Html-master/Screenshots/appointment.png)

### 4.8 Admin Panel Module
The **Admin Panel Module** was implemented to support management-level operations in the system. An admin user has higher privileges than a normal patient and can access routes that are protected by role-based authorization. In this project, admin-related functionality includes adding and managing doctor data, viewing registered users, and sending notification messages.

We created middleware that checks both authentication and user role before allowing access to admin-only routes. This ensures that normal patients cannot access sensitive operations. The existence of the `admin.html` page and protected backend routes shows how the system separates patient use from administrative control.

This module is important because hospital systems require supervision and centralized control. By providing an admin layer, the system becomes more suitable for practical institutional use rather than only personal appointment booking.

Important implementation details:
```js
router.post('/', protect, authorize('admin'), async (req, res) => {
  const doctor = await Doctor.create(req.body);
  res.status(201).json({ success: true, message: 'Doctor added successfully', doctor });
});
```
The `protect` middleware checks the JWT token, and `authorize('admin')` ensures only admin users can modify doctor records.

**Screenshot:**
![Admin Doctor Management](Hospital-Management-Html-master/Screenshots/Doctors.png)

### 4.9 API and Integration Layer
The project uses a **REST API architecture**, where the frontend and backend communicate through HTTP requests. The frontend JavaScript file `js/api.js` contains a reusable API service class that sends requests to the backend, attaches headers, manages tokens, and processes JSON responses.

This integration layer acts as a bridge between the user interface and the database-driven backend. Instead of placing business logic in the UI pages, we separated concerns properly: the frontend handles interaction and display, while the backend handles validation, authentication, and persistent storage.

The main API routes implemented in this project include:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/doctors`
- `GET /api/doctors/specializations/list`
- `POST /api/appointments/book`
- `GET /api/appointments`
- `PUT /api/appointments/:id/cancel`
- `POST /api/notifications/bulk-sms`

Important implementation details:
```js
async request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };
  if (this.token) {
    config.headers.Authorization = `Bearer ${this.token}`;
  }
  const response = await fetch(url, config);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'API request failed');
  return data;
}
```
This helper centralizes request configuration, token handling, and error handling for all frontend API calls.

The frontend integration layer is implemented in `Hospital-Management-Html-master/js/api.js`. It defines a reusable `request` helper that adds `Content-Type: application/json` and the `Authorization: Bearer <token>` header when needed, then calls `fetch()` to interact with the backend. The `bookAppointment` method simply wraps the `/appointments/book` route, converting form data into JSON and sending it to the server.


### 4.10 Security and Authentication Module
The **Security and Authentication Module** was implemented to make the system safer and more production-oriented. Since hospital-related applications manage personal data, it is important to secure both user access and server communication. For this reason, we used a combination of JWT, password hashing, request validation, and middleware-based protection.

The backend uses `helmet` to set secure HTTP headers, `cors` to control frontend-backend access, and `express-rate-limit` to reduce the risk of brute-force or spam requests. User input is validated on important routes like registration, login, and appointment booking, which helps prevent invalid submissions and improves data quality.

We also implemented route protection middleware so that only authenticated users can access private operations such as fetching their appointments or updating their profile. Admin-only features are further protected by authorization checks. Altogether, these measures make the application more secure and organized.

Important implementation details:
```js
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = await User.findById(decoded.id);
if (!req.user) {
  return res.status(401).json({ success: false, message: 'No user found with this token' });
}
```
This middleware is central to validating JWT tokens before any protected route is executed.

**Security mechanisms used:**
- JWT authentication
- Password hashing with `bcryptjs`
- Request validation using `express-validator`
- HTTP protection using `helmet`
- Controlled cross-origin access using `cors`
- Abuse prevention using `express-rate-limit`

### 4.11 Supporting Features and Enhancements
Apart from the main modules, several supporting features were also implemented to improve completeness and usability of the project. The frontend pages were styled using **Bootstrap**, custom CSS, and jQuery plugins, which gave the project a professional interface. Pages like **About**, **Gallery**, **Contact**, and **Blog** improve the overall presentation of the hospital website.

A recent UI enhancement was made to the **AI appointment page** to improve clarity during urgent situations. Emergency symptom detection now displays a red alert-style result panel, shows the assigned doctor and hospital details more clearly, and confirms that the appointment has been booked immediately. This update improves user trust and makes the emergency workflow easier to understand during live demonstrations.

For development convenience, we included scripts such as `run_full_system.bat`, `run_project.bat`, and `seed_and_start.bat`. These scripts help start the backend server, frontend server, and initial seed data with minimal manual work. We also added a health-check API at `/api/health`, which can be used to test whether the backend server is running correctly.

These enhancements may seem small individually, but together they improve deployment, testing, demonstration, and user experience.

**Screenshots:**
![About Us Page](Hospital-Management-Html-master/Screenshots/About%20us.png)
![Gallery Page](Hospital-Management-Html-master/Screenshots/gallery.png)
![Contact Us Page](Hospital-Management-Html-master/Screenshots/contactus.png)

### 4.12 Technology Stack

| Layer | Technologies Used |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap, JavaScript, jQuery |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Security | JWT, bcryptjs, Helmet, CORS, express-rate-limit |
| Validation | express-validator |
| Notifications | Nodemailer, Twilio |
| Dev Tools | npm, nodemon, Python HTTP server |

### 4.13 Dependency Descriptions

| Dependency | Purpose in This Project |
|---|---|
| `express` | Used to build the backend server and define API routes |
| `mongoose` | Used to create schemas and connect the application with MongoDB |
| `jsonwebtoken` | Used to generate secure login tokens for authenticated sessions |
| `bcryptjs` | Used to hash and verify user passwords |
| `cors` | Enables frontend pages to communicate safely with the backend API |
| `helmet` | Adds important security headers to HTTP responses |
| `express-rate-limit` | Restricts too many requests from the same client |
| `express-validator` | Validates registration, login, and booking input data |
| `nodemailer` | Sends email notifications and confirmations |
| `twilio` | Sends SMS notifications to patients |
| `dotenv` | Loads secret values and configuration from the `.env` file |
| `axios` | Supports HTTP request handling where needed |
| `nodemon` | Automatically restarts the backend during development |

---

## 5. System Requirements

### 5.1 Hardware Requirements
To develop and run **MediSmart AI Hospital**, only modest hardware is required. Since the application is intended as a lightweight web-based system, it can run efficiently on common academic or office machines. However, smoother performance is achieved with moderate system resources.

**Minimum recommended hardware:**
- Processor: Intel i3 / AMD equivalent or above
- RAM: 4 GB minimum
- Storage: At least 1 GB free space for source code, dependencies, and database files
- Display: Standard monitor with browser support
- Network: Internet connection for package download and notification services

**Preferred hardware for development and testing:**
- Processor: Intel i5 or above
- RAM: 8 GB or more
- SSD storage for faster database and package operations

These requirements are sufficient for local development, testing, and small-scale deployment.

### 5.2 Software Requirements
The project depends on a set of software tools and runtime environments for proper execution. The main requirements are listed below:

- Operating System: **Windows, Linux, or macOS**
- **Node.js v14 or later** for running the backend server
- **npm** package manager for installing dependencies
- **MongoDB Community Server** for database storage
- **Python 3.x** for serving the static frontend locally during development
- Web browser such as **Google Chrome**, **Microsoft Edge**, or **Mozilla Firefox**
- Code editor such as **Visual Studio Code** for development and maintenance

Because the system uses web technologies, it remains platform-independent and can be executed in most modern development environments.

### 5.3 Software Description
Each software component used in the project has a specific role in the final system:

- **Node.js:** Provides the JavaScript runtime required to execute the backend server.
- **Express.js:** Handles routing, middleware, request processing, and API creation.
- **MongoDB:** Stores application data such as users, doctors, and appointment records.
- **Mongoose:** Provides schema-based data modeling and easy interaction with MongoDB.
- **Bootstrap:** Improves the visual design and responsiveness of the web pages.
- **JavaScript and jQuery:** Manage dynamic frontend behavior and API interactions.
- **JWT and bcryptjs:** Provide authentication and password security.
- **Twilio and Nodemailer:** Support communication via SMS and email.

Together, these tools form a practical and powerful environment for full-stack web application development.

---

## 6. Conclusion and Future Enhancement

### 6.1 Conclusion
The development of **MediSmart AI Hospital** successfully demonstrates how a hospital management process can be digitized using modern web technologies. The system provides a structured solution for patient registration, login, doctor information management, appointment booking, and communication through notifications. By integrating frontend usability with backend logic and a MongoDB database, the project achieves a complete end-to-end workflow.

From a technical point of view, the project helped implement important concepts such as REST APIs, authentication, database relationships, validation, and modular software design. From a practical point of view, it addresses real hospital problems like manual booking delays, poor record handling, and limited patient communication. Therefore, the project is both academically meaningful and practically relevant.

In conclusion, this system proves that a lightweight but well-designed web application can significantly improve hospital service organization and provide a strong foundation for further smart healthcare solutions.

### 6.2 Future Enhancement
Although the current version of the project is functional and complete for its scope, many improvements can be added in the future to make it even more advanced and industry-ready. Possible future enhancements include:

- **Online payment integration** for appointment confirmation and billing.
- **Doctor dashboards** for schedule updates, availability control, and appointment history.
- **Video consultation support** for remote healthcare services.
- **Prescription and medical report upload** for maintaining a richer patient record.
- **Real-time chat or chatbot assistance** for patient help and support.
- **Advanced analytics and reports** for hospital administrators.
- **Stronger AI-based recommendation logic** using machine learning instead of rule-based symptom matching.
- **Cloud deployment and mobile app integration** for wider accessibility.

These enhancements can transform the current project into a more comprehensive digital healthcare ecosystem.

### 6.3 References
- Node.js Documentation  
- Express.js Documentation  
- MongoDB Documentation  
- Mongoose Documentation  
- Twilio Documentation  
- Nodemailer Documentation  
- Bootstrap Documentation  
- MDN Web Docs for HTML, CSS, and JavaScript  

### 6.4 Bibliography
1. Official Node.js documentation - https://nodejs.org  
2. Official Express.js documentation - https://expressjs.com  
3. Official MongoDB documentation - https://www.mongodb.com/docs  
4. Official Mongoose documentation - https://mongoosejs.com  
5. Official Bootstrap documentation - https://getbootstrap.com  
6. Official Twilio documentation - https://www.twilio.com/docs  
7. Official Nodemailer documentation - https://nodemailer.com  

---

## Appendix: Suggested Title
**“MediSmart AI Hospital: AI-Powered Appointment Booking and Hospital Management System Using Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript”**
