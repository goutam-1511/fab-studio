"use client";

import { Swiper, SwiperSlide } from "swiper/react";

// core styles
import "swiper/css";
import "swiper/css/effect-fade";
import { EffectFade,Autoplay } from "swiper/modules";
import Image from "next/image";

const Banner = () => {
  return (
    <>
      <Swiper
      className="relative"
      modules={[Autoplay,EffectFade]}
      spaceBetween={20}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      slidesPerView={1}
      autoplay={{ delay: 1500,disableOnInteraction:false }}
      loop={true}
    >
      <SwiperSlide>
        <div className="slide flex items-center justify-center h-full rounded-b-[150] overflow-hidden">
            <Image 
            className="w-full"
            src="/assets/image/banner.jpg"
            alt="banner"
            width={1920}
            height={320}
            />
           
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="slide flex items-center justify-center h-full rounded-b-[150] overflow-hidden">
            <Image 
            className=" w-full"
            src="/assets/image/banner.jpg"
            alt="banner"
            width={1920}
            height={320}
            />
            
            </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="slide flex items-center justify-center h-full rounded-b-[150] overflow-hidden">
            <Image 
            className=" w-full"
            src="/assets/image/banner.jpg"
            alt="banner"
            width={1920}
            height={320}
            />
          
            </div>
      </SwiperSlide>
       <div className="banner-text absolute top-[50%] left-0 right-0 m-auto z-50 text-center"><h1 className="text-9xl brand-color">Fab Studio</h1> </div>
    </Swiper>
    </>
  )
}

export default Banner
