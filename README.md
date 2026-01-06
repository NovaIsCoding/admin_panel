# 🚗 Admin Panel - Ride Sharing System

A modern, feature-rich admin dashboard for managing a ride-sharing/transport application. Built with React, Vite, and Tailwind CSS.

![Admin Panel](https://img.shields.io/badge/React-18.2-blue) ![Vite](https://img.shields.io/badge/Vite-5.0-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-teal)

## ✨ Features

### 📊 Dashboard

- Real-time statistics overview (Drivers, Passengers, Active Trips, Revenue)
- Performance data table with yearly metrics (2012-2018)
- Paginated table with customizable rows per page
- Clean, modern UI with data visualization

### 🗺️ Map Configuration

- Secure API key management with show/hide toggle
- Feature toggles for map services:
  - Routing
  - Geocoding
  - Traffic
  - Places
  - Directions
- Cost tracking for "Starter Pro" plan
- API usage monitoring with visual progress bars

### 🚕 Driver Management

- Complete CRUD operations (Create, Read, Update, Delete)
- Driver profiles with comprehensive data:
  - Full Name
  - Email Address
  - Phone Number
  - Vehicle Number
  - License Number
  - ID Number
  - Bank Account Number
- Status management (Activate/Deactivate)
- Advanced search functionality
- Responsive table view

### 👥 Passenger Management

- Complete passenger profile management
- Passenger data fields:
  - Full Name
  - Phone Number
  - Email Address
  - Physical Address
  - Gender
- Card-based grid layout
- Search and filter capabilities
- Add, Edit, and Delete operations

### ⚙️ Settings

- User profile management
- Password change functionality
- Language and timezone preferences
- Notification settings (Email, Push, SMS)
- Account information display

## 🎨 Design Features

- **Clean, Minimalist UI**: Modern enterprise SaaS aesthetic
- **Light Theme**: White background with subtle grey borders
- **Professional Sidebar**: User profile display with navigation
- **Responsive Layout**: Works seamlessly on all devices
- **Search Integration**: Top navigation bar with search
- **Material Design Elements**: Clean borders, professional fonts

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.3
- **Routing**: React Router DOM v6.21
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Development**: Hot Module Replacement (HMR)

## 📦 Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd admin_panel
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
admin_panel/
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with sidebar
│   ├── pages/
│   │   ├── Dashboard.jsx       # Dashboard with stats & table
│   │   ├── MapConfiguration.jsx # Map API settings
│   │   ├── DriverManagement.jsx # Driver CRUD
│   │   ├── PassengerManagement.jsx # Passenger CRUD
│   │   └── Settings.jsx        # User settings
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── index.html                  # HTML template
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
└── package.json               # Dependencies
```

## 🗄️ Database Schema

### **Driver Entity**

```sql
CREATE TABLE drivers (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone_no VARCHAR(20) NOT NULL,
    vehicle_no VARCHAR(50) NOT NULL,
    license_no VARCHAR(50) UNIQUE NOT NULL,
    id_no VARCHAR(50) UNIQUE NOT NULL,
    bank_account_no VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX idx_driver_email ON drivers(email);
CREATE INDEX idx_driver_status ON drivers(status);
CREATE INDEX idx_driver_license ON drivers(license_no);
```

### **Passenger Entity**

```sql
CREATE TABLE passengers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone_no VARCHAR(20) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    address TEXT NOT NULL,
    gender VARCHAR(20) CHECK (gender IN ('Male', 'Female', 'Other')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_passenger_email ON passengers(email);
CREATE INDEX idx_passenger_phone ON passengers(phone_no);
```

### **Map Configuration Entity**

```sql
CREATE TABLE map_config (
    id SERIAL PRIMARY KEY,
    api_key VARCHAR(255) NOT NULL,
    routing_enabled BOOLEAN DEFAULT true,
    geocoding_enabled BOOLEAN DEFAULT true,
    traffic_enabled BOOLEAN DEFAULT false,
    places_enabled BOOLEAN DEFAULT true,
    directions_enabled BOOLEAN DEFAULT true,
    monthly_cost DECIMAL(10, 2) DEFAULT 0.00,
    api_calls_count INTEGER DEFAULT 0,
    api_calls_limit INTEGER DEFAULT 100000,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### **Trips Entity** (Optional for tracking)

```sql
CREATE TABLE trips (
    id SERIAL PRIMARY KEY,
    driver_id INTEGER REFERENCES drivers(id) ON DELETE CASCADE,
    passenger_id INTEGER REFERENCES passengers(id) ON DELETE CASCADE,
    pickup_location POINT NOT NULL,
    dropoff_location POINT NOT NULL,
    pickup_address TEXT,
    dropoff_address TEXT,
    distance DECIMAL(10, 2),
    duration INTEGER, -- in minutes
    fare DECIMAL(10, 2),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'completed', 'cancelled')),
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_trip_driver ON trips(driver_id);
CREATE INDEX idx_trip_passenger ON trips(passenger_id);
CREATE INDEX idx_trip_status ON trips(status);
CREATE INDEX idx_trip_created ON trips(created_at);
```

## 🔌 API Integration

### Backend API Endpoints (Suggested)

#### Driver Management

- `GET /api/drivers` - Get all drivers
- `GET /api/drivers/:id` - Get driver by ID
- `POST /api/drivers` - Create new driver
- `PUT /api/drivers/:id` - Update driver
- `PATCH /api/drivers/:id/status` - Toggle driver status
- `DELETE /api/drivers/:id` - Delete driver

#### Passenger Management

- `GET /api/passengers` - Get all passengers
- `GET /api/passengers/:id` - Get passenger by ID
- `POST /api/passengers` - Create new passenger
- `PUT /api/passengers/:id` - Update passenger
- `DELETE /api/passengers/:id` - Delete passenger

#### Map Configuration

- `GET /api/map-config` - Get map configuration
- `PUT /api/map-config` - Update map configuration
- `GET /api/map-config/usage` - Get API usage statistics

## 🎯 Next Steps

### Backend Integration

1. Set up a REST API (Node.js + Express, Django, or similar)
2. Connect to a database (PostgreSQL, MySQL, or MongoDB)
3. Implement authentication (JWT tokens)
4. Update the frontend to use real API calls

### Recommended Backend Stack

- **Node.js + Express.js** + PostgreSQL
- **Python + Django/FastAPI** + PostgreSQL
- **Ruby on Rails** + PostgreSQL

### Example API Integration (Axios)

```javascript
// services/api.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

export const driverService = {
  getAll: () => axios.get(`${API_BASE_URL}/drivers`),
  getById: (id) => axios.get(`${API_BASE_URL}/drivers/${id}`),
  create: (data) => axios.post(`${API_BASE_URL}/drivers`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/drivers/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/drivers/${id}`),
  toggleStatus: (id) => axios.patch(`${API_BASE_URL}/drivers/${id}/status`),
};
```

## 🔐 Security Considerations

- Implement proper authentication and authorization
- Secure API keys and sensitive data
- Use HTTPS in production
- Implement rate limiting on APIs
- Validate and sanitize all user inputs
- Use environment variables for configuration

## 📱 Responsive Design

The application is fully responsive and works on:

- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Laptops (1024px and up)
- 🖥️ Desktops (1280px and up)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

Built with ❤️ for modern ride-sharing applications

---

**Note**: This is a frontend-only application. Backend integration is required for production use.
