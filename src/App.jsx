import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./screens/HomePage";
import About from "./screens/AboutPage";
import Contact from "./screens/ContactPage";
import ScrollToTop from "./components/global/ScrollToTop";
import Service from "./screens/ServicesPage";
import WebDevelopment from "./screens/services/WebDevelopment";
import EcommerceSolutions from "./screens/services/Ecommerce";
import CustomSoftware from "./screens/services/CustomSoftware";
import AppDevelopment from "./screens/services/AppDevelopment";
import WebMaintenance from "./screens/services/WebMaintenance";
import DigitalMarketing from "./screens/services/DigitalMarketing";
import CloudHosting from "./screens/services/CloudHosting";
import GraphicDesign from "./screens/services/GraphicDesign";
import Careers from "./screens/CareersPage";
import Industries from "./screens/IndustriesPage";
import GraphicDesignBranding from "./screens/GraphicDesignPage";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div>
        {/* Routes for navigation */}
        <Routes>
          <Route path="/" element={<Home />} />    
          <Route path="/about-us" element={<About />}  />
          <Route path="/contact-us" element={<Contact />}  />
          <Route path="/careers" element={<Careers />}  />
          <Route path="/industries" element={<Industries />}  />
          <Route path="/services" element={<Service />}  />
          <Route path="/services/web-development" element={<WebDevelopment />}  />
          <Route path="/services/ecommerce" element={<EcommerceSolutions />}  />
          <Route path="/services/custom-software-development" element={<CustomSoftware />}  />
          <Route path="/services/app-development" element={<AppDevelopment />}  />
          <Route path="/services/software-maintenance" element={<WebMaintenance />}  />
          <Route path="/services/digital-marketing" element={<DigitalMarketing />}  />
          <Route path="/services/cloud-hosting" element={<CloudHosting />}  />
          <Route path="/services/graphic-design" element={<GraphicDesign />}  />
          <Route path="/graphic-design" element={<GraphicDesignBranding />}  />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
