import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { assets } from "../assets/assets";

const BannerCarousel = () => {
  return (
    <>
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      autoplay={{ delay: 3000 }}
      loop={true}
      pagination={{ clickable: true }}
      navigation
      className="w-full sm:w-2xl h-full "
    >
    
     <SwiperSlide>
        <img
          src={assets.jewelleryAD}
          className="w-full h-full object-cover hover:scale-110 trasition ease-in-out cursor-pointer"
          alt=""
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          src={assets.jiomartAD}
          className="w-full h-full object-cover hover:scale-110 trasition ease-in-out cursor-pointer"
          alt=""
        />
      </SwiperSlide>

      
      <SwiperSlide>
        <Link className='cursor-pointer text-gray-400' to="/product/5">
          <img
            src={assets.bigbasketAD}
            className="w-full h-full object-cover hover:scale-110 trasition ease-in-out cursor-pointer"
            alt="" 
          />
        </Link>
      </SwiperSlide>
      
      
    </Swiper>
    </>
  );
}

export default BannerCarousel