# 🚀 Quick Start Guide - MediCare Pro

Get your Hospital Management System up and running in 5 minutes!

---

## ⚡ Super Quick Start (Windows)

### Step 1: Double-click setup.bat
Navigate to the `hospital-app` folder and double-click `setup.bat`

This will:
- Start MongoDB
- Install all backend dependencies
- Seed the database with sample data
- Install all frontend dependencies

### Step 2: Double-click start.bat
After setup completes, double-click `start.bat`

This opens two terminals:
- Backend server (port 5000)
- Frontend server (port 3000)

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

### Step 4: Login
Click any quick login button or use:
- **Admin:** admin@hospital.com / admin123

---

## 🐧 Mac/Linux Users

```bash
# Make scripts executable
chmod +x setup.sh start.sh

# Run setup
./setup.sh

# Start application
./start.sh
```

---

## 📋 Manual Installation

If you prefer manual control:

### Terminal 1 - Backend:
```bash
cd hospital-app/server
npm install
npm run seed    # First time only
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd hospital-app/client
npm install
npm run dev
```

### Browser:
```
http://localhost:3000
```

---

## 🔑 Login Credentials

| Role         | Email                    | Password     | Quick Login Button |
|--------------|--------------------------|--------------|-------------------|
| Admin        | admin@hospital.com       | admin123     | 🔴 Red Button     |
| Doctor       | doctor@hospital.com      | doctor123    | 🔵 Blue Button    |
| Receptionist | reception@hospital.com   | reception123 | 🟢 Green Button   |

---

## ✅ Verify Installation

### Backend Check:
Open browser: http://localhost:5000/api/health

You should see:
```json
{ "message": "Hospital API is running", "status": "OK" }
```

### Frontend Check:
Open browser: http://localhost:3000

You should see the login page with gradient background.

### Database Check:
The seed script creates:
- ✅ 4 users (1 Admin, 2 Doctors, 1 Receptionist)
- ✅ 5 patients
- ✅ 4 departments
- ✅ 5 appointments

---

## 🎯 First Steps After Login

### As Admin:
1. View dashboard statistics
2. Add a new patient
3. Create a doctor account
4. Book an appointment
5. Create a department

### As Doctor:
1. View today's appointments
2. Update appointment status
3. Create a prescription
4. View patient records

### As Receptionist:
1. Register new patients
2. Book appointments
3. View all appointments
4. Update patient information

---

## 🛠️ Common Issues & Solutions

### ❌ MongoDB not starting?

**Windows:**
```bash
net start MongoDB
```

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

Still failing? Install MongoDB: https://www.mongodb.com/try/download/community

---

### ❌ Port already in use?

**Port 5000 (Backend):**
```bash
npx kill-port 5000
```

**Port 3000 (Frontend):**
```bash
npx kill-port 3000
```

Or change ports in `.env` (backend) and `vite.config.js` (frontend)

---

### ❌ npm install fails?

Clear cache and try again:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

### ❌ Blank screen on frontend?

1. Check console for errors (F12)
2. Ensure backend is running
3. Clear browser cache
4. Reinstall dependencies

---

## 📱 Testing Features

### Test Patient Management:
1. Login as Admin
2. Click "Patients" in sidebar
3. Click "+ Add New Patient"
4. Fill form and save
5. Edit the patient
6. Delete the patient

### Test Appointments:
1. Login as Admin or Receptionist
2. Click "Appointments"
3. Click "+ Book Appointment"
4. Select patient and doctor
5. Choose date and time
6. Save appointment
7. Change status dropdown

### Test Prescriptions (Doctor only):
1. Login as Doctor
2. Click "Prescriptions"
3. Click "+ New Prescription"
4. Select completed appointment
5. Add diagnosis
6. Click "+ Add Medicine" multiple times
7. Fill medicine details
8. Save prescription
9. Click "Print" to see print layout

---

## 🎨 UI/UX Features to Notice

- **Gradient buttons** - Hover to see scale effect
- **Sidebar** - Click ← to collapse/expand
- **Toast notifications** - Auto-dismiss after 3 seconds
- **Modals** - Click outside or × to close
- **Tables** - Hover over rows for highlight
- **Dashboard cards** - Hover to see scale animation
- **Status badges** - Color-coded pills
- **Loading spinners** - Appear during data fetch

---

## 📊 Sample Data Overview

### Users Created:
1. **Dr. Admin** - admin@hospital.com (Full access)
2. **Dr. Priya Sharma** - Cardiologist
3. **Dr. Rahul Mehta** - Neurologist
4. **Sneha Patel** - Receptionist

### Patients Created:
1. Amit Patel, 35M, A+
2. Sneha Shah, 28F, B+
3. Ravi Kumar, 45M, O+
4. Meera Joshi, 32F, AB+
5. Kiran Desai, 50M, A-

### Departments:
- Cardiology (Head: Dr. Priya Sharma)
- Neurology (Head: Dr. Rahul Mehta)
- Orthopedics
- General Medicine

### Appointments:
- Mix of pending, confirmed, completed statuses
- Scheduled for today and future dates

---

## 🎯 Next Steps

Once you're comfortable with the basics:

1. **Add your own data** - Create custom patients, doctors, etc.
2. **Test all CRUD operations** - Create, Read, Update, Delete
3. **Try different roles** - Use quick login buttons to switch
4. **Print a prescription** - See the beautiful print layout
5. **Explore responsive design** - Try on mobile/tablet view

---

## 📚 Documentation

- **README.md** - Complete installation guide
- **API_DOCUMENTATION.md** - Full API reference
- **QUICKSTART.md** - This file

---

## 💡 Pro Tips

1. **Use quick login buttons** for fast testing
2. **Keep both terminals open** while using the app
3. **Check browser console** for debugging
4. **MongoDB Compass** - Visual database browser (optional)
5. **Postman** - Test APIs directly (optional)

---

## 🆘 Need Help?

If you encounter issues:

1. Check the troubleshooting section above
2. Review README.md for detailed setup
3. Check API_DOCUMENTATION.md for endpoint details
4. Verify MongoDB is running
5. Ensure both servers are running
6. Clear browser cache and cookies

---

## 🎉 Success Indicators

You know everything is working when:

✅ Backend shows: "MongoDB Connected"  
✅ Backend shows: "Server running on port 5000"  
✅ Frontend shows: Vite dev server running  
✅ Login page loads with gradient background  
✅ You can login successfully  
✅ Dashboard displays statistics  
✅ All navigation works  

---

**Enjoy your Hospital Management System! 🏥✨**

For detailed documentation, see README.md and API_DOCUMENTATION.md
