import React from 'react';
import { FaUsers, FaBullhorn, FaShoppingCart, FaVideo, FaUniversity, FaBuilding, FaGraduationCap, FaPlane, FaHeartbeat, FaTicketAlt, FaUtensils, FaBriefcase } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const industries = [
  { title: 'Social Networking', icon: <FaUsers />, shape: 'rounded-tr-[40px] rounded-bl-[40px]' },
  { title: 'Digital Marketing', icon: <FaBullhorn />, shape: 'rounded-br-[40px]' },
  { title: 'Ecommerce Development', icon: <FaShoppingCart />, shape: 'rounded-tr-[40px]' },
  { title: 'Video Service', icon: <FaVideo />, shape: 'rounded-b-[40px]' },
  { title: 'Banking Service', icon: <FaUniversity />, shape: 'rounded-l-[40px]' },
  { title: 'Enterprise Service', icon: <FaBuilding />, shape: 'rounded-tl-[40px] rounded-br-[40px]' },
  { title: 'Education Service', icon: <FaGraduationCap />, shape: 'rounded-t-[40px]' },
  { title: 'Tour and Travels', icon: <FaPlane />, shape: 'rounded-bl-[40px]' },
  { title: 'Health Service', icon: <FaHeartbeat />, shape: 'rounded-full' },
  { title: 'Event & Ticket', icon: <FaTicketAlt />, shape: 'rounded-tr-[40px]' },
  { title: 'Restaurant Service', icon: <FaUtensils />, shape: 'rounded-tl-[40px] rounded-br-[40px]' },
  { title: 'Business Consultant', icon: <FaBriefcase />, shape: 'rounded-3xl' },
];

export default function IndustriesSection() {
  return (
    <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-white text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <p className="text-white font-semibold uppercase tracking-widest text-sm">
            Industries we work for
          </p>
          <h2 className="text-5xl font-extrabold mt-4 mb-6 leading-snug tracking-tight text-white">
            Helping Businesses<br />in All Domains
          </h2>
          <p className="text-white/80 text-lg max-w-md leading-relaxed mb-6">
            We do Web Development, Mobile Application Development, Software Development,
            PHP Development, Custom Applications, and more...
          </p>
          <ul className="list-disc list-inside text-lg text-white/80 space-y-2 mb-8">
            <li>Custom software solutions tailored to your needs</li>
            <li>Scalable and secure eCommerce platforms</li>
            <li>Engaging social and video platforms</li>
            <li>Enterprise-grade services and integrations</li>
          </ul>
            <Link to="/services">
              <button className="mt-4 px-6 py-3 bg-white text-blue-900 font-bold rounded-full hover:bg-gray-200 transition">
                Explore Our Services
              </button>
            </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {industries.map((industry, idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-br from-white to-gray-100 text-blue-950 ${industry.shape} p-4 flex flex-col items-center justify-center text-center shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300`}
            >
              <div className="bg-blue-950 text-white text-3xl p-4 rounded-full mb-4 shadow-md hover:scale-110 transition duration-300">
                {industry.icon}
              </div>
              <p className="text-md font-semibold">{industry.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
