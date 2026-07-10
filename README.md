# MERN Weather Application

A full-stack weather application built with React, Node.js, Express, and MongoDB. Get real-time weather data, 7-day forecasts, and manage your favorite cities.

## ✨ Features

- **Real-time Weather Data**: Get current temperature, humidity, wind speed, and more
- **Weather Forecasts**: View hourly and 7-day forecasts with interactive charts
- **Dynamic Theming**: UI changes based on weather conditions (sunny, rainy, cloudy, snow)
- **Dark Mode**: Toggle between light and dark themes with glassmorphism design
- **Favorite Cities**: Save and manage your favorite cities for quick access
- **Temperature Units**: Toggle between Celsius and Fahrenheit
- **Search History**: Track your weather searches
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Loading Skeletons**: Smooth loading states with skeleton screens
- **Error Handling**: Graceful error messages for invalid cities and API failures

## 🏗️ Project Structure

```
weather/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions and API client
│   │   ├── styles/        # CSS stylesheets
│   │   ├── assets/        # Static assets
│   │   ├── App.jsx        # Root app component
│   │   └── main.jsx       # React DOM render
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json       # Frontend dependencies
│
├── server/                # Node/Express backend
│   ├── src/
│   │   ├── config/        # Database and API configuration
│   │   ├── controllers/   # Route handlers
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Express middleware
│   │   ├── utils/         # Utility functions
│   │   └── server.js      # Express app entry point
│   ├── .env.example       # Environment variables template
│   └── package.json       # Backend dependencies
│
├── .env.example          # Root environment template
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local or cloud instance via MongoDB Atlas)
- **OpenWeatherMap API Key** (free tier available at https://openweathermap.org/api)

### Installation

1. **Clone the repository**
   ```bash
   cd weather
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   ```

   Edit `.env` and add your configuration:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/weather-app
   NODE_ENV=development
   OPENWEATHER_API_KEY=your_api_key_here
   FRONTEND_URL=http://localhost:5173
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```

The backend will start on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd client
npm run dev
```

The frontend will open at `http://localhost:5173`

### Building for Production

**Backend:**
```bash
cd server
npm start
```

**Frontend:**
```bash
cd client
npm run build
npm run preview
```

## 🌐 Deployment

Deploying a MERN stack application involves two main parts: deploying the backend (Node.js API) and the frontend (React app). GitHub is used to host your code, but other services are needed to run it.

Here’s a guide using Render for the backend and Vercel for the frontend, both of which have generous free tiers.

### Step 1: Push Your Code to GitHub

1.  Create a new repository on GitHub.
2.  Initialize git in your project folder and push your code:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/your-username/your-repo-name.git
    git push -u origin main
    ```

### Step 2: Deploy the Backend to Render

1.  **Sign up** for a free account at [Render.com](https://render.com/).
2.  On the dashboard, click **New +** > **Web Service**.
3.  Connect your GitHub account and select your repository.
4.  Configure the service:
    -   **Name**: A unique name for your service (e.g., `weather-api`).
    -   **Root Directory**: `server` (This tells Render to look inside the `server` folder).
    -   **Environment**: `Node`.
    -   **Build Command**: `npm install`.
    -   **Start Command**: `npm start`.
5.  Click **Advanced** to add Environment Variables:
    -   `NODE_ENV`: `production`
    -   `MONGODB_URI`: Your MongoDB Atlas connection string (if you want to use favorites).
    -   `FRONTEND_URL`: The URL of your deployed frontend (you'll get this in the next step, you can update it later).
6.  Click **Create Web Service**. Render will build and deploy your backend. It will be available at a URL like `https://your-service-name.onrender.com`.

### Step 3: Deploy the Frontend to Vercel

1.  **Sign up** for a free account at Vercel.com.
2.  On the dashboard, click **Add New...** > **Project**.
3.  Connect your GitHub account and import your project repository.
4.  Configure the project:
    -   **Framework Preset**: `Vite`.
    -   **Root Directory**: `client` (This tells Vercel to look inside the `client` folder).
    -   The build settings should be automatically detected.
