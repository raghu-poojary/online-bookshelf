import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";

const Buy = () => {
  const { state } = useLocation();
  const { bookId } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(state?.book || null);
  const [loading, setLoading] = useState(!state?.book);
  const [errorMsg, setErrorMsg] = useState("");
  const [isPurchased, setIsPurchased] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [cardError, setCardError] = useState("");
  const [cardComplete, setCardComplete] = useState(false);
  const [buying, setBuying] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const stripe = useStripe();
  const elements = useElements();

  useEffect(() => {
    if (!state?.book) {
      const fetchBook = async () => {
        try {
          const response = await axios.get(
            `http://localhost:4001/book/${bookId}`
          );
          setBook(response.data);
        } catch (error) {
          setErrorMsg("Book not found or invalid ID.");
        } finally {
          setLoading(false);
        }
      };
      fetchBook();
    }
  }, [bookId, state]);

  useEffect(() => {
    const checkPurchaseStatus = async () => {
      const storedUser = localStorage.getItem("Users");
      if (!storedUser) return;
      const { token } = JSON.parse(storedUser);

      try {
        const res = await axios.get("http://localhost:4001/user/purchases", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        const purchases = res.data.purchases || [];
        const alreadyPurchased = purchases.some((p) => p.book._id === bookId);
        setIsPurchased(alreadyPurchased);
      } catch (err) {
        console.error("Error checking purchase status:", err);
      }
    };
    checkPurchaseStatus();
  }, [bookId]);

  useEffect(() => {
    const fetchPaymentIntent = async () => {
      const storedUser = localStorage.getItem("Users");
      if (!storedUser) {
        toast.error("Please login first");
        navigate("/");
        return;
      }

      const { token } = JSON.parse(storedUser);
      try {
        const response = await axios.post(
          `http://localhost:4001/book/buy/${bookId}`,
          { quantity },
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );
        setClientSecret(response.data.clientSecret);
      } catch (error) {
        const msg = error.response?.data?.message || "Purchase setup failed.";
        toast.error(msg);
      }
    };

    if (book && book.price > 0 && quantity > 0) {
      fetchPaymentIntent();
    }
  }, [book, bookId, navigate, quantity]);

  const handleCardChange = (event) => {
    setCardError(event.error?.message || "");
    setCardComplete(event.complete);
  };

  const handleBuyNow = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) {
      toast.error("Stripe has not loaded.");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("Users") || "{}");
    const user = storedUser?.user;
    const card = elements.getElement(CardElement);

    if (!card) {
      toast.error("Card element not found.");
      return;
    }

    setBuying(true);
    try {
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: user?.fullname,
            email: user?.email,
          },
        },
      });

      if (result.error) {
        setCardError(result.error.message);
        toast.error(result.error.message);
        return;
      }

      if (result.paymentIntent && result.paymentIntent.status === "succeeded") {
        toast.success("Payment successful!");
        setCardError("");

        const paymentInfo = {
          email: user?.email,
          userId: user?._id,
          bookId: bookId,
          paymentId: result.paymentIntent.id,
          amount: result.paymentIntent.amount,
          status: result.paymentIntent.status,
          quantity: quantity,
        };

        const storedUser = localStorage.getItem("Users");
        if (!storedUser) return;
        const { token } = JSON.parse(storedUser);

        await axios
          .post("http://localhost:4001/order", paymentInfo, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          })
          .catch((error) => {
            toast.error("Error in making payment");
          });

        setIsPurchased(true);
        navigate("/purchases");
      }
    } catch (err) {
      console.error("Payment error:", err);
      toast.error("Payment failed. Please try again.");
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading book...
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        {errorMsg}
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center px-6 bg-gray-100 ">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl w-full flex flex-col md:flex-row gap-10">
          <img
            src={typeof book.image === "string" ? book.image : book.image?.url}
            alt={book.title}
            className="w-64 h-80 rounded-lg shadow"
          />

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {book.title}
            </h1>
            <p className="text-gray-700 mb-1">
              Author: {book.author}
            </p>
            <p className="text-gray-700  mb-1">
              Category: {book.category}
            </p>
            <p className="text-pink-600 font-semibold text-xl mb-2">
              {book.price === 0 ? "Free" : `₹${book.price}`} per book
            </p>

            {/* Quantity Selector */}
            {book.price > 0 && (
              <div className="mb-4">
                <label className="block text-gray-700 text-sm mb-2 font-semibold">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    disabled={quantity <= 1}
                    className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all disabled:hover:from-pink-400 disabled:hover:to-purple-400"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 1;
                      setQuantity(Math.max(1, val));
                    }}
                    className="w-20 text-center border-none rounded-lg shadow-md py-2 px-3 text-lg font-semibold bg-white focus:outline-none focus:ring-4 focus:ring-pink-500 transition-all text-gray-900"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all"
                  >
                    +
                  </button>
                  <span className="text-gray-700 ml-2">
                    Total: <span className="text-pink-600 font-bold text-xl">₹{book.price * quantity}</span>
                  </span>
                </div>
              </div>
            )}

            <div className="mb-4">
              <label className="block text-gray-700 text-sm mb-2">
                Card Details
              </label>
              <div className="p-3 bg-white border border-gray-300 rounded-md">
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#32325d",
                        "::placeholder": {
                          color: "#a0aec0",
                        },
                      },
                      invalid: {
                        color: "#e53e3e",
                      },
                    },
                  }}
                  onChange={handleCardChange}
                  disabled={book.price === 0}
                />
              </div>
              {cardError && (
                <p className="text-red-500 mt-2 text-sm">{cardError}</p>
              )}
            </div>

            {isPurchased && (
              <p className="text-green-600 font-semibold mb-3">
                ✅ You have previously purchased this book. You can purchase more copies below.
              </p>
            )}
            {book.price > 0 ? (
              <button
                onClick={handleBuyNow}
                disabled={buying || !cardComplete || !stripe || !clientSecret}
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {buying ? "Processing..." : "Buy Now"}
              </button>
            ) : (
              <p className="text-green-600 font-semibold">This book is free.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Buy;
