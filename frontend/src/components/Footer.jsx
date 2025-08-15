import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from 'react-icons/fa';
import logo from '../assets/logo.svg'
import AppStoreBtn from '../assets/app-store.png'
import PlayStoreBtn from '../assets/playstore-button.png'
import { ChevronDown } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="">
      <div className="max-w-[1180px] mx-auto px- py-10 grid grid-cols-1 md:grid-cols-6 gap-10 justify-between text-sm text-gray-600">
        {/* Brand Section */}
        <div className="space-y-4">

          <div className="">
            <img src={logo} alt="" width={150} />
          </div>


          <p className="text-gray-500">
            Best information about the company <br /> goes here but now lorem ipsum is
          </p>
          <div className="flex  text-gray-400 text-lg gap-2 w-fit">
            <div className='size-[32px] rounded-full bg-gray-400 flex justify-center items-center text-white'><FaFacebookF /></div>
            <div className='size-[32px] rounded-full bg-gray-400 flex justify-center items-center text-white'> <FaTwitter /></div>
            <div className='size-[32px] rounded-full bg-gray-400 flex justify-center items-center text-white'> <FaLinkedinIn /></div>
            <div className='size-[32px] rounded-full bg-gray-400 flex justify-center items-center text-white'> <FaInstagram /></div>
            <div className='size-[32px] rounded-full bg-gray-400 flex justify-center items-center text-white'><FaYoutube /></div>
          </div>
        </div>

        {/* About */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-700">About</h3>
          <p>About Us</p>
          <p>Find store</p>
          <p>Categories</p>
          <p>Blogs</p>
        </div>

        {/* Partnership */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-700">Partnership</h3>
          <p>About Us</p>
          <p>Find store</p>
          <p>Categories</p>
          <p>Blogs</p>
        </div>

        {/* Information */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-700">Information</h3>
          <p>Help Center</p>
          <p>Money Refund</p>
          <p>Shipping</p>
          <p>Contact us</p>
        </div>

        {/* For Users */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-700">For users</h3>
          <p>Login</p>
          <p>Register</p>
          <p>Settings</p>
          <p>My Orders</p>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-700">Get App</h3>
          <img
            src={AppStoreBtn}
            alt="App Store"
            className="h-10"
          />
          <img
            src={PlayStoreBtn}
            alt="Google Play"
            className="h-10"
          />
        </div>
      </div>

      {/* App Store & Language */}
      <div className="max-w-[1180px] mx-auto  pb-6 flex flex-col md:flex-row md:items-center md:justify-between">



        <span>© 2023 Ecommerce.</span>
        <div className="flex items-center ml-4">
          <img src="https://flagcdn.com/us.svg" alt="US Flag" className="h-4 mr-1" />
          English <span className="ml-1"> <ChevronDown size={16} /></span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
