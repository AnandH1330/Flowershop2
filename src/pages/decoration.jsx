import React from "react";
import { useCart } from '../Context/CartContext';
import { useNavigate } from 'react-router-dom';

import Banner6 from "../assets/Banner/banner6.png";
// src/pages/Shop.jsx
function Decor() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const products = [
    { id: 1, name: "Ganapati Decoration", price: 10000, image: "https://i.pinimg.com/1200x/9a/83/23/9a832380ca84d82d922a908a47bc1608.jpg", },
    { id: 2, name: "Stage Decoration 1", price: 20000, image: "https://i.pinimg.com/736x/3f/4c/e4/3f4ce4265b717aacce9b6b8378018292.jpg", },
    { id: 3, name: "Stage Decoration 2", price: 20000, image: "https://i.pinimg.com/736x/d9/52/ec/d952ec106578382ca7199b268102c638.jpg", },
    { id: 4, name: "Stage Decoration 3", price: 10000, image: "https://i.pinimg.com/1200x/9a/83/23/9a832380ca84d82d922a908a47bc1608.jpg", },
    { id: 5, name: "Stage Decoration 4", price: 90000, image: "https://i.pinimg.com/1200x/3a/52/52/3a52520bd35acd124dd549a741b8a083.jpg", },
    { id: 6, name: "Stage Decoration 5", price: 50000, image: "https://i.pinimg.com/736x/39/e8/16/39e8169bb8d6758015b89eba1930e73b.jpg", },
    { id: 7, name: "Stage Decoration 6", price: 200000, image: "https://i.pinimg.com/736x/e0/2e/e1/e02ee18d65e6c83c17a7697494370634.jpg", },
    { id: 8, name: "Stage Decoration 7", price: 80000, image: "https://i.pinimg.com/736x/32/0c/ee/320cee7d0b23bfd3eec0c145ca747719.jpg", },
    { id: 9, name: "Stage Decoration 8", price: 24999, image: "https://i.pinimg.com/736x/61/06/2c/61062c90582cc85349a57584ed13af65.jpg", },
  ];

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-9xl mx-auto">
        {/* Banner Section */}
        <div className="relative mb-10 max-w-7xl mx-auto rounded-xl overflow-hidden shadow-lg">
          <img
            src=""
            alt="Money Art Banner"
            className="w-full h-64 object-cover "
          />
          <div className="absolute inset-0 bg-black  bg-opacity-50 flex items-center justify-center">
            <h2 className="text-white text-3xl md:text-5xl font-bold px-4 text-center">
              Explore the Money Art Collection
            </h2>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-pink-600 mb-10 text-center">
          Stage Collection
        </h1>

        {/* Grid layout: 1 col on mobile, 2 on sm, 3 on md, 4 on lg */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden  flex flex-col cursor-pointer"
            >
              <div className="h-56 w-full overflow-hidden hover:shadow-lg transition duration-300 flex flex-col duration-500 ease-in-out hover:scale-105 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                  <p className="text-pink-600 font-bold text-md mt-1">
                    ₹{product.price.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                  className="mt-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition hover:scale-105"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Decor;
