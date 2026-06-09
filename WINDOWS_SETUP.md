# 🪟 Windows Installation Guide - MediCare Pro

Step-by-step guide specifically for Windows users.

---

## 📋 Prerequisites

### 1. Install Node.js

**Option A: Download Installer (Recommended)**
1. Go to https://nodejs.org/
2. Download "LTS" version (Long Term Support)
3. Run the installer (node-vXX.XX.X-x64.msi)
4. Click Next → Next → Install
5. Verify installation:
   ```cmd
   node --version
   npm --version
   ```

**Option B: Using Winget (Windows Package Manager)**
```powershell
winget install OpenJS.NodeJS.LTS
```

### 2. Install MongoDB

**Method 1: MongoDB Community Server (Recommended)**
1. Go to https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (7.0 or higher)
   - Platform: Windows
   - Package: MSI
3. Download and run installer
4. Choose "Complete" installation
5. **IMPORTANT:** Check "Install MongoDB as a Service"
6. Check "Run service as Network Service user"
7. Keep default data directory: `C:\Program Files\MongoDB\Server\7.0\data`

**Verify MongoDB:**
```cmd
net start MongoDB
```
You should see: "The MongoDB service was started successfully."

**Method 2: MongoDB Atlas (Cloud - Optional)**
If you prefer cloud database:
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update MONGO_URI in .env file

---

## 🚀 Installation Steps

### Method 1: Automated (Recommended)

#### Step 1: Navigate to Project
```cmd
cd d:\finalhospital\hospital-app
```

#### Step 2: Run Setup Script
Double-click `setup.bat` OR run:
```cmd
setup.bat
```

This will automatically:
- ✅ Start MongoDB service
- ✅ Install backend dependencies
- ✅ Seed database with sample data
- ✅ Install frontend dependencies

#### Step 3: Start Application
Double-click `start.bat` OR run:
```cmd
start.bat
```

This opens two terminals:
- Backend server (port 5000)
- Frontend server (port 3000)

#### Step 4: Open Browser
Navigate to: http://localhost:3000

**Done! 🎉**

---

### Method 2: Manual Installation

If you prefer full control:

#### Terminal 1 - Backend Setup:

```cmd
cd d:\finalhospital\hospital-app\server

# Install dependencies
npm install

# Seed database (first time only)
npm run seed

# Start server
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🏥 Server running on port 5000 in development mode
```

#### Terminal 2 - Frontend Setup:

```cmd
cd d:\finalhospital\hospital-app\client

# Install dependencies
npm install

# Start development server
npm run dev
```

You should see:
```
VITE v4.4.9  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

#### Step 3: Open Browser
http://localhost:3000

---

## 🔧 Troubleshooting Windows Issues

### Issue 1: MongoDB Service Won't Start

**Error:** "The MongoDB service was not found"

**Solution:**
```cmd
# Install MongoDB manually
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --install --serviceName "MongoDB"

# Start service
net start MongoDB
```

**Alternative:** Run MongoDB manually
```cmd
# Create data directory
mkdir C:\data\db

# Start MongoDB
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath C:\data\db
```

### Issue 2: Port Already in Use

**Error:** "Port 5000 is already in use"

**Solution:**
```cmd
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or change port in server\.env
PORT=5001
```

### Issue 3: Permission Denied

**Error:** "EPERM: operation not permitted"

**Solution:**
1. Right-click Command Prompt
2. Select "Run as Administrator"
3. Run commands again

### Issue 4: npm install Fails

**Error:** Various npm errors

**Solutions:**
```cmd
# Clear npm cache
npm cache clean --force

# Delete node_modules
rmdir /s /q node_modules

# Delete package-lock.json
del package-lock.json

# Reinstall
npm install
```

### Issue 5: CORS Error in Browser

**Error:** "Access-Control-Allow-Origin"

**Solution:**
Backend is already configured with CORS. Make sure:
1. Backend is running on port 5000
2. Frontend is running on port 3000
3. Vite proxy is configured correctly

### Issue 6: Blank Screen After Login

**Solution:**
1. Press F12 to open DevTools
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Ensure token is in localStorage
5. Refresh page (Ctrl+R)

---

## 🛡️ Windows Defender Firewall

If prompted by Windows Defender Firewall:

1. **Allow access** for both Node.js applications
2. Check both "Private" and "Public" networks
3. Click "Allow access"

If not prompted and having issues:
```cmd
# Allow Node.js through firewall (run as Admin)
netsh advfirewall firewall add rule name="Node.js Server" dir=in action=allow program="C:\Program Files\nodejs\node.exe" enable=yes
```

---

## 📝 Environment Configuration

### Backend (.env file)

Located at: `d:\finalhospital\hospital-app\server\.env`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/hospital_db
JWT_SECRET=hospital_secret_key_2025
NODE_ENV=development
```

