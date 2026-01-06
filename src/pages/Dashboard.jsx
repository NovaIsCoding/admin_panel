import { useState } from "react";
import {
  Users,
  Car,
  MapPin,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const stats = [
    {
      title: "Total Drivers",
      value: "1,234",
      change: "+12%",
      icon: Car,
      color: "bg-blue-500",
    },
    {
      title: "Total Passengers",
      value: "5,678",
      change: "+18%",
      icon: Users,
      color: "bg-green-500",
    },
    {
      title: "Active Trips",
      value: "89",
      change: "+5%",
      icon: MapPin,
      color: "bg-purple-500",
    },
    {
      title: "Revenue",
      value: "$45,678",
      change: "+23%",
      icon: TrendingUp,
      color: "bg-orange-500",
    },
  ];

  // Performance data table
  const performanceData = [
    {
      category: "Earning",
      2012: 45000,
      2013: 52000,
      2014: 58000,
      2015: 65000,
      2016: 72000,
      2017: 78000,
      2018: 85000,
    },
    {
      category: "Value",
      2012: 38000,
      2013: 42000,
      2014: 48000,
      2015: 55000,
      2016: 61000,
      2017: 68000,
      2018: 75000,
    },
    {
      category: "Marketing",
      2012: 12000,
      2013: 15000,
      2014: 18000,
      2015: 22000,
      2016: 25000,
      2017: 28000,
      2018: 32000,
    },
    {
      category: "Develop",
      2012: 28000,
      2013: 32000,
      2014: 35000,
      2015: 40000,
      2016: 45000,
      2017: 50000,
      2018: 55000,
    },
    {
      category: "Support",
      2012: 15000,
      2013: 18000,
      2014: 20000,
      2015: 23000,
      2016: 26000,
      2017: 29000,
      2018: 32000,
    },
    {
      category: "Sales",
      2012: 42000,
      2013: 48000,
      2014: 54000,
      2015: 60000,
      2016: 67000,
      2017: 73000,
      2018: 80000,
    },
    {
      category: "Operations",
      2012: 32000,
      2013: 36000,
      2014: 40000,
      2015: 45000,
      2016: 50000,
      2017: 55000,
      2018: 60000,
    },
    {
      category: "Research",
      2012: 22000,
      2013: 25000,
      2014: 28000,
      2015: 32000,
      2016: 36000,
      2017: 40000,
      2018: 45000,
    },
    {
      category: "HR",
      2012: 18000,
      2013: 20000,
      2014: 23000,
      2015: 26000,
      2016: 29000,
      2017: 32000,
      2018: 35000,
    },
    {
      category: "Finance",
      2012: 25000,
      2013: 28000,
      2014: 31000,
      2015: 35000,
      2016: 39000,
      2017: 43000,
      2018: 47000,
    },
  ];

  const years = [2012, 2013, 2014, 2015, 2016, 2017, 2018];
  const totalPages = Math.ceil(performanceData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = performanceData.slice(startIndex, endIndex);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-green-600 text-sm font-semibold">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">
                {stat.title}
              </h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Performance Data Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Category
                </th>
                {years.map((year) => (
                  <th
                    key={year}
                    className="px-6 py-4 text-right text-sm font-semibold text-gray-900"
                  >
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentData.map((row, index) => (
                <tr
                  key={row.category}
                  className={`${
                    index !== currentData.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  } hover:bg-gray-50`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {row.category}
                  </td>
                  {years.map((year) => (
                    <td
                      key={year}
                      className="px-6 py-4 text-sm text-gray-700 text-right"
                    >
                      {formatCurrency(row[year])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-700">Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">
              {startIndex + 1}-{Math.min(endIndex, performanceData.length)} of{" "}
              {performanceData.length}
            </span>
            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
