import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Treatments from "./Pages/Treatments";
import Stories from "./Pages/Stories";
import Doctor from "./Pages/OurDoctors";
import DoctorDetails from "./Pages/DoctorDetails";
import Contact from "./Pages/Contact";
import Booking from "./Pages/Booking";
import Blog from "./Pages/Blog";
import TreatmentDetail from "./Pages/TreatmentDetail";
import Gallery from "./Pages/Gallery";

/* ===== Layout Wrapper ===== */
const Layout = ({ children }) => {
  const location = useLocation();

  // Hide navbar ONLY on home page
  const hideNavbar = location.pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/Treatments" element={<Treatments />} />
          <Route path="/Stories" element={<Stories />} />
          <Route path="/Doctors" element={<Doctor />} />
          <Route path="/DoctorDetails" element={<DoctorDetails />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Booking" element={<Booking />} />
          <Route path="/Gallery" element={<Gallery />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/TreatmentDetail" element={<TreatmentDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
