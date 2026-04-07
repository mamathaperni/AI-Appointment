# AI-Powered Hospital Management System

This is a full-stack hospital management system with an AI-powered appointment booking feature. The frontend is built with HTML, CSS, and vanilla JavaScript, and the backend is a Node.js API with a MongoDB database.

## Prerequisites

Before you begin, ensure you have the following installed:

*   [Node.js](https://nodejs.org/) (v14.0.0 or later)
*   [MongoDB](https://www.mongodb.com/try/download/community)
*   [Python](https://www.python.org/downloads/) (for the frontend server)

## Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/hospital-management.git
    cd hospital-management
    ```

2.  **Install backend dependencies:**

    ```bash
    cd backend
    npm install
    cd ..
    ```

## Configuration

1.  **Create a `.env` file in the `backend` directory.** You can copy the example file:

    ```bash
    copy backend\.env.example backend\.env
    ```

2.  **Edit the `backend\.env` file** with your specific configuration:

    *   `MONGODB_URI`: Your MongoDB connection string.
    *   `JWT_SECRET`: A long, random string for signing JSON Web Tokens.
    *   `FAST2SMS_API_KEY`: Your API key from Fast2SMS (or another SMS provider).
    *   `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`: Your SMTP server details for sending emails. For Gmail, you'll need to generate an "App Password".

## Running the Application

You can run the entire system using the provided batch script:

```bash
.\run_full_system.bat
```

This will start:

*   The backend API server on `http://localhost:5000`
*   The frontend development server on `http://localhost:8000`

Alternatively, you can run the backend and frontend servers separately:

*   **To run the backend server:**

    ```bash
    cd backend
    npm start
    ```

*   **To run the frontend server:**

    ```bash
    cd Hospital-Management-Html-master
    python -m http.server 8000
    ```

## Database Seeding

To populate the database with initial data (e.g., doctors), you can run the seeder script:

```bash
.\seed_and_start.bat
```

This will run the database seeder and then start the full system.

---
*This project was downloaded from kashipara.com*
