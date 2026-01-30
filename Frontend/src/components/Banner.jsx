import React from "react";
import banner from "../../public/Banner.png";
import { motion } from "framer-motion";

function Banner() {
  return (
    <div className="relative bg-gradient-to-r from-purple-500 to-pink-500 text-white max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row items-center my-10 py-10 rounded-lg shadow-lg overflow-hidden">
      {/* Left Section */}
      <motion.div
        className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-20 space-y-6"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Discover Your Next Favorite{" "}
          <span className="text-yellow-300">Book!!!</span>
        </h1>
        <p className="text-sm md:text-lg">
          Explore a world of stories, knowledge, and imagination. Whether you
          love thrilling mysteries, heartwarming romances, or thought-provoking
          non-fiction, we have something for every reader.
        </p>

        {/* Email Input */}
        <label className="flex items-center w-full max-w-md px-4 py-2 border border-gray-300 rounded-full bg-gray-100 focus-within:ring-2 focus-within:ring-purple-500 transition-all duration-300 shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="w-5 h-5 text-gray-500 "
          >
            <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
            <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
          </svg>
          <input
            type="email"
            className="w-full bg-transparent text-gray-900  placeholder-gray-500  px-3 outline-none"
            placeholder="Enter your email"
          />
        </label>

        {/* CTA Button */}
        <motion.button
          className="px-6 py-3 bg-yellow-300 text-black rounded-full shadow-lg hover:bg-yellow-400 transition-transform transform hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Submit
        </motion.button>
      </motion.div>

      {/* Right Section - Image */}
      <motion.div
        className="order-1 w-full md:w-1/2 mt-10 md:mt-0 flex justify-center"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={banner}
          className="md:w-[500px] md:h-[400px] rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
          alt="Book Collection"
        />
      </motion.div>
    </div>
  );
}

export default Banner;
