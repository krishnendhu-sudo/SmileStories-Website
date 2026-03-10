import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import gallerybanner from "../assets/images/gallerybanner.jpg";

import g1 from "../assets/images/img1.webp";
import g2 from "../assets/images/img2.webp";
import g3 from "../assets/images/img3.webp";
import g4 from "../assets/images/img4.webp";
// import g5 from "../assets/images/g5.jpg";
// import g6 from "../assets/images/g6.jpg";
// import g7 from "../assets/images/g7.jpg";
// import g8 from "../assets/images/g8.jpg";

const Gallery = () => {

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  const images = [
    { img: g1, title: "Modern Dental Clinic" },
    { img: g2, title: "Advanced Equipment" },
    { img: g3, title: "Patient Consultation" },
    { img: g4, title: "Dental Treatment Room" },
    // { img: g5, title: "Professional Care" },
    // { img: g6, title: "Dental Technology" },
    // { img: g7, title: "Happy Smile" },
    // { img: g8, title: "Friendly Environment" },
  ];

  return (
    <div className="w-full overflow-hidden">

      {/* ========= BANNER ========= */}

      <div
        className="relative w-full h-[55vh] md:h-[60vh] flex items-center justify-center text-white"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(24,147,152,0.95), rgba(190,252,254,0.6)), url(${gallerybanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1
          className="text-3xl md:text-5xl font-bold drop-shadow-lg"
          data-aos="zoom-in"
        >
          Our Dental Gallery
        </h1>
      </div>

      {/* ========= TITLE ========= */}

      <h2
        className="text-center mt-16 mb-14 text-2xl md:text-4xl font-semibold text-gray-800 px-6"
        data-aos="fade-up"
      >
        A glimpse of our clinic, technology, and happy smiles.
      </h2>


      {/* ========= GALLERY GRID ========= */}

      <div className="max-w-7xl mx-auto px-8 mb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {images.map((item, index) => (

          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
            className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
          >

            <img
              src={item.img}
              alt="gallery"
              className="w-full h-[260px] object-cover group-hover:scale-110 transition duration-500"
            />

            {/* Overlay */}

            <div className="absolute inset-0 bg-[#189398]/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">

              <p className="text-white text-lg font-semibold text-center px-4">
                {item.title}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Gallery;