## 🔌 REST API Endpoints

Built with Express.js, the backend exposes RESTful routes for crop and weather-based advisory data:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/crops` | Fetch list of available crop recommendations |
| `GET` | `/api/crops/:id` | Get details for a specific crop |
| `POST` | `/api/crops` | Add a new crop recommendation entry |
| `GET` | `/api/weather?lat=&lon=` | Fetch live weather data via OpenWeather API for given coordinates |

> Routes are defined in `farmer-backend/routes/cropRoutes.js` and handled in `farmer-backend/controllers/cropController.js`. Database connection is managed in `farmer-backend/models/db.js`.

## 🛠️ Tech Stack

| Category | Tools |
|---|---|
| Frontend | Angular |
| Backend | Node.js, Express.js |
| Database | MySQL |
| External API | OpenWeather API |
| Architecture | RESTful API |

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- Angular CLI
- MySQL 8.0+
- A free [OpenWeather API key](https://openweathermap.org/api)

### Installation

```bash
git clone https://github.com/AjayZordan/LFSS.git
cd LFSS

# Backend setup
cd farmer-backend
npm install
# Configure your MySQL credentials in models/db.js
node server.js

# Frontend setup (in a new terminal)
cd ../farmer-frontend
npm install
ng serve
```

> ⚠️ You'll need to add your own OpenWeather API key in:
> - `farmer-frontend/src/environments/environment.ts`
> - `farmer-frontend/src/environments/environment.prod.ts`
>
> Replace `'YOUR_OPENWEATHER_API_KEY'` with your actual key before running.

### Database Setup
Import the schema using:
```bash
mysql -u root -p < farmer-backend/data/sample.sql
```

## 📂 Project Structure

LFSS/

├── farmer-backend/

│   ├── controllers/      # Request handlers (cropController.js)

│   ├── models/           # DB connection (db.js)

│   ├── routes/           # API route definitions (cropRoutes.js)

│   ├── data/              # Sample SQL schema

│   └── server.js         # Express app entry point

└── farmer-frontend/

├── src/app/           # Angular components

└── src/environments/  # Environment configs (API keys)

## 👤 Author

**R. Ajay Kumar**
[LinkedIn](https://linkedin.com/in/ajaykumar-secdev) · ajaykumar040702@gmail.com
