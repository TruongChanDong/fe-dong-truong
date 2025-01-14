import React from "react";
import Chair from "../../assets/png/share/chair.png";
import Flower from "../../assets/png/share/flower.png";
import Bed from "../../assets/png/share/bed.png";
import Image from "../../assets/png/share/image.png";
import Shelf from "../../assets/png/share/shelf.png";
import Living from "../../assets/png/share/living.png";
import Room from "../../assets/png/share/room.png";
import Kitchen from "../../assets/png/share/kitchen.png";
import Laptop from "../../assets/png/share/latop.png";

const Share = () => {
  return (
    <div className="overflow-x-hidden">
      <div className="font-poppins text-center mt-16">
        <span className="text-[#616161] font-semibold text-20px">
          Share your setup with
        </span>
        <h3 className="text-[40px] font-bold text-[#3a3a3a]">
          #FuniroFurniture
        </h3>
      </div>

      <div className="flex flex-row gap-4 items-center justify-center">
        <div className="grid grid-rows-2 gap-4">
          <div className="flex items-end gap-4">
            <img src={Shelf} alt="Shelf" className="w-auto" />
            <img src={Laptop} alt="Laptop" className="w-auto" />
          </div>
          <div className="flex items-start gap-4">
            <img src={Chair} alt="Chair" className="w-auto" />
            <img src={Flower} alt="Flower" className="w-auto" />
          </div>
        </div>
        <div>
          <img src={Room} alt="Room" className="w-auto" />
        </div>
        <div className="grid grid-rows-2 gap-4">
          <div className="flex items-end gap-4">
            <img src={Bed} alt="Bed" className="w-auto" />
            <img src={Living} alt="Living" className="w-auto" />
          </div>
          <div className="flex items-start gap-4">
            <img src={Image} alt="Image" className="w-auto" />
            <img src={Kitchen} alt="Kitchen" className="w-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Share;
