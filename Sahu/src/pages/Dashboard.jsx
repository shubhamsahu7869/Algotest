import React from "react";
import StatCard from "../components/StatCard";
import Table from "../components/Table";
import { statsData } from "../data/dummyStats";
import { tableData } from "../data/dummyTable";

// Main Dashboard Page - combines all components
const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
        <p className="text-gray-600">Here's your dashboard overview</p>
      </div>

      {/* Stats Cards - 4 cards in a row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            isPositive={stat.isPositive}
          />
        ))}
      </div>

      {/* Table Section */}
      <Table data={tableData} />
    </div>
  );
};

export default Dashboard;
