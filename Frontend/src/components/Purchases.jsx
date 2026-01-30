import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaShoppingBag, FaSearch, FaFilter } from 'react-icons/fa';
import Navbar from './Navbar';
import Cards from './Cards';

const Purchases = () => {
  const [purchase, setPurchase] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('latest');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPurchases = async () => {
      setIsLoading(true);
      const storedUser = localStorage.getItem('Users');
      if (!storedUser) {
        setErrorMessage('Please log in to view your purchases.');
        setIsLoading(false);
        return;
      }

      try {
        const user = JSON.parse(storedUser);
        const token = user?.token;
        if (!token) {
          setErrorMessage('Session expired. Please log in again.');
          setIsLoading(false);
          return;
        }

        const response = await axios.get(
          'http://localhost:4001/user/purchases',
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true
          }
        );

        const mergedPurchases = response.data.purchases || [];

        if (mergedPurchases.length === 0) {
          setErrorMessage('No purchases found.');
        }

        setPurchase(mergedPurchases);
      } catch (error) {
        console.error('Fetch Purchases Error: ', error);
        if (error.response?.status === 401) {
          localStorage.removeItem('Users');
          toast.error('Session expired. Please log in again.');
          navigate('/login');
        } else {
          setErrorMessage('Failed to fetch purchases. Please try again later.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchPurchases();
  }, [navigate]);

  const filteredPurchases = purchase
    .filter(({ book }) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOption === 'latest') return new Date(b.purchaseDate) - new Date(a.purchaseDate);
      if (sortOption === 'oldest') return new Date(a.purchaseDate) - new Date(b.purchaseDate);
      if (sortOption === 'price_high') return b.book.price - a.book.price;
      if (sortOption === 'price_low') return a.book.price - b.book.price;
      return 0;
    });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
        <p className="mt-4 text-gray-700 text-lg">Loading your purchases...</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-gradient-to-r from-blue-300 via-pink-200 to-purple-400 dark:from-gray-900 dark:to-gray-800 min-h-screen w-full">
        <Navbar />
        <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-3">
              <FaShoppingBag className="text-blue-600 text-3xl" />
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                My Purchases
              </h2>
            </div>

            {/* Search and Filter Options */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-none rounded-lg shadow-md text-lg font-medium focus:outline-none focus:ring-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-pink-500 transition-all"
                />
              </div>
              <div className="relative w-full sm:w-64">
                <FaFilter className="absolute left-3 top-3 text-gray-400" />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-none rounded-lg shadow-md text-lg font-medium focus:outline-none focus:ring-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-pink-500 transition-all"
                >
                  <option value="latest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="price_low">Price: Low to High</option>
                </select>
              </div>
            </div>
          </div>

          {/* No Purchases Message */}
          {filteredPurchases.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center mt-20">
              <img src="/empty-cart.png" alt="No purchases" className="w-40 mb-4" />
              <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                {errorMessage || "You haven’t purchased any books yet!"}
              </p>
            </div>
          ) : (
            // Purchases Grid
            <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredPurchases.map(({ _id, book, quantity }) => (
                <div
                  key={_id}
                  className="flex flex-col min-h-[380px] bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-hidden"
                >
                  <Cards item={book} hideBuyNow={true} quantity={quantity} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Purchases;
