import React from 'react'
import { BiHome } from 'react-icons/bi'
import { GrBlog, GrDashboard, GrGrid } from 'react-icons/gr'
import { TbFriends } from 'react-icons/tb'
import { Link, useLocation } from 'react-router-dom'

const AdminSidebar = () => {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  const navItems = [
    { path: '/admin/dashboard', icon: <GrDashboard className="text-lg" />, label: 'Dashboard' },
    { path: '/admin/category', icon: <GrGrid className="text-lg" />, label: 'Categories' },
    { path: '/admin/products', icon: <GrBlog className="text-lg" />, label: 'Products' },
    { path: '/admin/users', icon: <TbFriends className="text-lg" />, label: 'Users' },
    { path: '/admin/orders', icon: <GrBlog className="text-lg" />, label: 'Orders' },
  ]

  return (
    <aside className="bg-white/80 backdrop-blur-sm border-r border-indigo-100 min-h-screen w-full md:w-64 flex flex-col shadow-xl">
      
      {/* Header */}
      <div className="px-4 py-4 border-b border-indigo-100 flex items-center gap-3">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-100 to-purple-100">
          <GrDashboard className="text-indigo-600 text-xl" />
        </div>
        <div>
          <h1 className="text-lg font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
            Admin Panel
          </h1>
          <p className="text-xs text-gray-400">
            Manage your store
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="menu menu-horizontal md:menu-vertical w-full gap-1 px-2 md:px-3">
          {navItems.map((item) => (
            <li key={item.path} className="w-full">
              <Link
                to={item.path}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                  isActive(item.path)
                    ? 'bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 font-bold shadow-md'
                    : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                <span className={isActive(item.path) ? 'text-indigo-600' : 'text-gray-400'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {isActive(item.path) && (
                  <span className="ml-auto w-1.5 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600"></span>
                )}
              </Link>
            </li>
          ))}

          {/* Mobile Home Link */}
          <li className="w-full md:hidden">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-300"
            >
              <BiHome className="text-lg text-gray-400" />
              <span>Go to Home</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-3 md:p-4 border-t border-indigo-100 flex flex-col gap-2">
        {/* Desktop Home button */}
        <Link
          to="/"
          className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-300"
        >
          <BiHome className="text-lg" />
          <span className="font-medium">Go to Home</span>
        </Link>

        <button className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold py-2.5 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Logout
        </button>
      </div>
    </aside>
  )
}

export default AdminSidebar