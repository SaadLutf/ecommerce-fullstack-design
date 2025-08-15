import React, { useState } from 'react';
import { 
  Home, 
  Grid3X3, 
  Heart, 
  Package, 
  Globe, 
  Headphones, 
  Info,
  User,
  Menu,
  X
} from 'lucide-react';

const Sidebar = ({ isSideBarOpen, toggleSidebar }) => {
  const menuItems = [
    { icon: Home, label: 'Home', href: '#' },
    { icon: Grid3X3, label: 'Categories', href: '#' },
    { icon: Heart, label: 'Favorites', href: '#' },
    { icon: Package, label: 'My orders', href: '#' },
  ];

  const bottomItems = [
    { icon: Globe, label: 'English | USD', href: '#' },
    { icon: Headphones, label: 'Contact us', href: '#' },
    { icon: Info, label: 'About', href: '#' },
  ];

  const footerLinks = [
    { label: 'User agreement', href: '#' },
    { label: 'Partnership', href: '#' },
    { label: 'Privacy policy', href: '#' },
  ];

  return (
    <>
     

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-white shadow-lg transition-all duration-300 ease-in-out z-40 ${
          isSideBarOpen ? 'w-70' : 'w-0'
        } overflow-hidden`}
        style={{ width: isSideBarOpen ? '280px' : '0px' }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <User size={20} className="text-gray-600" />
                </div>
                <div className="flex space-x-2 text-sm">
                  <span className="text-gray-700 hover:text-gray-900 cursor-pointer">Sign in</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-gray-700 hover:text-gray-900 cursor-pointer">Register</span>
                </div>
              </div>
              <button
                onClick={toggleSidebar}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={18} className="text-gray-600" />
              </button>
            </div>
          </div>

          {/* Main Menu */}
          <div className="flex-1 py-4">
            <nav className="space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors group"
                >
                  <item.icon size={20} className="text-gray-500 group-hover:text-gray-700" />
                  <span className="font-medium">{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="border-t border-gray-200 mt-6 pt-6">
              <nav className="space-y-1">
                {bottomItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors group"
                  >
                    <item.icon size={20} className="text-gray-500 group-hover:text-gray-700" />
                    <span className="font-medium">{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Footer Links */}
          <div className="border-t border-gray-200 p-4 space-y-2">
            {footerLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="block text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

     
    </>
  );
};

export default Sidebar;