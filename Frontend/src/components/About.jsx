import React from "react";
import { useNavigate } from "react-router-dom";
import library from "../../public/library.png";
import { motion } from "framer-motion";

const About = () => {
  const navigate = useNavigate(); // Hook for navigation

  return (
    <div className="bg-gradient-to-r from-blue-300 via-pink-200 to-purple-400 min-h-screen flex items-center">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-20 py-16 text-gray-800">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-pink-500">BookShelf</span>
          </h1>
          <p className="text-gray-700 md:w-3/4 mx-auto text-lg leading-relaxed">
            Welcome to <strong>BookShelf</strong> – your one-stop destination for exploring, learning, and discovering amazing books. 
            Whether you’re a book enthusiast, a student, or a casual reader, we have something special for you.
          </p>
        </motion.div>

        {/* Image & Description Section */}
        <div className="mt-12 flex flex-col md:flex-row items-center gap-10">
          {/* Left - Image */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 flex justify-center"
          >
            <img
              src={library}
              alt="Library"
              className="w-[95%] max-w-sm rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </motion.div>

          {/* Right - Content */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 space-y-6 p-6 bg-white bg-opacity-50 backdrop-blur-lg rounded-lg shadow-lg"
          >
            <h2 className="text-2xl font-semibold text-gray-900">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              Our mission is to create a <strong>community-driven</strong> platform where people can access, review, and share books.
              We believe that books have the power to transform lives, and we aim to make learning accessible to all.
            </p>
            <h2 className="text-2xl font-semibold text-gray-900">Why Choose Us?</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>📚 A vast collection of books across different genres</li>
              <li>🔍 Powerful search & filtering options</li>
              <li>💡 User-friendly and interactive interface</li>
              <li>🎓 Great for students, professionals, and avid readers</li>
            </ul>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-semibold text-gray-900">
            Ready to Explore? Start Now!
          </h2>
          <button 
            onClick={() => navigate("/shop")} 
            className="mt-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 transition-all duration-300 hover:shadow-lg"
          >
            Browse Books
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
