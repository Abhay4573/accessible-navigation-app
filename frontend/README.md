# Accessible Navigator - Web Application

An accessible navigation web application designed to assist people with disabilities in navigating their surroundings with confidence and independence.

## 🌟 Features

### Core Navigation Features
- **Voice Navigation**: Turn-by-turn voice guidance for hands-free, accessible navigation
- **Accessible Route Planning**: Routes optimized for wheelchairs and mobility aids
- **Real-time Alerts**: Get notified about obstacles, hazards, and construction ahead
- **Interactive Map**: Visual navigation with OpenStreetMap integration
- **Multiple Navigation Modes**: Walking, Driving, and Wheelchair-accessible routes

### Accessibility Features
- **High Contrast Mode**: Enhanced visibility with high contrast color schemes
- **Large Text Option**: Increased font sizes throughout the application
- **Keyboard Navigation**: Full keyboard accessibility support
- **Screen Reader Compatible**: WCAG 2.1 AA compliant for screen reader users
- **Voice Synthesis**: Text-to-speech announcements for navigation instructions

### Additional Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Offline Settings**: Save preferences locally for consistent experience
- **Customizable Interface**: Adjust settings to meet individual accessibility needs

## 🚀 Technology Stack

### Frontend
- **React 18**: Modern JavaScript framework
- **React Router**: Navigation and routing
- **React Leaflet**: Interactive mapping with OpenStreetMap
- **Web Speech API**: Voice synthesis for audio navigation
- **CSS3**: Responsive and accessible styling

### Backend (Optional)
- **Node.js**: Server runtime
- **Express**: Web framework
- **MongoDB**: Database for user data (if needed)

## 📋 Prerequisites

Before running this application, make sure you have:
- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for map tiles)

## 🔧 Installation & Setup

See [INSTALLATION.md](./INSTALLATION.md) for detailed setup instructions.

Quick start:
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The application will open at `http://localhost:3000`

## 📱 Usage Guide

### Getting Started
1. **Home Screen**: Enter your starting location and destination
2. **Navigation Modes**: Choose between Walking, Driving, or Wheelchair-accessible routes
3. **Settings**: Customize accessibility features like voice navigation, high contrast, and large text
4. **Map View**: View your route on an interactive map with turn-by-turn directions

### Keyboard Shortcuts
- **Tab**: Navigate between interactive elements
- **Enter/Space**: Activate buttons and controls
- **Escape**: Close dialogs and modals
- **Arrow Keys**: Navigate within the map view

### Voice Navigation
1. Go to **Settings**
2. Enable **Voice Navigation**
3. Click **Test Voice** to verify it's working
4. Start navigation to hear turn-by-turn instructions

## ♿ Accessibility Compliance

This application is designed with accessibility as a core principle:

- **WCAG 2.1 Level AA** compliant
- **Keyboard accessible**: All features available via keyboard
- **Screen reader compatible**: Semantic HTML and ARIA labels
- **Color contrast**: Meets AA standards (4.5:1 for normal text)
- **Focus indicators**: Clear visual focus states
- **Responsive text**: Scales with browser zoom

## 🛠️ Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── screens/           # Main application screens
│   │   ├── HomeScreen.js
│   │   ├── MapScreen.js
│   │   ├── SettingsScreen.js
│   │   └── RouteDetailsScreen.js
│   ├── App.js             # Main app component
│   ├── App.css            # Global styles
│   ├── index.js           # Entry point
│   └── index.css          # Base styles
├── package.json           # Dependencies
└── README.md             # This file
```

## 🔄 Available Scripts

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App (irreversible)
```

## 🌐 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## 🤝 Contributing

We welcome contributions to make this app even more accessible! Please consider:

1. Testing with various assistive technologies
2. Reporting accessibility issues
3. Suggesting new features
4. Improving documentation

## 📄 License

This project is created for educational and accessibility purposes.

## 🙏 Acknowledgments

- OpenStreetMap contributors for mapping data
- React Leaflet for map integration
- Web Speech API for voice synthesis
- The accessibility community for guidelines and feedback

## 📞 Support

For questions, issues, or feedback:
- Create an issue on the project repository
- Contact: support@accessiblenavigator.com (example)

## 🗺️ Roadmap

Future enhancements:
- [ ] Indoor navigation for buildings
- [ ] Integration with real-time transit data
- [ ] Offline map support
- [ ] Community-contributed accessibility notes
- [ ] Multi-language support
- [ ] Integration with assistive devices
- [ ] Advanced route customization

---

**Made with ❤️ for accessibility and inclusion**