5.  Expand the **Environment Variables** section and add one:
    -   **Name**: `VITE_API_URL`
    -   **Value**: The URL of your deployed Render backend (e.g., `https://weather-api.onrender.com`).
    > **Note**: You may need to modify your frontend's API client (`client/src/utils/api.js`) to use this environment variable, as the Vite proxy doesn't work in production.
6.  Click **Deploy**. Vercel will build and deploy your frontend.

### Step 4: Final Configuration

1.  Once your frontend is deployed on Vercel, you will get a URL (e.g., `https://your-app-name.vercel.app`).
2.  Go back to your backend service on **Render**.
3.  Navigate to **Environment** and update the `FRONTEND_URL` variable with your Vercel URL. This is crucial for CORS to work correctly.

Your application is now live!

## 📡 API Endpoints

### Weather Endpoints

  - Fetch current weather for a city

  - Fetch 7-day weather forecast

  - Get search history

  - Clear search history

### Favorites Endpoints

- **GET** `/api/favorites`
  - Get all favorite cities

- **POST** `/api/favorites`
  - Add a city to favorites
  - Body: `{ city, country, latitude, longitude }`

- **DELETE** `/api/favorites/:id`
  - Remove a favorite by ID

- **DELETE** `/api/favorites?city=London&country=GB`
  - Remove a favorite by city and country

### Health Check

- **GET** `/api/health`
  - API status check

## 🎨 Styling & Design

- **Plain CSS**: Styled with plain CSS files for each component, using modern features.
- **Accessibility**: ARIA labels and semantic HTML for better screen reader support.

## 🗄️ Database Schema

### CityWeather Collection
```javascript
{
  city: String,
  country: String,
  latitude: Number,
  longitude: Number,
  temperature: Number,
  feelsLike: Number,
  condition: String,
  description: String,
  icon: String,
  humidity: Number,
  pressure: Number,
  windSpeed: Number,
  visibility: Number,
  cloudiness: Number,
  rainChance: Number,
  uvIndex: Number,
  lastUpdated: Date
}
```

### SearchHistory Collection
```javascript
{
  city: String,
  country: String,
  latitude: Number,
  longitude: Number,
  searchCount: Number,
  lastSearchedAt: Date
}
```

### Favorite Collection
```javascript
{
  city: String,
  country: String,
  latitude: Number,
  longitude: Number,
  addedAt: Date
}
```

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
- `MONGODB_URI`: MongoDB connection string (optional)
- `FRONTEND_URL`: Frontend URL for CORS
- `WEATHER_API_PROVIDER`: Set to `open-meteo`

**Frontend:**
- API proxy configured to `/api` → `http://localhost:5000`

## 📦 Dependencies

### Backend
- **axios**: HTTP client for Open-Meteo API

### Frontend
- **react**: UI library
- **react-dom**: React DOM renderer
- **axios**: HTTP client
- **vite**: Build tool and dev server

## 🎯 Features Implementation

### Caching
- Backend implements in-memory caching for API calls to reduce external requests and improve response times.

### Error Handling
- API error validation and graceful fallbacks
- Try-catch blocks in all async operations

### Responsive Design
- Mobile-first CSS approach
- Flexible grid layouts
- Touch-friendly buttons and inputs
- Responsive typography

### Performance
- Lazy loading of components
- Optimized API calls with caching
- Skeleton loaders for better UX
- CSS animations for smooth transitions

## 🔐 Security Considerations

- CORS configuration to allow only the deployed frontend origin

## 📝 Development Tips

1. **Debugging**: Use browser DevTools and VS Code debugger
2. **API Testing**: Use Postman or curl to test endpoints
3. **Database**: Use MongoDB Compass for visual database management
4. **Logs**: Check terminal output for server logs
5. **Hot Reload**: Both frontend and backend support hot reload in dev mode

## 🐛 Troubleshooting

### MongoDB Connection Issues

### CORS Errors

### Port Already in Use
```bash
# Kill process on port 5001 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env
PORT=5001
```

## 📖 Learn More

- [React Documentation](https://react.dev)
- [Open-Meteo API](https://open-meteo.com/)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 👨‍💻 Author

WeatherHub MERN Application - Created as a full-stack learning project.

---

**Happy Weather Checking!** 🌦️
#   w e a t h e r _ a p p l i c a t i o n  
 