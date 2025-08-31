import React from "react";
import Spoon from "../assets/modal-opener.png";

function ProductSection() {
  return (
    <section className="px-8 md:px-16 py-12 grid md:grid-cols-2 gap-12 items-center">
      <img src={Spoon} alt="Wooden Spoon" className="w-64 md:w-80 mx-auto" />
      <div>
        <h2 className="text-2xl font-bold">Taste Profile</h2>
        <p className="mt-4 text-gray-600">
          Bold & Intense, Clean & Intense — discover the unique taste of UMF™ honey.
        </p>
      </div>
    </section>
  );
}

export default ProductSection;
