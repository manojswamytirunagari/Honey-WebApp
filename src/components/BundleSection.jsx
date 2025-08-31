import React from "react";
import Bundle20 from "../assets/Frame 1484578585.png";
import Bundle24 from "../assets/Frame 1484578586.png";

function BundleSection() {
  return (
    <section className="px-8 md:px-16 py-12 text-center">
      <h2 className="text-3xl font-bold">Bundles</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={Bundle20} alt="UMF 20+" className="mx-auto w-64" />
          <p className="mt-4 font-medium">UMF 20+</p>
        </div>
        <div>
          <img src={Bundle24} alt="UMF 24+" className="mx-auto w-64" />
          <p className="mt-4 font-medium">UMF 24+</p>
        </div>
      </div>
    </section>
  );
}

export default BundleSection;
