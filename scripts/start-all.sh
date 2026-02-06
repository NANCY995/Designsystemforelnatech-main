#!/usr/bin/env bash
set -e
echo "Starting web (Vite) on port 0.0.0.0..."
npm run dev -- --host 0.0.0.0 &
WEB_PID=$!
echo "Starting Electron..."
(cd electron-app && npm start) &
E_PID=$!
echo "Starting Expo..."
(cd expo-app && npm start) &
X_PID=$!
echo "Web=$WEB_PID Electron=$E_PID Expo=$X_PID"
wait $WEB_PID $E_PID $X_PID
