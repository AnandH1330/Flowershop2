import { useCart } from "../Context/CartContext";
import { Navigate, useNavigate } from "react-router-dom";
import d1 from "../assets/dryfoods/d1.jpg";
import d2 from "../assets/dryfoods/d2.jpg";
import d3 from "../assets/dryfoods/d3.jpg";
import d4 from "../assets/dryfoods/d4.jpg";
import d5 from "../assets/dryfoods/d5.jpg";
import d6 from "../assets/dryfoods/d6.jpg";
import d7 from "../assets/dryfoods/d7.jpg";
import d8 from "../assets/dryfoods/d8.jpg";
import d9 from "../assets/dryfoods/d9.jpg";
import d10 from "../assets/dryfoods/d10.jpg";


const DryFoodsMala = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const products = [
    { id: 1, name: "Dry fruits 1", price: 10000, image: d1 },
    { id: 2, name: "Dry fruits 2", price: 10000, image: d2 },
    { id: 3, name: "Dry fruits 3", price: 10000, image: d3 },
    { id: 4, name: "Dry fruits 4", price: 10000, image: d4 },
    { id: 5, name: "Dry fruits 5", price: 10000, image: d5 },
    { id: 6, name: "Dry fruits 6", price: 10000, image: d6 },
    { id: 7, name: "Dry fruits 7", price: 10000, image: d7 },
    { id: 8, name: "Dry fruits 8", price: 10000, image: d8 },
    { id: 9, name: "Dry fruits 9", price: 10000, image: d9 },
    { id: 10, name: "Dry fruits 10", price: 10000, image: d10 },
  ];


  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-9xl mx-auto">
        <h1 className="text-4xl font-bold text-pink-600 mb-10 text-center">
          Dry Fruits Collection
        </h1>

        {/* Grid layout: 1 col on mobile, 2 on sm, 3 on md, 4 on lg */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col cursor-pointer"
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



export default DryFoodsMala;
