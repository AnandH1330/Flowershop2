import { Link, useLocation } from 'react-router-dom';
import { FaShoppingBag, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { useCart } from '../Context/CartContext';
import { useState, useEffect, useRef } from 'react';

const Navbar = () => {
  const { cartItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isPetalsOpen, setIsPetalsOpen] = useState(false);
  const [isMobilePetalsOpen, setIsMobilePetalsOpen] = useState(false);
  const dropdownRef = useRef();
  const location = useLocation();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsPetalsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setIsPetalsOpen(false);
    setIsMobilePetalsOpen(false);
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="bg-white/90 backdrop-blur-md px-7 py-4 shadow-md sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <div className="inline-flex items-center space-x-2">
            <div className="flex flex-col justify-between my-1 lg:flex-row">
              <div>
                <span className="text-xl font-thin lg:text-3xl">
                  {new Date().toUTCString().slice(0, 16)}
                </span>
                <div className="font-bold">
                  Flower <span className="text-pink-800">Shop</span>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex space-x-6 text-sm md:text-base items-center">
          <NavItem to="/" label="Home" />
          <NavItem to="/decoration" label="Decoration" />

          {/* Petals Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsPetalsOpen(!isPetalsOpen)}
              className="flex items-center gap-1 text-pink-600 font-semibold px-3 py-2 rounded-xl hover:bg-pink-100 transition duration-200"
              aria-haspopup="true"
              aria-expanded={isPetalsOpen}
            >
              Petals
              <FaChevronDown
                size={12}
                className={`transition-transform duration-300 ${isPetalsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isPetalsOpen && (
              <div className="absolute left-0 top-full mt-2 flex flex-col bg-white border border-gray-200 shadow-xl rounded-md w-56 z-50 animate-fadeIn">
                <DropdownItem to="/Petals/rosepetal" label="Rose Petal" onClick={() => setIsPetalsOpen(false)} />
                <DropdownItem to="/Petals/pinwheelflower" label="Pinwheel Flower" onClick={() => setIsPetalsOpen(false)} />
                <DropdownItem to="/Petals/lotus" label="Lotus" onClick={() => setIsPetalsOpen(false)} />
                <DropdownItem to="/Petals/sammangi" label="Sammangi" onClick={() => setIsPetalsOpen(false)} />
              </div>
            )}
          </div>

          <NavItem to="/Money" label="Money Arts" />
          <NavItem to="/Dryfoodmala" label="Dry Fruits Arts" />
          <NavItem to="/Chocolatemala" label="Chocolate Arts" />
          <NavItem to="/contact" label="Contact" />

          <Link
            to="/login"
            className="bg-gradient-to-r from-pink-500 to-pink-700 text-white px-5 py-2 rounded-full font-semibold hover:shadow-lg transition"
          >
            Sign In
          </Link>
        </div>

        {/* Cart + Mobile Menu */}
        <div className="flex items-center space-x-4">
          <Link to="/cart" className="relative hover:scale-110 transition-transform">
            <FaShoppingBag size={22} className="text-pink-600" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold shadow">
                {totalItems}
              </span>
            )}
          </Link>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-pink-600 focus:outline-none"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden mt-4 space-y-2 text-left border-t pt-4 bg-white rounded-b-xl shadow-inner animate-slideDown">
          <MobileNavItem to="/" label="Home" setIsOpen={setIsOpen} />
          <MobileNavItem to="/decoration" label="Decoration" setIsOpen={setIsOpen} />

          {/* Petals Dropdown */}
          <div className="text-pink-600 font-semibold">
            <button
              onClick={() => setIsMobilePetalsOpen(!isMobilePetalsOpen)}
              className="w-full text-left py-2 px-4 hover:bg-pink-100 flex justify-between items-center"
              aria-haspopup="true"
              aria-expanded={isMobilePetalsOpen}
            >
              Petals <span>{isMobilePetalsOpen ? '▲' : '▼'}</span>
            </button>

            {isMobilePetalsOpen && (
              <div className="ml-4">
                <MobileNavItem to="/Petals/rosepetal" label="Rose Petal" setIsOpen={setIsOpen} setIsDropdownOpen={setIsMobilePetalsOpen} />
                <MobileNavItem to="/Petals/pinwheel" label="N" setIsOpen={setIsOpen} setIsDropdownOpen={setIsMobilePetalsOpen} />
                <MobileNavItem to="/Petals/lotus" label="Lotus" setIsOpen={setIsOpen} setIsDropdownOpen={setIsMobilePetalsOpen} />
                <MobileNavItem to="/Petals/sammangi" label="Sammangi" setIsOpen={setIsOpen} setIsDropdownOpen={setIsMobilePetalsOpen} />
              </div>
            )}
          </div>

          <MobileNavItem to="/Money" label="Money Arts" setIsOpen={setIsOpen} />
          <MobileNavItem to="/Dryfoodmala" label="Dry Fruits Arts" setIsOpen={setIsOpen} />
          <MobileNavItem to="/Chocolatemala" label="Chocolate Arts" setIsOpen={setIsOpen} />
          <MobileNavItem to="/contact" label="Contact" setIsOpen={setIsOpen} />

          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="block bg-pink-600 text-white text-center font-semibold py-2 rounded-full mx-4 hover:bg-pink-700 transition"
          >
            Sign In
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

// Helper Components
const NavItem = ({ to, label }) => (
  <Link
    to={to}
    className="text-pink-600 font-semibold px-3 py-2 rounded-lg hover:bg-pink-100 hover:text-pink-800 transition duration-200"
  >
    {label}
  </Link>
);

const DropdownItem = ({ to, label, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-700 transition"
    role="menuitem"
  >
    {label}
  </Link>
);

const MobileNavItem = ({ to, label, setIsOpen, setIsDropdownOpen }) => (
  <Link
    to={to}
    onClick={() => {
      setIsOpen(false);
      if (setIsDropdownOpen) setIsDropdownOpen(false);
    }}
    className="block text-pink-600 font-semibold py-2 px-4 hover:bg-pink-100"
  >
    {label}
  </Link>
);
