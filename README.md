# 🧭 Accessible Navigator

An accessible navigation application designed to assist people with disabilities in navigating their surroundings with greater independence and confidence.

## 🌟 Features

### Core Features
- **Voice Navigation** - Voice-guided navigation for visually impaired users
- **Accessible Route Planning** - Routes that avoid obstacles and barriers
- **Real-time Alerts** - Alerts about potential hazards like construction or road closures
- **Indoor Navigation** - Navigate buildings like shopping malls, airports, or hospitals
- **Assistive Device Integration** - Works with wheelchairs, canes, and other devices

### Accessibility Features
- High contrast mode
- Large text options
- Screen reader compatible
- Voice commands
- Customizable UI settings
- WCAG 2.1 compliant

## 🚀 Quick Start

### Option 1: Automated Setup (Easiest)
1. Double-click `setup.bat` to install everything
2. Double-click `start-backend.bat` to start the backend server
3. Double-click `start-frontend.bat` to start the frontend app
4. Open http://localhost:3000 in your browser

### Option 2: Manual Setup
See `INSTALLATION.md` for detailed step-by-step instructions.

## 📋 Prerequisites
- Node.js 14.0.0 or higher
- npm (comes with Node.js)
- Modern web browser (Chrome, Firefox, Edge, Safari)

## 🛠️ Technology Stack

### Frontend
- React 18.2.0
- React Router for navigation
- Leaflet for maps
- Web Speech API for voice features
- Responsive design with accessibility focus

### Backend
- Node.js with Express
- MongoDB/PostgreSQL for data storage
- Google Maps / Mapbox APIs
- JWT authentication
- RESTful API architecture

## 📁 Project Structure

```
accessible-navigation-app/
│
├── backend/              # Backend API Server
│   ├── config/          # Configuration files
│   ├── controllers/     # Request handlers
│   ├── models/          # Data models
│   ├── routes/          # API routes
│   ├── server.js        # Main server file
│   ├── .env             # Environment variables
│   └── package.json     # Dependencies
│
├── frontend/            # Frontend React App
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── screens/     # Page components
│   │   ├── styles/      # CSS files
│   │   ├── App.js       # Main app component
│   │   └── index.js     # Entry point
│   └── package.json     # Dependencies
│
├── setup.bat            # Automated setup script
├── start-backend.bat    # Start backend server
├── start-frontend.bat   # Start frontend app
├── INSTALLATION.md      # Detailed setup guide
└── README.md           # This file
```

## 🔧 Configuration

### Backend Configuration
Edit `backend/.env` to configure:
- Server port (default: 5000)
- Database connection
- API keys (Google Maps, Mapbox)
- JWT secret
- CORS settings

### Frontend Configuration
The frontend connects to the backend at `http://localhost:5000` by default.

## 🧪 Testing the Installation

### Test Backend
1. Open http://localhost:5000 in your browser
2. You should see the API welcome message
3. Check http://localhost:5000/health for health status

### Test Frontend
1. Frontend should automatically open at http://localhost:3000
2. You should see the Accessible Navigator interface

## 🎯 Usage

1. **Start the app** using the batch files or manual commands
2. **Enter your destination** in the search bar
3. **Choose navigation mode** (walking, driving, wheelchair-accessible)
4. **Enable voice navigation** if needed
5. **Follow the directions** with real-time updates

## 🔐 API Endpoints

### Routes API
- `GET /api/routes` - Get available routes
- `POST /api/routes/calculate` - Calculate accessible route
- `GET /api/routes/:id` - Get specific route details

### Users API
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile

### Locations API
- `GET /api/locations/search` - Search locations
- `POST /api/locations/nearby` - Find nearby accessible locations

### Alerts API
- `GET /api/alerts` - Get active alerts
- `POST /api/alerts` - Create new alert

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Safari
- Opera

*Note: Voice features require browser support for Web Speech API*

## 🤝 Contributing

This is a project designed to help people with disabilities. Contributions focused on accessibility improvements are especially welcome.

## 📝 License

MIT License - Feel free to use this project for educational or personal purposes.

## 🆘 Troubleshooting

### Common Issues

**"react-scripts is not recognized"**
- Run `npm install` in the frontend folder

**"Cannot find module 'express'"**
- Run `npm install` in the backend folder

**Port already in use**
- Change the port in `backend/.env`
- Or stop other applications using the same port

**PowerShell script execution error**
- Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

For more help, see `INSTALLATION.md`

## 📞 Support

For issues or questions:
1. Check `INSTALLATION.md` for setup help
2. Review the troubleshooting section above
3. Check the code comments for implementation details

## 🎓 Development

### Running in Development Mode
```bash
# Backend with auto-reload
cd backend
npm run dev

# Frontend with hot reload (already enabled)
cd frontend
npm start
```

### Building for Production
```bash
cd frontend
npm run build
```

## 🙏 Acknowledgments

This project aims to make navigation more accessible for everyone. Thank you to all contributors and testers who help make this possible.

---

**Version:** 1.0.0  
**Last Updated:** November 2024  
**Status:** Active Development

Made with ❤️ for accessibility
