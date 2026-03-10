import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import treatmentBanner from "../assets/images/gallerybanner.jpg";
import introImg from "../assets/images/treimg3.png";
import fullImg from "../assets/images/treatment.jpg";

import treicon1 from "../assets/images/treicon1.png";
import treicon2 from "../assets/images/treicon2.png";
import treicon3 from "../assets/images/treicon3.png";

import treimg1 from "../assets/images/treimg1.png";
import treimg2 from "../assets/images/treimg2.png";
import treimg3 from "../assets/images/treimg3.png";
import treimg4 from "../assets/images/treimg4.png";

const TreatmentDetailPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 120,
    });
  }, []);

  const cards = [
    { icon: treicon1, title: "Pediatric Dentistry", desc: "Gentle and specialized dental care designed exclusively for children.", img: treimg1, link: "/TreatmentDetail" },
    { icon: treicon2, title: "Cosmetic Dentistry", desc: "Advanced dental treatments focused on enhancing your smile.", img: treimg2, link: "/TreatmentDetail" },
    { icon: treicon3, title: "Root Canal Therapy", desc: "Relieve pain and save your natural tooth with expert care.", img: treimg3, link: "/TreatmentDetail" },
    { icon: treicon1, title: "Dental Implants", desc: "Restore missing teeth with long-lasting implant solutions.", img: treimg4, link: "/TreatmentDetail" },
    { icon: treicon2, title: "Teeth Whitening", desc: "Brighten and whiten your smile with safe, effective treatments.", img: treimg1, link: "/TreatmentDetail" },
    { icon: treicon3, title: "Orthodontics", desc: "Straighten teeth with braces or invisible aligners.", img: treimg2, link: "/TreatmentDetail" },
    { icon: treicon1, title: "Gum Care", desc: "Complete periodontal solutions to maintain gum health.", img: treimg3, link: "/TreatmentDetail" },
  ];

  return (
    <>
      {/* ================= BANNER ================= */}
      <section
        className="relative w-full h-[50vh] md:h-[65vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${treatmentBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#189398]/80 via-[#189398]/60 to-black/30"></div>

        <div className="relative z-10  text-center px-4" data-aos="zoom-in">
          <h1 className="text-3xl md:text-5xl font-bold text-white">
          Advanced Dental Treatments
          </h1>
        
        </div>
      </section>

      {/* ================= MAIN CARD ================= */}
      <section className="py-20 px-4 bg-[#f9fefe]">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-12" data-aos="fade-up">
          
          {/* Intro */}
          <div className="flex flex-col md:flex-row gap-8 items-center mb-14">
            <img src={introImg} className="w-36 h-36 rounded-xl object-cover" />
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold">Oral Surgery Care</h2>
              <p className="mt-3 text-gray-900">
                Safe, precise, and comfortable solutions for complex dental needs.
              </p>
            </div>
          </div>

          {/* Image */}
          <img src={fullImg} className="w-full h-[260px] md:h-[420px] object-cover rounded-2xl mb-14" />

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div data-aos="fade-right">
              <p className="text-gray-600 mb-4">
               At Smile Stories, our Oral Surgery department is equipped with advanced technology and experienced specialists to provide safe, pain-managed, and efficient surgical treatments. Whether it’s removing a problematic tooth or performing corrective surgical procedures, we ensure a stress-free and comfortable experience for every patient.
              </p>
              <p>⭐ Advanced Technology We Use</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Digital X-Ray & 3D Scanning</li>
                <li>Accurate assessment for safe planning</li>
                <li>Modern anesthetics</li>
                <li>Micro-Surgical Instruments</li>
                <li>Minimal bleeding & faster healing</li>
                <li>Painless Techniques</li>
              </ul>
            </div>

            <div data-aos="fade-left">
              <p>⭐ What We Treat</p>
              <ul className="text-gray-600 space-y-2">
                <li>1. Wisdom Tooth Removal</li>
                <p>Safe extraction of impacted or painful wisdom teeth to relieve discomfort and prevent infections</p>
                <li>2. Tooth Extractions</li>
                <p>Gentle removal of decayed or damaged teeth when restoration is not possible.</p>
                <li>3. Minor Oral Surgeries</li>
                <p>Procedures such as cyst removal, gum corrections, and soft-tissue surgeries performed with precision.</p>
                <li>4. Frenectomy</li>
                <p>Correction of tongue-tie or lip-tie for improved speech, feeding, and oral function.</p>
                <li>5. Surgical Endodontics</li>
                <p>Treatment for persistent infections by removing the root tip and sealing the tooth.</p>
                <li>6. Biopsies</li>
                <p>Oral tissue examination to detect abnormalities and ensure early diagnosis.</p>
              </ul>
            </div>
          </div>
        </div>

        {/* ================= CARDS SECTION ================= */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-8 px-6 mt-20">
          {cards.map((card, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="relative p-6 rounded-2xl shadow-lg bg-white min-h-[360px] flex flex-col"
            >
              <img src={card.icon} className="w-16 h-16 mb-4" />
              <h5 className="text-xl font-bold mb-2">{card.title}</h5>
              <p className="text-gray-600 mb-4">{card.desc}</p>

              <button
                onClick={() => navigate(card.link)}
                className="px-3 py-1.5 bg-gray-200 text-sm rounded-full w-fit mt-auto"
              >
                Read More
              </button>

              <img src={card.img} className="absolute bottom-0 right-0 w-36 opacity-90" />
            </div>
          ))}
        </div>

        {/* ================= BUTTON ================= */}
        <div className="flex justify-center mt-20">
          <button
            onClick={() => navigate("/booking")}
            className="px-10 py-4 bg-[#F7A600] text-white rounded-full text-lg font-semibold hover:scale-105 transition"
          >
            Book Appointment
          </button>
        </div>
      </section>
    </>
  );
};

export default TreatmentDetailPage;
