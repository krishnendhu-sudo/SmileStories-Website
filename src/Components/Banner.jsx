import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/images/bannerimg.jpg";
import hometeeth from "../assets/images/hometeeth.png";
import bannerBg from "../assets/images/bannerBg.png";
import Navbar from "../Components/Navbar";

const Home = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative w-full h-[650px] md:h-[750px] overflow-hidden"
      style={{
        backgroundImage: `url(${bannerBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      
      <div className="absolute top-0 inset-x-0 z-50">
        <Navbar />
      </div>

     
     <div className="relative pt-28 md:pt-36 h-full overflow-hidden">
{/* mobile  */}
  <div className="block md:hidden px-4 relative">

   
    <div className="w-full flex justify-center mb-6">
      <div className="w-52 h-52 rounded-full overflow-hidden shadow-xl">
        <img src={heroImg} alt="Circle" className="w-full h-full object-cover" />
      </div>
    </div>

    {/* CONTENT */}
    <div className="relative z-20 max-w-xs">
      <h1
        className="text-3xl text-[#F7A600] font-semibold leading-snug"
        style={{ fontFamily: "'Poiret One', cursive" }}
      >
        Perfect Your Smile. <br />
        Perfect Your Confidence.
      </h1>

      <p className="mt-3 text-sm opacity-90">
        Advanced smile correction solutions designed to transform your look
        and boost your confidence.
      </p>

      <button
        onClick={() => navigate("/Booking")}
        className="mt-5 bg-[#F7A600] text-black px-6 py-3 rounded-full font-semibold"
      >
        Book Appointment
      </button>
    </div>

    {/* TEETH RIGHT */}
    <div className="absolute right-0 top-[55%] -translate-y-1/2 z-10">
      <div className="animate-jump">
        <img src={hometeeth} alt="Teeth" className="w-44 h-auto" />
      </div>
    </div>
  </div>

  {/* Tablet  */}
  <div className="hidden md:block lg:hidden px-10 relative">

  
    <div className="w-full flex justify-center mb-8">
      <div className="w-64 h-64 rounded-full overflow-hidden shadow-xl">
        <img src={heroImg} alt="Circle" className="w-full h-full object-cover" />
      </div>
    </div>

    
    <div className="relative z-20 max-w-md mx-auto text-center">
      <h1
        className="text-4xl text-[#F7A600] font-semibold leading-snug"
        style={{ fontFamily: "'Poiret One', cursive" }}
      >
        Perfect Your Smile. <br />
        Perfect Your Confidence.
      </h1>

      <p className="mt-4 text-base opacity-90">
        Advanced smile correction solutions designed to transform your look
        and boost your confidence.
      </p>

      <button
        onClick={() => navigate("/Booking")}
        className="mt-6 bg-[#F7A600] text-black px-7 py-3 rounded-full font-semibold"
      >
        Book Appointment
      </button>
    </div>

    {/* TEETH  */}
    <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10">
      <div className="animate-jump">
        <img src={hometeeth} alt="Teeth" className="w-56 h-auto" />
      </div>
    </div>
  </div>

 {/* Desktop  */}


  <div
    className="hidden lg:block absolute top-1/2 left-0 
               -translate-y-1/2 px-16 
               w-1/2 z-20"
  >
    <h1
      className="text-6xl text-[#F7A600] font-semibold leading-snug"
      style={{ fontFamily: "'Poiret One', cursive" }}
    >
      Perfect Your Smile. <br />
      Perfect Your Confidence.
    </h1>

    <p className="mt-4 text-lg opacity-90 max-w-md">
      Advanced smile correction solutions designed to transform your look
      and boost your confidence.
    </p>

    <button
      onClick={() => navigate("/Booking")}
      className="mt-6 bg-[#F7A600] text-black px-7 py-3 rounded-full font-semibold hover:bg-white transition"
    >
      Book Appointment
    </button>
  </div>

  {/* TEETH IMAGE */}
  <div
    className="hidden lg:block absolute left-[52%] 
               bottom-[1%] 
               -translate-x-1/2 z-30"
  >
    <div className="animate-jump">
      <img src={hometeeth} alt="Teeth" className="w-[42rem] h-auto" />
    </div>
  </div>

  {/* RIGHT CIRCLE IMAGE */}
  <div
    className="hidden lg:block absolute right-12 
               top-1/2 -translate-y-1/2
               w-[30rem] h-[30rem]
               rounded-full overflow-hidden shadow-xl z-10"
  >
    <img src={heroImg} alt="Circle" className="w-full h-full object-cover" />
  </div>

</div>



      {/* ANIMATIONS  */}
      <style>
        {`
          @keyframes jump-desktop {
            0%, 100% { transform: translate3d(0,0,0); }
            50% { transform: translate3d(0,-150px,0); }
          }

          @keyframes jump-mobile {
            0%, 100% { transform: translate3d(0,0,0); }
            50% { transform: translate3d(0,-90px,0); }
          }

          .animate-jump {
            animation: jump-mobile 3.6s ease-in-out infinite;
            will-change: transform;
          }

          @media (min-width: 768px) {
            .animate-jump {
              animation: jump-desktop 4.3s ease-in-out infinite;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Home;
