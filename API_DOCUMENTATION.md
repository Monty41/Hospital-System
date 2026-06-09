# 📡 MediCare Pro - API Documentation

Complete API reference for the Hospital Management System.

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 🔐 Authentication Endpoints

### POST /auth/login
Login user and receive JWT token.

**Request:**
```json
{
  "email": "admin@hospital.com",
  "password": "admin123"
}
```

**Response (Success):**
```json
{
  "_id": "user_id",
  "name": "Dr. Admin",
  "email": "admin@hospital.com",
  "role": "admin",
  "token": "jwt_token_here"
}
```

---

### POST /auth/register
Register a new user (Admin only).

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "name": "New Doctor",
  "email": "newdoctor@hospital.com",
  "password": "password123",
  "role": "doctor",
  "specialization": "Cardiologist",
  "phone": "9876543210"
}
```

---

### GET /auth/me
Get current authenticated user.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "_id": "user_id",
  "name": "Dr. Admin",
  "email": "admin@hospital.com",
  "role": "admin",
  "specialization": null,
  "phone": "9876543210",
  "avatar": null,
  "status": "active"
}
```

---

## 👥 Patient Endpoints

### GET /patients
Get all patients with optional filters.

**Query Parameters:**
- `search` - Search by name, phone, or email
- `gender` - Filter by gender (male/female/other)
- `bloodGroup` - Filter by blood group

**Example:**
```
GET /api/patients?search=amit&gender=male
```

**Response:**
```json
[
  {
    "_id": "patient_id",
    "name": "Amit Patel",
    "age": 35,
    "gender": "male",
    "phone": "9999999991",
    "email": "amit@email.com",
    "bloodGroup": "A+",
    "address": "Ahmedabad",
    "medicalHistory": "No chronic conditions",
    "createdAt": "2025-01-15T10:00:00.000Z"
  }
]
```

---

### POST /patients
Create a new patient.

**Permissions:** Admin, Receptionist

**Request:**
```json
{
  "name": "John Doe",
  "age": 45,
  "gender": "male",
  "phone": "1234567890",
  "email": "john@email.com",
  "bloodGroup": "O+",
  "address": "123 Main St",
  "medicalHistory": "Diabetic"
}
```

---

### GET /patients/:id
Get single patient by ID.

**Response:** Single patient object

---

### PUT /patients/:id
Update patient information.

**Permissions:** Admin, Receptionist

**Request:**
```json
{
  "name": "Updated Name",
  "phone": "New Phone Number"
}
```

---

### DELETE /patients/:id
Delete a patient.

**Permissions:** Admin, Receptionist

**Response:**
```json
{
  "message": "Patient deleted successfully"
}
```

---

## 👨‍⚕️ Doctor Endpoints (Admin Only)

### GET /doctors
Get all doctors with optional filters.

**Query Parameters:**
- `search` - Search by name or specialization
- `specialization` - Filter by specialization

**Example:**
```
GET /api/doctors?search=cardiologist
```

**Response:**
```json
[
  {
    "_id": "doctor_id",
    "name": "Dr. Priya Sharma",
    "email": "doctor@hospital.com",
    "role": "doctor",
    "specialization": "Cardiologist",
    "phone": "9876543211",
    "status": "active"
  }
]
```

---

### POST /doctors
Create a new doctor.

**Request:**
```json
{
  "name": "Dr. New Doctor",
  "email": "newdoctor@hospital.com",
  "password": "password123",
  "specialization": "Neurologist",
  "phone": "9876543212"
}
```

---

### PUT /doctors/:id
Update doctor information.

**Request:**
```json
{
  "name": "Updated Name",
  "specialization": "Updated Specialization",
  "status": "inactive"
}
```

---

### DELETE /doctors/:id
Delete a doctor.

**Response:**
```json
{
  "message": "Doctor deleted successfully"
}
```

---

## 📅 Appointment Endpoints

### GET /appointments
Get all appointments with filters.

**Query Parameters:**
- `status` - Filter by status (pending/confirmed/completed/cancelled)
- `date` - Filter by date (YYYY-MM-DD)
- `doctorId` - Filter by doctor ID

**Example:**
```
GET /api/appointments?status=pending&date=2025-01-20
```

**Response:**
```json
[
  {
    "_id": "appointment_id",
    "patientId": {
      "_id": "patient_id",
      "name": "Amit Patel",
      "phone": "9999999991"
    },
    "doctorId": {
      "_id": "doctor_id",
      "name": "Dr. Priya Sharma",
      "specialization": "Cardiologist"
    },
    "date": "2025-01-20T00:00:00.000Z",
    "time": "10:00 AM",
    "status": "pending",
    "symptoms": "Chest pain",
    "notes": "First consultation"
  }
]
```

---

### GET /appointments/today
Get today's appointments.

**Response:** Array of today's appointments

---

