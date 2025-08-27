import React from "react";
import Header from "../../components/global/Header";
import FooterSection from "../../components/global/Footer";
import { FaShoppingCart, FaCogs, FaSearchDollar, FaChartLine, FaPenNib, FaEnvelopeOpenText, FaThumbsUp, FaBullhorn, FaSearch } from "react-icons/fa";
import seo from "../../assets/images/seo.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import marketing from "../../assets/images/tech/marketing.png";
import seo2 from "../../assets/images/tech/seo (1).png";
import ads from "../../assets/images/tech/logo.png";
import backlinks from "../../assets/images/tech/backlinks.png";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const DigitalMarketing = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-48 relative"
        style={{ backgroundImage: `url(${seo})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="text-5xl font-extrabold relative">Digital Marketing</h1>
        <p className="text-xl mt-4 relative">
          Increase your website’s visibility, drive targeted traffic, and convert leads into loyal customers.
        </p>      
      </section>

      {/* What We Offer */}   
      <section className="py-16 px-6 bg-gray-50">
          <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">What We Offer</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "On-Page & Off-Page SEO",
              desc: "Optimizing content and structure for search engines to ensure higher visibility. Building backlinks, improving domain authority, and establishing a strong reputation online.",
              stat: "Integration with popular payment systems.",
              icon: <FaShoppingCart className="text-4xl text-darkblue" />
            },
            {
              title: "Social Media Marketing",
              desc: "Creating high-quality, engaging content that attracts, educates, and converts your target audience. Leveraging social media platforms to engage with your audience and grow your brand’s presence.",
              stat: "",
              icon: <FaCogs className="text-4xl text-darkblue" />
            },
            {
              title: "Pay-Per-Click Advertising",
              desc: "Targeted PPC campaigns on Google Ads, Facebook Ads, and more to drive immediate traffic and generate leads.",
              stat: "E-commerce SEO strategies that increased sales by 30%.",
              icon: <FaSearchDollar className="text-4xl text-darkblue" />
            },

          ].map((item, index) => (
              <motion.div
                  key={index}
                  className="relative p-6 shadow-lg rounded-3xl border-t-4 border-[#00aeef] bg-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  whileHover={{ y: -10 }}
              >
                  <div className="absolute top-[-1rem] right-[-1rem] w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-blue-950 mt-6">{item.title}</h3>
                  <p className="text-gray-600 mt-4">{item.desc}</p>
                  <p className="text-gray-500 mt-2 text-md">{item.stat}</p>
              </motion.div>
          ))}
        </div>
      </section> 

      <section className="py-20 px-6 text-center bg-white max-w-4xl mx-auto">
        <h1 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-blue-950 mb-6">Results-Driven Digital Marketing</h1>
        <p className="text-lg">
          Our digital marketies are built to grow your brand, engage your audience, and drive measurable results. From SEO and social media to PPC and content marketing, we craft data-backed campaigns that align with your business objectives and fuel long-term success.
        </p>
      </section>

      {/* Technologies We Use */}
      <section className="py-10 px-6 bg-gray-50">
        <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">
            Technologies We Use
        </h2>
        <div className="max-w-4xl mx-auto text-center text-lg mb-8">
            We leverage the latest frameworks and technologies to ensure performance, security, and scalability.
        </div>

        <div className="flex justify-center flex-wrap gap-10">
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={marketing} alt="smm" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={seo2} alt="seo" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={ads} alt="google ads" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={backlinks} alt="backlinks" className="w-12 h-12" />
            </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">Our Expertise in Digital Marketing</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "SEO Optimization",
              desc: "Boost your visibility with technical audits, keyword research, and on-page SEO strategies.",
              icon: <FaSearch className="text-4xl text-blue-950" />,
            },
            {
              title: "Paid Advertising (PPC)",
              desc: "High-converting Google Ads and social media campaigns with real-time budget control.",
              icon: <FaBullhorn className="text-4xl text-blue-950" />,
            },
            {
              title: "Social Media Marketing",
              desc: "Build brand awareness and engagement through tailored strategies across key platforms.",
              icon: <FaThumbsUp className="text-4xl text-blue-950" />,
            },
            {
              title: "Email Marketing",
              desc: "Nurture leads and re-engage customers with personalized, automated email sequences.",
              icon: <FaEnvelopeOpenText className="text-4xl text-blue-950" />,
            },
            {
              title: "Content Marketing",
              desc: "Create blogs, videos, and assets that educate, convert, and drive long-term traffic.",
              icon: <FaPenNib className="text-4xl text-blue-950" />,
            },
            {
              title: "Analytics & CRO",
              desc: "Use data and user behavior insights to optimize conversion rates and drive results.",
              icon: <FaChartLine className="text-4xl text-blue-950" />,
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="relative p-6 shadow-lg rounded-3xl border-b-4 border-[#00aeef] bg-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              whileHover={{ y: -10 }}
            >
              <div className="absolute top-[-1rem] right-[-1rem] w-12 h-12 bg-white rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-blue-950 mt-6">{item.title}</h3>
              <p className="text-gray-600 mt-4">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-darkblue to-[#00aeef] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">
            Driving measurable growth through data-powered digital marketing
          </h2>
        </div>
      </section>

      {/* CTA */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <section className="py-16 text-center bg-white text-darkblue">
          <h2 className="text-4xl font-extrabold">Ready to Boost Your Business?</h2>
          <p className="mt-4 text-lg">Boost Your Online Visibility – Let us take your digital marketing to the next level. Contact us today!</p>
          <Link to="/contact-us">
            <button className="mt-6 px-6 py-3 bg-darkblue text-white font-bold rounded-full">
              Contact Us
            </button>
          </Link>
        </section>
      </motion.div>

      <FooterSection />
    </div>
  );
};

export default DigitalMarketing;
