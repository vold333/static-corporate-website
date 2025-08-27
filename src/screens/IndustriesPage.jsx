import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/global/Header";
import FooterSection from "../components/global/Footer";
import indus from "../assets/images/indus.jpg";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const products = [
  {
    title: "Online Table Reservation System",
    image: indus,
    description:
      "A customized reservation system for restaurants and cafes, allowing customers to book tables in advance.",
    features: [
      "Real-Time Booking – Customers can book tables instantly.",
      "Automated Notifications – SMS & email confirmations.",
      "Integration with POS & Billing – Seamless order processing.",
      "Customizable Booking Forms – Tailor booking fields to your needs.",
      "Waitlist Management – Handle overbookings efficiently.",
      "Analytics Dashboard – Track reservations and customer trends.",
    ],
    additionalInfo: {
      benefits: [
        "Boosts customer satisfaction by reducing wait times.",
        "Increases table turnover and revenue.",
        "Reduces no-shows with automated reminders.",
      ],
      pricing: ["Starter Plan: $49/month", "Pro Plan: $99/month", "Enterprise: Custom Pricing"],
    },
  },
  {
    title: "POS Billing Software",
    image: indus,
    description:
      "A comprehensive billing system for retail, restaurants, and service businesses.",
    features: [
      "Fast & Secure Transactions – Barcode scanning, invoice generation.",
      "Multi-Payment Support – Cash, credit, digital wallets.",
      "Sales & Inventory Tracking – Real-time analytics & reporting.",
      "Customer Loyalty Programs – Reward repeat customers.",
      "Employee Management – Role-based access control.",
      "Cloud Backup – Data secured and accessible anywhere.",
    ],
    additionalInfo: {
      benefits: [
        "Streamlines operations with a single platform.",
        "Improves accuracy in billing and inventory management.",
        "Enhances customer experience with seamless payments.",
      ],
      pricing: ["Basic Plan: $79/month", "Advanced Plan: $149/month", "Custom: Contact Us"],
    },
  },
  {
    title: "Kitchen Order Management System (KOT)",
    image: indus,
    description:
      "A restaurant kitchen order tracking system for seamless food preparation and delivery.",
    features: [
      "Automated Order Routing – Orders sent directly to kitchen screens.",
      "Real-Time Updates – Kitchen staff receive instant order notifications.",
      "Integration with POS & Billing – Ensuring a smooth workflow.",
      "Advanced Dashboard - Data analytics in neat graphical representation.",
      "Order History – Track past orders for insights.",
      "Customizable Workflows – Adapt to your kitchen’s unique processes.",
    ],
    additionalInfo: {
      benefits: [
        "Reduces errors and delays in order preparation.",
        "Improves kitchen efficiency and coordination.",
        "Enhances customer satisfaction with faster service.",
      ],
      pricing: ["Standard Plan: $69/month", "Premium Plan: $129/month", "Custom: Contact Us"],
    },
  },
  {
    title: "Wedding & Catering Management System",
    image: indus,
    description:
      "A complete event and catering management platform for weddings and large-scale events.",
    features: [
      "Event Planning & Scheduling – End-to-end event management.",
      "Menu & Catering Orders – Customizable meal packages.",
      "Guest Management & Invoicing – Tracking attendees & payments.",
      "Vendor Coordination – Manage suppliers and partners.",
      "Customizable Templates – Create branded invitations and contracts.",
      "Post-Event Analytics – Evaluate success metrics.",
    ],
    additionalInfo: {
      benefits: [
        "Simplifies complex event planning workflows.",
        "Ensures accurate tracking of guest lists and payments.",
        "Provides actionable insights for future events.",
      ],
      pricing: ["Basic Plan: $89/month", "Pro Plan: $169/month", "Enterprise: Custom Pricing"],
    },
  },
];

const Industries = () => {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 text-darkblue">
      <Header />

      {/* Hero Section */}
      <section
        className="bg-primary text-white text-center py-48 relative overflow-hidden"
        style={{
          backgroundImage: `url(${indus})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <h1 className="text-3xl lg:text-5xl xl:text-6xl font-extrabold relative">Our Industry-Specific Products</h1>
        <p className="text-xl mt-4 relative">
          Tailored solutions to elevate your business operations.
        </p>
      </section>

      {/* Product Sections */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-20">
        {products.map((product, index) => (
          <motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
            className={`flex flex-col md:flex-row items-center gap-10 ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <motion.img
              src={product.image}
              alt={product.title}
              className="w-full md:w-1/2 h-80 object-cover rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105"
            />
            <div className="md:w-1/2">
              <h3 className="text-xl lg:text-3xl xl:text-3xl font-bold mb-4">{product.title}</h3>
              <p className="text-gray-600 text-lg mb-6">{product.description}</p>

              <ul className="list-disc list-inside text-gray-600 space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-lg pt-1 gap-2">
                    <span className="text-green-500 font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <div className="flex gap-4 border-b border-gray-300">
                  <button
                    onClick={() => setActiveTab(index === activeTab ? null : index)}
                    className={`pb-2 font-semibold text-lg transition-colors duration-300 cursor-pointer ${
                      activeTab === index
                        ? "border-b-2 border-primary text-primary"
                        : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    Benefits
                  </button>
                  <button
                    onClick={() => setActiveTab(index + 100 === activeTab ? null : index + 100)}
                    className={`pb-2 font-semibold text-lg transition-colors duration-300 cursor-pointer ${
                      activeTab === index + 100
                        ? "border-b-2 border-primary text-primary"
                        : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    Pricing
                  </button>
                </div>

                {activeTab === index && (
                  <ul className="mt-4 space-y-2">
                    {product.additionalInfo.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-blue-500 font-bold">•</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === index + 100 && (
                  <ul className="mt-4 space-y-2">
                    {product.additionalInfo.pricing.map((price, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-yellow-500 font-bold">$</span>
                        <span>{price}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </section>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <section className="max-w-full mx-auto text-center py-16 bg-white">
            <h2 className="text-2xl sm:text-3xl font-bold text-darkblue mb-6">Interested in Our Industry-Specific Products?</h2>
            <p className="text-gray-600 text-lg mb-8">Reach out to us and let's discuss how we can help your business grow.</p>
            <Link
              to="/contact-us"
              className="inline-block bg-darkblue text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-[#008ac7] transition duration-300"
            >
              Contact Us
            </Link>
          </section>
        </motion.div>

      <FooterSection />
    </div>
  );
};

export default Industries;