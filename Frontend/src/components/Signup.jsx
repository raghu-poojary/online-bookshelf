import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

function Signup() {
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };

    await axios
      .post("http://localhost:4001/user/signup", userInfo)
      .then((res) => {
        if (res.data) {
          toast.success("Signup Successfully");
          localStorage.setItem("Users", JSON.stringify(res.data.user));
          navigate(from, { replace: true });
        }
      })
      .catch((err) => {
        if (err.response) {
          toast.error("Error: " + err.response.data.message);
        }
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-300 via-pink-200 to-purple-400">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 relative"
      >
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white transition-all"
        >
          ✕
        </button>

        <form onSubmit={handleSubmit(onSubmit)}>
          <h3 className="font-bold text-2xl text-center text-gray-800 dark:text-white">
            Create an Account
          </h3>
          <p className="text-gray-500 text-center mt-2">Signup to continue</p>

          {/* Full Name */}
          <div className="mt-6 space-y-2">
            <label className="block text-gray-700 dark:text-gray-300 font-medium">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-800 dark:text-white"
              {...register("fullname", { required: "Full name is required" })}
            />
            {errors.fullname && (
              <span className="text-sm text-red-500">
                {errors.fullname.message}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="mt-4 space-y-2">
            <label className="block text-gray-700 dark:text-gray-300 font-medium">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-800 dark:text-white"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <label className="block text-gray-700 dark:text-gray-300 font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-purple-500 transition-all dark:bg-gray-800 dark:text-white"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
                validate: {
                  hasUpper: (value) =>
                    /[A-Z]/.test(value) || "Must contain an uppercase letter",
                  hasLower: (value) =>
                    /[a-z]/.test(value) || "Must contain a lowercase letter",
                  hasNumber: (value) =>
                    /\d/.test(value) || "Must contain a number",
                  hasSpecial: (value) =>
                    /[!@#$%^&*(),.?":{}|<>]/.test(value) ||
                    "Must contain a special character",
                },
              })}
            />
            {errors.password && (
              <span className="text-sm text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Button */}
          <div className="flex flex-col items-center mt-6 space-y-4">
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 5px 15px rgba(128, 0, 128, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-purple-600 text-white w-full py-3 rounded-lg shadow-lg hover:bg-purple-700 transition-all"
            >
              Signup
            </motion.button>

            <p className="text-gray-500">
              Already have an account?{" "}
              <Link
                to="/"
                className="text-purple-500 hover:underline"
                onClick={() =>
                  setTimeout(
                    () => document.getElementById("my_modal_3")?.showModal(),
                    300
                  )
                }
              >
                Login
              </Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default Signup;
