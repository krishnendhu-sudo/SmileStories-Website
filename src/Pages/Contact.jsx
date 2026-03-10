import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import contactBanner from "../assets/images/gallerybanner.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 120,
    });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      {/* ================= BANNER SECTION ================= */}
      <section
        className="relative w-full h-[50vh] md:h-[65vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${contactBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#189398]/80 via-[#189398]/60 to-black/30"></div>

        <div
          className="relative z-10 text-center px-4"
          data-aos="zoom-in"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white">
           Get in Touch
          </h1>
          
        </div>
      </section>

      {/* ================= CONTACT INFO CARDS ================= */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Mail size={30} />, title: "Email", text: "info@clinicname.com" },
            { icon: <Phone size={30} />, title: "Phone", text: "+91 98765 43210" },
            { icon: <MapPin size={30} />, title: "Address", text: "123 Dental Street, Kochi, Kerala" },
            { icon: <Clock size={30} />, title: "Opening Hours", text: "Mon - Sat: 9:00 AM – 6:00 PM" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-xl transition"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="text-[#189398] flex justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT FORM + MAP ================= */}
      <section className="py-20 px-4 bg-[#f9fefe]">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-3xl font-bold text-[#189398] text-center mb-12"
            data-aos="fade-down"
          >
            Send Us a Message
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-lg p-8"
              data-aos="fade-right"
            >
              <div className="grid grid-cols-1 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject / Treatment Type"
                  value={formData.subject}
                  onChange={handleChange}
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />

                <button
                  type="submit"
                  className="bg-[#189398] hover:bg-[#127b78] text-white py-3 rounded-xl font-semibold transition transform hover:scale-105"
                >
                  Send Message
                </button>
              </div>
            </form>

            {/* MAP + LOCATION CARDS */}
            <div
              className="relative rounded-2xl overflow-hidden shadow-lg"
              data-aos="fade-left"
            >
              {/* Map */}
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Thrissur,Kerala&output=embed"
                className="w-full h-full min-h-[400px] border-0"
                loading="lazy"
              ></iframe>

              {/* Bottom Cards */}
              <div className="absolute bottom-10 left-4 right-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Card 1 */}
                <div className="bg-gray-500 rounded-xl  p-4 flex items-start gap-3 shadow">
                  <div className="bg-orange-500 text-white p-2 rounded-lg">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Our Location</h4>
                    <p className="text-xs  text-gray-300">
                      Thrissur, Kerala
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-gray-500 rounded-xl p-4 flex items-start gap-3 shadow">
                  <div className="bg-orange-500 text-white p-2 rounded-lg">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">For Queries</h4>
                    <p className="text-xs text-gray-300">
                      +91 98765 43210
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
