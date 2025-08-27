import React from "react";
import Header from "../components/global/Header";
import FooterSection from "../components/global/Footer";
import { MdLocationOn, MdEmail, MdPhone, MdAccessTime } from "react-icons/md";
import indus from "../assets/images/slide3.jpg";

const Contact = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <section
                className="bg-primary text-white text-center py-48 relative"
                style={{
                backgroundImage: `url(${indus})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <h1 className="text-5xl font-extrabold relative">Contact Us</h1>
                <p className="text-xl mt-4 relative">
                 Reach out to us for all business related and career related queries
                </p>        
            </section>

            <main className="py-16 px-6 bg-gradient-to-b from-[#f7faff] to-white">
                <section className="max-w-7xl mx-auto text-center mb-4">
                    <h2 className="text-4xl font-bold text-darkblue">Contact Details</h2>
                    <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
                        We'd love to hear from you! Here's how you can get in touch with us.
                    </p>

                    <div className="grid md:grid-cols-2 gap-12 mt-12 text-left">
                        <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.733150027309!2d78.69328947591819!3d10.831721789320417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5b172920fb5%3A0x83b6b4a106e7dcb9!2sKavintech%20Solutions!5e0!3m2!1sen!2sin!4v1744085455112!5m2!1sen!2sin"
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>

                        <div className="rounded-2xl p-8 space-y-6">
                            <h3 className="text-2xl lg:text-4xl xl:text-4xl font-bold text-[#0b1359] text-center mb-4">Kavintech Solutions</h3>

                            <div className="flex items-start space-x-4">
                                <MdLocationOn size={28} className="text-darkblue mt-1" />
                                <div>
                                    <p className="text-lg uppercase font-semibold">Address</p>
                                    <a href="https://maps.app.goo.gl/kFAVG1zQYycPu1EQ8" className="text-gray-700 text-lg">
                                        No.3, GemPlaza, 1B, 1st Floor, Sankaran Pillai Road, <br />
                                        Near Chatram Bus Stand, Trichy-620002
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <MdEmail size={26} className="text-darkblue mt-1" />
                                <div>
                                    <p className="text-lg uppercase font-semibold">Email</p>
                                    <a href="mailto:info@kavintechsolutions.com" className="text-[#00aeef] text-lg">
                                        info@kavintechsolutions.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <MdPhone size={26} className="text-darkblue mt-1" />
                                <div>
                                    <p className="text-lg uppercase font-semibold">Phone</p>
                                    <p>
                                        <a href="tel:+917639389053" className="text-[#00aeef] block text-lg">+91 76393 89053</a>
                                        <a href="tel:+919626333336" className="text-[#00aeef] block text-lg">+91 96263 33336</a>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <MdAccessTime size={26} className="text-darkblue mt-1" />
                                <div>
                                    <p className="text-lg uppercase font-semibold">Office Hours</p>
                                    <p className="text-gray-700 text-lg">Monday to Saturday, <br></br> 9:00 AM to 6:30 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-10 bg-white p-6 text-center">
                        <p className="text-lg text-gray-700">
                        For any business related enquiries, mail us at:{" "}
                        <a
                            href="mailto:info@kavintechsolutions.com"
                            className="text-[#00aeef] font-medium hover:underline"
                        >
                            info@kavintechsolutions.com
                        </a>
                        </p>
                    </div>
                </section>
            </main>
            
            <FooterSection />
        </div>
    );
};

export default Contact;
