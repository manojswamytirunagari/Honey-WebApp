import React from "react";
import ProductMain from "../assets/Container.png";

function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-8 md:p-16">
      <div className="max-w-lg">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Pure UMF™ Manuka Honey
        </h1>
        <p className="mt-4 text-gray-600">
          Powerful antibacterial properties, straight from New Zealand.
        </p>
        <button className="mt-6 px-6 py-3 bg-black text-white rounded-lg">
          Shop Now
        </button>
      </div>
      <div className="mt-8 md:mt-0">
        <img src={ProductMain} alt="Main Product" className="w-80 md:w-[400px]" />
      </div>
    </section>
  );
}

export default Hero;
