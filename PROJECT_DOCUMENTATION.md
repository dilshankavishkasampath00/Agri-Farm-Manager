# 🌾 Agri Farm Management Web Application

## Project Overview

The Agri Farm Management Web Application is a comprehensive, cloud-based digital solution designed to help farmers and agricultural managers efficiently manage farm activities, monitor real-time weather conditions, and access the system securely using Google Authentication.

**Key Objectives:**
- Digitize farm management operations
- Provide real-time weather updates based on live location
- Enable secure and easy login using Google Authentication
- Store and manage farm data using a cloud-based database
- Support data-driven decision making in agriculture

## Technology Stack

- **Frontend:** React 19.2.0 with Vite
- **Backend & Database:** Firebase (Firestore)
- **Authentication:** Google Sign-In (Firebase Auth)
- **APIs:** 
  - OpenWeather API (Real-time weather data)
  - Browser Geolocation API (Live location services)
- **Styling:** CSS3 with modern gradients and animations
- **HTTP Client:** Axios

## Key Features

### 1. Authentication
- ✅ Google Sign-In integration
- ✅ Secure session management
- ✅ Automatic user profile creation
- ✅ Protected routes with authentication guards

### 2. Dashboard
- ✅ Real-time location tracking
- ✅ Current weather display with detailed metrics
- ✅ Weather alerts (heavy rain, strong wind, frost warnings)
- ✅ 5-day weather forecast
- ✅ Quick stats and status overview
- ✅ Navigation to all management tools

### 3. Farm Records Management
- ✅ Create and manage farm profiles
- ✅ Track farm details (name, location, crop type, season, land size)
- ✅ Add notes and farm-specific information
- ✅ View all farm records in grid format
- ✅ Edit and delete farm records

### 4. Crop Management (NEW)
- ✅ Track crop cultivation details
- ✅ Record planted date and expected harvest date
- ✅ Track soil type and irrigation method
- ✅ Monitor crop status (active, completed, abandoned)
- ✅ Summary cards showing active crops and total area
- ✅ Support for multiple crop types
- ✅ All data saved to Firebase

### 5. Inventory Management (NEW)
- ✅ Track farm equipment and supplies
- ✅ Categorize items (fertilizer, seeds, pesticide, tools, machinery)
- ✅ Monitor quantity and costs
- ✅ Calculate total inventory value
- ✅ Track purchase dates
- ✅ Edit and delete inventory items
- ✅ Summary cards showing total items and inventory value
- ✅ All data saved to Firebase

### 6. Weather Monitoring
- ✅ Real-time weather data based on user location
- ✅ Detailed weather metrics (temperature, humidity, wind, rainfall)
- ✅ 5-day forecast with hourly updates
- ✅ Weather icons for visual representation
- ✅ Automatic alerts for severe weather conditions

### 7. User Profile Management
- ✅ View and edit user profile information
- ✅ Store contact details and farming experience
- ✅ Track account creation date
- ✅ Quick access to all farm management features

### Backend & Database
- **Firebase** - Cloud-based backend
  - Authentication (Google Auth)
  - Firestore (Real-time database)
  - Storage (File storage)

### External APIs
- **OpenWeather API** - Real-time weather data
- **Browser Geolocation API** - Live location services

### HTTP Client
- **Axios** - API requests

## 📁 Project Structure

```
agri/
├── src/
│   ├── components/           # Reusable React components
│   │   ├── Weather.jsx       # Weather display component
│   │   ├── ProtectedRoute.jsx # Route protection
│   ├── pages/                # Page components
│   │   ├── Login.jsx         # Login page
│   │   ├── Dashboard.jsx     # Main dashboard
│   │   ├── FarmRecords.jsx   # Farm records page
│   │   └── Profile.jsx       # User profile page
│   ├── services/             # API and service files
│   │   ├── firebase.js       # Firebase configuration
│   │   ├── weatherService.js # OpenWeather API client
│   │   └── locationService.js # Geolocation service
│   ├── context/              # React context
│   │   └── AuthContext.jsx   # Authentication context
│   ├── styles/               # CSS files
│   │   ├── Login.css
│   │   ├── Dashboard.css
│   │   ├── Weather.css
│   │   ├── FarmRecords.css
│   │   └── Profile.css
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
├── eslint.config.js          # ESLint configuration
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Modern web browser with Geolocation support

### Installation

1. **Clone or navigate to the project**
```bash
cd g:\react\agri
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

## 📱 Pages & Features

### 1. **Login Page** (`/`)
- Google Authentication sign-in
- Feature overview
- Clean, intuitive design

### 2. **Dashboard** (`/dashboard`)
- Real-time weather information
- Current location display
- Weather alerts (frost, heavy rain, strong winds)
- Quick statistics
- Active farm count
- User profile quick access

### 3. **Farm Records** (`/farm-records`)
- Add new farm records
- Track multiple farms
- Store farm details:
  - Farm name
  - Land size (hectares)
  - Crop type
  - Season (Kharif, Rabi, Summer)
  - Location
  - Notes
- View all farms in grid format

