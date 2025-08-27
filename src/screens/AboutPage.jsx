import React, { lazy } from 'react';
import Header from '../components/global/Header';
import FooterSection from '../components/global/Footer';
import AboutUsSection from "../components/AboutUsSection";
import videoBg from '../assets/images/video1.mp4';
import { GiBullseye } from "react-icons/gi";
import { FaRegLightbulb } from "react-icons/fa6";
import { FaUsers, FaRocket, FaShieldAlt, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";
import CountUp from 'react-countup';
import { useInView } from "react-intersection-observer";
import sectionImage from '../assets/images/whychooseus.png';
import { FaLightbulb, FaUserCheck, FaMicrochip, FaGlobe, FaTools } from 'react-icons/fa';

const getIconForFeature = (title) => {
  switch (title) {
    case 'Innovative & Scalable':
      return <FaLightbulb />;
    case 'Customer-Centric Approach':
      return <FaUserCheck />;
    case 'Cutting-Edge Technology':
      return <FaMicrochip />;
    case 'Quality Assurance':
      return <FaShieldAlt />;
    case 'Global Expertise':
      return <FaGlobe />;
    case 'End-to-End Support':
      return <FaTools />;
    default:
      return null;
  }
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

const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const whyChooseUsFeatures = [
  {
    title: 'Innovative & Scalable',
    description: 'Future-proof technology for sustainable growth.',
  },
  {
    title: 'Customer-Centric Approach',
    description: 'Tailored solutions to meet specific business needs.',
  },
  {
    title: 'Cutting-Edge Technology',
    description: 'Leveraging AI, cloud computing, and automation.',
  },
  {
    title: 'Quality Assurance',
    description: 'Ensuring high performance, security, and seamless functionality.',
  },
  {
    title: 'Global Expertise',
    description: 'Serving clients across industries worldwide.',
  },
  {
    title: 'End-to-End Support',
    description: 'From ideation to deployment and beyond.',
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-darkblue text-white h-[300px] md:h-[400px] lg:h-[500px]">
          <video
            autoPlay
            loop
            muted
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          >
            <source src={videoBg} onLoad={lazy} type="video/mp4" />
          </video>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center max-w-2xl px-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold">
                About Us
              </h1>
              <p className="mt-4 text-lg md:text-xl">
                Your Global Partner in Software Development
              </p>
            </div>
          </div>
        </section>

        {/* About Us */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <AboutUsSection />
        </motion.div>        

        {/* Core Values Section */}
        <section className="py-10 px-6 bg-gray-100 relative overflow-hidden">

          <div className="relative max-w-7xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-darkblue tracking-tight mb-6">
              Our Core Values
            </h2>
            <p className="text-lg md:text-xl text-black max-w-2xl mx-auto mb-12">
              Guiding principles that define our commitment to excellence and innovation.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
              {[
                {
                  icon: <FaUsers className="text-white" />,
                  title: 'Client-Centric Approach',
                  description: 'We surpass customer expectations and build long-term relationships.',
                },
                {
                  icon: <FaRocket className="text-white" />,
                  title: 'Competitive Edge',
                  description: 'Delivering top-tier solutions with exceptional customer service.',
                },
                {
                  icon: <FaShieldAlt className="text-white" />,
                  title: 'Integrity',
                  description: 'Upholding ethical standards and fostering trust through transparency.',
                },
                {
                  icon: <FaChartLine className="text-white" />,
                  title: 'Performance Excellence',
                  description: 'Driving superior results with a commitment to growth and excellence.',
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="relative p-8 bg-white/90 shadow-xl rounded-3xl transition-transform transform hover:-translate-y-4 hover:shadow-2xl border-t-4 border-[#00aeef]"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-[#00aeef] to-darkblue rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                    <div className="text-3xl text-white">{value.icon}</div>
                  </div>

                  <h3 className="text-xl font-semibold text-darkblue mt-10 group-hover:text-[#00aeef] transition-colors">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-gray-700 group-hover:text-gray-900 text-lg transition-colors">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Mission & Vision Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <section className="py-16 px-6 bg-gray-100">
            <div className="max-w-7xl mx-auto text-center mb-12">
              <h2 className="text-4xl font-bold text-darkblue tracking-wide">
                Our Mission & Vision
              </h2>
              <p className="mt-4 text-lg text-black max-w-3xl mx-auto">
                Our mission is to be the premier web design and SEO company in New Singapore, while our vision is to lead in Hosting, Development, Web Design, and SEO, empowering individuals through Research & Development and IT Training.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-12">
              {/* Mission */}
              <div className="group flex flex-col items-center text-center bg-white shadow-lg rounded-3xl p-8 w-full sm:w-1/2 md:w-1/3 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <div className="relative mb-4">
                  <div className="absolute inset-0 rounded-full blur-xl animate-pulse w-16 h-16 mx-auto"></div>
                  <div className="relative text-6xl text-darkblue transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <GiBullseye />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-darkblue mb-2">Our Mission</h3>
                <p className="text-lg text-black">
                  Empowering businesses through cutting-edge technology and digital solutions to drive success and innovation.
                </p>
              </div>

              {/* Vision */}
              <div className="group flex flex-col items-center text-center bg-white shadow-lg rounded-3xl p-8 w-full sm:w-1/2 md:w-1/3 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <div className="relative mb-4">
                  <div className="absolute inset-0 rounded-full blur-xl animate-pulse w-16 h-16 mx-auto"></div>
                  <div className="relative text-6xl text-darkblue transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <FaRegLightbulb />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-darkblue mb-2">Our Vision</h3>
                <p className="text-lg text-black">
                  To be a global leader in IT solutions, setting benchmarks for technological excellence and customer satisfaction.
                </p>
              </div>

            </div>
          </section>
        </motion.div>

        {/* Why Choose Kavintech Solutions Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
          }}
        >
          <section className="py-16 px-6 bg-gradient-to-br from-[#f7faff] to-white relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="w-96 h-96 bg-[#00aeef]/20 rounded-full blur-3xl opacity-50 top-1/4 left-1/4"></div>
              <div className="w-72 h-72 bg-[#ff9900]/20 rounded-full blur-3xl opacity-50 bottom-1/4 right-1/4"></div>
            </div>

            <div className="relative max-w-max mx-auto grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-darkblue mb-6">
                  Why Choose Us?
                </h2>
                <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg">
                  At Kavintech Solutions Pvt Ltd, we specialize in custom IT services that drive business growth through innovation and digital transformation.
                </p>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                  {whyChooseUsFeatures.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center p-6 bg-white rounded-3xl shadow-md hover:shadow-2xl transition-transform transform hover:-translate-y-2"
                    >
                      {/* Icon */}
                      <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-[#00aeef] to-darkblue rounded-full mr-4 shrink-0">
                        <span className="text-2xl text-white">{getIconForFeature(item.title)}</span>
                      </div>

                      {/* Title and Description */}
                      <div>
                        <h3 className="text-lg md:text-xl font-semibold text-darkblue">{item.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Image */}
              <div className="flex justify-center">
                <img
                  src={sectionImage}
                  alt="Our Services"
                  className="object-contain w-full h-full"
                />
              </div>
            </div>
          </section>
        </motion.div>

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

      </main>
      <FooterSection />
    </div>
  );
};

export default About;
