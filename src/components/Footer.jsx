import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-pink-100 via-pink-50 to-white text-gray-800 py-12 shadow-lg rounded-t-xl">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">

        {/* Brand Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-4xl font-extrabold text-pink-600 mb-2 select-none">🪻 Flower Shop</h2>
          <p className="mt-2 text-base max-w-xs">
            Your favorite flower shop for every occasion.
          </p>
          <div className="flex mt-4 space-x-4">
            <a href="#" className="text-pink-600 hover:text-pink-800 transition-colors duration-300">
              <FaFacebookF />
            </a>
            <a href="#" className="text-pink-600 hover:text-pink-800 transition-colors duration-300">
              <FaInstagram />
            </a>
            <a href="#" className="text-pink-600 hover:text-pink-800 transition-colors duration-300">
              <FaTwitter />
            </a>
            <a href="#" className="text-pink-600 hover:text-pink-800 transition-colors duration-300">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="text-center md:text-left">
          <h4 className="text-2xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-base">
            {[
              { name: "Decoration", href: "/decoration" },
              { name: "Petals", href: "/petals" },
              { name: "Money Garland", href: "/money-garland" },
              { name: "Chocolate Garland", href: "/chocolate-garland" },
              { name: "Dry Fruits Garlands", href: "/dry-fruits-garlands" },
            ].map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="hover:underline hover:text-pink-600 transition-colors duration-300"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="text-center md:text-left">
          <h4 className="text-2xl font-semibold mb-4">Contact Us</h4>
          <p className="text-base mb-2">📧 <a href="mailto:flower@gmail.com" className="hover:text-pink-600 transition-colors duration-300">flower@gmail.com</a></p>
          <p className="text-base mb-2">📞 <a href="tel:+9163815013330" className="hover:text-pink-600 transition-colors duration-300">+91 638150 13330</a></p>
          <p className="text-base">📍 Theni Old Bus Stand, 625531</p>
        </div>
      </div>

      <div className="mt-12 border-t border-pink-200 pt-6 text-center text-sm text-gray-500 select-none flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
        <span>&copy; {new Date().getFullYear()} Bloom & Petals. All rights reserved.</span>
        <span className="hidden md:inline">|</span>
        <a href="/privacy" className="hover:text-pink-600 transition-colors duration-300">Privacy Policy</a>
        <span className="hidden md:inline">|</span>
        <a href="/terms" className="hover:text-pink-600 transition-colors duration-300">Terms & Conditions</a>
      </div>
    </footer>
  );
};

export default Footer;
