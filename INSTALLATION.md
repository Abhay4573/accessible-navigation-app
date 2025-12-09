# 🚀 Quick Start Guide - Accessible Navigator

## Prerequisites ✅
- Node.js installed (You have this!)
- Two terminal windows

---

## 🎯 STEP-BY-STEP INSTRUCTIONS

### Step 1: Fix PowerShell Execution Policy (One-time setup)

Open PowerShell as Administrator and run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Type 'Y' and press Enter.

---

### Step 2: Install Backend Dependencies

Open Terminal 1 (PowerShell or Command Prompt):

```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\backend"
npm install
```

Wait for installation to complete (2-3 minutes).

---

### Step 3: Install Frontend Dependencies

Open Terminal 2:

```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\frontend"
npm install
```

Wait for installation to complete (2-3 minutes).

---

### Step 4: Start the Backend Server

In Terminal 1 (backend):
```powershell
npm start
```

You should see:
```
🚀 Server is running on port 5000
📍 Health check: http://localhost:5000/health
```

**Keep this terminal open!**

---

### Step 5: Start the Frontend App

In Terminal 2 (frontend):
```powershell
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

**Keep this terminal open too!**

---

## 🎉 SUCCESS!

You should now see:
- Backend running at: http://localhost:5000
- Frontend running at: http://localhost:3000
- Your browser should open automatically with the Accessible Navigator app

---

## 🔧 Troubleshooting

### If you get "react-scripts not found":
```powershell
cd frontend
npm install react-scripts --save
npm start
```

### If you get "Cannot find module 'express'":
```powershell
cd backend
npm install
npm start
```

### If port 3000 is already in use:
- Close any other React apps
- Or press 'Y' when asked to run on another port

### If backend port 5000 is in use:
- Edit `backend\.env` and change PORT to 5001
- Update frontend API calls to use port 5001

---

## 📁 Project Structure

```
accessible navigation app/
├── backend/              # API Server (Port 5000)
│   ├── server.js        # Main server file
│   ├── .env             # Environment variables
│   ├── package.json     # Dependencies
│   ├── config/          # Database config
│   ├── controllers/     # Business logic
│   ├── models/          # Data models
│   └── routes/          # API endpoints
│
├── frontend/            # React App (Port 3000)
│   ├── public/          # Static files
│   ├── src/             # Source code
│   │   ├── App.js       # Main component
│   │   ├── components/  # Reusable components
│   │   └── screens/     # Page components
│   └── package.json     # Dependencies
│
├── INSTALLATION.md      # This file
└── README.md            # Project documentation
```

---

## 🧪 Testing the Setup

1. **Test Backend:**
   Open browser: http://localhost:5000/health
   You should see: `{"status":"OK","message":"Accessible Navigator API is running"}`

2. **Test Frontend:**
   Should automatically open at: http://localhost:3000

---

## ⚡ Quick Commands Reference

### Start Everything (After first setup):

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\backend"
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\frontend"
npm start
```

---

## 🛑 Stopping the App

- Press `Ctrl + C` in each terminal
- Type `Y` if asked to terminate

---

## 📝 Next Steps

1. Get a Google Maps API key (optional but recommended)
2. Update `backend\.env` with your API key
3. Explore the app features
4. Customize the UI in `frontend\src`

---

## 🆘 Need Help?

Check these files:
- `README.md` - Project overview
- `backend\server.js` - Backend code
- `frontend\src\App.js` - Frontend code

---

**Last Updated:** November 2024
**Node.js Version Required:** 14.0.0 or higher
