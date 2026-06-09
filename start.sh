#!/bin/bash

echo "===================================="
echo "Starting MediCare Pro Application"
echo "===================================="
echo ""

echo "Starting Backend Server..."
cd server
npm run dev &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 5

echo "Starting Frontend Application..."
cd ../client
npm run dev &
FRONTEND_PID=$!

echo ""
echo "===================================="
echo "Application Started! 🚀"
echo "===================================="
echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Open your browser to: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

wait
