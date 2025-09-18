import React from 'react';
import { FaBars } from "react-icons/fa6";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">Hello</div>

        <div className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-gray-300 transition">Home</a>
          <a href="#" className="hover:text-gray-300 transition">Resources</a>
          <a href="#" className="hover:text-gray-300 transition">Product</a>
          <a href="#" className="hover:text-gray-300 transition">About</a>
        </div>

        <div className="md:hidden">
          <button className="text-white ">
            <FaBars />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;