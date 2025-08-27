import React from "react";
import Header from "../../components/global/Header";
import FooterSection from "../../components/global/Footer";
import { FaShoppingCart, FaCogs, FaSearchDollar } from "react-icons/fa";
import maintenance from "../../assets/images/maintenance.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const WebMaintenance = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-40 relative"
        style={{ backgroundImage: `url(${maintenance})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="text-5xl font-extrabold relative">Website Maintenance</h1>
        <p className="text-xl mt-4 relative">
          We provide ongoing website maintenance services that ensure your website stays fresh, fast, and secure.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-darkblue font-bold rounded-full relative">
          Get In Touch
        </button>
      </section>

      {/* What We Offer */}     
        <section className="py-16 px-6 bg-white">
          <h2 className="text-4xl font-extrabold text-center mb-8 text-primary">What We Offer</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Content Updates",
                desc: "Regular updates to keep your website’s content fresh, whether it's new blog posts, product information, or promotional materials.",
                stat: "Integration with popular payment systems.",
                icon: <FaShoppingCart className="text-4xl text-[#00aeef]" />
              },
              {
                title: "Security & Backup",
                desc: "We ensure your website is protected from vulnerabilities and backed up regularly to avoid data loss.",
                stat: "Over 200+ successful product launches.",
                icon: <FaCogs className="text-4xl text-[#00aeef]" />
              },
              {
                title: "Performance Optimization",
                desc: "We monitor your website’s performance and make adjustments to ensure fast load times and high availability.",
                stat: "E-commerce SEO strategies that increased sales by 30%.",
                icon: <FaSearchDollar className="text-4xl text-[#00aeef]" />
              },
            ].map((item, index) => (
              <div key={index} className="text-center p-6 shadow-lg rounded-lg">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-darkblue">{item.title}</h3>
                <p className="text-gray-600 mt-4">{item.desc}</p>
                <p className="text-gray-500 mt-2 text-sm">{item.stat}</p>
              </div>
            ))}
          </div>
        </section>      

      {/* Process Overview */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <section className="py-16 px-6 bg-gray-100">
          <h2 className="text-4xl font-extrabold text-center mb-8 text-primary">Our Process</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { step: "Website Audit", description: "We conduct a comprehensive audit of your website to assess its performance, security, and SEO standing." },
              { step: "Ongoing Monitoring & Maintenance", description: "We continuously monitor your website for uptime, performance, and security threats." },
              { step: "Updates & Optimization", description: "Regular updates to software, content, and design to keep your website fresh and optimized for both users and search engines." },
            ].map((item, index) => (
              <div key={index} className="text-center p-6 shadow-lg rounded-lg bg-white">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-darkblue">{item.step}</h3>
                <p className="text-gray-600 mt-4">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <section className="py-16 text-center bg-white text-primary">
          <h2 className="text-4xl font-extrabold">Ready to Trust us Handling Your Website?</h2>
          <p className="mt-4">Keep Your Website in Top Shape – Let us handle your website maintenance needs. Contact us today!</p>
          <Link to="/contact-us">
            <button className="mt-6 px-6 py-3 bg-primary text-white font-bold rounded-full">
              Contact Us
            </button>
          </Link>
        </section>
      </motion.div>

      <FooterSection />
    </div>
  );
};

export default WebMaintenance;
