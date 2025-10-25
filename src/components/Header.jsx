import React, { useState } from "react";
import { FaRegPaperPlane, FaBars, FaClock } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="h-10 flex items-center justify-center text-2xl sm:text-3xl text-red-500 font-bold cursor-pointer">
            <FaRegPaperPlane className="mr-1" /> LEJHRO
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600 cursor-pointer">
          <a href="#">Courses</a>
          <a href="#">Bootcamps</a>
          <a href="#">Blog</a>
        </nav>
        </div>

        
       

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm px-3 py-2 border rounded cursor-pointer">
            Refer & Earn
          </button>
          <button className="text-sm px-3 py-2 bg-indigo-600 text-white rounded cursor-pointer">
            Free Masterclass
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <IoIosCloseCircleOutline size={24}/> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-4 py-4 space-y-4">
          <a href="#" className="block text-gray-700 font-medium">Courses</a>
          <a href="#" className="block text-gray-700 font-medium">Bootcamps</a>
          <a href="#" className="block text-gray-700 font-medium">Blog</a>
          <button className="w-full text-sm px-3 py-2 border rounded mb-2">Refer & Earn</button>
          <button className="w-full text-sm px-3 py-2 bg-indigo-600 text-white rounded">Free Masterclass</button>
        </div>
      )}
    </header>
  );
};

export default Header;

