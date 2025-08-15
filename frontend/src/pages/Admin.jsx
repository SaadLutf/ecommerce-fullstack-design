import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/SideBar';
import AdminDashboard from '../components/AdminDashboard';
import AddProductForm from '../components/AddProduct';
import ShowAllProducts from '../components/ShowAllProducts';

const Admin = () => {
  const [isSideBarOpen, setIsSidebarOpen] = useState(false);
  const fullNav = false;

  const [isDashbordOpen, setIsDashbordOpen] = useState(true);
  const [activeTab, setActiveTab] = useState(() => {
    // Get from localStorage on initial render
    return localStorage.getItem('admin_active_tab') || 'add';
  });

  useEffect(() => {
    // Store in localStorage whenever activeTab changes
    localStorage.setItem('admin_active_tab', activeTab);
    console.log(activeTab);
  }, [activeTab]);

  const isActive = (id) =>
    activeTab === id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600';

  const renderContent = () => {
    switch (activeTab) {
      case 'add':
        return <AddProductForm />;
      case 'products':
        return <ShowAllProducts />;
      default:
        return <AddProductForm />;
    }
  };

  return (
    <div className="h-screen">
      <div className="bg-white">
        <Navbar
          isSideBarOpen={isSideBarOpen}
          onMenuClick={() => setIsSidebarOpen(!isSideBarOpen)}
          fullNav={fullNav}
        />
      </div>
      <Sidebar
        isSideBarOpen={isSideBarOpen}
        toggleSidebar={() => {
          setIsSidebarOpen(!isSideBarOpen);
        }}
      />
      <div className="flex w-full h-full">
        <AdminDashboard
          onSelectTab={setActiveTab}
          toggleDashboard={() => setIsDashbordOpen(!isDashbordOpen)}
          isDashbordOpen={isDashbordOpen}
        />
        {renderContent()}
      </div>
    </div>
  );
};

export default Admin;
