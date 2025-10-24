import { FaFacebook, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { useEffect, useRef } from "react";

function Contact() {
  const contactRef = useRef(null);

  // Optional: Automatically scroll into view if there's a hash in URL
  useEffect(() => {
    if (window.location.hash === "#contact" && contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div
      id="contact"
      ref={contactRef}
      className="min-h-screen w-full flex justify-center items-center bg-gradient-to-tr from-pink-400 to-orange-300 px-4 py-10 scroll-mt-20"
    >
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-2xl flex flex-col md:flex-row overflow-hidden">
        {/* Left Section - Icon or Illustration */}
        <div className="flex items-center justify-center p-6 md:w-1/2 bg-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 3l20 9-20 9v-7l15-2-15-2V3z" />
          </svg>
        </div>

        {/* Right Section - Form */}
        <div className="p-8 md:w-1/2">
          <h2 className="text-4xl font-bold text-pink-600 mb-2 text-center">Contact Us</h2>

          {/* Social Icons */}
          <div className="flex justify-center space-x-4 mt-6 text-gray-600 text-xl mb-5">
            <FaFacebook size={38} className="text-[#1877F2] hover:scale-110 transition-transform" title="FaceBook" />
            <FaInstagram size={38} className="text-[#E1306C] hover:scale-110 transition-transform" title="Instagram" />
            <FaXTwitter size={38} className="text-black hover:scale-110 transition-transform" title="X" />
          </div>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full name"
              className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <textarea
              placeholder="Message..."
              rows="4"
              className="w-full px-4 py-3 bg-gray-100 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-pink-400"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
            >
              Submit →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
