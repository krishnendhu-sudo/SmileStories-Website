import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import aboutBanner from "../assets/images/aboutbanner.jpg";
import aboutden from "../assets/images/aboutden.jpg";
import aboutlogo from "../assets/images/aboutlogo.png";
import teethabout from "../assets/images/teethabout.png";
// import aboutsmile from "../assets/images/aboutsmile.png"
import AboutSmile from "../Components/AboutSmile.jsx";
const AboutBanner = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  return (
    <div className="w-full">

    
          {/* TOP BANNER SECTION  */}
      <div
        className="relative w-full h-[60vh] md:h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              #189398,
              #71CBCF61 37%,
              #BEFCFE91 57%
            ),
            url(${aboutBanner})
          `,
        }}
      >
        <div className="text-center px-5" data-aos="fade-up">
          <h1 className="text-4xl md:text-6xl font-semibold text-white tracking-wide">
            Crafting Confident Smiles
          </h1>
        </div>
      </div>

    
          {/* ABOUT CONTENT SECTION */}
     
      <div className="w-full py-16 px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

         
          {/* LEFT IMAGE */}
<div className="relative w-full" data-aos="fade-right">
  <img
    src={aboutden}
    alt="dentalimage"
    className="
      w-full 
      h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px]
      object-cover
      rounded-tl-3xl rounded-br-3xl
      rounded-tr-none rounded-bl-none
    "
  />
</div>

          {/* RIGHT CONTENT */}
          <div className="space-y-5" data-aos="fade-left">

            <p className="text-[#189398] font-semibold tracking-wide">
              Shorty Know About Us
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-snug">
              Taking Care of Your Dental Health is Our Top Priority
            </h1>

            <p className="text-gray-600">
             Our clinic was created to make your smile beautiful, healthy and white We offer a wide range of dental treatment
            </p>

            {/* LIST WITH ICON */}
            <div className="flex items-start gap-8">
              <img src={aboutlogo} alt="about logo" className="w-26 h-26" />

              <ul className="space-y-2 text-blue-700">
                <li>✔ Innovative Solution for Straight Teeth</li>
                <li>✔ Clinic offers a comprehensive approach</li>
                <li>✔ Detailed assessments of dental structure</li>
              </ul>
            </div>
            <p>Make your smile beautiful, healthy andwhite We offer a wide ran dental treatment and dental restoration services We have gather a focus on patient comfort mile beautiful healthy andwhiand satisfaction.</p>

          </div>

        </div>
      </div>

    <div className="bg-blue-100 text-blue-800 py-10">
  <ul className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

    <li>
      <h2 className="text-5xl md:text-6xl font-bold">80K</h2>
      <p className="text-sm md:text-base mt-2 font-medium">Happy Clients</p>
    </li>

    <li>
      <h2 className="text-5xl md:text-6xl font-bold">675</h2>
      <p className="text-sm md:text-base mt-2 font-medium">Projects Done</p>
    </li>

    <li>
      <h2 className="text-5xl md:text-6xl font-bold">145</h2>
      <p className="text-sm md:text-base mt-2 font-medium">Team Members</p>
    </li>

    <li>
      <h2 className="text-5xl md:text-6xl font-bold">100%</h2>
      <p className="text-sm md:text-base mt-2 font-medium">Client Satisfaction</p>
    </li>

  </ul>
</div>
<div
  className="w-full mt-20 mb-20 py-16 px-6 md:px-12 text-white relative"
  style={{
    background: "linear-gradient(to right, #189398, #BEFCFE)",
  }}
>
  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

    {/* LEFT CONTENT */}
    <div className="space-y-5">
      <h4 className="text-lg font-semibold tracking-wide">
        Why we are the best from others
      </h4>

      <h1 className="text-3xl md:text-4xl font-bold leading-snug">
        Taking Care of Your Dental Health is Our Top Priority
      </h1>

      <p className="text-white/90">
        Our clinic was created to make your smile beautiful, healthy, and bright.
        We offer a wide range of dental treatments and restorations designed to
        improve both the look and health of your teeth.
      </p>
    </div>

    {/* RIGHT IMAGE */}
    <div className="relative flex justify-center md:justify-end">
      <img
        src={teethabout}
        alt="teeth"
        className="
          w-full max-w-lg
          object-cover

          /* MOBILE & TABLET — SAFE */
          mt-8 mb-0

          /* DESKTOP — KEEP ORIGINAL DESIGN */
          md:-mt-40 md:-mb-40
          lg:-mt-44 lg:-mb-44
        "
      />
    </div>

  </div>
</div>

<AboutSmile />
 

    </div>
  );
};

export default AboutBanner;
