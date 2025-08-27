import logo from "../.././assets/images/logo.png";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom"; 
import { HiOutlineBars3 } from "react-icons/hi2";
import { Brush, Users, Mail, X } from "lucide-react";
import { IoMdCall } from "react-icons/io";
import { IoMdMail } from "react-icons/io";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdHome } from "react-icons/md";
import { BsInfoCircle } from "react-icons/bs";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { AiOutlineProduct } from "react-icons/ai";

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const toggleServicesDropdown = () => setIsServicesOpen(!isServicesOpen);

  const location = useLocation(); // Get the current location

  const isActive = (path) => location.pathname === path;

  return (
    
    <header className="bg-white text-primary py-4 px-6 md:px-10 sticky top-0 z-10 shadow-lg">
      <div className="flex justify-between items-center md:hidden">
        <HiOutlineBars3
          onClick={toggleSidebar}
          className="text-primary text-3xl focus:outline-none mx-4"
        />
          <Link to="/">
            <img
              src={logo}
              alt="Kavintech Logo"
              className="w-56 h-auto transition-transform duration-300 transform hover:scale-110"
            />
          </Link>
        <div className="w-10"></div>
      </div>
      
      <div className="bg-white hidden text-primary py-1 px-6 md:px-10 md:flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <IoMdCall className="w-5 h-5 text-darkblue"/>
            <a href="tel:+917639389053" className="text-md font-medium text-darkblue">+91 76393 89053</a>
          </div>
          <div className="flex items-center space-x-2">
            <IoMdMail className="w-5 h-5 text-darkblue" />
            <a href="mailto:info@kavintechsolutions.com" className="text-md font-medium text-darkblue">info@kavintechsolutions.com</a>
          </div>
        </div>

        <div className="flex space-x-4">
          <a href="https://www.linkedin.com/company/kavintechsolutions/" className="transition duration-200">
            <FaLinkedinIn className="w-4 h-4 text-darkblue hover:text-blue-600" />
          </a>
          <a href="https://www.facebook.com/KavintechSolutions/" className="transition duration-200">
            <FaFacebookF className="w-4 h-4 text-darkblue hover:text-blue-500" />
          </a>
          <a href="https://www.instagram.com/kavintechsolutions/" className="transition duration-200">
            <FaInstagram className="w-4 h-4 text-darkblue hover:text-red-500" />
          </a>
          <a href="https://twitter.com/kavintechtrichy" className="transition duration-200">
            <FaXTwitter className="w-4 h-4 text-darkblue hover:text-gray-600" />
          </a>
          <a href="https://www.youtube.com/channel/UC87SlvjqBrStA1ixmFOfjXA" className="transition duration-200">
            <FaYoutube className="w-4 h-4 text-darkblue hover:text-red-500" />
          </a>
        </div>
      </div>

      <div className="hidden md:flex md:flex-wrap md:justify-between md:items-center min-w-full">
        <div className="flex flex-shrink-0 items-center">
          <Link to="/">
            <img
              src={logo}
              alt="Kavintech Logo"
              className="w-70 h-auto transition-transform duration-300 transform hover:scale-110"
            />
          </Link>
        </div>
        <nav>
          <ul className="flex space-x-6 ml-1 text-lg">
            <li>
              <Link
                to="/"
                className={`relative px-4 py-2 text-primary font-poppins after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                  isActive("/") ? "after:w-full" : "hover:after:w-full"
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                className={`relative px-4 py-2 text-primary font-poppins after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                  isActive("/about-us") ? "after:w-full" : "hover:after:w-full"
                }`}
              >
                About
              </Link>
            </li>
            <li className="relative group">
              <Link
                to="/services"
                className={`relative px-4 py-2 text-primary font-poppins after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                  isActive("/services") ? "after:w-full" : "hover:after:w-full"
                }`}
              >
                Services ▼
              </Link>
              {/* Dropdown Menu */}
              <div className="absolute left-0 hidden mt-2 bg-white text-primary rounded-lg shadow-lg group-hover:block transition-opacity duration-300 opacity-0 group-hover:opacity-100 w-96 gap-4 z-[9999]">            
              
                <div className="space-y-2">
                  <Link
                    to="/services/web-development"
                    className="block px-4 py-2 hover:bg-darkblue hover:text-white rounded-lg transition duration-200 ease-in-out font-poppins"
                  >
                    Web Design & Development
                  </Link>
                  <Link
                    to="/services/app-development"
                    className="block px-4 py-2 hover:bg-darkblue hover:text-white rounded-lg transition duration-200 ease-in-out font-poppins"
                  >
                    Mobile App Development
                  </Link>
                  <Link
                    to="/services/ecommerce"
                    className="block px-4 py-2 hover:bg-darkblue hover:text-white rounded-lg transition duration-200 ease-in-out font-poppins"
                  >
                    E-commerce Solutions
                  </Link>
                  <Link
                    to="/services/custom-software-development"
                    className="block px-4 py-2 hover:bg-darkblue hover:text-white rounded-lg transition duration-200 ease-in-out font-poppins"
                  >
                    Custom Software Development
                  </Link>
                </div>
                <div className="space-y-2">        
                  <Link
                    to="/services/digital-marketing"
                    className="block px-4 py-2 hover:bg-darkblue hover:text-white rounded-lg transition duration-200 ease-in-out font-poppins"
                  >
                    Digital Marketing
                  </Link>               
                </div>            
              </div>
            </li>
            <li>
              <Link
                to="/graphic-design"
                className={`relative px-4 py-2 text-primary font-poppins after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                  isActive("/graphic-design") ? "after:w-full" : "hover:after:w-full"
                }`}
              >
                Designing
              </Link>
            </li>
            <li>
              <Link
                to="/industries"
                className={`relative px-4 py-2 text-primary font-poppins after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                  isActive("/industries") ? "after:w-full" : "hover:after:w-full"
                }`}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/careers"
                className={`relative px-4 py-2 text-primary font-poppins after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                  isActive("/careers") ? "after:w-full" : "hover:after:w-full"
                }`}
              >
                Careers
              </Link>
            </li>
            <li>
              <Link
                to="/contact-us"
                className={`relative px-4 py-2 text-primary font-poppins after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-current after:transition-all after:duration-300 ${
                  isActive("/contact-us") ? "after:w-full" : "hover:after:w-full"
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div
        className={`fixed top-0 left-0 w-64 h-screen bg-white rounded-r-2xl shadow-xl z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 md:hidden`}
      >
        <div className="p-4 flex justify-between items-center bg-white text-darkblue rounded-tr-2xl">
          <Link to="/" className="font-semibold text-xl tracking-wide">
            Kavintech Solutions
          </Link>
          <button onClick={toggleSidebar} className="text-darkblue text-2xl">
            <X />
          </button>
        </div>

        <nav className="mt-4">
          <ul className="space-y-2 text-lg px-2">
            <li>
              <Link
                to="/"
                onClick={toggleSidebar}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition duration-200 ease-in-out font-poppins ${
                  isActive("/") ? "bg-darkblue text-white" : "hover:bg-darkblue hover:text-white text-gray-700"
                } hover:scale-[1.02]`}
              >
                <span className="text-xl"><MdHome /></span>
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about-us"
                onClick={toggleSidebar}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition duration-200 ease-in-out font-poppins ${
                  isActive("/about-us") ? "bg-darkblue text-white" : "hover:bg-darkblue hover:text-white text-gray-700"
                } hover:scale-[1.02]`}
              >
                <span className="text-xl"><BsInfoCircle /></span>
                About Us
              </Link>
            </li>

            <li>
              <button
                onClick={() => setIsServicesOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-4 py-2 rounded-lg transition duration-200 ease-in-out font-poppins ${
                  isActive("/services") || isServicesOpen
                    ? "bg-darkblue text-white"
                    : "hover:bg-darkblue hover:text-white text-gray-700"
                } hover:scale-[1.02]`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl"><LuBriefcaseBusiness /></span>
                  Services
                </span>
                <span className={`transition-transform duration-200 ${isServicesOpen ? "rotate-90" : ""}`}>
                  ▶
                </span>
              </button>

              {isServicesOpen && (
                <ul className="ml-10 mt-2 space-y-1 text-base">
                  <li>
                    <Link
                      to="/services/web-development"
                      onClick={toggleSidebar}
                      className="block px-2 py-1 text-gray-600 hover:text-white hover:bg-darkblue rounded-md"
                    >
                      Web Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services/app-development"
                      onClick={toggleSidebar}
                      className="block px-2 py-1 text-gray-600 hover:text-white hover:bg-darkblue rounded-md"
                    >
                      App Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services/ecommerce"
                      onClick={toggleSidebar}
                      className="block px-2 py-1 text-gray-600 hover:text-white hover:bg-darkblue rounded-md"
                    >
                      E-commerce Solutions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services/custom-software-development"
                      onClick={toggleSidebar}
                      className="block px-2 py-1 text-gray-600 hover:text-white hover:bg-darkblue rounded-md"
                    >
                      Custom Software
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services/digital-marketing"
                      onClick={toggleSidebar}
                      className="block px-2 py-1 text-gray-600 hover:text-white hover:bg-darkblue rounded-md"
                    >
                      Digital Marketing
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {[
              { path: "/graphic-design", label: "Designing", icon: <Brush /> },
              { path: "/industries", label: "Products", icon: <AiOutlineProduct /> },
              { path: "/careers", label: "Careers", icon: <Users /> },
              { path: "/contact-us", label: "Contact Us", icon: <Mail /> },
            ].map(({ path, label, icon }) => (
              <li key={path}>
                <Link
                  to={path}
                  onClick={toggleSidebar}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition duration-200 ease-in-out font-poppins ${
                    isActive(path)
                      ? "bg-darkblue text-white"
                      : "hover:bg-darkblue hover:text-white text-gray-700"
                  } hover:scale-[1.02]`}
                >
                  <span className="text-xl">{icon}</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;