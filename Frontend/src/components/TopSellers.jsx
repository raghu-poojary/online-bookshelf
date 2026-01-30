import React, { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

// Custom Previous Arrow
const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-0 md:-left-6 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-600 to-pink-500 p-2 md:p-3 rounded-full shadow-md text-white hover:scale-110 transition-all z-20"
  >
    <ChevronLeft size={20} />
  </button>
);

// Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-0 md:-right-6 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-pink-500 to-purple-600 p-2 md:p-3 rounded-full shadow-md text-white hover:scale-110 transition-all z-20"
  >
    <ChevronRight size={20} />
  </button>
);

function TopSellers() {
  const [books, setBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:4001/book")
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error loading books:", error));
  }, []);

  const categories = ["All", ...new Set(books.map((item) => item.category))];

  const filteredBooks =
    selectedCategory === "All"
      ? books
      : books.filter((book) => book.category === selectedCategory);

  // Slider settings
  const settings = {
    dots: filteredBooks.length <= 6, // Show dots only if 6 or fewer books
    infinite: filteredBooks.length > 1,
    speed: 500,
    slidesToShow: Math.min(filteredBooks.length, 4),
    slidesToScroll: 1,
    autoplay: filteredBooks.length > 1,
    autoplaySpeed: 3000,
    prevArrow: filteredBooks.length > 1 ? <PrevArrow /> : null,
    nextArrow: filteredBooks.length > 1 ? <NextArrow /> : null,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(filteredBooks.length, 4),
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="relative bg-gradient-to-b from-purple-300 via-purple-400 to-pink-300 min-h-[80vh] py-16 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute left-1/4 top-1/4 w-96 h-96 bg-pink-500 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute right-1/4 bottom-1/4 w-80 h-80 bg-purple-500 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="relative max-w-screen-2xl container mx-auto md:px-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <h1 className="text-5xl font-extrabold text-purple-900 drop-shadow-xl">
            Top <span className="text-pink-600">Sellers</span>
          </h1>
          <p className="text-gray-900 mt-4 text-lg max-w-2xl mx-auto font-medium">
            Browse our top-selling books, highly rated by readers like you.
          </p>

          {/* Category Dropdown */}
          <div className="mt-4 flex justify-center">
            <div className="relative w-56">
              <select
                className="block w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white py-2 px-4 pr-10 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown
                  size={20}
                  className="text-gray-600 dark:text-gray-300"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Books List */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mt-2"
        >
          {filteredBooks.length >= 3 ? (
            <Slider {...settings} className="px-4">
              {filteredBooks.map((book) => (
                <motion.div
                  key={book._id}
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.3 }}
                  className="px-2"
                >
                  <div className="mt-1 my-1 p-2">
                    <Cards item={book} />
                  </div>
                </motion.div>
              ))}
            </Slider>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 place-items-center">
              {filteredBooks.map((book) => (
                <motion.div
                  key={book._id}
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-xs"
                >
                  <div className="mt-1 my-1 p-2">
                    <Cards item={book} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default TopSellers;
