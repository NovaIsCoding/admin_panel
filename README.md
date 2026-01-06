# 🚗 Admin Panel - Ride Sharing System

A modern, feature-rich admin dashboard for managing a ride-sharing/transport application. Built with React, Vite, and Tailwind CSS.

![Admin Panel](https://img.shields.io/badge/React-18.2-blue) ![Vite](https://img.shields.io/badge/Vite-5.0-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-teal)

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A code editor (VS Code recommended)

### Installation & Setup

1. **Navigate to the project directory**

   ```bash
   cd admin_panel
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   This will install all required packages:

   - React 18.2
   - Vite 5.0
   - Tailwind CSS 3.3
   - React Router DOM 6.21
   - Lucide React (icons)
   - Axios (HTTP client)

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**

   The application will automatically open at `http://localhost:3000`

   If port 3000 is busy, Vite will use the next available port (3001, 3002, etc.)

### 🎉 You're Ready!

The admin panel should now be running. You'll see:

- A sidebar with user profile and navigation
- Dashboard with statistics
- Driver and Passenger management pages
- Map configuration settings
- User settings page

---

## 📱 Features Overview

### 🔍 Global Search

- **Real-time search** across all drivers and passengers
- Search by name, phone number, email, or vehicle number
- **Click any result** to navigate to the respective page
- Smart dropdown with categorized results

### � Dashboard

- Real-time statistics (Drivers, Passengers, Active Trips, Revenue in Nu.)
- Performance data table with pagination
- Customizable rows per page (5, 10, 20)
- Clean data visualization

### 🚕 Driver Management

- Add, edit, and delete drivers
- Comprehensive driver profiles:
  - Full Name, Email, Phone Number
  - Vehicle Number, License Number
  - ID Number, Bank Account Number
- Activate/Deactivate status toggle
- Search and filter functionality

### 👥 Passenger Management

- Complete passenger CRUD operations
- Passenger information:
  - Name, Phone, Email
  - Physical Address, Gender
- Beautiful card-based layout
- Individual search per page

### 🗺️ Map Configuration

- Secure API key management (show/hide toggle)
- Toggle map features:
  - Routing, Geocoding, Traffic
  - Places, Directions
- Cost tracking in Nu. (Bhutanese Ngultrum)

### ⚙️ Settings

- User profile management
- Password change
- Notification preferences (Email, Push, SMS)
- Language and timezone settings
- Security options (2FA, session timeout)

---

## 🛠️ Available Commands

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start development server with hot reload |
| `npm run build`   | Build the app for production             |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint to check code quality         |

### Development Tips

- **Hot Module Replacement (HMR)** is enabled - your changes appear instantly
- The dev server runs on port **3000** by default
- Press `q` in the terminal to quit the dev server
- Use `Ctrl + C` to stop the server

---

## � Project Structure

```
admin_panel/
├── src/
│   ├── components/
│   │   └── Layout.jsx              # Main layout with sidebar & search
│   ├── pages/
│   │   ├── Dashboard.jsx           # Stats and performance table
│   │   ├── DriverManagement.jsx    # Driver CRUD operations
│   │   ├── PassengerManagement.jsx # Passenger CRUD operations
│   │   ├── MapConfiguration.jsx    # Map API settings
│   │   └── Settings.jsx            # User preferences
│   ├── App.jsx                     # Main app with routing
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Global styles & Tailwind
├── public/                         # Static assets
├── index.html                      # HTML template
├── package.json                    # Project dependencies
├── vite.config.js                  # Vite configuration (port 3000)
├── tailwind.config.js              # Tailwind customization
├── postcss.config.js               # PostCSS configuration
└── README.md                       # This file
```

### Key Files Explained

- **`Layout.jsx`**: Contains the sidebar, global search bar, and navigation menu
- **`Dashboard.jsx`**: Main dashboard with statistics cards and data table
- **`DriverManagement.jsx`**: Full CRUD for drivers with modal forms
- **`PassengerManagement.jsx`**: Passenger management with card layout
- **`MapConfiguration.jsx`**: API key management and feature toggles
- **`Settings.jsx`**: User settings and preferences

---

---

## �️ Technology Stack

| Technology           | Version | Purpose                                 |
| -------------------- | ------- | --------------------------------------- |
| **React**            | 18.2    | Frontend framework                      |
| **Vite**             | 5.0     | Build tool & dev server                 |
| **Tailwind CSS**     | 3.3     | Utility-first styling                   |
| **React Router DOM** | 6.21    | Client-side routing                     |
| **Lucide React**     | 0.294   | Beautiful icon library                  |
| **Axios**            | 1.6.2   | HTTP client (ready for API integration) |
| **PostCSS**          | 8.4     | CSS processing                          |
| **Autoprefixer**     | 10.4    | CSS vendor prefixing                    |

---

## 🎨 Design & UI

- **Theme**: Light mode with clean, minimalist design
- **Color Scheme**: Primary blue (#3B82F6) with grey accents
- **Layout**: Sidebar navigation with collapsible menu
- **Typography**: System fonts for optimal performance
- **Responsive**: Mobile-first design, works on all screen sizes
- **Icons**: Lucide React for consistent, beautiful icons

---

## 💡 How to Use

### Navigating the App

1. **Dashboard**: View statistics and performance metrics
2. **Drivers**: Click on "Drivers" in sidebar to manage drivers
3. **Passengers**: Access passenger management from sidebar
4. **Map Configuration**: Set up your map API settings
5. **Settings**: Configure your preferences

### Using the Global Search

1. Click on the search bar at the top
2. Type a driver/passenger name, phone, email, or vehicle number
3. Click on any result to navigate to that section
4. Press the X button or click outside to close

### Managing Drivers

1. Click "Add Driver" button
2. Fill in all required fields
3. Click "Save" to add the driver
4. Use the edit/delete icons for existing drivers
5. Toggle status to activate/deactivate

### Managing Passengers

1. Click "Add Passenger" button
2. Enter passenger details
3. Click "Save" to create
4. Cards display all passenger info
5. Edit or delete using the action buttons

---

## 🔧 Configuration

### Changing the Port

Edit `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3000, // Change this to your desired port
    open: true,
  },
});
```

### Customizing Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        // ... add your custom colors
      },
    },
  },
},
```

---

## 📝 Current Status

### ✅ Completed Features

- Full React application setup
- 5 functional pages with routing
- Global search functionality
- Driver management (CRUD operations)
- Passenger management (CRUD operations)
- Map configuration page
- Settings page
- Responsive sidebar navigation
- Currency in Nu. (Bhutanese Ngultrum)

### � Using Mock Data

Currently, the application uses mock/dummy data stored in component state. This is perfect for:

- Development and testing
- UI/UX demonstration
- Learning React concepts

### 🚀 Ready for Backend Integration

The app is structured to easily connect to a backend API. Simply:

1. Create your backend API (Node.js, Python, etc.)
2. Replace mock data with API calls using Axios
3. Add authentication/authorization
4. Deploy to production

---

## ❓ Troubleshooting

### Port Already in Use

```bash
Error: Port 3000 is already in use
```

**Solution**: Either close the application using port 3000, or Vite will automatically use the next available port (3001, 3002, etc.)

### Module Not Found

```bash
Error: Cannot find module 'react'
```

**Solution**: Run `npm install` again to ensure all dependencies are installed

### Blank White Screen

**Solution**:

1. Check browser console for errors (F12)
2. Ensure all files in `src/pages/` have proper default exports
3. Clear browser cache and reload

### Changes Not Appearing

**Solution**:

1. Save the file (Ctrl+S / Cmd+S)
2. Check if the dev server is still running
3. Try refreshing the browser (F5)

---

## 🌟 Features Highlights

### What Makes This Admin Panel Special

- ✨ **Modern Stack**: Built with the latest React 18.2 and Vite 5.0
- 🔍 **Smart Search**: Global search with real-time results
- 🎨 **Beautiful UI**: Clean, professional design with Tailwind CSS
- ⚡ **Fast Performance**: Vite's HMR for instant updates
- 📱 **Fully Responsive**: Works perfectly on all devices
- 🔧 **Easy to Customize**: Well-structured, commented code
- 🚀 **Production Ready**: Just add a backend and deploy!

---

## 📞 Support & Contact

For questions or issues:

1. Check the troubleshooting section above
2. Review the project structure and code comments
3. Ensure all dependencies are properly installed

---

## 🎯 Future Enhancements

Potential features to add:

- 🔐 User authentication & authorization
- 📊 Real-time trip tracking with maps
- 📈 Advanced analytics & reporting
- 💬 In-app messaging between drivers/passengers
- 📱 Push notifications
- 🌙 Dark mode theme
- 🌍 Multi-language support
- 📥 Export data to CSV/PDF
- 🔔 Real-time updates with WebSockets

---

## 📄 License

This project is open source and available for educational and commercial use.

---

**Built with ❤️ for the Bhutanese ride-sharing community**

_Current Version: 1.0.0 - Frontend Only_

**Note**: This is a frontend-only application using mock data. Backend integration is required for production use.
