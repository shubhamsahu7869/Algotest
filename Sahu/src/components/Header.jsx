import React from "react";
import { FiMenu, FiBell, FiUser } from "react-icons/fi";

// Simple Header component - shows title, notifications, and user info
const Header = ({ onToggleSidebar }) => {
  return (
    <header className="bg-white shadow px-4 py-3 flex items-center justify-between">
      {/* Left: Menu button + Title */}
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar} className="lg:hidden">
          <FiMenu size={24} />
        </button>
        <h1 className="text-xl font-bold">Dashboard</h1>
      </div>

      {/* Right: Notifications + User */}
      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <button className="relative">
          <FiBell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <FiUser size={16} />
          </div>
          <span className="hidden md:block text-sm">John Doe</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
