import React from "react";
import bannerVideo from "../assets/Banner/Welcome.mp4";

const VideoBanner = () => {
    return (
        <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[580px] overflow-hidden shadow-xl">
            {/* Background Video */}
            <video
                className="absolute top-0 left-0 w-full h-full object-cover"
                src={bannerVideo}
                autoPlay
                muted
                loop
                playsInline
            />

            {/* Overlay content with button bottom-right */}
            <div className="absolute inset-0  bg-opacity-40 flex items-end justify-end p-6">
                <button className="bg-gradient-to-r from-pink-500 to-orange-400 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:scale-105 hover:opacity-90 transition duration-300 ease-in-out text-lg flex items-center gap-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6H18a1 1 0 100-2H8.5" />
                    </svg>
                    Shop Now
                </button>
            </div>
        </div>

    );
};

export default VideoBanner;
