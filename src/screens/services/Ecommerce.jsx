import React from "react";
import Header from "../../components/global/Header";
import FooterSection from "../../components/global/Footer";
import { FaShoppingCart, FaCogs, FaSearchDollar, FaStore, FaCreditCard, FaBoxes, FaMobileAlt, FaChartLine, FaPlug } from "react-icons/fa";
import ecommerce from "../../assets/images/ecommerce.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import react from '../../assets/images/tech/react.png';
import node from "../../assets/images/tech/node-js.png";
import WordPress from "../../assets/images/tech/wordpress.png";
import Shopify from "../../assets/images/tech/Shopify.png";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const EcommerceSolutions = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-48 relative"
        style={{ backgroundImage: `url(${ecommerce})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div> 
        <h1 className="text-5xl font-extrabold relative">E-commerce Solutions</h1>
        <p className="text-xl mt-4 relative">
          Building robust online stores that convert visitors into customers.
        </p>       
      </section>

      {/* What We Offer */}  
      <section className="py-16 px-6 bg-gray-50">
          <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">What We Offer</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Custom Shopping Cart",
              desc: "Seamlessly integrated cart with payment gateways and inventory management.",
              stat: "Integration with popular payment systems.",
              icon: <FaShoppingCart className="text-4xl text-darkblue" />
            },
            {
              title: "Product Management",
              desc: "Easy-to-use product catalog and inventory system.",
              stat: "Over 200+ successful product launches.",
              icon: <FaCogs className="text-4xl text-darkblue" />
            },
            {
              title: "SEO for E-commerce",
              desc: "Optimizing your store to rank higher and drive more traffic.",
              stat: "E-commerce SEO strategies that increased sales by 30%.",
              icon: <FaSearchDollar className="text-4xl text-darkblue" />
            },
          ].map((item, index) => (
              <motion.div
                  key={index}
                  className="relative p-6 shadow-lg border-t-4 border-[#00aeef] rounded-3xl bg-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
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
        <h1 className="text-3xl lg:text-5xl xl:text-5xl font-extrabold text-blue-950 mb-6">Tailored eCommerce Solutions</h1>
        <p className="text-lg">
          We craft powerful, user-friendly eCommerce platforms designed to drive conversions and scale with your business. From seamless product browsing to secure checkout experiences, our solutions are optimized for performance, flexibility, and customer satisfaction—whether you're launching a new store or upgrading an existing one.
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
            <img src={Shopify} alt="shopify" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={WordPress} alt="wordpress" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={node} alt="node.js" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={react} alt="react" className="w-12 h-12" />
            </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold text-center text-blue-950 mb-8">Our Expertise in eCommerce Solutions</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Custom Store Development",
              desc: "Tailor-made online stores built for performance, scalability, and seamless shopping experiences.",
              icon: <FaStore className="text-4xl text-blue-950" />,
            },
            {
              title: "Payment Gateway Integration",
              desc: "Secure, fast, and flexible payment options to streamline your checkout process globally.",
              icon: <FaCreditCard className="text-4xl text-blue-950" />,
            },
            {
              title: "Product & Inventory Management",
              desc: "Advanced tools to manage your product listings, stock levels, and variations effortlessly.",
              icon: <FaBoxes className="text-4xl text-blue-950" />,
            },
            {
              title: "Mobile Commerce",
              desc: "Optimized shopping experiences on all devices with responsive design and mobile-first features.",
              icon: <FaMobileAlt className="text-4xl text-blue-950" />,
            },
            {
              title: "Analytics & Reporting",
              desc: "Data-driven insights and custom dashboards to monitor performance and inform strategy.",
              icon: <FaChartLine className="text-4xl text-blue-950" />,
            },
            {
              title: "Third-Party Integrations",
              desc: "Seamlessly connect with CRMs, ERPs, shipping services, and marketing platforms.",
              icon: <FaPlug className="text-4xl text-blue-950" />,
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="relative p-6 shadow-lg border-b-4 border-[#00aeef] rounded-3xl bg-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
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
          <h2 className="text-xl lg:text-3xl xl:text-3xl font-semibold">
            Empowering businesses with seamless and scalable eCommerce platforms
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
          <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold">Ready to Start Your Online Store?</h2>
          <p className="mt-4 text-lg">Contact us today and let's turn your idea into a profitable online business!</p>
          <Link to="/contact-us">
            <button className="mt-6 px-6 py-3 bg-darkblue text-white font-bold rounded-full">
              Start Your Store
            </button>
          </Link>
        </section>
      </motion.div>

      <FooterSection />
    </div>
  );
};

export default EcommerceSolutions;
