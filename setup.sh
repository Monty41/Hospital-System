#!/bin/bash

echo "===================================="
echo "MediCare Pro - Quick Start Script"
echo "===================================="
echo ""

echo "[1/5] Checking MongoDB..."
if systemctl is-active --quiet mongod; then
    echo "✓ MongoDB is running"
else
    echo "Starting MongoDB..."
    sudo systemctl start mongod
    if [ $? -eq 0 ]; then
        echo "✓ MongoDB started successfully"
    else
        echo "WARNING: Could not start MongoDB. Please start it manually."
    fi
fi
echo ""

echo "[2/5] Installing Backend Dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install backend dependencies"
    exit 1
fi
echo "✓ Backend dependencies installed"
echo ""

echo "[3/5] Seeding Database..."
npm run seed
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to seed database"
    exit 1
fi
echo "✓ Database seeded successfully"
echo ""

echo "[4/5] Installing Frontend Dependencies..."
cd ../client
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install frontend dependencies"
    exit 1
fi
echo "✓ Frontend dependencies installed"
echo ""

echo "===================================="
echo "Installation Complete! 🎉"
echo "===================================="
echo ""
echo "To start the application:"
echo ""
echo "1. Open TWO terminal windows"
echo ""
echo "2. In first terminal (Backend):"
echo "   cd hospital-app/server"
echo "   npm run dev"
echo ""
echo "3. In second terminal (Frontend):"
echo "   cd hospital-app/client"
echo "   npm run dev"
echo ""
echo "4. Open browser: http://localhost:3000"
echo ""
echo "Login Credentials:"
echo "- Admin: admin@hospital.com / admin123"
echo "- Doctor: doctor@hospital.com / doctor123"
echo "- Receptionist: reception@hospital.com / reception123"
echo ""
