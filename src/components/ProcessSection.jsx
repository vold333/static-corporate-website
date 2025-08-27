import React from "react";
import { motion } from "framer-motion";
import processImage from "../assets/images/wayofprocess.png"; 

const ProcessSection = () => {
  const steps = [
    {
      title: "Plan",
      description: "Strategizing the perfect approach for success.",
    },
    {
      title: "Develop",
      description: "Turning ideas into robust, scalable solutions.",
    },
    {
      title: "Test",
      description: "Ensuring quality through rigorous testing.",
    },
    {
      title: "Deploy",
      description: "Seamless deployment of your solution.",
    },
    {
      title: "Review",
      description: "Refining with feedback for perfection.",
    },
    {
      title: "Launch",
      description: "Finalizing and delivering exceptional results.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100 relative">
      <motion.div
        className="max-w-8xl mx-auto px-6 relative flex flex-wrap items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0, transition: { duration: 1 } },
        }}
      >
        <motion.div
          className="w-full lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={processImage}
            alt="Process Illustration"
            className="w-[100%] h-[100%] object-contain"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />
        </motion.div>

        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.h2
            className="text-5xl font-extrabold text-black mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Our Way of Process
          </motion.h2>

          <div className="space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="space-y-6"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3, duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <motion.div
                  className="w-12 h-12 bg-teal-900 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.3, duration: 0.6 }}
                >
                  {index + 1}
                </motion.div>
                
                <div className="text-3xl font-semibold font-poppins text-gray-900">
                  {step.title}
                </div>

                <div className="text-lg text-gray-700 font-normal">
                  {step.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ProcessSection;
