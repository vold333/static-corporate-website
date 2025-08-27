import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

import market from "../assets/images/tech/marketing.png";
import seo from "../assets/images/tech/seo (1).png";
import ads from "../assets/images/tech/logo.png";
import backlinks from "../assets/images/tech/backlinks.png";

import ps from "../assets/images/tech/adobe-photoshop.png";
import figma from "../assets/images/tech/figma.png";
import ai from "../assets/images/tech/illustrator.png";
import lr from "../assets/images/tech/photoshop-lightroom.png";

import react from "../assets/images/tech/react.png";
import node from "../assets/images/tech/node-js.png";
import mysql from "../assets/images/tech/mysql.png";
import flutter from "../assets/images/tech/flutter.png";
import { Link } from "react-router-dom";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.2 },
  }),
};

const techIcons = {
  "Digital Marketing": [market, seo, ads, backlinks],
  "Designing & Branding": [ps, ai, figma, lr],
  "Custom Software Development": [mysql, react, flutter, node],
};

const services = [
  {
    title: "Digital Marketing",
    points: ["SEO & SEM strategies", "Social media management", "Targeted ad campaigns"],
    techKey: "Digital Marketing",
    route: "/services/digital-marketing",
  },
  {
    title: "Designing & Branding",
    points: ["Logo & visual identity", "UI/UX design", "Brand strategy & guidelines"],
    techKey: "Designing & Branding",
    route: "/graphic-design",
  },
  {
    title: "Custom Applications",
    points: ["Table Reservation System", "POS Billing Software", "Kitchen Order Management"],
    techKey: "Custom Software Development",
    route: "/services/custom-software-development",
  },
];

const CoreServicesSection = () => {
  return (
    <section className="bg-gray-100 py-10 sm:py-16 md:py-10 lg:py-10 px-4 sm:px-6 md:px-10 lg:px-10">
      <div className="max-w-7xl xl:max-w-full mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-blue-950 text-center mb-8 sm:mb-12 md:mb-16">
          Core Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              className="h-full flex flex-col justify-between rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden bg-white border border-gray-200"
            >
              <div className="relative h-full flex justify-center bg-gradient-to-br from-blue-100 via-white to-white p-4 sm:p-6 md:p-6">
                <div className="p-6 sm:p-8 md:p-5">
                  <Link to={service.route}>
                    <h3 className="text-xl sm:text-2xl md:text-2xl font-semibold text-blue-950 mb-4 sm:mb-2">
                      {service.title}
                    </h3>
                  </Link>

                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    {service.points.map((point) => (
                      <div key={point} className="flex items-start text-base sm:text-lg gap-3 text-gray-700">
                        <FaCheckCircle className="text-blue-600 mt-1" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      {techIcons[service.techKey].map((logo, i) => (
                        <img
                          key={i}
                          src={logo}
                          alt="tech logo"
                          className="w-8 h-8 sm:w-10 sm:h-10 md:w-10 md:h-10 object-contain hover:scale-110 transition-transform"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 left-0 w-1.5 sm:w-2 h-full bg-blue-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreServicesSection;