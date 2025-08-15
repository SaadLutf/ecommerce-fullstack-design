import React, { useState, useEffect, useRef } from 'react';
import logo from '../assets/logo.svg';
import Flag from 'react-world-flags';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  MessageCircle,
  ChevronDown,
  UserCog,
} from 'lucide-react';
import { jwtDecode } from 'jwt-decode';

const Navbar = ({ fullNav, isSideBarOpen, onMenuClick }) => {
  const [isShipToOpen, setIsShipToOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState({ code: 'DE', name: 'Germany' });
  const [search, setSearch] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const countries = [
    { code: 'DE', name: 'Germany' },
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'FR', name: 'France' },
  ];

  const navigate = useNavigate();
  const profileMenuRef = useRef(null);

  const handleSearch = () => {
    if (search === '' || !search) {
      return;
    }
    navigate(`/search-result/${search}`);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      console.log()
      handleSearch();
    }
  };

  // Decode token and extract role & login status
  const token = localStorage.getItem('authToken');
  let userRole = null;
  let isLoggedIn = false;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      if (decoded.exp && decoded.exp < currentTime) {
        isLoggedIn = false;
      } else {
        isLoggedIn = true;
        userRole = decoded.role;
      }
    } catch (error) {
      console.log('Invalid token:', error);
      isLoggedIn = false;
    }
  }

  // Close profile dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setShowProfileMenu(false);
      }
    };
    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setShowProfileMenu(false);
    navigate('/login'); // change this to your desired post-logout page
  };

  return (
    <div className="w-full">
      <div className="px-4 pb-3">
        <div className="max-w-[1180px] mx-auto bg-white flex py-4 items-center md:justify-between justify-between">
          {/* logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div onClick={onMenuClick} className="md:hidden block">
              <Menu />
            </div>
            <img
              src={logo}
              alt=""
              width={150}
              onClick={() => {
                navigate('/home');
              }}
            />
          </div>

          {/* search section */}
          {fullNav && (
            <div className="text-base max-w-lg md:flex hidden flex-1 border-[#0D6EFD] border-[1.5px] rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder="Search  "
                className="w-full py-2 pl-2 pr-1 border-r-[1.5px] border-[#0D6EFD]"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);

                }}
              />
              <select
                name=""
                id=""
                className="p-1 border-r-[1.5px] border-[#0D6EFD]"
              >
                <option value="">All category</option>
              </select>
              <button
                onClick={() => {
                  handleSearch();
                  window.location.reload()
                }}
                className="text-white px-5 bg-gradient-to-b from-[#127FFF] to-[#0067FF]"
              >
                Search
              </button>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Admin menu (conditional) */}
            {isLoggedIn && userRole === 'seller' && (
              <div
                className="flex flex-col items-center cursor-pointer"
                onClick={() => navigate('/admin')}
              >
                <UserCog width={20} />
                <p className="text-[12px] text-gray-500">Admin</p>
              </div>
            )}

            {/* Profile with toggle */}
            {isLoggedIn && (
              <div
                className="relative flex flex-col items-center cursor-pointer"
                ref={profileMenuRef}
              >
                <div
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex flex-col items-center select-none"
                >
                  <User width={20} />
                  <p className="text-[12px] text-gray-500">Profile</p>
                </div>

                {/* Dropdown menu */}
                {showProfileMenu && (
                  <div className="absolute top-full mt-1 bg-white border border-gray-300 rounded shadow-md w-24 right-0 z-20">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Other icons */}
            <div className="md:flex hidden flex-col items-center cursor-pointer">
              <MessageCircle width={20} />
              <p className="text-[12px] text-gray-500">Message</p>
            </div>
            <div className="md:flex hidden flex-col items-center cursor-pointer">
              <Heart width={20} />
              <p className="text-[12px] text-gray-500">Orders</p>
            </div>
            <div
              className="flex flex-col items-center cursor-pointer"
              onClick={() => navigate('/mycart')}
            >
              <ShoppingCart width={20} />
              <p className="text-[12px] text-gray-500">My cart</p>
            </div>
          </div>
        </div>

        {/* search for mobile */}
        {fullNav && (
          <div className="md:hidden bg-gray-100 flex items-center px-2 rounded-xl border-gray-300">
            <span className="text-gray-500">
              <Search />
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => { handleKeyDown(e) }}
              type="text"
              placeholder="Search"
              className="px-2 py-3 flex-1 bg-transparent"
            />
          </div>
        )}
      </div>

      {/* categories and features */}
      {fullNav && (
        <div className="border-t border-b border-gray-200 px-4 md:block hidden">
          <div className="max-w-[1180px] mx-auto py-3 flex justify-between">
            <div className="flex font-medium space-x-8">
              <div className="text-base text-black flex items-center gap-2">
                <Menu /> <div>Categories</div>
              </div>
              <div className="text-base flex items-center">Hot offers</div>
              <div className="text-base flex items-center">Gift Boxes</div>
              <div className="text-base flex items-center">Projects</div>
              <div className="text-base flex items-center">Menu Items</div>
              <div className="text-base flex items-center">Help</div>
            </div>
            <div className="flex justify-between font-medium text-base space-x-8 items-center">
              <select name="" id="">
                <option value="">USD</option>
              </select>

              {/* Custom Ship To Dropdown with Flag */}
              <div className="relative flex">
                <label
                  htmlFor="ship-to"
                  className="text-sm text-gray-600 mr-2"
                >
                  Ship to
                </label>
                <button
                  onClick={() => setIsShipToOpen(!isShipToOpen)}
                  className="flex items-center gap-2 border border-gray-300 rounded px-2 py-1 hover:bg-gray-50"
                >
                  <Flag
                    code={selectedCountry.code}
                    style={{ width: '20px', height: '15px' }}
                  />

                  <ChevronDown size={16} />
                </button>

                {isShipToOpen && (
                  <div className="absolute top-full right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 min-w-[150px]">
                    {countries.map((country) => (
                      <button
                        key={country.code}
                        onClick={() => {
                          setSelectedCountry(country);
                          setIsShipToOpen(false);
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-50 text-left"
                      >
                        <Flag
                          code={country.code}
                          style={{ width: '20px', height: '15px' }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
