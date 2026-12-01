import React from "react";
import AdminSidebar from "../../components/layout/admin/AdminSidebar";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent inline-block px-4 py-2 border-4 border-indigo-200 rounded-2xl shadow-lg">
              Admin Dashboard
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Overview & insights of your store
            </p>
          </div>
        </div>

        {/* Hero Card */}
        <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 mb-6 relative overflow-hidden">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
          
          <div className="relative z-10 p-6 md:p-8 grid md:grid-cols-2 gap-6 items-center">
            {/* Text */}
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-3">
                Welcome Back
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Manage categories, products, users and orders —
                everything you need to keep your store running smoothly.
              </p>
              
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                  Active Store
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  Online
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Ready
                </span>
              </div>
            </div>

            {/* Illustration */}
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 shadow-inner">
                <svg
                  width="260"
                  height="160"
                  viewBox="0 0 600 400"
                  xmlns="http://www.w3.org/2000/svg"
                  className="opacity-90"
                >
                  <rect width="600" height="400" rx="18" fill="#E5E7EB" />
                  <rect x="60" y="80" width="480" height="260" rx="12" fill="white" />
                  <rect x="100" y="140" width="160" height="20" rx="6" fill="#CBD5F5" />
                  <rect x="100" y="180" width="120" height="20" rx="6" fill="#E5E7EB" />
                  <rect x="100" y="220" width="140" height="20" rx="6" fill="#E5E7EB" />
                  <circle cx="440" cy="200" r="60" fill="#93C5FD" />
                  <path
                    d="M400 200 L430 230 L480 170"
                    stroke="white"
                    strokeWidth="10"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total Users</p>
            <p className="text-3xl font-extrabold text-gray-800 mt-1">1,230</p>
            <p className="text-xs text-green-600 font-semibold mt-1">↑ 12% since last month</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Products</p>
            <p className="text-3xl font-extrabold text-gray-800 mt-1">320</p>
            <p className="text-xs text-green-600 font-semibold mt-1">↑ 5 new today</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Orders</p>
            <p className="text-3xl font-extrabold text-gray-800 mt-1">890</p>
            <p className="text-xs text-red-600 font-semibold mt-1">↓ 2% this week</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Revenue</p>
            <p className="text-3xl font-extrabold text-indigo-600 mt-1">Rs. 4.2L</p>
            <p className="text-xs text-green-600 font-semibold mt-1">↑ Stable growth</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          <button className="bg-white/80 backdrop-blur-sm border border-indigo-100 rounded-2xl p-4 text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
            <span className="text-2xl block mb-1">📦</span>
            <span className="text-sm font-semibold text-gray-700">Add Product</span>
          </button>
          <button className="bg-white/80 backdrop-blur-sm border border-indigo-100 rounded-2xl p-4 text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
            <span className="text-2xl block mb-1">📋</span>
            <span className="text-sm font-semibold text-gray-700">View Orders</span>
          </button>
          <button className="bg-white/80 backdrop-blur-sm border border-indigo-100 rounded-2xl p-4 text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
            <span className="text-2xl block mb-1">👤</span>
            <span className="text-sm font-semibold text-gray-700">Manage Users</span>
          </button>
          <button className="bg-white/80 backdrop-blur-sm border border-indigo-100 rounded-2xl p-4 text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
            <span className="text-2xl block mb-1">📊</span>
            <span className="text-sm font-semibold text-gray-700">Reports</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;