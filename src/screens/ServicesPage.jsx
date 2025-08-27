import React from "react";
import { motion } from "framer-motion";
import Header from "../components/global/Header";
import FooterSection from "../components/global/Footer";
import { Link } from "react-router-dom";
import webdev from "../assets/images/webdev.jpg";
import appdev from "../assets/images/appdev.jpg";
import ecom from "../assets/images/ecommerce.jpg";
import digimarket from "../assets/images/seo.jpg";
import customsoftware from "../assets/images/customsoftware.jpg";
import design from "../assets/images/designer.jpg";
import saas from "../assets/images/maintenance.jpg";
import { TbExternalLink } from "react-icons/tb";

import react from "../assets/images/tech/react.png";
import node from "../assets/images/tech/node-js.png";
import WordPress from "../assets/images/tech/wordpress.png";
import Shopify from "../assets/images/tech/Shopify.png";
import kotlin from "../assets/images/tech/kotlin.png";
import swift from "../assets/images/tech/swift.png";
import RN from "../assets/images/tech/RN.png";
import flutter from "../assets/images/tech/flutter.png";
import aws from "../assets/images/tech/aws.png";
import laravel from "../assets/images/tech/laravel.png";
import figma from "../assets/images/tech/figma.png";
import ps from "../assets/images/tech/adobe-photoshop.png";
import lr from "../assets/images/tech/photoshop-lightroom.png";
import illustrator from "../assets/images/tech/illustrator.png";
import marketing from "../assets/images/tech/marketing.png";
import seo from "../assets/images/tech/seo (1).png";
import ads from "../assets/images/tech/logo.png";
import backlinks from "../assets/images/tech/backlinks.png";


const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const services = [
  {
    title: "Web Development",
    desc: "We design and develop responsive, high-performance websites that enhance user experience and engagement. Our solutions include custom websites, CMS-based platforms (WordPress, Shopify, etc.), and progressive web apps (PWA) to help businesses build a strong online presence.",
    features: ["Responsive Design", "Custom Solutions", "SEO Optimized"],
    image: webdev,
    link: "/services/web-development",
    techIcons: [react, node, WordPress, Shopify],
  },
  {
    title: "Mobile App Development",
    desc: "Our end-to-end mobile app development services help businesses launch innovative apps on Android, iOS, and cross-platform frameworks (Flutter, React Native). We focus on user-friendly design, scalability, and seamless functionality to deliver high-quality mobile experiences.",
    features: ["Native App Development", "Cross-Platform Apps", "App Optimization"],
    image: appdev,
    link: "/services/app-development",
    techIcons: [kotlin, swift, flutter, RN],
  },
  {
    title: "E-commerce Solutions",
    desc: "We provide custom e-commerce website development with secure payment gateways, order management systems, inventory tracking, and multi-vendor marketplaces. Our solutions help businesses sell online efficiently while enhancing customer experience.",
    features: ["Custom Shopping Cart", "Product Management", "SEO for E-commerce"],
    image: ecom,
    link: "/services/ecommerce",
    techIcons: [Shopify, WordPress, node],
  },
  {
    title: "Digital Marketing",
    desc: "Our data-driven digital marketing strategies help businesses gain visibility, drive traffic, and increase conversions.",
    features: ["On-Page & Off-Page SEO", "Content & Social Media Marketing", "Pay-Per-Click Advertising"],
    image: digimarket,
    link: "/services/digital-marketing",
    techIcons: [marketing, seo, ads, backlinks],
  },
  {
    title: "Custom Software Development",
    desc: "We build tailor-made software solutions for businesses looking to automate processes, enhance productivity, and improve efficiency. Our expertise includes enterprise software, cloud-based applications, SaaS product development, and AI-powered automation.",
    features: ["Custom Applications", "Cloud-based Solutions", "Enterprise Software Development"],
    image: customsoftware,
    link: "/services/custom-software-development",
    techIcons: [node, aws, laravel],
  },
  {
    title: "Graphic Design & Branding",
    desc: "We create compelling visual identities that enhance brand recognition and engagement. Our expert designers craft logos, UI/UX designs, marketing visuals, and animations to help businesses stand out in the competitive digital landscape.",
    features: ["Website & UI Design", "Branding & Identity", "Print & Digital Design"],
    image: design,
    link: "/graphic-design",
    techIcons: [figma, ps, illustrator, lr],
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2 } },
};

const ServiceSection = () => {
  return (
    <div className="bg-gray-100 text-darkblue">
      <Header />

        {/* Hero Section */}
        <section
            className="bg-primary text-white text-center py-48 relative"
            style={{ backgroundImage: `url(${saas})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div> 
          <h1 className="text-5xl font-extrabold relative ">Our Services</h1>
          <p className="text-xl mt-4 relative ">
            We deliver a full range of digital solutions, tailored to elevate your business.
          </p>    
        </section>

        {/* Services Intro */}
        <section className="text-center py-10 px-6 max-w-5xl mx-auto">
          <motion.h2
            className="text-4xl font-bold mb-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Services
          </motion.h2>
        </section>

        {/* Services List */}
        <div className="space-y-24 mb-8 max-w-7xl mx-auto px-6">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                className={`flex flex-col-reverse md:flex-row items-center md:items-start gap-10 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                {/* Image */}
                <div className="md:w-1/2">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-2xl shadow-lg w-full object-cover h-80"
                  />
                </div>

                {/* Text Content */}
                <div className="md:w-1/2 space-y-4">
                  <h3 className="text-3xl font-bold">{service.title} 
                    <Link
                      to={service.link}
                      className="inline-block ml-4 text-darkblue bg-white px-2 py-2 rounded-full font-semibold hover:bg-darkblue hover:text-white transition"
                    >
                      <TbExternalLink className="text-2xl font-bold" />
                    </Link>
                  </h3>               
                  
                  <p className="text-gray-700 text-lg">{service.desc}</p>         

                 {/* Technology Icons */}
                {service.techIcons && service.techIcons.length > 0 && (
                  <div className="flex flex-wrap items-center p-5 gap-7 mt-4">
                    {service.techIcons.map((iconSrc, i) => (
                      <img
                        key={i}
                        src={iconSrc}
                        alt="Technology Icon"
                        className="w-12 h-12 object-contain hover:scale-110 transition-transform"
                      />
                    ))}
                  </div>
                )}             
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Industry-Specific Products Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <section className="max-w-full mx-auto text-center py-16 bg-white">
            <h2 className="text-2xl sm:text-3xl font-bold text-darkblue mb-6">Visit Our Industry-Specific Product Solutions</h2>
            <p className="text-gray-600 text-lg mb-8">Discover tailored solutions designed to meet the unique needs of your industry.</p>
            <Link to="/industries" className="inline-block bg-darkblue text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-[#008ac7] transition duration-300">
              Explore Our Products
            </Link>
          </section>
        </motion.div>

      <FooterSection />
    </div>
  );
};

export default ServiceSection;
