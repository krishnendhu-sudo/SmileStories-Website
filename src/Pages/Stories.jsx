import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import smileBanner from "../assets/images/smilebanner.png";
import smilecard from "../assets/images/smilecard.jpg";

const SmileCorrection = () => {

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div className="w-full overflow-hidden">

      {/* ==================== BANNER ==================== */}
      <div
        className="relative w-full h-[55vh] md:h-[65vh] flex items-center justify-center text-white"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(24,147,152,0.9), rgba(190,252,254,0.6)),
            url(${smileBanner})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1
          className="text-3xl md:text-5xl font-bold drop-shadow-lg text-center px-6"
          data-aos="zoom-in"
        >
         Real Stories. Real Smiles.
        </h1>
      </div>

      {/* ==================== SECTION HEADING ==================== */}
      <h2
        className="text-center text-2xl md:text-4xl font-bold mt-16 mb-14 text-gray-800 px-6"
        data-aos="fade-up"
      >
        Transform Your Smile with Expert Solutions
      </h2>

      {/* ==================== CARDS SECTION ==================== */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-10 px-6 mb-24">

        {/* CARD 1 */}
        <div
          className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          data-aos="fade-up"
        >
          <img
            src={smilecard}
            alt="Smile Correction"
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Invisible Aligners
          </h3>
          <p className="text-gray-600">
            Clear, comfortable aligners designed to straighten teeth discreetly.
          </p>
        </div>

        {/* CARD 2 */}
        <div
          className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <img
            src={smilecard}
            alt="Smile Correction"
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Smile Makeover
          </h3>
          <p className="text-gray-600">
            Complete transformation using veneers, whitening, and reshaping.
          </p>
        </div>

        {/* CARD 3 */}
        <div
          className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <img
            src={smilecard}
            alt="Smile Correction"
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Dental Braces
          </h3>
          <p className="text-gray-600">
            Traditional metal or ceramic braces with advanced comfort technology.
          </p>
        </div>

        {/* CARD 4 */}
        <div
          className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <img
            src={smilecard}
            alt="Smile Correction"
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Jaw Alignment Correction
          </h3>
          <p className="text-gray-600">
            Correct bite issues with professional orthodontic treatments.
          </p>
        </div>

      </div>
    </div>
  );
};

export default SmileCorrection;
