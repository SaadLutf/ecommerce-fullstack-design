import React from 'react';
import { Package, Plus, Trash2, Grid, Users, ChevronRight, Settings } from 'lucide-react';

const AdminDashboard = ({ isDashbordOpen, toggleDashboard, onSelectTab }) => {
  const menu = [
    { 
      id: 'add', 
      label: 'Add Product', 
      icon: Plus, 
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      description: 'Create new products'
    },
    
   
    { 
      id: 'products', 
      label: 'Show All Products', 
      icon: Grid, 
      color: 'text-blue-600 bg-blue-50 border-blue-200',
      description: 'View product catalog'
    },
   
  ];

  return (
    <div
      className={`
        bg-white shadow-2xl z-20 w-72 border-r border-gray-100
        fixed md:static top-0 left-0
        h-full md:h-auto
        transform transition-all duration-300 ease-in-out
        ${isDashbordOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
      `}
    >
      {/* Header */}
      <div className="relative">
        <div className="bg-[#3D8BFD] p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Admin Dashboard</h2>
              <p className="text-slate-300 text-sm">Manage your store</p>
            </div>
          </div>
        </div>
        
        {/* Decorative element */}
        <div className="absolute -bottom-2 left-0 right-0 h-4 bg-gradient-to-b from-slate-900/10 to-transparent"></div>
      </div>

      {/* Navigation Menu */}
      <div className="p-6">
        <nav className="space-y-3">
          {menu.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  toggleDashboard(); // auto close on mobile after click
                }}
                className="group w-full text-left p-4 rounded-xl transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 border border-transparent hover:border-gray-200 bg-white hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg border transition-colors duration-200 ${item.color} group-hover:scale-110`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </button>
            );
          })}
        </nav>

       

        {/* Footer */}
        
      </div>
    </div>
  );
};

export default AdminDashboard;