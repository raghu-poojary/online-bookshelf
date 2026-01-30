import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./context/AuthProvider.jsx";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe("pk_test_51R8a1t05PSklurQAZJki3gcmtIlEU2yyzeGlbVQ80aaoKdTdVx4OrhKmiyoRAsLuOjjpaiTFGoDp7FwutoToSNXK00XFDpbZCc");

ReactDOM.createRoot(document.getElementById("root")).render(
  
  <Elements stripe={stripePromise}>
  <BrowserRouter>
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <App />
      </div>
    </AuthProvider>
  </BrowserRouter>
</Elements>
);