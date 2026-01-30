import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };
    await axios
      .post("http://localhost:4001/user/login", userInfo)
      .then((res) => {
        if (res.data) {
          toast.success("Logged in Successfully");
          document.getElementById("my_modal_3").close();
          setTimeout(() => {
            localStorage.setItem("Users", JSON.stringify(res.data));
            window.location.reload();
          }, 1000);
        }
      })
      .catch((err) => {
        if (err.response) {
          toast.error("Error: " + err.response.data.message);
        }
      });
  };

  return (
    <div>
      <dialog id="my_modal_3" className="modal">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="modal-box rounded-lg shadow-lg bg-white dark:bg-gray-900 relative"
        >
          {/* Close Button */}
          <button
            onClick={() => document.getElementById("my_modal_3").close()}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white transition-all"
          >
            ✕
          </button>

          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            <h3 className="font-bold text-xl text-center text-gray-800 dark:text-white">
              Welcome Back
            </h3>
            <p className="text-gray-500 text-center mt-2">Login to continue</p>

            {/* Email */}
            <div className="mt-6">
              <label className="block text-gray-700 dark:text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-800 dark:text-white"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && (
                <span className="block text-sm text-red-500 mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="mt-4">
              <label className="block text-gray-700 dark:text-gray-300 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-800 dark:text-white"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 8 characters",
                  },
                })}
              />
              {errors.password && (
                <span className="block text-sm text-red-500 mt-1">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Button */}
            <div className="flex flex-col items-center mt-6 space-y-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-purple-600 text-white w-full py-2 rounded-lg shadow-md hover:bg-purple-700 transition-all"
              >
                Login
              </motion.button>

              <p className="text-gray-500">
                Not registered?{" "}
                <Link to="/signup" className="text-purple-500 hover:underline">
                  Signup
                </Link>
              </p>
            </div>
          </form>
        </motion.div>
      </dialog>
    </div>
  );
}

export default Login;
