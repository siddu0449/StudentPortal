import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const toggleDropdown = () => setShowDropdown((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    onLogout();
    navigate("/", { replace: true });
  };

  return (
    <nav className="bg-blue-400 shadow-md px-4 py-3 sm:px-6 flex justify-between items-center">
      {/* Left side: Title & Links */}
      <div className="flex items-center space-x-6">
        <span className="text-white font-bold text-xl cursor-default">Student Portal</span>

        {/* Student Links */}
        {user?.role === "student" && (
          <Link
            to="/profile"
            className="text-white text-base font-medium px-3 py-1 rounded-md hover:bg-white hover:text-green-600 transition-colors duration-200"
          >
            Profile
          </Link>
        )}

        {/* Admin Links */}
        {user?.role === "admin" && (
          <>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                (isActive ? "bg-white text-blue-700 " : "text-white ") +
                "text-base font-medium px-3 py-1 rounded-md hover:bg-white hover:text-blue-800 transition-colors duration-200"
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/admin/students"
              className={({ isActive }) =>
                (isActive ? "bg-white text-blue-700 " : "text-white ") +
                "text-base font-medium px-3 py-1 rounded-md hover:bg-white hover:text-blue-800 transition-colors duration-200"
              }
            >
              Student List
            </NavLink>
             <NavLink
      to="/admin/courses"
      className={({ isActive }) =>
        (isActive ? "bg-white text-blue-700 " : "text-white ") +
        "text-base font-medium px-3 py-1 rounded-md hover:bg-white hover:text-blue-800 transition-colors duration-200"
      }
    >
      Courses Management
    </NavLink>
          </>
        )}
      </div>

      {/* Right side: User Info and Dropdown */}
      {user && (
        <div className="relative" ref={dropdownRef}>
          <div
            onClick={toggleDropdown}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <span className="text-white font-medium hidden sm:inline">{user.name}</span>
            <div className="bg-white text-blue-700 font-bold rounded-full w-10 h-10 flex items-center justify-center shadow-md">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          </div>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
              <div className="px-4 py-3 border-b bg-gray-50">
                <p className="text-blue-700 font-semibold text-sm">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
