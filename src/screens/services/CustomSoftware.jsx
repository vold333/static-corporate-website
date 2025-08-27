import React from "react";
import Header from "../../components/global/Header";
import FooterSection from "../../components/global/Footer";
import { FaShoppingCart, FaCogs, FaSearchDollar } from "react-icons/fa";
import customsoftware from "../../assets/images/customsoftware.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import react from '../../assets/images/tech/react.png';
import { FaBuilding, FaCloud, FaChartLine, FaRobot, FaDatabase, FaPlug } from "react-icons/fa";
import aws from "../../assets/images/tech/aws.png";
import laravel from "../../assets/images/tech/laravel.png";
import node from "../../assets/images/tech/node-js.png";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const CustomSoftware = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-48 relative"
        style={{ backgroundImage: `url(${customsoftware})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div> 
        <h1 className="text-5xl font-extrabold relative">Custom Software Development</h1>
        <p className="text-xl mt-4 relative">
          Focus on bespoke software tailored to unique business needs.
        </p>   
      </section>

      {/* What We Offer */}     
      <section className="py-16 px-6 bg-gray-50">
          <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">What We Offer</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Custom Applications",
              desc: "Tailored software designed to meet your exact business requirements.",
              stat: "Integration with popular payment systems.",
              icon: <FaShoppingCart className="text-4xl text-darkblue" />
            },
            {
              title: "Cloud-based Solutions",
              desc: "Scalable, secure cloud apps that grow with your business.",
              stat: "Over 200+ successful product launches.",
              icon: <FaCogs className="text-4xl text-darkblue" />
            },
            {
              title: "Enterprise Software",
              desc: "Robust software solutions to manage operations, logistics, and resources across large organizations.",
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
        <h1 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-blue-950 mb-6">Custom Software Development</h1>
        <p className="text-lg">
          We engineer robust, scalable, and secure software solutions tailored to your unique business needs. Whether it's a complex enterprise system or a lean SaaS platform, our custom development approach ensures optimal performance, seamless integration, and future-ready architecture.
        </p>
      </section>

      <section className="py-10 px-6 bg-gray-50">
        <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">
            Technologies We Use
        </h2>
        <div className="max-w-4xl mx-auto text-center text-lg mb-8">
            We leverage the latest frameworks and technologies to ensure performance, security, and scalability.
        </div>

        <div className="flex justify-center flex-wrap gap-10">
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={node} alt="node.js" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={aws} alt="aws" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={laravel} alt="laravel" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={react} alt="react" className="w-12 h-12" />
            </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold text-center text-blue-950 mb-8">Our Expertise in Custom Software Development</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Enterprise Solutions",
              desc: "Robust systems for managing operations, automating workflows, and scaling organizational productivity.",
              icon: <FaBuilding className="text-4xl text-blue-950" />,
            },
            {
              title: "SaaS Platforms",
              desc: "Cloud-based applications designed for subscription models, real-time collaboration, and scalability.",
              icon: <FaCloud className="text-4xl text-blue-950" />,
            },
            {
              title: "CRM & ERP Systems",
              desc: "Custom CRMs, ERPs, and dashboards tailored to streamline customer relationships and resource planning.",
              icon: <FaChartLine className="text-4xl text-blue-950" />,
            },
            {
              title: "AI & Automation Tools",
              desc: "Intelligent systems using machine learning, chatbots, and process automation to boost efficiency.",
              icon: <FaRobot className="text-4xl text-blue-950" />,
            },
            {
              title: "Data-Driven Applications",
              desc: "Solutions with custom reporting, dashboards, and analytics for actionable business insights.",
              icon: <FaDatabase className="text-4xl text-blue-950" />,
            },
            {
              title: "API & Systems Integration",
              desc: "Middleware and custom APIs to connect your software with third-party platforms and services.",
              icon: <FaPlug className="text-4xl text-blue-950" />,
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
            Building intelligent, scalable software tailored to your business vision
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
          <h2 className="text-4xl font-extrabold">Ready to Start Your Custom Software?</h2>
          <p className="mt-4 text-lg">Create a Custom Software Solution – Schedule a free consultation to discuss your needs.</p>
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

export default CustomSoftware;
