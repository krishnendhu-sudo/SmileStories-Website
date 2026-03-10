import React, { useState, useEffect } from "react";
import { MapPin, Phone, ArrowUp } from "lucide-react";
import Banner from "../Components/Banner";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

/* ===== images unchanged ===== */
import aboutImg from "../assets/images/women-paitent.jpg";
import Mission from "../assets/images/mission-icon.png";
import vission from "../assets/images/vission-icon.png";
import whatdo from "../assets/images/what-do.png";
import treimg1 from "../assets/images/treimg1.png";
import treimg2 from "../assets/images/treimg2.png";
import treimg3 from "../assets/images/treimg3.png";
import treimg4 from "../assets/images/treimg4.png";
import treicon1 from "../assets/images/treicon1.png";
import treicon2 from "../assets/images/treicon2.png";
import treicon3 from "../assets/images/treicon3.png";
import review from "../assets/images/review.jpg";
import img1 from "../assets/images/img1.webp";
import img2 from "../assets/images/img2.webp";
import img3 from "../assets/images/img3.webp";
import img4 from "../assets/images/img4.webp";
import story1 from "../assets/images/stoty1.jpg";
import story2 from "../assets/images/story2.jpg";
import Smile from "../Components/smile";

const Home = () => {

  /* ===== FORCE SCROLL RESET ===== */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* ===== AOS INIT (SAFE) ===== */
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

   const navigate = useNavigate();
 
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  /* ===== SCROLL TO TOP ===== */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full overflow-x-hidden relative">
      {/* ================= BANNER ================= */}
      <Banner />

       <div className="container mx-auto mt-16 px-6 md:px-12" data-aos="fade-up">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">

          {/* LEFT SIDE IMAGE */}
          <div className="flex justify-center md:justify-start" data-aos="zoom-in" data-aos-delay="200">
            <div className="w-full max-w-lg h-[420px] md:h-[480px] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={aboutImg}
                alt="About"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="md:pl-6" data-aos="fade-left" data-aos-delay="400">
            <h5 className="text-sm font-semibold uppercase tracking-wide text-[#189398] mb-2">
              About Us
            </h5>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Crafting Confident Smiles
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We are a dedicated smile correction clinic committed to enhancing
              both the beauty and functionality of your smile. Our team combines
              advanced dental technology with a keen eye for detail to deliver
              natural-looking, customized results. Every treatment is carefully
              planned to ensure comfort, safety, and long-lasting confidence,
              helping you smile freely in every moment of life.
            </p>

            {/* STATS SECTION */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#F0FAFA] rounded-2xl p-5" data-aos="fade-up" data-aos-delay="600">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#189398]">80K+</h3>
                <p className="text-sm text-gray-600">Happy Clients</p>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#189398]">567+</h3>
                <p className="text-sm text-gray-600">Projects Done</p>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#189398]">134</h3>
                <p className="text-sm text-gray-600">Team Members</p>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#189398]">100%</h3>
                <p className="text-sm text-gray-600">Client Satisfaction</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Mission & Vision */}
      <div className="w-full py-16 bg-gradient-to-b to-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6">

          {/* Mission */}
          <div className="p-8 rounded-2xl shadow-lg bg-gradient-to-b from-[#F7A600] to-[#FDF8E1]" data-aos="fade-right">
            <div className="flex items-center gap-3 mb-4">
              <img src={Mission} alt="mission icon" className="w-10 h-10" />
              <h2 className="text-2xl font-bold text-black">Mission</h2>
            </div>
            <p className="text-gray-800 leading-relaxed">
              Our mission is to provide personalized smile transformations through
              compassionate care, modern techniques, and precise execution.  
              We focus on understanding each patient’s unique needs and delivering
              treatments that improve appearance and boost long-term confidence.
            </p>
          </div>

          {/* Vision */}
          <div className="p-8 rounded-2xl shadow-lg bg-gradient-to-b from-[#F7A600] to-[#FDF8E1]" data-aos="fade-left">
            <div className="flex items-center gap-3 mb-4">
              <img src={vission} alt="vision icon" className="w-10 h-10" />
              <h2 className="text-2xl font-bold text-black">Vision</h2>
            </div>
            <p className="text-gray-800 leading-relaxed">
              Our vision is to become a trusted and leading destination for world-class
              cosmetic dental care, setting new standards in smile aesthetics and
              patient comfort while continuously advancing techniques and technology.
            </p>
          </div>

        </div>
      </div>

      {/* What We Do */}
      <div className="w-full py-6 bg-gradient-to-r from-[#189398] to-[#BEFCFE]">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-6 gap-10">

          <div className="text-white md:w-[60%] md:pl-20" data-aos="fade-up">
            <h4 className="text-lg font-semibold uppercase tracking-wide">What We Do</h4>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">What We Do</h2>
            <p className="mt-4 text-lg leading-relaxed max-w-2xl">
              We specialize in advanced smile correction treatments that enhance 
              the appearance, alignment, and overall health of your teeth. 
              Using modern techniques and personalized care, we create natural, 
              confident smiles tailored to every individual.
            </p>
            <ul className="mt-5 space-y-2 text-white/90">
              <li className="flex items-center gap-2"><span className="text-xl">✔</span> Advanced Care for Perfect Smiles</li>
              <li className="flex items-center gap-2"><span className="text-xl">✔</span> Personalized Smile Correction Care</li>
              <li className="flex items-center gap-2"><span className="text-xl">✔</span> Modern Solutions for Beautiful Smiles</li>
              <li className="flex items-center gap-2"><span className="text-xl">✔</span> Precision Treatments for Confidence</li>
            </ul>
          </div>

          <div className="md:w-[40%] flex justify-center md:justify-end" data-aos="fade-left" data-aos-delay="300">
            <img src={whatdo} alt="what we do" className="w-full max-w-md md:max-w-lg" />
          </div>

        </div>
      </div>

      {/* Treatments Section */}
      <div className="w-full py-16" data-aos="fade-up">
        <div className="text-center mb-12 px-6">
          <h4 className="text-xl font-semibold uppercase tracking-wide">Our Treatments</h4>
          <h3 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">
            Advanced solutions designed to enhance every beautiful smile
          </h3>
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {[{
            icon: treicon1, title: "Pediatric Dentistry", desc: "Gentle and specialized dental care designed exclusively for children.", img: treimg1, link: "/TreatmentDetail",
          },{
            icon: treicon2, title: "Cosmetic Dentistry", desc: "Advanced dental treatments focused on enhancing the smile", img: treimg2, link: "/TreatmentDetail"
          },{
            icon: treicon3, title: "Pediatric Dentistry", desc: "Gentle and specialized dental care designed exclusively for children.", img: treimg3, link: "/TreatmentDetail" 
          },{
            icon: treicon3, title: "Pediatric Dentistry", desc: "Gentle and specialized dental care designed exclusively for children.", img: treimg4, link: "/TreatmentDetail"
          }].map((item, idx)=>(
            <div key={idx} className="relative p-6 rounded-2xl shadow-lg bg-gradient-to-b from-[#189398] to-[#BEFCFE] overflow-hidden group min-h-[320px] md:min-h-[360px]" data-aos="zoom-in" data-aos-delay={idx*200}>
              <img src={item.icon} alt="icon" className="w-26 mb-4"/>
              <h5 className="text-xl font-bold mb-2">{item.title}</h5>
              <p className="mb-5">{item.desc}</p>
              {/* <button className="px-4 py-2 bg-white text-[#189398] rounded-full font-semibold transition">Read more</button> */}
               <button
                onClick={() => navigate(item.link)}
                className="px-3 py-1.5 bg-gray-200 text-sm rounded-full w-fit mt-auto"
              >
                Read More
              </button>
              <img src={item.img} alt="" className="absolute bottom-0 right-0 w-36 opacity-80 group-hover:scale-110 transition-transform"/>
            </div>
          ))}
        </div>
      </div>

      <Smile />

      {/* Smile Stories */}
      <div className="w-full py-16 px-6">
        <div className="text-center mb-12" data-aos="fade-up">
          <h3 className="text-xl font-semibold uppercase tracking-wide">Smile Stories</h3>
          <h1 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">
            Where Every Smile Tells a Beautiful Story
          </h1>
        </div>

        <div className="space-y-10">
          {[story1, story2, story1, story2].map((story, idx)=>(
            <div key={idx} className={`w-full rounded-2xl shadow-xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 ${idx%2===0 ? "bg-gradient-to-br from-[#189398] to-[#BEFCFE] text-white" : "bg-gradient-to-br from-[#F7A600] to-[#FCF5D7]"}`} data-aos="fade-up" data-aos-delay={idx*200}>
              <div className={`md:w-3/5 ${idx%2===0 ? "text-white" : ""}`}>
                <h3 className="text-2xl font-bold mb-3">A Confident New Beginning</h3>
                <p className={`${idx%2===0 ? "text-white/90" : ""} mb-5 leading-relaxed`}>
                  A young professional walked in with hesitation and walked out with a smile 
                  full of confidence. With personalized smile correction, their transformation 
                  wasn’t just dental — it changed how they saw themselves.
                </p>
                <button className={`px-5 py-2 font-semibold rounded-full hover:bg-gray-200 transition ${idx%2===0 ? "bg-white text-[#189398]" : "bg-gray-100"}`}>Read More</button>
              </div>
              <div className="md:w-2/5 flex justify-center">
                <img src={story} alt="story" className="w-64 sm:w-72 md:w-80 h-48 sm:h-56 md:h-64 object-cover rounded-2xl shadow-lg"/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <section className="py-10 px-4" data-aos="fade-up">
        <div className="max-w-7xl mx-auto text-center">
          <p className="inline-block border p-1 rounded-full">Patient Testimonials</p>
          <h2 className="text-2xl font-semibold mb-12">Trusted Words From Our Patients</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[{ img: review, name: "Anitha R", text: "“Absolutely amazing experience. I feel much more confident with my smile now.”" },
              { img: review, name: "Rahul K", text: "“Absolutely amazing experience. I feel much more confident with my smile now.”" },
              { img: review, name: "Meera S", text: "“Absolutely amazing experience. I feel much more confident with my smile now.”" }].map((item,i)=>(
              <div key={i} className="relative bg-[#55BBBE] rounded-2xl shadow-lg p-8 pt-14 text-center hover:shadow-xl transition" data-aos="zoom-in" data-aos-delay={i*200}>
                <img src={item.img} alt={item.name} className="w-20 h-20 rounded-full absolute -top-10 left-1/2 -translate-x-1/2 border-4 border-white"/>
                <h4 className="font-semibold text-lg mt-4">{item.name}</h4>
                <div className="flex justify-center text-yellow-400 my-2">★★★★★</div>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smile Transformations */}
      <section className="w-full bg-[#F7A600] py-16 px-6" data-aos="fade-up">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Journey on Instagram</h2>
            <p className="mt-3 text-white/90 text-lg max-w-2xl mx-auto">
             Book your appointment with our expert dental team and take the first step towards a healthier, more confident smile.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[img1,img2,img3,img4].map((img,i)=>(
              <img key={i} src={img} alt={`Smile ${i+1}`} className="w-full h-72 object-cover rounded-2xl shadow-lg" data-aos="zoom-in" data-aos-delay={i*150}/>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="py-20 px-4 bg-[#f9fefe]" data-aos="fade-up">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#189398] text-center mb-12">
            Send Us a Message
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">

            {/* FORM */}
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8" data-aos="fade-right">
              <div className="grid gap-6">
                <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="border rounded-lg p-3"/>
                <input type="text" name="phone" placeholder="Your Phone" value={formData.phone} onChange={handleChange} className="border rounded-lg p-3"/>
                <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="border rounded-lg p-3"/>
                <input type="text" name="subject" placeholder="Subject / Treatment Type" value={formData.subject} onChange={handleChange} className="border rounded-lg p-3"/>
                <textarea name="message" placeholder="Your Message" rows="4" value={formData.message} onChange={handleChange} required className="border rounded-lg p-3"/>
                <button type="submit" className="bg-[#189398] text-white py-3 rounded-xl font-semibold hover:scale-105 transition">Send Message</button>
              </div>
            </form>

            {/* MAP */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg" data-aos="fade-left">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Thrissur,Kerala&output=embed"
                className="w-full h-full min-h-[400px] border-0"
              ></iframe>

              <div className="absolute bottom-6 left-4 right-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-500 p-4 rounded-xl flex gap-3">
                  <MapPin className="text-orange-400" />
                  <div>
                    <h4 className="text-white text-sm font-semibold">Our Location</h4>
                    <p className="text-gray-300 text-xs">Thrissur, Kerala</p>
                  </div>
                </div>

                <div className="bg-gray-500 p-4 rounded-xl flex gap-3">
                  <Phone className="text-orange-400" />
                  <div>
                    <h4 className="text-white text-sm font-semibold">For Queries</h4>
                    <p className="text-gray-300 text-xs">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-[999]
                   bg-[#189398] text-white
                   w-12 h-12 rounded-full
                   flex items-center justify-center
                   shadow-xl
                   animate-bounce
                   hover:bg-[#147a7e] transition"
        aria-label="Scroll to top"
      >
        <ArrowUp />
      </button>
    </div>
  );
};

export default Home;
