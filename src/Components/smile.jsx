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

    if (percent >= 0 && percent <= 100) {
      setPosition(percent);
    }
  };

  const handleMouseMove = (e) => {
    updatePosition(e.clientX);
  };

  const handleTouchMove = (e) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <div className="w-full flex flex-col items-center py-16 md:py-20 px-4">
      
      {/* Heading */}
      <h3 className="text-sm md:text-lg font-medium mb-2">
        Before & After
      </h3>
      <h1 className="text-2xl md:text-4xl font-bold mb-8 md:mb-10 text-center">
        Witness the Magic
      </h1>

      {/* Slider */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="
          relative w-full max-w-7xl
          h-[280px] sm:h-[360px] md:h-[520px]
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
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <img
            src={afterImg}
            alt="After"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* DIVIDER LINE */}
        <div
          className="
            absolute top-0 h-full
            w-[2px] md:w-[3px]
            bg-white shadow-lg
          "
          style={{ left: `${position}%` }}
        />

        {/* DRAG HANDLE */}
        <div
          className="
            absolute top-1/2 -translate-y-1/2
            w-6 h-6 md:w-8 md:h-8
            bg-white rounded-full shadow-xl
            border border-gray-300
          "
          style={{ left: `calc(${position}% - 12px)` }}
        />
      </div>
    </div>
  );
};

export default Smile;
