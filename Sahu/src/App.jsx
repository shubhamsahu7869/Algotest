import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

// Main App component - combines all parts together
function App() {
  // State: track if mobile sidebar is open/closed
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Function: toggle sidebar (open ↔ close)
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Function: close sidebar
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left: Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Right: Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top: Header */}
        <Header onToggleSidebar={toggleSidebar} />

        {/* Bottom: Dashboard page (scrollable) */}
        <main className="flex-1 overflow-y-auto">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
