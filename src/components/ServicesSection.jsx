import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaLaptopCode, FaMobileAlt, FaShoppingCart, FaCogs, FaPaintBrush, FaSearch } from "react-icons/fa";
import servicesImage from "../assets/images/services1.png";

const services = [
  { title: "Web Development", icon: <FaLaptopCode />, link: "/services/web-development" },
  { title: "App Development", icon: <FaMobileAlt />, link: "/services/app-development" },
  { title: "E-commerce Solutions", icon: <FaShoppingCart />, link: "/services/ecommerce" },
  { title: "Custom Software", icon: <FaCogs />, link: "/services/custom-software-development" },
  { title: "Graphic Design", icon: <FaPaintBrush />, link: "/graphic-design" },
  { title: "Digital Marketing", icon: <FaSearch />, link: "/services/digital-marketing" },
];

const ServiceSection = () => {
  return (
    <section className="relative py-12 bg-gray-100 text-black">
      <div className="container mx-auto px-4 lg:px-16">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link to="/services">
          <h2 className="text-3xl font-extrabold text-darkblue sm:text-4xl">Our Services</h2>
          </Link>
          <p className="text-base text-gray-600 mt-3 sm:text-lg">We provide top-notch digital solutions to enhance your business growth.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {services.map((service, index) => (
              <motion.a
                href={service.link}
                key={index}
                className="flex flex-row items-center space-y-2 bg-white p-4 rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
              >
                <span className="text-blue-800 text-2xl pr-4 sm:text-3xl">{service.icon}</span>
                <h3 className="text-md font-medium text-center sm:text-lg lg:text-md">{service.title}</h3>
              </motion.a>
            ))}
          </motion.div>

          <motion.div 
            className="hidden md:block text-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <img src={servicesImage} alt="Our Services" className="w-full max-w-2xl mx-auto" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;