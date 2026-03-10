import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import blogBanner from "../assets/images/gallerybanner.jpg";
import blogimg from "../assets/images/blogimg.png";
import post from "../assets/images/blogsideimg.jpg";
// 

const BlogPage = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 120,
    });
  }, []);

  return (
    <>
      {/* ================= BANNER ================= */}
      <section
        className="relative w-full h-[50vh] md:h-[65vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${blogBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#189398]/80 via-[#189398]/60 to-black/30"></div>

        <div className="relative z-10 text-center px-4" data-aos="zoom-in">
          <h1 className="text-3xl md:text-5xl font-bold text-white">
            Our Blog
          </h1>
          <p className="mt-4 text-white/90 max-w-xl mx-auto">
            Latest news, insights & dental technology updates
          </p>
        </div>
      </section>

      {/* ================= SECTION 1 ================= */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT IMAGE */}
          <div className="lg:col-span-8" data-aos="fade-right">
            <img
              src={blogimg}
              alt="Blog"
              className="rounded-2xl w-full h-full object-cover shadow-lg"
            />
          </div>

          {/* RIGHT CARD */}
          <div className="lg:col-span-4" data-aos="fade-left">
            <div className="border rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold  mb-6">
                Recent Posts
              </h3>

              {[post, post, post].map((img, i) => (
                <div key={i} className="flex gap-4 items-center mb-5">
                  <img
                    src={blogimg}
                    alt="Post"
                    className="w-24 h-24 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-[#F7A600]">
                    August 12 2025
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                    Introducing Digital Smile Designing at Smile Stories
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2 ================= */}
      <section className=" px-4 ">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-8" data-aos="fade-up">
            <h2 className="text-3xl font-bold  mb-4">
              New Technology Announcement
            </h2>
            <p>Introducing Digital Smile Designing at Smile Stories</p>
            <p className="text-gray-600 leading-relaxed">
              At Smile Stories, we bring you the latest updates, expert insights, and helpful tips from the world of dental health. From new treatment advancements to oral care guides and clinic announcements, our blog keeps you informed, aware, and connected. Explore stories that empower you to make better dental decisions, understand modern procedures, and stay updated with everything happening at our clinic. Your healthy smile begins with the right knowledge—start reading today.
            </p>
          </div>

          {/* RIGHT INSTAGRAM */}
          <div className="lg:col-span-4" data-aos="fade-left">
            <div className="border rounded-2xl p-6 shadow-sm bg-white">
              <h3 className="text-xl font-bold text-[#189398] mb-4">
                Instagram
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <img src={post} className="rounded-lg" />
                <img src={post} className="rounded-lg" />
                <img src={post} className="rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3 (NEW) ================= */}
      <section className="py-10 px-4 ">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* LEFT IMAGE (SMALLER) */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <img
              src={blogimg}
              alt="Dental Care"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>

          {/* RIGHT CONTENT (LARGER) */}
          <div className="lg:col-span-7" data-aos="fade-left">
            

            <p className="text-gray-600 mb-6">
             At Smile Stories, we bring you the latest updates, expert insights, and helpful tips from the world of dental health. From new treatment advancements to oral care guides and clinic announcements, our blog keeps you informed, aware, and connected. Explore stories that empower you to make better dental decisions, understand modern procedures, and stay updated with everything happening at our clinic. Your healthy smile begins with the right knowledge—start reading today.
            </p>
             <h4>Treatment Updates</h4>
            <ul className="space-y-3 text-gray-600 mb-6">
              <li>• Latest dental procedures explained</li>
              <li>• New technology introduced at our clinic</li>
              <li>• Benefits of modern treatment methods</li>
            </ul>

          
          </div>
        </div>
         <hr />
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* LEFT IMAGE (SMALLER) */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <img
              src={blogimg}
              alt="Dental Care"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>

          {/* RIGHT CONTENT (LARGER) */}
          <div className="lg:col-span-7" data-aos="fade-left">
            

            <p className="text-gray-600 mb-6">
             At Smile Stories, we bring you the latest updates, expert insights, and helpful tips from the world of dental health. From new treatment advancements to oral care guides and clinic announcements, our blog keeps you informed, aware, and connected. Explore stories that empower you to make better dental decisions, understand modern procedures, and stay updated with everything happening at our clinic. Your healthy smile begins with the right knowledge—start reading today.
            </p>
             <h4>Treatment Updates</h4>
            <ul className="space-y-3 text-gray-600 mb-6">
              <li>• Latest dental procedures explained</li>
              <li>• New technology introduced at our clinic</li>
              <li>• Benefits of modern treatment methods</li>
            </ul>

          
          </div>
        </div>
         <hr />
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* LEFT IMAGE (SMALLER) */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <img
              src={blogimg}
              alt="Dental Care"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>

          {/* RIGHT CONTENT (LARGER) */}
          <div className="lg:col-span-7" data-aos="fade-left">
            

            <p className="text-gray-600 mb-6">
             At Smile Stories, we bring you the latest updates, expert insights, and helpful tips from the world of dental health. From new treatment advancements to oral care guides and clinic announcements, our blog keeps you informed, aware, and connected. Explore stories that empower you to make better dental decisions, understand modern procedures, and stay updated with everything happening at our clinic. Your healthy smile begins with the right knowledge—start reading today.
            </p>
             <h4>Treatment Updates</h4>
            <ul className="space-y-3 text-gray-600 mb-6">
              <li>• Latest dental procedures explained</li>
              <li>• New technology introduced at our clinic</li>
              <li>• Benefits of modern treatment methods</li>
            </ul>

          
          </div>
        </div>
         <hr />
      </section>
     
    </>
  );
};

export default BlogPage;
