# 🔧 Quick Fix Guide - Terminal Errors

## ✅ Issue Identified: MongoDB Atlas Connection

The troubleshooting script found that:
- ✅ Node.js is installed (v22.16.0)
- ✅ npm is installed (v10.9.2)
- ✅ Server dependencies installed
- ✅ Client dependencies installed
- ❌ MongoDB service not found (using MongoDB Atlas instead)
- ⚠️ MongoDB Atlas connection string needs password

---

## 🎯 Solution: Update MongoDB Atlas Connection

### Step 1: Get Your MongoDB Atlas Password

1. Go to https://www.mongodb.com/cloud/atlas
2. Log in to your account
3. Click "Database" in the left sidebar
4. Click "Connect" button next to your cluster
5. Choose "Connect your application"
6. Copy the connection string

It should look like:
```
mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/hospital_db
```

### Step 2: Update .env File

1. Open: `server\.env`
2. Replace the MONGO_URI line with your actual connection string

**Current (placeholder):**
```env
MONGO_URI=mongodb+srv://krispict22_db_user:<2iOTnExsVHhEcpgu>@cluster0.e1cp4oc.mongodb.net/?appName=Cluster0
```

**Replace `<password>` with your actual password:**
```env
MONGO_URI=mongodb+srv://krispict22_db_user:YourActualPasswordHere@cluster0.e1cp4oc.mongodb.net/hospital_db
```

### Step 3: Run the Application

**Option A: Using PowerShell Scripts (Recommended)**

In PowerShell terminal:
```powershell
cd d:\finalhospital\hospital-app

# Install everything and seed database
.\setup.ps1

# Start both servers
.\start.ps1
```

**Option B: Manual Method**

Terminal 1 (Backend):
```cmd
cd d:\finalhospital\hospital-app\server
npm run dev
```

Terminal 2 (Frontend):
```cmd
cd d:\finalhospital\hospital-app\client
npm run dev
```

Then open browser: http://localhost:3000

---

## 🚀 Alternative: Use Local MongoDB

If you prefer to use local MongoDB instead of Atlas:

### Option 1: Install MongoDB as Service

1. Download MongoDB Community Server:
   https://www.mongodb.com/try/download/community

2. Run the installer
3. Choose "Complete" installation
4. Check "Install MongoDB as a Service"
5. Keep default settings

Then update `.env` to:
```env
MONGO_URI=mongodb://localhost:27017/hospital_db
```

### Option 2: Run MongoDB Manually (No Installation)

```cmd
# Create data directory
mkdir C:\data\db

# Start MongoDB (run this every time you want to use MongoDB)
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath C:\data\db
```

Keep this terminal open while using the application.

---

## 📝 Common Errors & Solutions

### Error: "MongoServerError: bad auth"
**Solution:** Wrong password in connection string. Update with correct password.

### Error: "Network timeout"
**Solution:** 
1. Check internet connection
2. Whitelist your IP in MongoDB Atlas:
   - Go to atlas.mongodb.com
   - Network Access → Add IP Address
   - Add "0.0.0.0/0" (allow from anywhere) for testing

### Error: "Module not found"
**Solution:** Run `npm install` in both server and client directories

### Error: "Port already in use"
**Solution:**
```cmd
# Kill process on port 5000 or 3000
npx kill-port 5000
npx kill-port 3000
```

---

## ✨ Quick Commands Reference

### PowerShell Scripts:
```powershell
# Run troubleshooting script
.\troubleshoot.ps1

# Setup everything
.\setup.ps1

# Start application
.\start.ps1
```

### Manual Commands:
```cmd
# Check Node.js version
node --version

# Check npm version
npm --version

# Install dependencies (in server or client folder)
npm install

# Start backend server
cd server
npm run dev

# Start frontend server
cd client
npm run dev

# Seed database (after MongoDB is connected)
cd server
npm run seed
```

---

## 🎉 Success Checklist

After fixing the issue, you should see:

✅ **Backend Terminal:**
```
✅ MongoDB Connected: cluster0-shard-00-00.e1cp4oc.mongodb.net
🏥 Server running on port 5000
```

✅ **Frontend Terminal:**
```
VITE ready in xxx ms
Local: http://localhost:3000/
```

✅ **Browser:** Login page loads at http://localhost:3000

---

## 🆘 Still Having Issues?

1. **Check MongoDB Atlas:**
   - Make sure cluster is running
   - Verify username/password are correct
   - Check network access (IP whitelist)

2. **Check Internet Connection:**
   - MongoDB Atlas requires internet

3. **Firewall:**
   - Allow Node.js through Windows Firewall

4. **Environment Variables:**
   - Make sure .env file is saved
   - Restart terminal after editing .env

---

## 📞 Next Steps

1. ✅ Update MongoDB Atlas password in `.env`
2. ✅ Run `.\setup.ps1` in PowerShell
3. ✅ Run `.\start.ps1` in PowerShell
4. ✅ Open http://localhost:3000
5. ✅ Login and test!

---

**Need more help? See [WINDOWS_SETUP.md](./WINDOWS_SETUP.md) for detailed troubleshooting.**
