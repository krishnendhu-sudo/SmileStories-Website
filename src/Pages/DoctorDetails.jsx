import React from "react";
import { useNavigate } from "react-router-dom";
import doctorBanner from "../assets/images/gallerybanner.jpg";
import doctorImg from "../assets/images/doctorimg.jpg";
import review from "../assets/images/review.jpg";

const DoctorDetailPage = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* ================= PAGE ANIMATIONS ================= */}
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideLeft {
            0% { opacity: 0; transform: translateX(-40px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes slideRight {
            0% { opacity: 0; transform: translateX(40px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          .animate-fadeUp { animation: fadeUp 1s ease-out forwards; }
          .animate-slideLeft { animation: slideLeft 1s ease-out forwards; }
          .animate-slideRight { animation: slideRight 1s ease-out forwards; }
        `}
      </style>

      {/* ================= BANNER ================= */}
      <section
        className="relative w-full h-[60vh] md:h-[75vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${doctorBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#189398]/80 via-[#189398]/60 to-black/30"></div>

        <div className="relative z-10 text-center px-4 animate-fadeUp">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white">
            Our Doctors Details
          </h1>
          <p className="mt-4 text-white/90 max-w-2xl mx-auto">
            Skilled experts dedicated to crafting confident, healthy, and beautiful smiles.
          </p>
        </div>
      </section>

      {/* ================= DOCTOR DETAIL ================= */}
      <section className="w-full bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-1 lg:grid-cols-12 gap-12 items-start">

         
          <div className="lg:col-span-4 flex justify-center animate-slideLeft">
            <img
              src={doctorImg}
              alt="Doctor"
              className="w-64 md:w-72 lg:h-[540px] lg:w-full max-w-sm object-cover rounded-2xl shadow-lg"
            />
          </div>

        
          <div className="lg:col-span-5 animate-fadeUp text-center lg:text-left">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
              Dr. Laya Thomas, MBBS, MS
            </h2>

            <p className="mt-1 text-gray-400 text-sm md:text-base">
              BDS, MDS (Aesthetic & Restorative Dentistry)
            </p>

            <p className="mt-4 text-gray-700 font-medium">
              Experience: <span className="font-semibold">5 Years</span>
            </p>

            <p className="mt-2 text-gray-700 font-medium">
              Specialized In:
              <span className="block text-gray-600 font-normal">
                Smile Design, Veneers, Aesthetic Restorations
              </span>
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Dr. Laya Thomas is a highly skilled dentist specializing in cosmetic and
              corrective dental treatments. Known for a gentle approach and artistic
              precision, she focuses on creating natural, confident, and beautifully
              balanced smiles.
            </p>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">
                Experience & Achievements
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 lg:text-left md:text-center max-w-xl mx-auto lg:mx-0">
                <li>5+ years of experience in cosmetic dentistry</li>
                <li>Expert in smile makeover procedures</li>
                <li>Completed 100+ successful aesthetic cases</li>
                <li>Advanced training in veneers & restorations</li>
                <li>Patient-focused and pain-free treatment approach</li>
              </ul>
            </div>
          </div>

         
          <div className="lg:col-span-3 animate-slideRight w-full">
            <div className="border border-gray-200 rounded-2xl shadow-lg p-6 bg-white">
              <h3 className="text-xl font-semibold mb-4 text-center">
                Opening Hours
              </h3>

              <ul className="space-y-3 text-gray-600 text-sm md:text-base">
                {[
                  ["Monday", "9:00 AM – 6:00 PM"],
                  ["Tuesday", "9:00 AM – 6:00 PM"],
                  ["Wednesday", "9:00 AM – 6:00 PM"],
                  ["Thursday", "9:00 AM – 6:00 PM"],
                  ["Friday", "9:00 AM – 6:00 PM"],
                  ["Saturday", "9:00 AM – 2:00 PM"],
                  ["Sunday", "Closed"],
                ].map(([day, time]) => (
                  <li
                    key={day}
                    className="flex justify-between border-b last:border-none pb-2"
                  >
                    <span>{day}</span>
                    <span className={time === "Closed" ? "text-red-500 font-medium" : ""}>
                      {time}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("/booking")}
                className="w-full mt-6 bg-[#189398] hover:bg-[#127b78] text-white py-3 rounded-xl font-semibold transition transform hover:scale-105"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="bg-[#f9fefe] py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 animate-fadeUp">
            Patient Stories & Experiences
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { img: review, name: "Anitha R", text: "Absolutely amazing experience. I feel much more confident with my smile now." },
              { img: review, name: "Rahul K", text: "Absolutely amazing experience. I feel much more confident with my smile now." },
              { img: review, name: "Meera S", text: "Absolutely amazing experience. I feel much more confident with my smile now." }
            ].map((item, i) => (
              <div
                key={i}
                className="relative bg-white rounded-2xl shadow-lg p-8 pt-14 animate-fadeUp hover:shadow-xl transition"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 rounded-full absolute -top-10 left-1/2 -translate-x-1/2 border-4 border-white"
                />
                <h4 className="font-semibold text-lg mt-4">{item.name}</h4>
                <div className="flex justify-center text-yellow-400 my-2">★★★★★</div>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default DoctorDetailPage;
