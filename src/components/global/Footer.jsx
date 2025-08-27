import { useState, useEffect } from 'react';
import { FaArrowUp, FaEnvelope, FaMapMarkerAlt, FaLinkedinIn, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { FaPhoneAlt } from "react-icons/fa";

const FooterSection = () => {
  const [showButton, setShowButton] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className="bg-gray-100 text-white py-8 text-center relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 relative">

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mt-4">     
          <div>
            <h4 className="font-semibold text-2xl text-darkblue text-left">Company</h4>
            <ul className="list-none space-y-2 mt-2 text-black justify-start text-left">            
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Home 
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/about-us">
                  About
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/services">
                  Services
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/industries">
                  Products
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/careers">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-2xl text-darkblue text-left">Our Services</h4>
            <ul className="list-none space-y-2 mt-2 text-black text-left">            
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/services/web-development">
                  Web Development 
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/services/app-development">
                  Mobile App Development
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/services/custom-software-development">
                  Custom Software
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/services/digital-marketing">
                  SEO & Digital Marketing
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/graphic-design">
                  Graphic Designing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-2xl text-darkblue text-left">Graphic Designing</h4>
            <ul className="list-none space-y-2 mt-2 text-black text-left">            
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Logo & Branding
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  UI/UX Design
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Social Media Posts
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Video Graphics
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Package Design
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-2xl text-darkblue text-left">Products</h4>
            <ul className="list-none space-y-2 mt-2 text-black text-left">            
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Table Reservation 
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  POS Billing Software
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Kitchen Order Management
                </Link>
              </li>
              <li className="text-base hover:text-blue-800 hover:font-semibold">
                <Link to="/">
                  Wedding & Catering Management
                </Link>
              </li>              
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-2xl text-darkblue text-left">Contact Us</h4>
            <div className="mt-4 text-black text-left">
              <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-lg flex-shrink-0 text-darkblue" />
                <Link
                  to="https://maps.app.goo.gl/xb1ByABnndCYJdSC9"
                  className="text-base w-auto"
                >
                  Tiruchirappalli, Tamil Nadu - 620002.
                </Link>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <FaEnvelope className="text-lg flex-shrink-0 text-darkblue" />
                <a
                  href="mailto:info@kavintechsolutions.com"
                  className="text-base"
                >
                  info@kavintechsolutions.com
                </a>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <FaPhoneAlt className="text-lg flex-shrink-0 text-darkblue" />
                <a href="tel:+917639389053" className="text-base">+91 76393 89053</a>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <FaPhoneAlt className="text-lg flex-shrink-0 text-darkblue" />
                <a href="tel:+919626333336" className="text-base">+91 96263 33336</a>
              </div>              
            </div>

            {/* Social Media Icons */}
            <div className="flex space-x-4 mt-4">
              <a href="https://www.linkedin.com/company/kavintechsolutions/" className="transition duration-200">
                <FaLinkedinIn className="w-5 h-5 text-darkblue hover:text-blue-600" />
              </a>
              <a href="https://www.facebook.com/KavintechSolutions/" className="transition duration-200">
                <FaFacebookF className="w-5 h-5 text-darkblue hover:text-blue-500" />
              </a>
              <a href="https://www.instagram.com/kavintechsolutions/" className="transition duration-200">
                <FaInstagram className="w-5 h-5 text-darkblue hover:text-red-500" />
              </a>
              <a href="https://twitter.com/kavintechtrichy" className="transition duration-200">
                <FaXTwitter className="w-5 h-5 text-darkblue hover:text-gray-600" />
              </a>
              <a href="https://www.youtube.com/channel/UC87SlvjqBrStA1ixmFOfjXA" className="transition duration-200">
                <FaYoutube className="w-5 h-5 text-darkblue hover:text-red-500" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-base text-darkblue">© 2025 Kavintech Solutions | All Rights Reserved</p>
        </div>

        {showButton && (
        <div
          className="fixed bottom-6 right-6 cursor-pointer text-3xl text-darkblue hover:text-accent transition-transform transform hover:scale-110 p-3 bg-white rounded-full shadow-lg hover:shadow-xl inline-flex items-center justify-center z-50"
          onClick={scrollToTop}
          title="Go to top"
        >
          <FaArrowUp className="text-2xl" />
        </div>
      )}
      </div>
    </footer>
  );
};

export default FooterSection;