### 4. **Profile** (`/profile`)
- User information display
- Edit profile details
- Phone and address management
- Farming experience tracking
- Quick action buttons
- Account information

## 🔐 Authentication Flow

1. User visits the application
2. Redirected to login page
3. Clicks "Sign in with Google"
4. Google authentication popup appears
5. User authorizes the application
6. Firebase creates/retrieves user profile
7. User redirected to dashboard

## 🌤️ Weather Integration

The application fetches weather data from OpenWeather API:

**Current Weather Information:**
- Temperature (°C)
- Feels-like temperature
- Humidity (%)
- Wind speed (m/s)
- Rainfall (mm)
- Weather conditions with icons
- Visibility (km)
- Pressure (mb)
- Cloud coverage (%)

**Alerts Generated:**
- ⚠️ Heavy Rainfall (>10mm) - HIGH severity
- 💨 Strong Wind (>15 m/s) - MEDIUM severity
- ❄️ Frost Warning (<0°C) - HIGH severity

**5-Day Forecast:**
- Weather predictions with timestamps
- Temperature trends
- Weather condition icons

## 📍 Location Services

The application uses Browser Geolocation API to:
- Get current user coordinates (latitude, longitude)
- Display location accuracy
- Watch location changes in real-time
- Provide location-based weather data

**Permissions Required:** Users must grant location permission for the app to function.

## 🔥 Firebase Configuration

### Services Used:
1. **Authentication** - Google Sign-in provider
2. **Firestore** - NoSQL database for:
   - User profiles
   - Farm records
   - Activity logs
3. **Storage** - File storage for documents/images

### Data Structure:

**Users Collection:**
```
users/{userId}
├── name: string
├── email: string
├── photoURL: string
├── createdAt: timestamp
├── role: "farmer"
└── farms: array
```

**Farms Sub-collection:**
```
users/{userId}/farms/{farmId}
├── farmName: string
├── landSize: number
├── cropType: string
├── season: string
├── location: string
├── notes: string
├── createdAt: timestamp
└── status: "active"
```

## 🔧 Configuration

### Firebase Setup
Firebase credentials are configured in `src/services/firebase.js`:
- API Key
- Auth Domain
- Project ID
- Storage Bucket
- Messaging Sender ID
- App ID
- Measurement ID

### OpenWeather API
API key is configured in `src/services/weatherService.js`:
- API Key: `b54533c0fd7eef52a1fee9995d885bdd`

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🧪 Development

### Running in Development Mode
```bash
npm run dev
```

### Linting
```bash
npm run lint
```

### Preview Production Build
```bash
npm run preview
```

## 🎨 Design Features

- **Modern UI** - Clean, professional design
- **Responsive Layout** - Mobile, tablet, and desktop support
- **Gradient Backgrounds** - Modern color schemes
- **Interactive Components** - Smooth animations and transitions
- **User-friendly Forms** - Intuitive data entry
- **Real-time Updates** - Live data synchronization

## ⚠️ Important Notes

1. **Geolocation Permission**: Users must allow location access for the app to work
2. **HTTPS Required**: Geolocation API requires HTTPS in production
3. **Browser Compatibility**: Works on modern browsers (Chrome, Firefox, Safari, Edge)
4. **API Limits**: OpenWeather API has rate limits - monitor usage
5. **Firebase Limits**: Firestore has usage quotas - monitor database operations

## 🐛 Troubleshooting

### Geolocation Not Working
- Check browser location permissions
- Ensure HTTPS connection (required for production)
- Try in a different browser

### Firebase Connection Issues
- Verify Firebase configuration
- Check internet connectivity
- Ensure API keys are correct

### Weather Data Not Loading
- Verify OpenWeather API key
- Check API rate limits
- Ensure coordinates are valid

## 📝 Environment Variables

Create a `.env` file if needed for sensitive data:
```
VITE_FIREBASE_API_KEY=your_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_WEATHER_API_KEY=your_weather_key_here
```

## 🤝 Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Firebase documentation
3. Consult OpenWeather API docs
4. Check React Router documentation

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vite Documentation](https://vite.dev)
- [OpenWeather API Docs](https://openweathermap.org/api)
- [React Router Documentation](https://reactrouter.com)

## 🌟 Future Enhancements

- [ ] Multiple language support
- [ ] Offline mode with service workers
- [ ] Advanced crop recommendations
- [ ] Irrigation scheduling
- [ ] Pest & disease detection
- [ ] Market price tracking
- [ ] Community forums
- [ ] Mobile app (React Native)
- [ ] IoT sensor integration
- [ ] AI-powered analytics

## ✅ Deployment Checklist

- [ ] Firebase project created and configured
- [ ] Google Authentication enabled
- [ ] Environment variables set
- [ ] Firestore rules configured
- [ ] Storage rules configured
- [ ] API keys secured
- [ ] HTTPS certificate installed
- [ ] Build tested
- [ ] Performance optimized
- [ ] Security audit completed

---

**Happy Farming! 🌾**

Built with ❤️ for farmers and agricultural managers worldwide.
