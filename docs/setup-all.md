Setup all: Desktop + Expo mobil

1) Desktop (Web + Electron)
- Démarre le web Vite et Electron simultanément:
  - npm run dev -- --host 0.0.0.0
  - Dans un autre terminal: cd electron-app; npm start
  - Optionnel: npm run start:desktop (si configuré)

2) Expo mobile
- Dans expo-app: npm install; npm start
- Scanne le QR code avec Expo Go ou ouvre le Web via navigateur

3) Script tout-en-un (Cross-plateforme)
- Sur macOS/Linux: bash scripts/start-all.sh
- Sur Windows: powershell -ExecutionPolicy Bypass -File scripts/start-all.ps1

Points utiles
- Utiliser --host 0.0.0.0 permet d’accéder à l’interface depuis le réseau local.
- Pour arrêter, tuer les processus (Ctrl+C ou tuer les PID affichés).
