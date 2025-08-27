import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ImQuotesLeft } from "react-icons/im";
import { TfiAngleLeft, TfiAngleRight } from "react-icons/tfi";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const reviews = [
  {
    name: "John Doe",
    enterprise: "Digital Solutions Inc.",
    comment:
      "Amazing service! Their team went above and beyond to meet our expectations. From planning to execution, everything was handled with professionalism and precision. Highly recommended for all your digital needs.",
  },
  {
    name: "Jane Smith",
    enterprise: "Creative Minds Studio",
    comment:
      "Professional team and outstanding results. They truly listened to our goals and delivered a product that not only looks great but also performs exceptionally well across all platforms.",
  },
  {
    name: "Michael Lee",
    enterprise: "NextGen Startups",
    comment:
      "Their expertise helped our business grow exponentially! The strategic insights and technical execution were exactly what we needed to scale efficiently in a competitive market.",
  },
  {
    name: "Sarah Wilson",
    enterprise: "Bright Future Co.",
    comment:
      "Top-notch customer service and excellent results! They communicated clearly throughout the project and ensured we were happy at every stage. We’ll definitely be working with them again.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 text-center relative">       

        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          pagination={{ clickable: true, el: ".custom-swiper-pagination" }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          className="pb-20"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="px-8 py-10 mx-4 md:mx-12"
              >
                <ImQuotesLeft className="text-4xl text-darkblue mx-auto mb-6" />
                <p className="text-gray-700 text-lg mb-6 leading-relaxed italic">
                  “{review.comment}”
                </p>
                <p className="text-darkblue font-semibold text-xl">{review.name}</p>
                <p className="text-gray-500 text-md">{review.enterprise}</p>
              </motion.div>
            </SwiperSlide>
          ))}

          <div className="custom-swiper-pagination mt-6 flex justify-center space-x-2"></div>

          <div className="swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 text-darkblue text-4xl hover:text-darkblue transition cursor-pointer z-10">
            <TfiAngleLeft />
          </div>
          <div className="swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 text-darkblue text-4xl hover:text-darkblue transition cursor-pointer z-10">
            <TfiAngleRight />
          </div>
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsSection;
