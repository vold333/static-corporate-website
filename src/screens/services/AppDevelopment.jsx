import React from "react";
import Header from "../../components/global/Header";
import FooterSection from "../../components/global/Footer";
import { FaShoppingCart, FaCogs, FaSearchDollar, FaBriefcase, FaGraduationCap, FaConciergeBell, FaDumbbell, FaUsers } from "react-icons/fa";
import appdev from "../../assets/images/appdev.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import kotlin from "../../assets/images/tech/kotlin.png";
import swift from "../../assets/images/tech/swift.png";
import reactnative from "../../assets/images/tech/react.png";
import flutter from "../../assets/images/tech/flutter.png";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const AppDevelopment = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-48 relative"
        style={{ backgroundImage: `url(${appdev})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div> 
        <h1 className="text-5xl font-extrabold relative">Mobile App Development</h1>
        <p className="text-xl mt-4 relative">
          We deliver mobile apps that work seamlessly and enhance user experiences.
        </p>     
      </section>

      {/* What We Offer */}  
      <section className="py-16 px-6 bg-gray-50">
          <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">What We Offer</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Native App Development",
              desc: "Fully optimized mobile apps for iOS and Android to deliver superior performance and functionality.",
              stat: "Integration with popular payment systems.",
              icon: <FaShoppingCart className="text-4xl text-darkblue" />
            },
            {
              title: "Cross-Platform Apps",
              desc: "Develop a single app for both iOS and Android using technologies like React Native and Flutter.",
              stat: "Over 200+ successful product launches.",
              icon: <FaCogs className="text-4xl text-darkblue" />
            },
            {
              title: "App Optimization",
              desc: "We optimize apps for performance, ensuring fast load times, minimal battery consumption, and smooth interaction.",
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

      {/* App Development Section */}
      <section className="py-20 px-6 text-center bg-white max-w-4xl mx-auto">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-blue-950 mb-6">Innovative Mobile Solutions</h1>
          <p className="text-lg">We design and develop sleek, scalable, and feature-rich mobile applications that deliver seamless user experiences. Whether iOS or Android, our apps are built with performance, usability, and future growth in mind—perfectly aligned with your business goals.</p>
      </section>

      {/* Technologies We Use */}
      <section className="py-10 px-6 bg-gray-50">
        <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold text-center text-blue-950 mb-8">
            Technologies We Use
        </h2>
        <div className="max-w-4xl mx-auto text-center text-lg mb-8">
            We leverage the latest frameworks and technologies to ensure performance, security, and scalability.
        </div>

        <div className="flex justify-center flex-wrap gap-10">
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={kotlin} alt="kotlin" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={swift} alt="swift" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={reactnative} alt="react native" className="w-12 h-12" />
            </div>
            <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
            <img src={flutter} alt="flutter" className="w-12 h-12" />
            </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold text-center text-blue-950 mb-8">Our Expertise in Mobile App Development</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            {[
                {
                    title: "E-commerce Apps",
                    desc: "Mobile shopping apps with secure payments, product catalogs, and push notifications.",
                    icon: <FaShoppingCart className="text-4xl text-blue-950" />,
                },
                {
                    title: "Social Networking Apps",
                    desc: "Platforms for connecting users, sharing content, and building communities.",
                    icon: <FaUsers className="text-4xl text-blue-950" />,
                },
                {
                    title: "Health & Fitness Apps",
                    desc: "Track workouts, monitor health metrics, and provide personalized fitness plans.",
                    icon: <FaDumbbell className="text-4xl text-blue-950" />,
                },
                {
                    title: "On-Demand Service Apps",
                    desc: "Apps for booking rides, ordering food, or hiring services like plumbing and cleaning.",
                    icon: <FaConciergeBell className="text-4xl text-blue-950" />,
                },
                {
                    title: "Educational Apps",
                    desc: "Learning platforms, quizzes, and interactive courses for students and professionals.",
                    icon: <FaGraduationCap className="text-4xl text-blue-950" />,
                },
                {
                    title: "Business/Productivity Apps",
                    desc: "Task managers, CRM tools, and collaboration platforms for teams and enterprises.",
                    icon: <FaBriefcase className="text-4xl text-blue-950" />,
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
            <h2 className="text-2xl md:text-3xl font-semibold">
              Powering seamless mobile experiences for modern users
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
          <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold">Ready to Start Your Mobile Application?</h2>
          <p className="mt-4 text-black text-lg">Build Your Mobile App – Let’s bring your app idea to life! Contact us today to get started.</p>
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

export default AppDevelopment;
