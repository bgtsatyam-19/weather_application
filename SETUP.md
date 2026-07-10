# WeatherHub MERN Application

## Quick Start Guide

### 1. Prerequisites Installation
- Install Node.js from https://nodejs.org (v16 or higher)
- Install MongoDB from https://mongodb.com/try/download/community or use MongoDB Atlas (cloud)
- Get OpenWeatherMap API key from https://openweathermap.org/api

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env with your values:
# - MONGODB_URI: mongodb://localhost:27017/weather-app (local) or your MongoDB Atlas URI
# - OPENWEATHER_API_KEY: Your OpenWeatherMap API key
# - PORT: 5000 (default)
# - NODE_ENV: development
# - FRONTEND_URL: http://localhost:5173

# Start development server
npm run dev

# For production
npm start
```

### 3. Frontend Setup

```bash
# Navigate to client directory (in a new terminal)
cd client

# Install dependencies
npm install

# Start development server
npm run dev

# Frontend will open at http://localhost:5173
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## API Endpoints Quick Reference

### Weather
- `GET /api/weather/current?city=London` - Get current weather
- `GET /api/weather/forecast?city=London` - Get 7-day forecast
- `GET /api/weather/history` - Get search history
- `DELETE /api/weather/history` - Clear search history

### Favorites
- `GET /api/favorites` - List favorites
- `POST /api/favorites` - Add favorite (body: {city, country, latitude, longitude})
- `DELETE /api/favorites/:id` - Remove favorite
- `DELETE /api/favorites?city=London&country=GB` - Remove by city

## Key Features

✓ Real-time weather with OpenWeatherMap API
✓ 7-day forecasts with hourly details
✓ Favorite cities management
✓ Dark mode with glassmorphism design
✓ Celsius/Fahrenheit toggle
✓ Responsive mobile design
✓ Search history tracking
✓ In-memory API caching
✓ Loading skeletons
✓ Error handling

## Development Commands

### Backend
```bash
cd server
npm run dev      # Start with nodemon
npm start        # Production start
```

### Frontend
```bash
cd client
npm run dev      # Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running: `mongod` (Windows) or check connection string
- For MongoDB Atlas, verify IP whitelist includes your IP

**API Key Error**
- Sign up at https://openweathermap.org/api
- Copy API key to OPENWEATHER_API_KEY in .env
- Allow time for key activation (usually immediate)

**Port Already in Use**
- Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
- Linux/Mac: `lsof -i :5000` then `kill -9 <PID>`
- Or change PORT in .env file

**CORS Error**
- Verify FRONTEND_URL in server .env matches your frontend URL
- Default: http://localhost:5173

## Project Structure

```
weather/
├── client/              # React + Vite frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── utils/       # Helpers and API client
│   │   ├── styles/      # CSS files
│   │   └── assets/      # Static files
│   ├── index.html       # HTML template
│   ├── vite.config.js   # Vite config
│   └── package.json
│
├── server/              # Node + Express backend
│   ├── src/
│   │   ├── config/      # Database and API config
│   │   ├── controllers/ # Route handlers
│   │   ├── models/      # MongoDB schemas
│   │   ├── routes/      # API routes
│   │   ├── middleware/  # Express middleware
│   │   ├── utils/       # Helper functions
│   │   └── server.js    # Entry point
│   ├── .env.example     # Environment template
│   └── package.json
│
├── .env.example         # Root env template
├── .gitignore
└── README.md
```

## Database Collections

### CityWeather
Stores current weather data for cities

### SearchHistory
Tracks user search history with frequency

### Favorite
Stores user's favorite cities

## Technology Stack

**Frontend:**
- React 18
- Vite
- Axios
- CSS3 (Glassmorphism + Dark Mode)

**Backend:**
- Node.js
- Express.js
- Mongoose (MongoDB)
- Axios

**Database:**
- MongoDB

**API:**
- OpenWeatherMap API

## Next Steps

1. Start the backend: `cd server && npm run dev`
2. Start the frontend: `cd client && npm run dev`
3. Add your first city to search for weather
4. Add cities to favorites
5. Toggle dark mode and temperature units

For detailed information, see README.md

Happy weather checking! 🌤️
