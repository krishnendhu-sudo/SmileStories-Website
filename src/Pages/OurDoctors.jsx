import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import card from "../assets/images/card.png";
import doctorimg from "../assets/images/doctorimg.jpg";
import bannerImg from "../assets/images/gallerybanner.jpg";

const ImageCardSection = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const data = [
    {
      id: 1,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["Smile Design", "Cosmetic Dentistry"],
    },
    {
      id: 2,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["Teeth Whitening", "Dental Veneers"],
    },
    {
      id: 3,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["Implants", "Restorative Care"],
    },
    {
      id: 4,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["Orthodontics", "Braces & Aligners"],
    },
    {
      id: 5,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["Root Canal", "Pain-Free Care"],
    },
    {
      id: 6,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["Pediatric Care", "Preventive Dentistry"],
    },
    {
      id: 7,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["Smile Makeover", "Aesthetic Dentistry"],
    },
    {
      id: 8,
      bg: card,
      img: doctorimg,
      title: "Dr. Laya Thomas, MBBS, MS",
      desc: "Lead Cosmetic Dentist & Smile Design Specialist",
      points: ["General Dentistry", "Oral Health"],
    },
  ];

  return (
    <>
      {/* ==================== BANNER ==================== */}
      <section
        className="relative h-[240px] md:h-[280px] lg:h-[320px] flex items-center"
        style={{
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#189398]/90 to-[#BEFCFE]/90"></div>

        <div className="relative z-10 w-full text-center px-4">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white">
            Our Doctors
          </h1>

          <p className="mt-3 max-w-3xl mx-auto text-sm md:text-base lg:text-lg text-white/90">
            Skilled experts dedicated to crafting confident, healthy, and beautiful smiles.
          </p>
        </div>
      </section>

      {/* ==================== CARD SECTION ==================== */}
      <section className="w-full py-12 px-4 lg:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {data.map((item, index) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="relative h-[240px] md:h-[280px] lg:h-[360px] overflow-hidden"
              style={{
                backgroundImage: `url(${item.bg})`,
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="h-full grid grid-cols-2 items-center p-4 md:p-5 lg:p-6">
                
                {/* LEFT IMAGE */}
                <div className="flex justify-center">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-32 w-28 md:h-40 md:w-36 lg:h-60 lg:w-52 rounded-2xl object-cover"
                  />
                </div>

                {/* RIGHT CONTENT */}
                <div className="flex flex-col h-full">
                  <div>
                    <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm lg:text-base mt-1">
                      {item.desc}
                    </p>

                    <div className="mt-2 md:mt-3">
                      <h4 className="text-xs md:text-sm font-semibold">
                        Specialties
                      </h4>
                      <ul className="list-disc list-inside text-xs md:text-sm mt-1">
                        <li>{item.points[0]}</li>
                        <li>{item.points[1]}</li>
                      </ul>
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="mt-auto">
                    <div className="flex justify-end mb-3 md:mb-4 lg:mb-6">
                      <button
                        onClick={() => navigate("/DoctorDetails")}
                        className="bg-[#189398] text-white px-6 md:px-8 lg:px-10 mr-10 py-1 rounded-full text-xs md:text-sm font-semibold hover:bg-white hover:text-black transition"
                      >
                        View Details
                      </button>
                    </div>

                    <div className="flex justify-center">
                      <button
                        onClick={() => navigate("/booking")}
                        className="bg-[#F7A600] text-black px-6 md:px-7 sm:w-2xl lg:px-8 py-2 md:py-2.5 lg:py-3 rounded-full text-xs md:text-sm font-semibold hover:bg-white transition"
                      >
                        Get Appointment
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ImageCardSection;
