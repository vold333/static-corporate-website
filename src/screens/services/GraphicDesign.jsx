import React from "react";
import Header from "../../components/global/Header";
import FooterSection from "../../components/global/Footer";
import { FaShoppingCart, FaCogs, FaSearchDollar } from "react-icons/fa";
import design from "../../assets/images/designer.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const GraphicDesign = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-40 relative"
        style={{ backgroundImage: `url(${design})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="text-5xl font-extrabold relative">Graphic Design</h1>
        <p className="text-xl mt-4 relative">
          We create stunning visuals that communicate your brand’s story, engage your audience, and leave a lasting impression.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-darkblue font-bold rounded-full relative" >
          Get In Touch
        </button>
      </section>

      {/* What We Offer */}     
        <section className="py-16 px-6 bg-white">
          <h2 className="text-4xl font-extrabold text-center mb-8 text-primary">What We Offer</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Branding & Identity",
                desc: "We design logos, color schemes, and other visual elements to establish a strong brand identity.",
                stat: "Integration with popular payment systems.",
                icon: <FaShoppingCart className="text-4xl text-[#00aeef]" />
              },
              {
                title: "Print & Digital Design",
                desc: "From brochures and flyers to social media designs and web assets, we create designs for every need.",
                stat: "Over 200+ successful product launches.",
                icon: <FaCogs className="text-4xl text-[#00aeef]" />
              },
              {
                title: "Website & UI Design",
                desc: "We design user interfaces that are not only aesthetically pleasing but also functional and user-friendly.",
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
              { step: "Initial Consultation & Brainstorming", description: "We discuss your brand vision and design preferences to create a concept that aligns with your values." },
              { step: "Design & Feedback", description: "We create multiple design concepts for you to review, providing revisions based on your feedback." },
              { step: "Final Delivery", description: "We deliver high-quality design files and provide guidance on how to use your new branding or designs effectively." },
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
          <h2 className="text-4xl font-extrabold">Ready to Start Your Dream Design?</h2>
          <p className="mt-4">Design Your Brand – Let’s create a visual identity that speaks volumes. Contact us to get started.</p>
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

export default GraphicDesign;