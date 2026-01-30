import React from "react";
import { FaTwitter, FaYoutube, FaFacebook } from "react-icons/fa";

function Footer() {
  return (
    <div className="bg-gray-900 text-white py-8">
      <footer className="container mx-auto flex flex-col items-center space-y-6 px-6 md:px-12 text-center mt-0">
        
        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-gray-300">
          <a href="#" className="hover:text-pink-400 transition duration-300">About Us</a>
          <a href="#" className="hover:text-pink-400 transition duration-300">Contact</a>
          <a href="#" className="hover:text-pink-400 transition duration-300">Jobs</a>
          <a href="#" className="hover:text-pink-400 transition duration-300">Press Kit</a>
        </nav>

        {/* Social Media Icons */}
        <nav className="flex gap-6">
          <a href="#" className="p-3 rounded-full bg-gray-700 hover:bg-pink-500 transition duration-300">
            <FaTwitter size={24} className="text-white" />
          </a>
          <a href="#" className="p-3 rounded-full bg-gray-700 hover:bg-pink-500 transition duration-300">
            <FaYoutube size={24} className="text-white" />
          </a>
          <a href="#" className="p-3 rounded-full bg-gray-700 hover:bg-pink-500 transition duration-300">
            <FaFacebook size={24} className="text-white" />
          </a>
        </nav>

        {/* Copyright Text */}
        <aside className="text-gray-400 text-sm">
          <p>© 2025 - All rights reserved by BookShelf Ltd</p>
        </aside>
      </footer>
    </div>
  );
}

export default Footer;
