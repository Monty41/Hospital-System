# 🏥 MediCare Pro - Hospital Management System

A complete, fully functional and visually stunning Hospital Management System built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

![Dashboard Preview](./preview.png)

## ✨ Features

### Role-Based Access Control
- **Admin**: Full access to all modules
- **Doctor**: View appointments, add prescriptions, manage patients
- **Receptionist**: Manage patients and appointments

### Core Modules
- 📊 **Dashboard** - Real-time statistics and insights
- 👥 **Patient Management** - Complete patient records with CRUD operations
- 👨‍⚕️ **Doctor Management** - Manage doctor information and specializations
- 📅 **Appointment Scheduling** - Book, confirm, and track appointments
- 💊 **Prescription Management** - Digital prescriptions with print functionality
- 🏢 **Department Management** - Organize hospital departments

### Design Highlights
- Beautiful gradient-based medical theme
- Smooth animations and transitions
- Responsive design (mobile + desktop)
- Dark sidebar with blue active highlights
- Colorful dashboard stat cards
- Modal dialogs with backdrop blur
- Toast notifications for all actions
- Loading spinners on data fetches

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router v6** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt.js** - Password hashing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** - Comes with Node.js

## 🚀 Installation & Setup

### Step 1: Clone/Create Project Structure

The project has been created with the following structure:
```
hospital-app/
├── client/          # React frontend
└── server/          # Node.js backend
```

### Step 2: Setup Backend

1. **Navigate to server directory**:
```bash
cd hospital-app/server
```

2. **Install dependencies**:
```bash
npm install
```

3. **Verify .env file exists**:
The `.env` file should contain:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/hospital_db
JWT_SECRET=hospital_secret_key_2025
NODE_ENV=development
```

4. **Start MongoDB** (if not running as a service):
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
# or
brew services start mongodb-community
```

5. **Seed the database** with sample data:
```bash
npm run seed
```

This creates:
- 4 users (Admin, 2 Doctors, Receptionist)
- 5 patients
- 4 departments
- 5 appointments

6. **Start the backend server**:
```bash
npm run dev
```

You should see: `🏥 Server running on port 5000 in development mode`

### Step 3: Setup Frontend

1. **Open a NEW terminal** and navigate to client directory:
```bash
cd hospital-app/client
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

You should see: `Local: http://localhost:3000/`

### Step 4: Access the Application

1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. You should see the beautiful login page! 🎉

## 🔐 Login Credentials

Use these credentials to test different roles:

### Admin Account (Full Access)
- **Email**: admin@hospital.com
- **Password**: admin123
- **Quick Login**: Click "🔴 Login as Admin"

### Doctor Account
- **Email**: doctor@hospital.com
- **Password**: doctor123
- **Quick Login**: Click "🔵 Login as Doctor"

### Receptionist Account
- **Email**: reception@hospital.com
- **Password**: reception123
- **Quick Login**: Click "🟢 Login as Receptionist"

## 📱 Pages Overview

### 1. Login Page
Beautiful gradient background with quick login buttons for easy testing.

### 2. Dashboard
- Welcome banner with personalized greeting
- 4 colorful stat cards showing key metrics
- Recent appointments table
- Quick action buttons (Admin/Receptionist only)

### 3. Patients Page
- Search and filter functionality
- Add/Edit/Delete patient modal
- Patient list with detailed information
- Blood group badges

### 4. Doctors Page (Admin Only)
- Card grid layout
- Doctor specialization badges
- Active/Inactive status
- Add/Edit/Delete doctors

### 5. Appointments Page
- Book new appointments
- Status update dropdown (Pending → Confirmed → Completed)
- Filter by status
- Date and time selection

### 6. Prescriptions Page (Doctors/Admin)
- Create prescriptions with multiple medicines
- Dynamic medicine row addition
- Print prescription with hospital letterhead
- View prescription details

### 7. Departments Page (Admin Only)
- Department card grid
- Head doctor assignment
- Doctor count per department

### 8. Profile Page
- User information display
- Edit profile form
- Change password section

## 🎨 Design System

### Color Palette
```css
Primary: #0EA5E9 (Sky Blue)
Secondary: #6366F1 (Indigo)
Accent: #10B981 (Emerald Green)
Background: #F0F9FF (Light Sky)
Sidebar: #1E293B (Dark Slate)
Danger: #EF4444 (Red)
Warning: #F59E0B (Amber)
```