### POST /appointments
Create a new appointment.

**Permissions:** Admin, Receptionist

**Request:**
```json
{
  "patientId": "patient_id",
  "doctorId": "doctor_id",
  "date": "2025-01-20",
  "time": "10:00 AM",
  "symptoms": "Headache and fever",
  "notes": "Urgent consultation needed"
}
```

---

### PUT /appointments/:id
Update appointment status/information.

**Request:**
```json
{
  "status": "confirmed",
  "notes": "Updated notes"
}
```

---

### DELETE /appointments/:id
Delete an appointment.

**Permissions:** Admin, Receptionist

---

## 💊 Prescription Endpoints

### GET /prescriptions
Get all prescriptions.

**Note:** Doctors can only see their own prescriptions.

**Response:**
```json
[
  {
    "_id": "prescription_id",
    "appointmentId": {...},
    "patientId": {
      "_id": "patient_id",
      "name": "Amit Patel",
      "age": 35,
      "gender": "male"
    },
    "doctorId": {
      "_id": "doctor_id",
      "name": "Dr. Priya Sharma",
      "specialization": "Cardiologist"
    },
    "medicines": [
      {
        "name": "Paracetamol",
        "dosage": "500mg",
        "duration": "5 days",
        "instructions": "After food"
      }
    ],
    "diagnosis": "Viral fever",
    "notes": "Take rest and drink plenty of water"
  }
]
```

---

### GET /prescriptions/patient/:patientId
Get prescriptions for a specific patient.

---

### POST /prescriptions
Create a new prescription.

**Permissions:** Doctor only

**Request:**
```json
{
  "appointmentId": "appointment_id",
  "patientId": "patient_id",
  "medicines": [
    {
      "name": "Paracetamol",
      "dosage": "500mg",
      "duration": "5 days",
      "instructions": "After food"
    },
    {
      "name": "Amoxicillin",
      "dosage": "250mg",
      "duration": "7 days",
      "instructions": "Before food"
    }
  ],
  "diagnosis": "Viral fever with bacterial infection",
  "notes": "Complete the full course of antibiotics"
}
```

---

### DELETE /prescriptions/:id
Delete a prescription.

**Permissions:** Admin, Doctor (own prescriptions only)

---

## 🏢 Department Endpoints (Admin Only)

### GET /departments
Get all departments.

**Response:**
```json
[
  {
    "_id": "department_id",
    "name": "Cardiology",
    "description": "Heart and cardiovascular system treatment",
    "headDoctor": {
      "_id": "doctor_id",
      "name": "Dr. Priya Sharma",
      "specialization": "Cardiologist"
    },
    "doctorCount": 3
  }
]
```

---

### POST /departments
Create a new department.

**Request:**
```json
{
  "name": "Orthopedics",
  "description": "Bone, joint, and muscle disorders",
  "headDoctor": "doctor_id"
}
```

---

### PUT /departments/:id
Update department.

**Request:**
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "headDoctor": "new_doctor_id"
}
```

---

### DELETE /departments/:id
Delete a department.

---

## 📊 Dashboard Endpoint

### GET /dashboard/stats
Get dashboard statistics.

**Response:**
```json
{
  "totalPatients": 150,
  "totalDoctors": 12,
  "todayAppointments": 8,
  "completedToday": 5,
  "pendingAppointments": 15,
  "recentAppointments": [...]
}
```

---

## 🚨 Error Responses

All endpoints return errors in this format:

**401 Unauthorized:**
```json
{
  "message": "Not authorized, no token"
}
```

**403 Forbidden:**
```json
{
  "message": "User role 'receptionist' is not authorized to access this route"
}
```

**404 Not Found:**
```json
{
  "message": "Patient not found"
}
```

**500 Server Error:**
```json
{
  "message": "Server error"
}
```

---

## 📝 Notes

1. **Date Format:** All dates should be in ISO 8601 format (YYYY-MM-DD)
2. **Time Format:** Use 12-hour format with AM/PM (e.g., "10:00 AM")
3. **Status Values:** 
   - Appointment: pending, confirmed, completed, cancelled
   - User: active, inactive
   - Gender: male, female, other
4. **Pagination:** Currently not implemented, all results returned
5. **Rate Limiting:** Not implemented in current version

---

## 🔒 Role-Based Access Matrix

| Endpoint          | Admin | Doctor | Receptionist |
|------------------|-------|--------|--------------|
| Patients (CRUD)  | ✅    | ❌     | ✅           |
| Doctors (CRUD)   | ✅    | ❌     | ❌           |
| Appointments     | ✅    | View Only | ✅        |
| Prescriptions    | ✅    | ✅     | ❌           |
| Departments      | ✅    | ❌     | ❌           |
| Dashboard        | ✅    | ✅     | ✅           |

---

**Version:** 1.0.0  
**Last Updated:** 2025-01-15
