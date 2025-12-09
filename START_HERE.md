# 🎯 COMPLETE SETUP & RUN GUIDE

## ✅ YOU HAVE NODE.JS INSTALLED - GREAT!

Now follow these simple steps:

---

## 🚀 METHOD 1: EASIEST WAY (Recommended)

### Step 1: Run Setup
1. Go to: `C:\Users\91787\Desktop\accessible navigation app`
2. **Double-click** `setup.bat`
3. Wait for it to install everything (3-5 minutes)
4. When done, you'll see "Installation Complete!"

### Step 2: Start Backend
1. **Double-click** `start-backend.bat`
2. A terminal will open showing "Server is running on port 5000"
3. **Keep this terminal window open!**

### Step 3: Start Frontend
1. **Double-click** `start-frontend.bat`
2. Your browser will automatically open to http://localhost:3000
3. **Keep this terminal window open too!**

### 🎉 Done! Your app is running!

---

## 🛠️ METHOD 2: MANUAL WAY

### Step 1: Open PowerShell (if you get script errors)
Right-click PowerShell → Run as Administrator, then:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Type `Y` and press Enter.

### Step 2: Install Backend Dependencies
Open Terminal 1 (PowerShell or CMD):
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\backend"
npm install
```
Wait for completion...

### Step 3: Install Frontend Dependencies
Open Terminal 2:
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\frontend"
npm install
```
Wait for completion...

### Step 4: Start Backend
In Terminal 1:
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\backend"
npm start
```
Leave this running!

### Step 5: Start Frontend
In Terminal 2:
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\frontend"
npm start
```

Browser opens automatically at http://localhost:3000

---

## 📊 WHAT YOU SHOULD SEE

### Backend Terminal (Terminal 1):
```
🚀 Server is running on port 5000
📍 Health check: http://localhost:5000/health
```

### Frontend Terminal (Terminal 2):
```
Compiled successfully!

You can now view accessible-navigator-web in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Browser:
- Should automatically open to http://localhost:3000
- You'll see the Accessible Navigator app interface

---

## ❌ COMMON ERRORS & FIXES

### Error: "react-scripts is not recognized"
**Fix:**
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\frontend"
npm install
npm start
```

### Error: "Cannot load script - execution policy"
**Fix:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force
```
Then try again.

### Error: "Port 3000 is already in use"
**Fix:** 
- Close other React apps
- Or press `Y` when asked to use another port

### Error: "Cannot find module 'express'"
**Fix:**
```powershell
cd "C:\Users\91787\Desktop\accessible navigation app\backend"
npm install
npm start
```

### Node is not recognized
**Fix:** Restart your computer after installing Node.js

---

## 🔄 DAILY USAGE (After First Setup)

You only need to install once. After that:

1. **Double-click** `start-backend.bat` (wait for "Server is running")
2. **Double-click** `start-frontend.bat` (browser opens automatically)
3. Use your app!

To stop: Press `Ctrl + C` in each terminal window

---

## 📂 YOUR FILES

All your project files are here:
```
C:\Users\91787\Desktop\accessible navigation app\
```

Important files:
- `setup.bat` - Run once to install everything
- `start-backend.bat` - Start the server
- `start-frontend.bat` - Start the app
- `INSTALLATION.md` - Detailed guide
- `README.md` - Project information

---

## 🧪 TEST YOUR SETUP

### Test 1: Check Backend
Open browser: http://localhost:5000
Should show: Welcome message with API info

### Test 2: Check Health
Open browser: http://localhost:5000/health
Should show: `{"status":"OK",...}`

### Test 3: Check Frontend
Should automatically open: http://localhost:3000
Should show: Accessible Navigator interface

---

## 💡 NEXT STEPS

1. ✅ Run `setup.bat` (one time)
2. ✅ Run `start-backend.bat`
3. ✅ Run `start-frontend.bat`
4. ✅ Browse to http://localhost:3000
5. 🎉 Start using your app!

---

## 🆘 STILL STUCK?

Check these:
1. Is Node.js installed? Run: `node --version`
2. Are both terminals running?
3. Is port 5000 free? (close other apps)
4. Did npm install complete without errors?

Try running `setup.bat` again if something went wrong.

---

**Remember:**
- Backend must run FIRST (port 5000)
- Frontend runs SECOND (port 3000)
- Keep BOTH terminal windows open
- Browser opens automatically

Good luck! 🚀
