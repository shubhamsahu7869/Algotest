import React from "react";
import { FiTrendingUp, FiTrendingDown } from "react-icons/fi";

// Simple StatCard component - shows a stat with title, value, and change percentage
const StatCard = ({ title, value, change, isPositive }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Title */}
      <p className="text-sm text-gray-600 mb-2">{title}</p>
      
      {/* Main Value */}
      <h3 className="text-3xl font-bold text-gray-800 mb-3">{value}</h3>
      
      {/* Change Indicator */}
      <div className="flex items-center gap-1">
        {isPositive ? (
          <FiTrendingUp className="text-green-500" />
        ) : (
          <FiTrendingDown className="text-red-500" />
        )}
        <span className={isPositive ? "text-green-500" : "text-red-500"}>
          {change}
        </span>
      </div>
    </div>
  );
};

export default StatCard;
