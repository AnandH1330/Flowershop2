import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-pink-100 text-gray-800 py-10  shadow-md rounded-t-lg">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">

        {/* Brand Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-3xl font-extrabold text-pink-600 mb-2 select-none">🪻 Flower Shop</h2>
          <p className="mt-2 text-base max-w-xs">
            Your favorite flower shop for every occasion.
          </p>
        </div>

        {/* Links Section */}
        {/* Links Section */}
        <div className="text-center md:text-left">
          <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-base">
            <li>
              <a
                href="/decoration"
                className="hover:underline hover:text-pink-600 transition-colors duration-300"
              >
                Decoration
              </a>
            </li>
            <li>
              <a
                href="/petals"
                className="hover:underline hover:text-pink-600 transition-colors duration-300"
              >
                Petals
              </a>
            </li>
            <li>
              <a
                href="/money-garland"
                className="hover:underline hover:text-pink-600 transition-colors duration-300"
              >
                Money Garland
              </a>
            </li>
            <li>
              <a
                href="/chocolate-garland"
                className="hover:underline hover:text-pink-600 transition-colors duration-300"
              >
                Chocolate Garland
              </a>
            </li>
            <li>
              <a
                href="/dry-fruits-garlands"
                className="hover:underline hover:text-pink-600 transition-colors duration-300"
              >
                Dry Fruits Garlands
              </a>
            </li>
          </ul>
        </div>


        {/* Contact Section */}
        <div className="text-center md:text-left">
          <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
          <p className="text-base mb-2">📧 <a href="mailto:flower@gmail.com" className="hover:text-pink-600 transition-colors duration-300">flower@gmail.com</a></p>
          <p className="text-base mb-2">📞 <a href="tel:+9163815013330" className="hover:text-pink-600 transition-colors duration-300">+91 638150 13330</a></p>
          <p className="text-base">📍 Theni Old Bus Stand, 625531</p>
        </div>
      </div>

      <div className="mt-12 border-t border-pink-200 pt-6 text-center text-sm text-gray-500 select-none">
        &copy; {new Date().getFullYear()} Bloom & Petals. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
