import React from "react";
import { motion } from "framer-motion"; 
import Header from "../components/global/Header";
import HeroSection from "../components/HeroSection";
import ServiceSection from "../components/ServicesSection";
import FooterSection from "../components/global/Footer";
import CountUp from 'react-countup';
import { useInView } from "react-intersection-observer";
import ClientsSection from "../components/ClientsSection";
import IndustriesSection from "../components/IndustriesSection";
import CoreServicesSection from "../components/CoreServicesSection";
import AboutUsSection from "../components/AboutUsSection";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const StatCard = ({ stat }) => {
  const [inViewRef, inView] = useInView({
    triggerOnce: true, 
    threshold: 0.2, 
  });

  return (
    <div ref={inViewRef}>
      <h3 className="text-4xl font-extrabold">
        {inView ? (
          <CountUp end={stat.number} duration={3} />
        ) : (
          0 
        )}
        {stat.suffix}
      </h3>
      <p className="mt-2 text-xl">{stat.label}</p>
    </div>
  );
};

const Home = () => {

  return (
    <div className="min-h-screen bg-gray-50">
      
      <Header />

      <HeroSection />
      
        {/* About Us */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <AboutUsSection />
        </motion.div> 

      <CoreServicesSection /> 

      {/* Achievements Section */}
      <section className="bg-gradient-to-r from-darkblue to-[#00aeef] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 text-center">
          {[
            { number: 100, suffix: '+', label: 'Projects Delivered' },
            { number: 50, suffix: '+', label: 'Global Clients' },
            { number: 20, suffix: '+', label: 'Industries' },
            { number: 15, suffix: '', label: 'Years of Experience' },
          ].map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>
      </section>    

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <ServiceSection />
      </motion.div>

      <IndustriesSection />
      
      <ClientsSection />

      <FooterSection />
    </div>
  );
};

export default Home;
