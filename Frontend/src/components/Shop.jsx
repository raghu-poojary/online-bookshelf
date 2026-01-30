import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Cards from "./Cards";
import axios from "axios";

function Shop() {
  const [book, setBook] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [loading, setLoading] =useState(true);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");
        setBook(res.data.books || res.data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };
    getBook();
  }, []);

  const categories = ["All", ...new Set(book.map((item) => item.category))];
  const priceRanges = ["All", "Under ₹1000", "₹1001 - ₹1100", "₹1101 - ₹1200", "Above ₹1200"];

  const filteredBooks = book.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice =
      selectedPrice === "All" ||
      (selectedPrice === "Under ₹1000" && item.price < 1000) ||
      (selectedPrice === "₹1001 - ₹1100" && item.price >= 1000 && item.price <= 1100) ||
      (selectedPrice === "₹1101 - ₹1200" && item.price > 1100 && item.price <= 1200) ||
      (selectedPrice === "Above ₹1200" && item.price > 1200);
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <motion.div
      className="max-w-screen-2xl container mx-auto md:px-20 px-4 pt-32 pb-20 bg-gradient-to-r from-blue-300 via-pink-200 to-purple-400"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Header Section */}
      <motion.div
        className="items-center justify-center text-center"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-wide">
          Welcome to Our <span className="text-pink-500">Book Collection!</span> 📚
        </h1>
        <p className="mt-6 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed text-lg">
          Explore a wide range of books, from fiction to self-improvement. Find your next favorite read today!
        </p>
      </motion.div>

      {/* Search and Filter Section */}
      <motion.div 
        className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 p-4 bg-gradient-to-r from-blue-300 to-pink-400 rounded-xl shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <input
          type="text"
          placeholder="Search books..."
          className="px-4 py-2 border-none rounded-lg shadow-md w-full md:w-1/3 text-lg font-medium focus:outline-none focus:ring-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-pink-500 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="flex flex-col items-start w-full md:w-1/4">
          <span className="text-black dark:text-white mb-2 text-lg">Filter by Category</span>
          <select
            className="px-4 py-2 border-none rounded-lg shadow-md text-lg font-medium focus:outline-none focus:ring-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-pink-500 transition-all"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col items-start w-full md:w-1/4">
          <span className="text-black dark:text-white mb-2 text-lg">Filter by Price</span>
          <select
            className="px-4 py-2 border-none rounded-lg shadow-md text-lg font-medium focus:outline-none focus:ring-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-pink-500 transition-all"
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(e.target.value)}
          >
            {priceRanges.map((price) => (
              <option key={price} value={price}>
                {price}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* Course Grid */}
      <motion.div
        className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        {filteredBooks.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)" }}
            transition={{ duration: 0.2 }}
            className="flex flex-col min-h-[380px] bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-hidden backdrop-blur-lg bg-opacity-80"
          >
            <Cards item={item} />
          </motion.div>
        ))}
      </motion.div>

       {/* Call to Action */}
       <motion.div
        className="mt-16 text-center bg-gradient-to-r from-purple-500 to-blue-500 p-10 rounded-lg shadow-xl text-white"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold">Want More Books?</h2>
        <p className="mt-3 text-lg">Subscribe to our newsletter to stay updated with new arrivals!</p>
        <p className="mt-3 text-lg">Or contact us to request your favourite book</p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="mt-4 px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition-all"
        >
        <a href="/contact" >Contact Us</a> 
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default Shop;
