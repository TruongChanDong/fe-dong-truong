import React, { useRef } from "react";
import {
  Swiper as SwiperComponent,
  SwiperSlide,
  SwiperRef,
} from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import LivingRoom from "../../assets/png/slider/livingroom.png";
import BedRoom from "../../assets/png/slider/bedroom.png";
import Room from "../../assets/png/slider/room.png";
import Dining from "../../assets/png/slider/dining.png";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { useTranslation } from "react-i18next";
import Button from "../elements/buttons/button";

type Room = {
  number: string;
  type: string;
  title: string;
  image: string;
};

const RoomInspirationGallery: React.FC = () => {
  const { t } = useTranslation();

  // Sử dụng SwiperRef chính xác từ swiper/react
  const swiperRef = useRef<SwiperRef | null>(null);

  const rooms: Room[] = [
    {
      number: "01",
      type: "Bed Room",
      title: "Inner Peace",
      image: BedRoom,
    },
    {
      number: "02",
      type: "Living Room",
      title: "Modern Comfort",
      image: LivingRoom,
    },
    {
      number: "03",
      type: "Dining Room",
      title: "Family Time",
      image: Room,
    },
    {
      number: "04",
      type: "Study Room",
      title: "Focus Space",
      image: Dining,
    },
  ];

  const handleSlideClick = (index: number): void => {
    const swiper = swiperRef.current?.swiper;
    if (swiper) {
      swiper.slideToLoop(index);
    }
  };

  return (
    <div className="w-full bg-secondary">
      <div className="mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-lg ml-24 mb-12 md:mb-0 md:w-1/3">
            <h2 className="text-4xl font-poppins font-bold text-[#3a3a3a] mb-2">
              {t("title_room")} <br />
              {t("inspire")}
            </h2>
            <p className="text-[#616161] font-poppins font-medium">
              {t("desc_room")}
            </p>

            <div className="mt-6 w-auto">
              <Button
                to="/product"
                className="bg-primary inline-block text-white px-9 py-3 rounded 
                hover:bg-white hover:text-[#B88E2F] hover:border-[#B88E2F] 
                border-[1px] font-bold text-[16px]"
              >
                {t("explore")}
              </Button>
            </div>
          </div>

          {/* Right: Swiper Gallery */}
          <div className="relative md:w-2/3 w-full">
            <SwiperComponent
              ref={swiperRef}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={1.5}
              spaceBetween={30}
              loop={true}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 2.5,
              }}
              pagination={{
                clickable: true,
                renderBullet: (index, className) =>
                  `<span class="${className} !w-2 !h-2 !bg-amber-600"></span>`,
              }}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 2.5,
                },
              }}
              modules={[EffectCoverflow, Pagination, Navigation]}
              className="w-full py-12"
            >
              {rooms.map((room, index) => (
                <SwiperSlide
                  key={index}
                  onClick={() => handleSlideClick(index)}
                >
                  <div className="rounded-lg overflow-hidden shadow-lg cursor-pointer">
                    <div className="relative">
                      <img
                        src={room.image}
                        alt={room.title}
                        className="w-[404px] h-[582px] object-cover"
                      />
                      <div className="absolute bottom-8 left-8 bg-[#ffffff] opacity-80 p-6 rounded-lg max-w-xs shadow-md">
                        <div className="text-sm mb-2 font-poppins font-medium text-[16px] text-[#616161]">
                          {room.number} — {room.type}
                        </div>
                        <h3 className="text-2xl font-semibold text-[#3a3a3a] font-poppins">
                          {room.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </SwiperComponent>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomInspirationGallery;
