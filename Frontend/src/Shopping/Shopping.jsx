import React from "react";
import Navbar from "../components/Navbar";
import Course from "../components/Shop";
import Footer from "../components/Footer";
function Shopping() {
  return (
    <>
      <Navbar />
      <div className=" min-h-screen">
        <Course />
      </div>
      <Footer />
    </>
  );
}

export default Shopping;