### Typography
- Font Family: Poppins (Google Fonts)
- Headings: Bold, dark gray
- Body: Medium weight, gray

### Animations
- Fade-in on page load
- Slide-up modals
- Scale on button hover
- Smooth sidebar collapse
- Toast slide-in from right

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/login          - Login user
POST   /api/auth/register       - Register new user (Admin)
GET    /api/auth/me             - Get current user
```

### Patients
```
GET    /api/patients            - Get all patients
POST   /api/patients            - Create patient
GET    /api/patients/:id        - Get single patient
PUT    /api/patients/:id        - Update patient
DELETE /api/patients/:id        - Delete patient
```

### Doctors
```
GET    /api/doctors             - Get all doctors
POST   /api/doctors             - Create doctor
PUT    /api/doctors/:id         - Update doctor
DELETE /api/doctors/:id         - Delete doctor
```

### Appointments
```
GET    /api/appointments        - Get all appointments
GET    /api/appointments/today  - Get today's appointments
POST   /api/appointments        - Create appointment
PUT    /api/appointments/:id    - Update appointment
DELETE /api/appointments/:id    - Delete appointment
```

### Prescriptions
```
GET    /api/prescriptions           - Get all prescriptions
GET    /api/prescriptions/patient/:id - Get by patient
POST   /api/prescriptions           - Create prescription
DELETE /api/prescriptions/:id       - Delete prescription
```

### Departments
```
GET    /api/departments         - Get all departments
POST   /api/departments         - Create department
PUT    /api/departments/:id     - Update department
DELETE /api/departments/:id     - Delete department
```

### Dashboard
```
GET    /api/dashboard/stats     - Get dashboard statistics
```

## 🎯 Key Features Implementation

### JWT Authentication
- Token stored in localStorage
- Auto-redirect on token expiry
- Protected routes with role checks

### Form Validation
- Required field validation
- Email format validation
- Password matching
- Error messages displayed

### Toast Notifications
- Success messages (green)
- Error messages (red)
- Warning messages (amber)
- Info messages (blue)
- Auto-dismiss after 3 seconds

### Modal Dialogs
- Backdrop blur effect
- Slide-up animation
- Close on backdrop click
- Different sizes (sm, md, lg, xl)

### Responsive Design
- Mobile-first approach
- Collapsible sidebar
- Adaptive grids
- Touch-friendly buttons

## 🐛 Troubleshooting

### MongoDB Connection Error
**Error**: `MongooseServerSelectionError: connect ECONNREFUSED`
**Solution**: 
```bash
# Start MongoDB service
net start MongoDB  # Windows
# or
brew services start mongodb-community  # Mac
```

### Port Already in Use
**Error**: `Port 5000 is already in use`
**Solution**:
```bash
# Kill process on port 5000
npx kill-port 5000
# or change PORT in .env file
```

### Frontend Not Loading
**Error**: Blank screen or import errors
**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### API Calls Failing
**Error**: Network error or CORS issues
**Solution**:
1. Ensure backend is running on port 5000
2. Check Vite proxy configuration
3. Verify token in localStorage

## 📝 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
   - Frontend changes reflect instantly
   - Backend: nodemon restarts automatically

2. **Database Reset**: To reset database completely:
```bash
# Connect to MongoDB and drop database
mongosh
use hospital_db
db.dropDatabase()
exit

# Re-run seed
npm run seed
```

3. **Testing Different Roles**: Use quick login buttons on login page for fast switching

4. **Print Prescription**: Click "Print" button on any prescription to see print preview

## 🌟 Future Enhancements

- [ ] Video consultations
- [ ] Lab test management
- [ ] Inventory management
- [ ] Billing system
- [ ] SMS/Email notifications
- [ ] Appointment reminders
- [ ] Reports and analytics
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Mobile app version

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed.

## 👨‍💻 Author

Created with ❤️ using the MERN Stack

---

## 🎉 Congratulations!

Your Hospital Management System is now up and running! Enjoy exploring all the features. If you encounter any issues, refer to the troubleshooting section above.

**Happy Coding! 🚀**
