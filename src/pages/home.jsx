import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-white">
      <div className="mt-10 mb-10 mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Image Left */}
        <div className="relative lg:col-span-5 xl:col-span-6 px-4 lg:px-0 mt-6 lg:mt-0 flex justify-center lg:justify-start">
          <img
            className="rounded-3xl shadow-2xl w-full max-w-md sm:max-w-lg lg:max-w-full h-[350px] sm:h-[450px] lg:h-[500px] xl:h-[520px] object-cover"
            src="https://i.pinimg.com/1200x/1a/2e/ac/1a2eac7746351cafe5dd5ce40ada0371.jpg"
            alt="Flower garland"
          />
        </div>

        {/* Text Right */}
        <div className="flex flex-col justify-center px-4 py-8 sm:py-12 md:py-16 lg:col-span-7 lg:py-24 xl:col-span-6 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center justify-center lg:justify-start space-x-2 bg-gray-100 rounded-full px-3 py-1">
            <span className="font-mono text-sm font-medium bg-white px-2 rounded-full">
              Fresh Blooms
            </span>
            <span className="font-mono text-sm font-medium text-gray-700">
              Adorn Your Moments &rarr;
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-6 sm:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-black">
            Grace it. Gift it. Adore it.
            <span className="block font-serif text-pink-400 mt-2">
              Floral Garlands
            </span>
          </h1>

          {/* Paragraph */}
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-700">
            Celebrate life's beautiful moments with handcrafted{" "}
            <span className="font-semibold text-yellow-400">flower garlands</span> – perfect for weddings, festivals, and decor!
          </p>

          {/* Search Form */}
          <form className="flex flex-col sm:flex-row items-center sm:items-stretch mt-6 sm:mt-8 gap-3 sm:gap-4 justify-center lg:justify-start">
            <input
              type="search"
              placeholder="Search garlands"
              className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:outline-none"
            />
            <button
              type="button"
              className="bg-gradient-to-r from-pink-500 to-yellow-400 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
