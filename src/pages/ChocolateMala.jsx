import React from 'react';
import { useCart } from '../Context/CartContext';
import { useNavigate } from 'react-router-dom';

import c1 from "../assets/Chocolate/c1.jpg";
import c2 from "../assets/Chocolate/c2.jpg";
import c3 from "../assets/Chocolate/c3.jpg";
import c4 from "../assets/Chocolate/c4.jpg";
import c5 from "../assets/Chocolate/c5.jpg";
import c6 from "../assets/Chocolate/c6.jpg";
import c7 from "../assets/Chocolate/c7.jpg";
import c8 from "../assets/Chocolate/c8.jpg";
import c9 from "../assets/Chocolate/c9.jpg";
import c10 from "../assets/Chocolate/c10.jpg";
import c11 from "../assets/Chocolate/c11.jpg";
import c12 from "../assets/Chocolate/c12.jpg";
const ChocolateMala = () => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const products = [
        { id: 1, name: "Chocolate  1", price: 1000, image: c1 },
        { id: 2, name: "Chocolate 2", price: 2000, image: c2 },
        { id: 3, name: "Chocolate  3", price: 3000, image: c3 },
        { id: 4, name: "Chocolate  4", price: 2000, image: c4 },
        { id: 5, name: "Chocolate  5", price: 1500, image: c5 },
        { id: 6, name: "Chocolate  6", price: 2000, image: c6 },
        { id: 7, name: "Chocolate  7", price: 1000, image: c7 },
        { id: 8, name: "Chocolate  8", price: 1000, image: c8 },
        { id: 9, name: "Chocolate  9", price: 1000, image: c9 },
        { id: 10, name: "Chocolate 10", price: 1000, image: c10 },
        { id: 11, name: "Chocolate 11", price: 1000, image: c11 },
        { id: 12, name: "Chocolate 12", price: 1000, image: c12 },

    ];

    return (
        <div className="min-h-screen py-10 px-4">
            <div className="max-w-9xl mx-auto">
                <h1 className="text-4xl font-bold text-pink-600 mb-10 text-center">
                    Chocolate Garland  Collection
                </h1>

                {/* Grid layout: 1 col on mobile, 2 on sm, 3 on md, 4 on lg */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-5 gap-5">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between"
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
export default ChocolateMala;
