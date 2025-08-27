import React from "react";
import Header from "../../components/global/Header";
import FooterSection from "../../components/global/Footer";
import { FaBuilding, FaChartLine, FaGraduationCap, FaHeartbeat, FaLaptopCode, FaPiggyBank, FaShoppingCart, FaTools, FaUtensils } from "react-icons/fa";
import webdev from "../../assets/images/webdev.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import react from '../../assets/images/tech/react.png';
import node from '../../assets/images/tech/node-js.png';
import wordpress from '../../assets/images/tech/wordpress.png';
import shopify from '../../assets/images/tech/Shopify.png';

const sectionVariants = {
    hidden: { opacity: 0, y: 50 }, 
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const WebDevelopment = () => {
    return (
        <div className="min-h-screen bg-white">

            <Header />

            {/* Hero Section */}
            <section
                className="bg-primary text-white text-center py-48 relative"
                style={{ backgroundImage: `url(${webdev})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="absolute inset-0 bg-black opacity-50"></div> 
                <h1 className="text-5xl font-extrabold relative ">Web Design & Development</h1>
                <p className="text-xl mt-4 relative ">
                    Creating responsive, user-friendly websites to enhance your online presence.
                </p>          
            </section>        

            {/* What We Offer */}
            <section className="py-16 px-6 bg-gray-50">
                <h2 className="text-4xl font-extrabold text-center text-blue-950 mb-8">What We Offer</h2>
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                {[
                    {
                        title: "Responsive Design",
                        desc: "Websites that look great on any device.",
                        stat: "Over 100 responsive websites created",
                        icon: <FaLaptopCode className="text-4xl text-blue-950" />,
                    }, {
                        title: "Custom Solutions",
                        desc: "Tailored features for your specific needs.",
                        stat: "85% of projects are custom-built",
                        icon: <FaTools className="text-4xl text-blue-950" />
                    }, {
                        title: "SEO Optimized",
                        desc: "Boost your website's visibility on search engines.",
                        stat: "SEO services that improved client rankings by 40%",
                        icon: <FaChartLine className="text-4xl text-blue-950" />
                    },

                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className="relative p-6 shadow-lg rounded-3xl bg-white border-t-4 border-[#00aeef] hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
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

            {/* Intro Section */}
            <section className="py-20 px-6 text-center bg-white max-w-4xl mx-auto">
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-blue-950 mb-6">Crafting Digital Experiences</h1>
                <p className="text-lg">We specialize in building modern, responsive, and high-performing websites tailored to your brand. Our solutions combine aesthetics, functionality, and the latest technologies to deliver outstanding results.</p>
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
                    <img src={react} alt="React" className="w-12 h-12" />
                    </div>
                    <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
                    <img src={node} alt="Node.js" className="w-12 h-12" />
                    </div>
                    <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
                    <img src={wordpress} alt="wordpress" className="w-12 h-12" />
                    </div>
                    <div className="w-16 h-16 lg:w-20 lg:h-20 xl:w-20 xl:h-20 bg-white shadow-md rounded-xl flex items-center justify-center">
                    <img src={shopify} alt="shopify" className="w-12 h-12" />
                    </div>
                </div>
            </section>

            <section className="py-16 px-6 bg-gray-50">
                <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold text-center text-blue-950 mb-8">Websites for Every Business Need</h2>
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "E-commerce Websites",
                            desc: "Online stores with secure payment gateways, inventory management, and seamless user experiences.",
                            icon: <FaShoppingCart className="text-4xl text-blue-950" />,
                        },
                        {
                            title: "Corporate Websites",
                            desc: "Professional websites for businesses to showcase their services, team, and brand identity.",
                            icon: <FaBuilding className="text-4xl text-blue-950" />,
                        },
                        {
                            title: "Restaurant Websites",
                            desc: "Menus, online ordering systems, and reservation tools tailored for the food industry.",
                            icon: <FaUtensils className="text-4xl text-blue-950" />,
                        },
                        {
                            title: "Banking & Finance Websites",
                            desc: "Secure, compliant websites for financial institutions with features like account dashboards and transaction tracking.",
                            icon: <FaPiggyBank className="text-4xl text-blue-950" />,
                        },
                        {
                            title: "Healthcare Websites",
                            desc: "Patient portals, appointment scheduling, and telemedicine integrations for healthcare providers.",
                            icon: <FaHeartbeat className="text-4xl text-blue-950" />,
                        },
                        {
                            title: "Educational Platforms",
                            desc: "Learning management systems (LMS), course portals, and student dashboards for educational institutions.",
                            icon: <FaGraduationCap className="text-4xl text-blue-950" />,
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
                    Trusted by <span className="font-bold">50+</span> business partners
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
                    <h2 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold">Ready to Get Started?</h2>
                    <p className="mt-4 text-black text-lg">Contact us today for a FREE consultation and let's discuss your project!</p>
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

export default WebDevelopment;
