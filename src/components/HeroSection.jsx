import { motion } from "framer-motion";
import slide1 from "../assets/images/slide1.jpg";
import slide2 from "../assets/images/slide2.jpg";
import slide4 from "../assets/images/slide4.jpg";
import slide3 from "../assets/images/slide3.jpg";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const slides = [slide1, slide2, slide4, slide3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 w-full h-full">

        {/* <LazyLoadImage src={slides[currentSlide]} effect="blur" alt="hero" /> */}
        <LazyLoadImage
          src={slides[currentSlide]}
          alt="hero"
          className={`w-full h-full object-cover transition-all duration-500 ${
            loaded ? "blur-none" : "blur-md"
          }`}
          afterLoad={() => setLoaded(true)} // Remove blur when loaded
        />

        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>

      {/* Hero Content */}
      <motion.div
        className="text-center text-white relative flex flex-col items-center justify-center h-full px-6"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h1 className="text-5xl font-extrabold leading-tight mb-6">
          Transforming Ideas Into Reality
        </h1>
        <p className="text-xl mb-8 max-w-lg mx-auto">
          We craft innovative, custom software solutions that bring your vision to life. Let's build something amazing together.
        </p>
        <Link to="/contact-us">
          <motion.button
            className="bg-white text-darkblue font-semibold px-8 py-3 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-110 hover:shadow-xl"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </Link>
      </motion.div>
      
    </section>
  );
};

export default HeroSection;