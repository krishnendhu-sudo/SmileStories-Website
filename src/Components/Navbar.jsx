import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/images/log.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Treatments", path: "/treatments" },
    { name: "Smile Stories", path: "/stories" },
    { name: "Our Doctors", path: "/DoctorDetails" },
    {name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="top-0 inset-x-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 overflow-hidden">
        
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="Logo" className="h-20 w-auto" />
        </div>

     
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-4  backdrop-blur px-6 py-2 rounded-full">
          {menuItems.map((item, i) => (
            <li key={i}>
              <Link
                to={item.path}
                className={`px-3 py-2 rounded-full transition
                  ${
                    isActive(item.path)
                      ? "bg-[#189599FA] text-white"
                      : "hover:bg-[#F0F0F0]"
                  }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <button
          onClick={() => navigate("/Booking")}
          className="hidden md:block bg-[#F7A600] text-white px-5 py-2 rounded-full"
        >
          Book Appointment
        </button>
      </div>

      {/* MOBILE MENU*/}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden">
          <div className="absolute top-0 left-0 w-[100vw] bg-white shadow-lg p-6">
            
            <button
              className="text-2xl mb-6"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>

            <ul className="flex flex-col gap-4">
              {menuItems.map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`block py-2 text-lg rounded-md px-3
                      ${
                        isActive(item.path)
                          ? "bg-[#189599FA] text-white"
                          : ""
                      }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                setOpen(false);
                navigate("/Booking");
              }}
              className="mt-6 bg-[#F7A600] text-white px-6 py-2 rounded-full w-full"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
