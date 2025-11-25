import React from "react";
import { FiHome, FiBarChart2, FiUsers, FiSettings } from "react-icons/fi";

// Simple Sidebar component - shows navigation menu
const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: FiHome, label: "Dashboard" },
    { icon: FiBarChart2, label: "Analytics" },
    { icon: FiUsers, label: "Users" },
    { icon: FiSettings, label: "Settings" },
  ];

  return (
    <>
      {/* Dark overlay when sidebar is open on mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static w-64 h-full bg-gray-800 text-white z-50 transition-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">My Dashboard</h2>
        </div>

        {/* Menu Items */}
        <nav className="p-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-700 transition"
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
