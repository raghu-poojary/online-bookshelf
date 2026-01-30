import React, { useEffect, useState } from "react";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";

function Navbar() {
  const [authUser, setAuthUser] = useAuth();

  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = (
    <>
      <li>
        <a
          href="/"
          className="text-purple-800 hover:text-black hover:bg-white transition-colors duration-300 sm:text-white sm:hover:text-black"
        >
          Home
        </a>
      </li>
      <li>
        <a
          href="/shop"
          className="text-purple-800 hover:text-black hover:bg-white transition-colors duration-300 sm:text-white sm:hover:text-black"
        >
          Shop
        </a>
      </li>
      <li>
        <a
          href="/purchases"
          className="text-purple-800 hover:text-black hover:bg-white transition-colors duration-300 sm:text-white sm:hover:text-black"
        >
          Purchases
        </a>
      </li>
      <li>
        <a
          href="/contact"
          className="text-purple-800 hover:text-black hover:bg-white transition-colors duration-300 sm:text-white sm:hover:text-black"
        >
          Contact
        </a>
      </li>
      <li>
        <a
          href="/about"
          className="text-purple-800 hover:text-black hover:bg-white transition-colors duration-300 sm:text-white sm:hover:text-black"
        >
          About
        </a>
      </li>
    </>
  );

  return (
    <>
      <div className="bg-gradient-to-r from-purple-600 to-blue-500 max-w-screen-2xl container mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50">
        <div className="navbar text-white">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden hover:bg-purple-700 transition-colors duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow rounded-box w-52 bg-white dark:bg-slate-800 animate-slideDown"
              >
                {navItems}
              </ul>
            </div>
            <a className="text-2xl font-bold cursor-pointer hover:text-purple-300 transition-colors duration-300">
              BookShelf
            </a>
          </div>
          <div className="navbar-end space-x-3">
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">{navItems}</ul>
            </div>
            {authUser ? (
              <Logout />
            ) : (
              <div className="flex items-center gap-2 whitespace-nowrap">
                <a
                  className="bg-black text-white px-3 py-2 rounded-md hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer text-sm"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </a>
                <Link
                  to="/signup"
                  className="bg-black text-white px-3 py-2 rounded-md hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer text-sm"
                >
                  Sign Up
                </Link>
                <Login />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
