import React, { useState, useEffect } from "react";  //which banner shows
import Banner1 from "../assets/Banner/banner1.webp";
import Banner2 from "../assets/Banner/banner2.webp";
import Banner5 from "../assets/Banner/banner5.webp";
import Banner6 from "../assets/Banner/banner6.png";

const BannerSlider = () => {
  const banners = [Banner1, Banner2, Banner5,Banner6];
  const [current, setCurrent] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {                    // auto slide
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div className="w-100% relative h-[250px] overflow-hidden shadow-l">
      {/* Banner Images */}
      {banners.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Banner ${index}`}
          className={`absolute inset-0 w-full h-full object-cover bg-center rounded-lg shadow-lg transition-opacity duration-1000 ease-in-out
    ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"}
  `}
        />
      ))}

      {/* Left Arrow */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev - 1 + banners.length) % banners.length)
        }
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-gray-100 bg-opacity-50 text-white px-3 py-2 text-xl rounded-full hover:bg-opacity-80"
      >
        ‹
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % banners.length)}
        className="absolute top-1/2 right-5 -translate-y-1/2 bg-gray-100 bg-opacity-50 text-white px-3 py-2 text-xl rounded-full hover:bg-opacity-80"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 w-full  flex justify-center gap-2">
        {banners.map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${current === idx ? "bg-yellow-100" : "bg-gray-300"
              }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;