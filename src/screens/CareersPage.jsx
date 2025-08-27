import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import Header from "../components/global/Header";
import FooterSection from "../components/global/Footer";
import { TextField, Button } from "@mui/material";
import indus from "../assets/images/careers.jpg";

const jobOpenings = [
  {
    title: "Software Developer",
    description:
      "We're looking for a skilled developer proficient in PHP, JavaScript, and Python. Should be able to work on complex backend systems.",
    experience: "2+ years",
    type: "Full-time",
  },
  {
    title: "Mobile App Developer",
    description:
      "Build cross-platform mobile applications using Flutter or React Native. Familiarity with Kotlin is a bonus!",
    experience: "1-3 years",
    type: "Full-time",
  },
  {
    title: "UI/UX Designer",
    description:
      "Design beautiful user interfaces and experiences using tools like Illustrator, Adobe XD, and Photoshop.",
    experience: "1+ years",
    type: "Part-time",
  },
  {
    title: "SEO & Digital Marketer",
    description:
      "Plan and execute digital marketing strategies including SEO, Google Ads, and Social Media.",
    experience: "Fresher",
    type: "Intern",
  },
];

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState(jobOpenings[0]);
  const [isFormOpen, setIsFormOpen] = useState(false); // State to toggle form visibility
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null,
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const validateForm = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Email is invalid.";
    if (!form.phone.trim()) errs.phone = "Phone number is required.";
    else if (!/^\d{7,15}$/.test(form.phone))
      errs.phone = "Phone must be digits only (7-15 chars).";
    if (!form.resume) errs.resume = "Resume is required.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      alert("Application submitted!");
      setIsFormOpen(false);
      setForm({ name: "", email: "", phone: "", resume: null, message: "" });
      setErrors({});
    }
  };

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
        <h1 className="text-5xl font-extrabold relative">Join Our Team</h1>
        <p className="text-xl mt-4 relative">
          We deliver a full range of digital solutions, tailored to elevate your business.
        </p>        
      </section>

      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-darkblue mb-12">
            Careers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl shadow-md overflow-y-auto max-h-[500px] border border-gray-200">
              <h3 className="text-2xl font-semibold text-center text-darkblue mb-6 tracking-tight">
                Current Openings
              </h3>
              {jobOpenings.map((job, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedJob(job);
                    setIsFormOpen(false);
                  }}
                  className={`group w-full text-left px-5 py-4 mb-3 rounded-xl flex items-center justify-between border transition-all duration-300 ${
                    selectedJob.title === job.title
                      ? "bg-[#e6edff] border-darkblue text-darkblue font-semibold shadow-md"
                      : "bg-white border-gray-200 text-gray-700 hover:bg-[#f5f7ff] hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{job.title}</span>
                    {job.badge && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                        {job.badge}
                      </span>
                    )}
                  </div>
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              ))}
            </div>

            {/* Right: Job Details Panel */}
            <motion.div
              key={selectedJob.title}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="md:col-span-2 bg-white p-8 rounded-xl shadow-md"
            >
              <h3 className="text-3xl font-semibold text-darkblue mb-4">
                {selectedJob.title}
              </h3>
              <p className="text-gray-700 text-lg mb-4">
                {selectedJob.description}
              </p>
              <p className="text-gray-600 text-lg mb-2">
                <strong>Experience:</strong> {selectedJob.experience}
              </p>
              <p className="text-gray-600 text-lg mb-6">
                <strong>Job Type:</strong> {selectedJob.type}
              </p>
              <button
                onClick={() => setIsFormOpen(!isFormOpen)} // Toggle form visibility
                className="bg-white text-darkblue px-6 py-3 rounded-full font-semibold hover:scale-105 shadow-lg transition"
              >
                Apply Now
              </button>
    
              {/* Form Section */}
              {isFormOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-6 p-2 overflow-hidden"
                >
                  <form
                    className="space-y-4"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div>                   
                      <TextField
                        id="outlined-basic" 
                        label="Name" 
                        variant="outlined" 
                        fullWidth
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                       
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "5px",
                          },
                        }}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm">{errors.name}</p>
                      )}
                    </div>
                    <div>               
                      <TextField
                        id="outlined-basic" 
                        label="Email" 
                        variant="outlined" 
                        fullWidth
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                       
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "5px",
                          },
                        }}
                      />   
                      {errors.email && (
                        <p className="text-red-500 text-sm">{errors.email}</p>
                      )}
                    </div>
                    <div>             
                      <TextField
                        id="outlined-basic" 
                        label="Phone" 
                        variant="outlined" 
                        fullWidth
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                       type="tel"
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "5px",
                          },
                        }}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm">{errors.phone}</p>
                      )}
                    </div>
                    <div>           
                      <TextField
                        id="outlined-basic"                         
                        variant="outlined" 
                        fullWidth
                        name="resume"                        
                        type="file"
                        onChange={handleChange}                       
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "5px",
                          },
                        }}
                      />
                      {errors.resume && (
                        <p className="text-red-500 text-sm">{errors.resume}</p>
                      )}
                    </div>                    
                    <TextField
                        id="outlined-basic" 
                        label="Message (optional)" 
                        variant="outlined" 
                        fullWidth
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "5px",
                          },
                        }}
                      />
                    <div className="text-center py-2">                
                      <Button variant="contained" type="submit" 
                        sx={{
                          py: 1.0, 
                          backgroundColor: "#ffff", 
                          color: "#172554", 
                          fontSize: "0.975rem", 
                          fontWeight: "bold",
                          borderRadius: "25px", 
                          transition: "background-color 0.3s",      
                          textTransform: "none",

                        }}
                      >Submit Application</Button>
                    </div>
                  </form>
                </motion.div>
              )}
            </motion.div>
          </div>
          <div className="mt-10 bg-white p-6 rounded-xl shadow-md text-center">
            <p className="text-lg text-gray-700">
              Interested candidates can also send their resumes to:{" "}
              <a
                href="mailto:careers@kavintechsolutions.com"
                className="text-[#00aeef] font-medium hover:underline"
              >
                careers@kavintechsolutions.com
              </a>
            </p>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-white text-darkblue">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text content */}
            <div>
              <h2 className="text-4xl font-semibold mb-6">Why Join Us?</h2>
              <p className="text-lg text-black">
                At Kavintech Solutions, we are always looking for passionate and
                talented individuals to join our growing team. Whether you are a
                developer, designer, digital marketer, or project manager, we offer
                exciting career opportunities in a dynamic and innovative
                environment.
              </p>
            </div>

            {/* Right: Image placeholder */}
            <div className="w-full h-80 bg-gray-100 rounded-xl shadow-md flex items-center justify-center">
              <span className="text-gray-400 text-lg">[ Image Goes Here ]</span>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default Careers;