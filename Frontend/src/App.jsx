import React from "react";
import Home from "./home/Home";
import { Navigate, Route, Routes } from "react-router-dom";
import Shop from "./components/Shop";
import Signup from "./components/Signup";
import Contact from "./components/Contact";
import About from "./components/About";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";
import Shopping from "./Shopping/Shopping";
import Buy from "./components/Buy";
import Purchases from "./components/Purchases";
import Login from "./components/Login";


function App() {
  const [authUser, setAuthUser] = useAuth();
  return (
    <>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/shop"
            element={authUser ? <Shopping /> : <Navigate to="/signup" />}
          />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/buy/:bookId" element={<Buy />} />
          <Route path="/purchases" element={<Purchases />} />

        </Routes>
        <Toaster />
      </div>
    </>
  );
}

export default App;
