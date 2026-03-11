# SAO E-Record Filing System

Cordova Catholic School Multipurpose Cooperative - Student Attendance and Appointment System

## 🚀 Quick Start

**👉 EVERYTHING IS CONFIGURED! Just run these commands:**

```bash
npm install
npm run dev
```

**Then open:** http://localhost:5000

**For detailed instructions, see:** [START_HERE.md](START_HERE.md)

---

Your system is pre-configured with:
- ✅ MongoDB Atlas (cloud database)
- ✅ Gmail email system
- ✅ All credentials configured

No additional setup needed!

## Setup Instructions

### Prerequisites
1. Install Node.js (includes npm) from https://nodejs.org/
2. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
3. Install Git from https://git-scm.com/

### Installation Steps

1. Clone or download this repository
2. Open terminal in the project folder
3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

5. Configure your `.env` file with:
   - MongoDB connection string
   - JWT secret key
   - Gmail credentials (use App Password, not regular password)

6. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Or manually: `mongod`

7. Run the development server:
   ```bash
   npm run dev
   ```

8. Open `public/index.html` in your browser or use a local server

### Gmail App Password Setup
1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Generate App Password for "Mail"
4. Use this password in `.env` file

**For detailed email setup instructions, see [EMAIL_SETUP.md](EMAIL_SETUP.md)**

### Deployment

#### Vercel (Recommended for this project)
1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Add environment variables in Vercel dashboard

#### Netlify
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Run: `netlify deploy`
3. For production: `netlify deploy --prod`

Note: You'll need to deploy backend separately or use MongoDB Atlas for cloud database.

### Project Structure
- `/public` - Frontend HTML/CSS/JS files
- `/models` - MongoDB schemas (User, Student, Teacher, Appointment, Attendance, ClassOfficer)
- `/routes` - API endpoints (auth, students, teachers, appointments, attendance, notifications)
- `/middleware` - Authentication & validation
- `/utils` - Email templates & helpers
- `server.js` - Main server file

## API Endpoints

### Authentication
- `POST /api/auth/register/student` - Register new student (sends welcome email)
- `POST /api/auth/register/teacher` - Register new teacher (sends welcome email)
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Request password reset (sends reset email)
- `POST /api/auth/reset-password` - Reset password with token

### Students
- `GET /api/students` - Get all students (Teachers/SAO only)
- `GET /api/students/:id` - Get student by ID
- `GET /api/students/section/:section` - Get students by section
- `PATCH /api/students/:id` - Update student (SAO only)

### Teachers
- `GET /api/teachers` - Get all teachers (SAO only)
- `GET /api/teachers/:id` - Get teacher by ID
- `PATCH /api/teachers/:id` - Update teacher (SAO only)

### Appointments
- `POST /api/appointments` - Create appointment (sends confirmation & parent notification)
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/student/:studentId` - Get student appointments
- `PATCH /api/appointments/:id/status` - Update appointment status
- `PATCH /api/appointments/:id/reschedule` - Reschedule appointment (sends notification)
- `DELETE /api/appointments/:id` - Cancel appointment (sends cancellation email)

### Attendance
- `POST /api/attendance` - Submit daily attendance (sends alerts for 3+ absences)

### Notifications
- `POST /api/notifications/class-officer` - Send class officer appointment notification

## Features
- ✅ Student & Teacher Registration with welcome emails
- ✅ Attendance Tracking with parent alerts
- ✅ Appointment Scheduling with email notifications
- ✅ Automated Email System (10 different templates)
- ✅ Role-based Dashboards (Student, Teacher, SAO)
- ✅ Class Officer Management
- ✅ Password Reset via Email
- ✅ Parent Notifications
- ✅ JWT Authentication
- ✅ MongoDB Database

## Email Features
The system automatically sends emails for:
- Student/Teacher registration (welcome emails)
- Appointment confirmations
- Parent notifications for appointments
- Appointment reminders, cancellations, reschedules
- Attendance alerts (3+ consecutive absences)
- Password reset requests
- Class officer appointments

See [EMAIL_SETUP.md](EMAIL_SETUP.md) for detailed email configuration.
