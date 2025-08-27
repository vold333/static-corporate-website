import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/free-mode';
import { Autoplay, FreeMode } from 'swiper/modules';

import haldi from "../assets/images/clientlogo/haldi.jpg";
import gokulraas from "../assets/images/clientlogo/gokulraas.png";
import derwish from "../assets/images/clientlogo/derwish.png";
import marina from "../assets/images/clientlogo/marina.png";
import bhai from "../assets/images/clientlogo/bhai.png";
import kailash from "../assets/images/clientlogo/kailash.png";
import roti from "../assets/images/clientlogo/urban.png";
import veera from "../assets/images/clientlogo/veera_logo.png";
import bc from "../assets/images/clientlogo/bangcafe.png";

const logos = [bc, gokulraas, haldi, bhai, roti, marina, kailash, veera];

const ClientsSection = () => (
  <section className="py-16 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-3xl lg:text-4xl xl:text-4xl font-bold text-darkblue mb-12">
        Some of our Clients
      </h2>

      <Swiper
        slidesPerView={5}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        freeMode={true}
        modules={[Autoplay, FreeMode]}
        breakpoints={{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 6 },
        }}
      >
        {logos.map((logo, index) => (
          <SwiperSlide key={index}>
            <div className="flex justify-center items-center h-full">
              <img
                src={logo}
                alt={`Client ${index + 1}`}
                className="h-20 object-contain transition duration-300 hover:scale-105"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default ClientsSection;
