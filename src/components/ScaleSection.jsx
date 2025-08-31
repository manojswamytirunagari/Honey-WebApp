import React from "react";
import UmfScale from "../assets/Frame 1484578585.png";
import MgoScale from "../assets/Frame 1484578586.png";

function ScaleSection() {
  return (
    <section className="px-8 md:px-16 py-12 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-2xl font-bold">UMF™ Scale</h2>
        <img src={UmfScale} alt="UMF Scale" className="mt-4 w-full" />
      </div>
      <div>
        <h2 className="text-2xl font-bold">MGO Scale</h2>
        <img src={MgoScale} alt="MGO Scale" className="mt-4 w-full" />
      </div>
    </section>
  );
}

export default ScaleSection;
