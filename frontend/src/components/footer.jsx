import React from 'react';
import { RiGlobalLine } from "react-icons/ri";
import { IoIosContact } from "react-icons/io";
import { FcDepartment } from "react-icons/fc";
import { FcSelfServiceKiosk } from "react-icons/fc";

const Footer = () => {
  return (
    <footer className="bg-slate-700 text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-2">My Department</h3>
          <p className="text-sm text-gray-300">
            Empowering students with knowledge, innovation, and community. We strive to build a brighter future through education and collaboration.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-red-600 transition">Home</a></li>
            <li><a href="#" className="hover:text-red-600 transition">About</a></li>
            <li><a href="#" className="hover:text-red-600 transition">Courses</a></li>
            <li><a href="#" className="hover:text-red-600 transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Contact Us</h4>
          <p className="text-sm text-gray-300 mb-2">Email: super60@gmail.com</p>
          <p className="text-sm text-gray-300 mb-4">Phone: +91 9931798188</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-300 transition"><RiGlobalLine /></a>
            <a href="#" className="hover:text-gray-300 transition"><IoIosContact /></a>
            <a href="#" className="hover:text-gray-300 transition"><FcDepartment /></a>
            <a href="#" className="hover:text-gray-300 transition"><FcSelfServiceKiosk /></a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-600 pt-4 text-center text-sm text-gray-400">
        © 2025 My Department. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;