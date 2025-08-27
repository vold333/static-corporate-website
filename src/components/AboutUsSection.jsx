import React from "react";
import { motion } from "framer-motion";
import Lottie from "react-lottie";
import * as aboutus from "../assets/animations/hero5.json";

const AboutUsSection = () => {
  const aboutUs = {
    loop: true,
    autoplay: true,
    animationData: aboutus,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, x: 50 }, 
    visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: "easeOut" } }, 
  };

  return (
    <section className="bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between">
        <motion.div
          className="flex-1"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }} 
          variants={sectionVariants}
        >
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Who We Are
          </motion.h2>

          <motion.p
            className="text-lg sm:text-xl lg:text-2xl mb-8 font-light text-gray-800"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          >
            We are a team of innovators, creators, and problem-solvers, working
            relentlessly to push the boundaries of technology and design. Our
            mission is to create meaningful solutions that empower individuals
            and transform industries.
          </motion.p>

        </motion.div>

        <motion.div
          className="z-0 flex-1 max-w-4xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }} 
          variants={sectionVariants}
        >
          <Lottie options={aboutUs} height="100%" width="100%" />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUsSection;
