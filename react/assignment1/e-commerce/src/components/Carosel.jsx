import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Carousel = () => {
  return (
    <div className="w-full  mx-auto ">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        spaceBetween={30}
        slidesPerView={1}
      >
        <SwiperSlide>
          <img
            src="https://img.freepik.com/premium-photo/grocery-store-with-large-display-vegetables-fruits_1232903-16597.jpg"
            alt="Slide 1"
            className="w-full h-auto rounded-lg"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://media.istockphoto.com/id/2151094353/photo/rainbow-colored-fruits-and-vegetables-banner.jpg?s=612x612&w=0&k=20&c=BtXwoEGuzF7COa_epbp4MFhnbE0ENMFrqjiY-qhEKdQ="
            alt="Slide 2"
            className="w-full h-auto rounded-lg"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://via.placeholder.com/800x400?text=Slide+3"
            alt="Slide 3"
            className="w-full h-auto rounded-lg"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Carousel;
