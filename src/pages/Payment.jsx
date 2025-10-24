import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

const Payment = () => {
  const navigate = useNavigate();
  const { cartItems } = useCart();

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Payment Successful!');
    navigate('/success');
  };

  const itemsTotal = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price);
    const quantity = Number(item.quantity);
    return sum + (isNaN(price * quantity) ? 0 : price * quantity);
  }, 0);

  const shipping = 50;
  const grandTotal = itemsTotal + shipping;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-8 flex justify-center items-center">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg p-10 grid md:grid-cols-2 gap-12 min-h-[50vh]">
        {/* Billing & Payment Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 flex flex-col justify-between h-full"
          style={{ minHeight: '600px' }}
        >
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Billing Details</h2>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-3 focus:ring-blue-500 transition"
              />
            </div>

            <div className="mt-5">
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-3 focus:ring-blue-500 transition"
              />
            </div>

            <div className="mt-5">
              <label className="block text-gray-700 font-semibold mb-2">Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-3 focus:ring-blue-500 transition resize-none"
              />
            </div>

            <h2 className="text-3xl font-extrabold text-gray-900 mt-10 mb-6">Card Information</h2>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Card Number</label>
              <input
                type="text"
                name="cardNumber"
                value={form.cardNumber}
                onChange={handleChange}
                required
                maxLength={16}
                placeholder="1234 5678 9012 3456"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-3 focus:ring-blue-500 transition tracking-widest"
              />
            </div>

            <div className="flex gap-6 mt-5">
              <div className="flex-1">
                <label className="block text-gray-700 font-semibold mb-2">Expiry</label>
                <input
                  type="text"
                  name="expiry"
                  value={form.expiry}
                  onChange={handleChange}
                  required
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-3 focus:ring-blue-500 transition"
                />
              </div>

              <div className="flex-1">
                <label className="block text-gray-700 font-semibold mb-2">CVV</label>
                <input
                  type="password"
                  name="cvv"
                  value={form.cvv}
                  onChange={handleChange}
                  required
                  maxLength={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-3 focus:ring-blue-500 transition"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-400 to-pink-500 text-white py-4 rounded-xl font-bold shadow-lg hover:opacity-95 transition mt-10"
          >
            Pay Now
          </button>
        </form>

        {/* Order Summary */}
        <div className="bg-gray-50 p-8 rounded-xl shadow-inner flex flex-col justify-between min-h-[600px]">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-8 border-b pb-5">Order Summary</h2>
            <ul className="space-y-6 text-gray-700 text-lg">
              <li className="flex justify-between">
                <span>Items Total</span>
                <span>₹{itemsTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              </li>
              <li className="flex justify-between">
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </li>
              <li className="flex justify-between font-extrabold text-gray-900 border-t pt-5 text-xl">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              </li>
            </ul>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            By clicking <strong>Pay Now</strong>, you agree to our Terms & Conditions and Privacy Policy.
          </p>

          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-700 mb-6">Accepted Payment Methods</h3>
            <div className="flex flex-wrap gap-8 items-center justify-center">
              {[{
                src: "https://i.pinimg.com/736x/73/e7/bd/73e7bd22796974242dbb8e3ee9778951.jpg",
                alt: "Google Pay"
              }, {
                src: "https://i.pinimg.com/1200x/10/16/93/10169346a15f48f251e88b9b8e8c5d9a.jpg",
                alt: "PhonePe"
              }, {
                src: "https://i.pinimg.com/736x/29/7a/18/297a18bfb75f78339c1d8a91f0dd48a9.jpg",
                alt: "Paytm"
              }, {
                src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Visa.svg/512px-Visa.svg.png",
                alt: "Visa"
              }, {
                src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/512px-Mastercard-logo.svg.png",
                alt: "MasterCard"
              }, {
                src: "https://i.pinimg.com/736x/6c/08/05/6c0805b924906d8d11aa31165baefeca.jpg",
                alt: "UPI"
              }].map(({ src, alt }) => (
                <img
                  key={alt}
                  src={src}
                  alt={alt}
                  className="h-12 w-auto object-contain rounded-md shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  title={alt}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
