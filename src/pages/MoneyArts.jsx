import { useContext } from "react";
import { useCart } from "../Context/CartContext";
import { Navigate, useNavigate } from "react-router-dom";



import m1 from "../assets/money/m1.jpg";
import m2 from "../assets/money/m2.jpg";
import m3 from "../assets/money/m3.jpg";
import m4 from "../assets/money/m4.jpg";
import m5 from "../assets/money/m5.jpg";
import m6 from "../assets/money/m6.jpg";
import m7 from "../assets/money/m7.jpg";
import m8 from "../assets/money/m8.jpg";
import m9 from "../assets/money/m9.jpg";


const MoneyArts = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const products = [
    { id: 1, name: "Money  1", price: 10000, image: m1 },
    { id: 2, name: "Money 2", price: 10000, image: m2 },
    { id: 3, name: "Money  3", price: 10000, image: m3 },
    { id: 4, name: "Money  4", price: 10000, image: m4 },
    { id: 5, name: "Money  5", price: 10000, image: m5 },
    { id: 6, name: "Money  6", price: 10000, image: m6 },
    { id: 7, name: "Money  7", price: 10000, image: m7 },
    { id: 8, name: "Money  8", price: 10000, image: m8 },
    { id: 9, name: "Money  9", price: 10000, image: m9 },

  ];

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-9xl mx-auto">
        <h1 className="text-4xl font-bold text-pink-600 mb-10 text-center">
          Money Collection
        </h1>

        {/* Grid layout: 1 col on mobile, 2 on sm, 3 on md, 4 on lg */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="h-56 w-full overflow-hiddenhover:shadow-lg transition duration-300 flex flex-col duration-500 ease-in-out hover:scale-105 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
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

export default MoneyArts; 