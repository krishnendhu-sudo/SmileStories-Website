import React, { useEffect } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "../assets/images/log.png";
import AOS from "aos";
import "aos/dist/aos.css";
import ashlinelog from "../assets/images/ashlinelog.png";

const Footer = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <footer className="w-full bg-[#189398] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

     
        <div data-aos="fade-up">
          <img
            src={logo}
            alt="Smile Clinic Logo"
            className="w-32 mb-4"
          />
          <p className="text-white/90 leading-relaxed">
            Creating confident smiles with expert care and advanced technology.
            Your comfort and satisfaction are our top priorities.
          </p>
        </div>

       
        <div data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-white/90">
            <li>
              <a href="/" className="hover:text-yellow-300 transition">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-yellow-300 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/treatments" className="hover:text-yellow-300 transition">
                Treatments
              </a>
            </li>
            <li>
              <a href="/blog" className="hover:text-yellow-300 transition">
                Blog
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-yellow-300 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

      
        <div data-aos="fade-up" data-aos-delay="200">
          <h3 className="text-xl font-bold mb-4">Contact Info</h3>
          <ul className="space-y-4 text-white/90">
            <li className="flex items-start gap-3">
              <MapPin className="text-yellow-300 mt-1" />
              <span>Thrissur, Kerala, India</span>
            </li>

            <li className="flex items-start gap-3">
              <Phone className="text-yellow-300 mt-1" />
              <a
                href="tel:+919876543210"
                className="hover:text-yellow-300 transition"
              >
                +91 98765 43210
              </a>
            </li>

            <li className="flex items-start gap-3">
              <Mail className="text-yellow-300 mt-1" />
              <a
                href="mailto:info@smileclinic.com"
                className="hover:text-yellow-300 transition"
              >
                info@smileclinic.com
              </a>
            </li>
          </ul>
        </div>

       
        <div data-aos="fade-up" data-aos-delay="300">
          <h3 className="text-xl font-bold mb-4">
            Certifications & Trust
          </h3>
          <ul className="space-y-2 text-white/90">
            <li>✅ NABH Certified</li>
            <li>✅ Secure Online Consultations</li>
            <li>✅ 10,000+ Patients Served</li>
            <li>✅ 100% Data Privacy</li>
          </ul>
        </div>

      </div>

     
      <div className="mt-12 border-t border-white/20 pt-6 text-center text-white/70 text-sm">
        © {new Date().getFullYear()} Smile Clinic. All rights reserved.
      </div>
       
        <div className="mt-4 flex items-center justify-center gap-2 text-white/70 text-sm">
  <span>Developed By Ashline Internation Software Solutions</span>
  <img
    src={ashlinelog}
    alt="logoash"
    className="h-10 w-auto object-contain"
  />
</div>

       

    </footer>
  );
};

export default Footer;
