import React, { useRef, useState } from "react";
import beforeImg from "../assets/images/teeth1.jpg";
import afterImg from "../assets/images/teeth2.jpg";

const Smile = () => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);

  const updatePosition = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = (x / rect.width) * 100;
    if (percent >= 0 && percent <= 100) setPosition(percent);
  };

  const handleMouseMove = (e) => updatePosition(e.clientX);
  const handleTouchMove = (e) => updatePosition(e.touches[0].clientX);

  return (
    <section className="w-full py-16 md:py-20 px-4">
      <div className="
        max-w-7xl mx-auto
        grid grid-cols-1 lg:grid-cols-2
        gap-10 md:gap-14 items-center
      ">
        
        {/* LEFT — IMAGE COMPARISON */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="
            relative w-full
            h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]
            rounded-3xl overflow-hidden shadow-xl
            cursor-ew-resize select-none
          "
        >
          {/* BEFORE IMAGE */}
          <img
            src={beforeImg}
            alt="Before"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* AFTER IMAGE */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={afterImg}
              alt="After"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* DIVIDER LINE */}
          <div
            className="absolute top-0 h-full w-[2px] md:w-[3px] bg-white shadow-lg"
            style={{ left: `${position}%` }}
          />

          {/* HANDLE */}
          <div
            className="
              absolute top-1/2 -translate-y-1/2
              w-6 h-6 md:w-7 md:h-7
              bg-white rounded-full shadow-lg
            "
            style={{ left: `calc(${position}% - 12px)` }}
          />
        </div>

        {/* RIGHT — CONTENT */}
        <div className="space-y-5 md:space-y-6">
          <p className="text-[#189398] font-semibold tracking-wide uppercase">
            See The Transformation
          </p>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 leading-snug">
            Stunning Results Showcase the Life-Changing Impact
          </h1>

          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            Our clinic was created to make your smile beautiful, healthy, and bright.
            We offer a wide range of dental treatments and restorations to enhance
            your overall oral health.
          </p>

          <ul className="space-y-3 text-blue-900 font-medium text-sm md:text-base">
            {[
              "Innovative solutions for straight teeth",
              "Clinic offers a comprehensive approach",
              "Helping you achieve optimal oral health",
              "Full mouth X-ray facility available",
              "Dental cleaning treatments",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#189398] font-bold mt-[2px]">✔</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Smile;
