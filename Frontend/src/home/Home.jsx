import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
import TopSellers from "../components/TopSellers";

function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <TopSellers />
      <Footer />
    </>
  );
}

export default Home;
