import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    phone: "",
    email: "",
    age: "",
    gender: "",
    preferredDate: "",
    preferredTime: "",
    treatment: "",
    note: "",
  });

  /* INIT AOS */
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
    alert("Appointment Booked Successfully!");
    console.log(formData);
  };

  return (
    <section className="py-20 px-4 bg-[#f9fefe]">
      <div className="max-w-7xl mx-auto">

        {/* MAIN CARD */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 md:p-12 rounded-2xl shadow-lg"
          data-aos="fade-up"
        >
          {/* 🔹 HEADING INSIDE CARD (TOP LEFT) */}
          <div className="mb-10" data-aos="fade-right">
            <h1 className="text-3xl md:text-3xl font-semibold ">
              Enter Your Details
            </h1>
            <p className="text-gray-600 mt-3 max-w-xl">
            Please provide your personal information to complete your booking
            </p>
          </div>

          {/* FORM GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* ================= LEFT SIDE ================= */}
            <div className="space-y-6">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* ================= RIGHT SIDE ================= */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Treatment Type
                </label>
                <select
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                >
                  <option value="">Select Treatment</option>
                  <option>General Checkup</option>
                  <option>Teeth Cleaning</option>
                  <option>Smile Correction</option>
                  <option>Root Canal</option>
                  <option>Braces</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Message / Notes
                </label>
                <textarea
                  name="note"
                  rows="5"
                  value={formData.note}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#189398]"
                />
              </div>

             
            </div>
            <button
                type="submit"
                className="w-full  bg-[#189398] hover:bg-[#127b78] text-white py-3 rounded-xl font-semibold transition transform hover:scale-105"
              >
                Book Now
              </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookAppointment;
