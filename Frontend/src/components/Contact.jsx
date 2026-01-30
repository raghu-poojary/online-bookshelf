import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Contact() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-300 via-pink-200 to-purple-400">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-96 relative"
      >
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute right-3 top-3 bg-red-500 text-white px-2 py-1 rounded-md text-sm hover:bg-red-700 transition"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
          Contact Us
        </h2>
        <p className="text-gray-500 text-center mt-2">
          We'd love to hear from you!
        </p>

        {/* Contact Form */}
        <form className="mt-4 space-y-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300">Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-700 dark:text-white"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-700 dark:text-white"
              placeholder="Your Email"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300">Message</label>
            <textarea
              rows="3"
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-700 dark:text-white"
              placeholder="Your Message"
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-purple-600 text-white py-2 rounded-lg shadow-md hover:bg-purple-700 transition-all"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default Contact;