**To change port:**
```env
PORT=5001
```

**To use MongoDB Atlas:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital_db
```

### Frontend (vite.config.js)

Located at: `d:\finalhospital\hospital-app\client\vite.config.js`

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
  },
}
```

**To change frontend port:**
```javascript
port: 3001,
```

---

## 🎯 Verification Checklist

After installation, verify everything works:

### Backend Checks:
```cmd
# Test MongoDB connection
net start MongoDB

# Test backend API
curl http://localhost:5000/api/health
```

Expected response:
```json
{ "message": "Hospital API is running", "status": "OK" }
```

### Frontend Checks:
Open browser: http://localhost:3000

You should see:
- ✅ Beautiful gradient login page
- ✅ Hospital emoji 🏥
- ✅ "MediCare Pro" branding
- ✅ 3 quick login buttons

### Login Test:
Click "🔴 Login as Admin" button

You should be redirected to Dashboard with:
- ✅ Welcome message
- ✅ 4 colorful stat cards
- ✅ Recent appointments table

---

## 💻 System Requirements

### Minimum:
- **OS:** Windows 10
- **RAM:** 4GB (8GB recommended)
- **Storage:** 500MB free space
- **Node.js:** v14 or higher
- **MongoDB:** v4.4 or higher

### Recommended:
- **OS:** Windows 11
- **RAM:** 8GB or more
- **Storage:** 1GB free space (SSD)
- **Node.js:** v18 LTS
- **MongoDB:** v7.0

---

## 🎨 Browser Compatibility

Tested on:
- ✅ Google Chrome (Recommended)
- ✅ Microsoft Edge
- ✅ Firefox
- ✅ Safari (Mac)

Not supported:
- ❌ Internet Explorer

---

## 📦 What Gets Installed

### Backend Dependencies:
```
express         - Web framework
mongoose        - MongoDB ODM
dotenv          - Environment variables
cors            - Cross-origin resource sharing
bcryptjs        - Password hashing
jsonwebtoken    - JWT authentication
express-validator - Input validation
nodemon         - Auto-restart on changes
```

### Frontend Dependencies:
```
react           - UI library
react-router-dom - Routing
axios           - HTTP client
tailwindcss     - CSS framework
vite            - Build tool
postcss         - CSS processing
autoprefixer    - CSS vendor prefixes
```

---

## 🔄 Updating the Application

If you need to reset and reinstall:

```cmd
# Stop servers (Ctrl+C in both terminals)

# Delete node_modules folders
rmdir /s /q server\node_modules
rmdir /s /q client\node_modules

# Delete lock files
del server\package-lock.json
del client\package-lock.json

# Reinstall
cd server
npm install
npm run seed

cd ..\client
npm install
```

---

## 🆘 Getting Help

### Check These First:
1. Is MongoDB running? (`net start MongoDB`)
2. Is backend running on port 5000?
3. Is frontend running on port 3000?
4. Are there any error messages in terminals?
5. Are there any errors in browser console (F12)?

### Common Commands:

```cmd
# Start MongoDB
net start MongoDB

# Stop MongoDB
net stop MongoDB

# Check if port is in use
netstat -ano | findstr :5000

# Kill process by PID
taskkill /PID <number> /F

# View environment variables
set

# Clear terminal
cls
```

---

## 🎉 Success Indicators

You know everything is working when:

✅ **Terminal 1 (Backend):**
```
✅ MongoDB Connected: localhost
🏥 Server running on port 5000
```

✅ **Terminal 2 (Frontend):**
```
VITE ready in xxx ms
Local: http://localhost:3000/
```

✅ **Browser:**
- Login page loads perfectly
- Quick login buttons work
- Dashboard displays after login
- All navigation works
- No console errors

---

## 📞 Additional Resources

- **MongoDB Docs:** https://docs.mongodb.com/
- **Node.js Docs:** https://nodejs.org/docs/
- **React Docs:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/docs

---

## 🌟 Next Steps After Installation

1. **Test all features** - Try each role using quick login
2. **Add your own data** - Create custom patients/doctors
3. **Read documentation** - See README.md and API_DOCUMENTATION.md
4. **Customize styling** - Edit tailwind.config.js
5. **Deploy to production** - Heroku, Vercel, or your server

---

**Happy Coding! 🚀**

For detailed documentation, see [README.md](./README.md)
