import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import MapConfiguration from "./pages/MapConfiguration";
import DriverManagement from "./pages/DriverManagement";
import PassengerManagement from "./pages/PassengerManagement";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="map-config" element={<MapConfiguration />} />
          <Route path="drivers" element={<DriverManagement />} />
          <Route path="passengers" element={<PassengerManagement />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
