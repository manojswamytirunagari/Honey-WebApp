import React from "react";
import Navbar from "./components/Navbar";
import ProductPage from "./components/ProductPage";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <ProductPage />
      <Footer />
    </div>
  );
}
