import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/global/Header";
import FooterSection from "../components/global/Footer";
import design from "../assets/images/designer.jpg";
import logo from "../assets/images/logo branding.jpg";
import uiux from "../assets/images/uiuxdesign.jpg";
import smo from "../assets/images/smo.jpg";
import video from "../assets/images/videoanimation.jpg";
import pack from "../assets/images/packagedesign2.jpg";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }, 
};

const sections = [
  {
    title: "Logo & Brand Identity Design",
    desc: "We design memorable and unique logos that reflect your brand’s vision and values.",
    points: [
      "Custom Logo Design – Tailored to your business identity.",
      "Brand Guidelines – Color palettes, typography, and design standards.",
      "Business Cards & Stationery – Professional branding assets.",
    ],
    image: logo,
  },
  {
    title: "UI/UX Design",
    desc: "We develop intuitive and user-friendly interfaces that enhance customer experience.",
    points: [
      "Website UI/UX – Wireframes, prototypes, and high-fidelity designs.",
      "Mobile App UI/UX – Responsive and interactive layouts.",
      "Dashboard & Web App Design – Intuitive, data-driven interfaces.",
    ],
    image: uiux,
  },
  {
    title: "Social Media & Marketing Designs",
    desc: "Eye-catching visuals for social media, advertisements, and promotions.",
    points: [
      "Social Media Post Design – Instagram, Facebook, LinkedIn, etc.",
      "Ad Banners & Display Ads – High-converting online ads.",
      "Infographics & Illustrations – Visual storytelling for brands.",
    ],
    image: smo,
  },
  {
    title: "Motion Graphics & Video Animation",
    desc: "We bring brands to life with animated videos and motion graphics.",
    points: [
      "Explainer Videos – Showcase your product or service.",
      "Corporate Presentations – Dynamic animated slideshows.",
      "Product Demos & Ads – Engaging video marketing content.",
    ],
    image: video,
  },
  {
    title: "Print & Packaging Design",
    desc: "We design high-quality print materials to boost offline marketing.",
    points: [
      "Brochures & Flyers – Informative and visually appealing designs.",
      "Product Packaging – Unique, eye-catching packaging design.",
      "Posters & Banners – Large-scale marketing visuals.",
    ],
    image: pack,
  },
];

const GraphicDesignBranding = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-darkblue">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-48 relative"
        style={{
          backgroundImage: `url(${design})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="text-4xl lg:text-5xl xl:text-5xl font-extrabold relative">Graphic Designing and Branding</h1>
        <p className="text-lg lg:text-xl xl:text-xl mt-4 relative">
          We deliver a full range of digital solutions, tailored to elevate your business.
        </p>
      </section>

      {/* Zig-Zag Service Details */}
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
        {sections.map((sec, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row ${
                !isEven ? "md:flex-row-reverse" : ""
              } items-center gap-10`}
            >
              <div className="md:w-1/2">
                <img
                  src={sec.image}
                  alt={sec.title}
                  className="rounded-2xl shadow-lg w-full object-cover h-80"
                />
              </div>
              <div className="md:w-1/2 space-y-4">
                <h3 className="text-2xl font-bold">{sec.title}</h3>
                <p className="text-gray-700 text-lg">{sec.desc}</p>
                <ul className="list-disc list-inside text-lg text-gray-600 space-y-1">
                  {sec.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-darkblue mb-10 leading-tight">
            Why Choose Us for Graphic Design & Branding?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Creative & Experienced Designers – Crafting unique and impactful visuals.",
              "Brand-Focused Approach – Ensuring consistency across all designs.",
              "High-Quality & Scalable Graphics – For both digital and print media.",
              "Latest Design Tools & Techniques – Using Photoshop, Illustrator, Figma, etc.",
              "Quick Turnaround & Revisions – Delivering designs with flexibility and efficiency.",
              "Client-Centric Process – Focused on your goals, vision, and feedback.",
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-left flex gap-4 items-start relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-blue-50 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>

                <div className="text-blue-600 mt-1 text-2xl z-10">✓</div>

                <p className="text-gray-700 text-md z-10">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry-Specific Products Section */}
      <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <section className="max-w-full mx-auto text-center py-16 bg-white">
            <h2 className="text-xl sm:text-3xl font-bold text-darkblue mb-6">Visit Our Industry-Specific Product Solutions</h2>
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

export default GraphicDesignBranding;
