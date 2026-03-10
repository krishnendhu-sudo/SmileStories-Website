import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import treatbanner from "../assets/images/treatbanner.jpg";
import treicon1 from "../assets/images/treicon1.png";
import treicon2 from "../assets/images/treicon2.png";
import treicon3 from "../assets/images/treicon3.png";
import treimg1 from "../assets/images/treimg1.png";
import treimg2 from "../assets/images/treimg2.png";
import treimg3 from "../assets/images/treimg3.png";
import treimg4 from "../assets/images/treimg4.png";

const Treatments = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  const cards = [
    { icon: treicon1, title: "Pediatric Dentistry", desc: "Gentle and specialized dental care designed exclusively for children.", img: treimg1, link: "/TreatmentDetail" },
    { icon: treicon2, title: "Cosmetic Dentistry", desc: "Advanced dental treatments focused on enhancing your smile.", img: treimg2, link: "/TreatmentDetail" },
    { icon: treicon3, title: "Root Canal Therapy", desc: "Relieve pain and save your natural tooth with expert care.", img: treimg3, link: "/TreatmentDetail" },
    { icon: treicon1, title: "Dental Implants", desc: "Restore missing teeth with long-lasting implant solutions.", img: treimg4, link: "/TreatmentDetail" },
    { icon: treicon2, title: "Teeth Whitening", desc: "Brighten and whiten your smile with safe, effective treatments.", img: treimg1, link: "/TreatmentDetail" },
    { icon: treicon3, title: "Orthodontics", desc: "Straighten teeth with braces or invisible aligners.", img: treimg2, link: "/TreatmentDetail" },
    { icon: treicon1, title: "Gum Care", desc: "Complete periodontal solutions to maintain gum health.", img: treimg3, link: "/TreatmentDetail"},
    { icon: treicon2, title: "Dental Crowns", desc: "Strengthen damaged teeth with durable crowns and bridges.", img: treimg4, link: "/TreatmentDetail"},
  ];

  return (
    <div className="w-full overflow-hidden">

      {/* ================= BANNER ================= */}
      <div
        className="relative w-full h-[55vh] md:h-[60vh] flex items-center justify-center text-white"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(24,147,152,0.95), rgba(190,252,254,0.6)), url(${treatbanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1
          className="text-3xl md:text-5xl font-bold drop-shadow-lg px-6"
          data-aos="zoom-in"
        >
         Advanced Dental Treatments
        </h1>
      </div>

      {/* ================= TITLE ================= */}
      <h2
        className="text-center mt-16 mb-14 text-2xl md:text-4xl font-semibold text-gray-800 px-6"
        data-aos="fade-up"
      >
        Personalized solutions designed to enhance every smile.
      </h2>

      {/* ================= CARDS ================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-10 mb-24">
        {cards.map((card, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="group relative p-7 rounded-2xl bg-white shadow-md hover:shadow-xl min-h-[360px] flex flex-col transition-all duration-300 hover:-translate-y-2"
          >
            <img src={card.icon} alt="icon" className="w-16 h-16 mb-4" />

            <h5 className="text-xl font-bold mb-2 text-gray-800">
              {card.title}
            </h5>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {card.desc}
            </p>

            <button
              onClick={() => navigate(card.link)}
              className="px-4 py-2 bg-gray-200 text-sm font-medium rounded-full w-fit hover:bg-[#189398] hover:text-white transition"
            >
              Read More
            </button>

            <img
              src={card.img}
              alt="illustration"
              className="absolute bottom-0 right-0 w-36 opacity-90 group-hover:scale-110 transition-transform duration-300 pointer-events-none"
            />
          </div>
        ))}
      </div>

      {/* ================= BOOK APPOINTMENT ================= */}
      <div className="w-full flex justify-center mb-24" data-aos="zoom-in">
        <button
          onClick={() => navigate("/booking")}
          className="px-12 py-4 bg-[#189398] text-white font-semibold text-lg rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          Book Appointment
        </button>
      </div>

    </div>
  );
};

export default Treatments;
