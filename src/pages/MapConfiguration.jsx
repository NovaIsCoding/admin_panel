import { useState } from "react";
import { Save, Eye, EyeOff, DollarSign } from "lucide-react";

const MapConfiguration = () => {
  const [apiKey, setApiKey] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [features, setFeatures] = useState({
    routing: true,
    geocoding: true,
    traffic: false,
    places: true,
    directions: true,
  });

  const handleSave = () => {
    alert("Configuration saved successfully!");
  };

  const toggleFeature = (feature) => {
    setFeatures((prev) => ({
      ...prev,
      [feature]: !prev[feature],
    }));
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <h1 className="text-2xl font-bold text-gray-900">Map Configuration</h1>
        <p className="text-gray-600 mt-1">
          Configure your map API settings and monitor usage
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* API Key Configuration */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                API Settings
              </h2>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Map API Security Key
                </label>
                <div className="relative">
                  <input
                    type={showApiKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter your API key"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showApiKey ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Feature Toggles */}
              <div className="mb-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  Map Features
                </h3>
                <div className="space-y-3">
                  {Object.entries(features).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="font-medium text-gray-700 capitalize">
                        {key}
                      </span>
                      <button
                        onClick={() => toggleFeature(key)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          value ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            value ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSave}
                className="flex items-center justify-center w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                <Save size={20} className="mr-2" />
                Save Configuration
              </button>
            </div>
          </div>

          {/* Cost Tracking */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <DollarSign className="mr-2" size={20} />
                Starter Pro Plan
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Current Month</p>
                  <p className="text-2xl font-bold text-blue-600">Nu. 89.50</p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">API Calls</p>
                  <p className="text-xl font-semibold text-gray-800">45,230</p>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: "45%" }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    45% of 100,000 limit
                  </p>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    Usage Breakdown
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Routing</span>
                      <span className="font-medium">15,420</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Geocoding</span>
                      <span className="font-medium">12,340</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Places</span>
                      <span className="font-medium">10,890</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Directions</span>
                      <span className="font-medium">6,580</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapConfiguration;
