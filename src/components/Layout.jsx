import { useState, useEffect, useRef } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Car,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const menuItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/drivers", icon: Car, label: "Drivers" },
    { path: "/passengers", icon: Users, label: "Passenger" },
    { path: "/map-config", icon: Map, label: "Map Configuration" },
  ];

  // Mock user data - you can replace with actual user data
  const user = {
    name: "Yangchen Wangmo",
    email: "yangchen.wangmo@example.com",
    avatar:
      "https://ui-avatars.com/api/?name=Yangchen+Wangmo&background=3b82f6&color=fff&size=128",
  };

  // Mock data for search - in a real app, this would come from your state management or API
  const getAllSearchableData = () => {
    const drivers = [
      {
        id: 1,
        name: "Karma Dorji",
        type: "driver",
        vehicleNo: "BT-2-A-1234",
        phone: "+975 17123456",
      },
      {
        id: 2,
        name: "Sonam Wangmo",
        type: "driver",
        vehicleNo: "BT-2-B-5678",
        phone: "+975 17234567",
      },
      {
        id: 3,
        name: "Tashi Namgay",
        type: "driver",
        vehicleNo: "BT-2-C-9012",
        phone: "+975 17345678",
      },
    ];

    const passengers = [
      {
        id: 1,
        name: "Pema Lhamo",
        type: "passenger",
        phone: "+975 17456789",
        email: "pema@example.com",
      },
      {
        id: 2,
        name: "Ugyen Dorji",
        type: "passenger",
        phone: "+975 17567890",
        email: "ugyen@example.com",
      },
      {
        id: 3,
        name: "Choden Wangmo",
        type: "passenger",
        phone: "+975 17678901",
        email: "choden@example.com",
      },
    ];

    return [...drivers, ...passengers];
  };

  // Search functionality
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const allData = getAllSearchableData();
    const query = searchQuery.toLowerCase();

    const filtered = allData.filter((item) => {
      return (
        item.name.toLowerCase().includes(query) ||
        item.phone?.toLowerCase().includes(query) ||
        item.email?.toLowerCase().includes(query) ||
        item.vehicleNo?.toLowerCase().includes(query)
      );
    });

    setSearchResults(filtered);
    setShowResults(true);
  }, [searchQuery]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleResultClick = (result) => {
    if (result.type === "driver") {
      navigate("/drivers");
    } else if (result.type === "passenger") {
      navigate("/passengers");
    }
    setSearchQuery("");
    setShowResults(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowResults(false);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-white border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col`}
      >
        {/* User Profile Section */}
        <div className="p-4 border-b border-gray-200">
          {sidebarOpen ? (
            <div className="flex items-center space-x-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full"
              />
            </div>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 mb-1 mx-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-primary-50 text-primary-600 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && (
                  <span className="ml-3 text-sm">{item.label}</span>
                )}
              </Link>
            );
          })}

          {/* Settings Link - Separated */}
          <div className="mt-4 pt-4 border-t border-gray-200 mx-2">
            <Link
              to="/settings"
              className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <Settings size={20} />
              {sidebarOpen && <span className="ml-3 text-sm">Settings</span>}
            </Link>
          </div>
        </nav>

        {/* Toggle Sidebar Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center justify-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <>
                <ChevronLeft size={20} />
                <span className="ml-2">Toggle sidebar</span>
              </>
            ) : (
              <ChevronRight size={20} />
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col">
        {/* Top Search Bar */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="relative max-w-md" ref={searchRef}>
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search drivers, passengers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery && setShowResults(true)}
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}

            {/* Search Results Dropdown */}
            {showResults && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
                {searchResults.length > 0 ? (
                  <div className="py-2">
                    {searchResults.map((result) => (
                      <button
                        key={`${result.type}-${result.id}`}
                        onClick={() => handleResultClick(result)}
                        className="w-full px-4 py-3 hover:bg-gray-50 text-left transition-colors flex items-start space-x-3 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="flex-shrink-0 mt-1">
                          {result.type === "driver" ? (
                            <Car size={18} className="text-primary-600" />
                          ) : (
                            <Users size={18} className="text-green-600" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <p className="text-sm font-medium text-gray-900">
                              {result.name}
                            </p>
                            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700 capitalize">
                              {result.type}
                            </span>
                          </div>
                          <div className="mt-1 space-y-0.5">
                            {result.vehicleNo && (
                              <p className="text-xs text-gray-500">
                                Vehicle: {result.vehicleNo}
                              </p>
                            )}
                            <p className="text-xs text-gray-500">
                              {result.phone}
                            </p>
                            {result.email && (
                              <p className="text-xs text-gray-500">
                                {result.email}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-8 text-center">
                    <Search size={32} className="mx-auto text-gray-300 mb-2" />
                    <p className="text-sm text-gray-500">
                      No results found for &quot;{searchQuery}&quot;
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Try searching for driver or passenger names, phone
                      numbers, or vehicle numbers
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
