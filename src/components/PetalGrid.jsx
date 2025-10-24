import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";

export default function PetalGrid({ title, products }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-10 px-4 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-pink-600 mb-12 tracking-tight drop-shadow-sm">
          {title}
        </h1>

        {/* Grid layout: 1 col on mobile, 2 on sm, 3 on md, 5 on lg */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Product Image */}
              <div className="h-56 w-full overflow-hidden transition duration-500 ease-in-out hover:scale-105">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Details */}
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
                  className="mt-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition-transform transform hover:scale-105"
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
}
