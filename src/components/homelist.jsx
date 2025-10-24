import { useCart } from '../Context/CartContext';
import { useNavigate } from 'react-router-dom';

function Homelist() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Rose Petals", price: 8000, image: "https://i.pinimg.com/736x/33/47/97/3347978499792bb63b0279708e11c3ca.jpg" },
    { id: 2, name: "House Art's", price: 50000, image: "https://i.pinimg.com/1200x/72/ab/bf/72abbf5303af9e395a655b4d5b8dce75.jpg" },
    { id: 3, name: "House Art's", price: 60000, image: "https://i.pinimg.com/736x/17/3a/c2/173ac2955cc6f63c3a70ce7c9af000a9.jpg" },
    { id: 4, name: "Entrance Art's", price: 100000, image: "https://i.pinimg.com/1200x/ed/b5/8f/edb58f7c000a0465a6cc6a638d189245.jpg" },
    { id: 5, name: "Entrance Art's", price: 100000, image: "https://i.pinimg.com/736x/24/72/74/247274fefe12ab5473769b02d7cf23a8.jpg" },
    { id: 6, name: "Entrance Art's", price: 10000, image: "https://i.pinimg.com/1200x/07/84/a8/0784a817ba98323097a1daf59eb5e967.jpg" },
    { id: 7, name: "Home Indoor", price: 30000, image: "https://i.pinimg.com/1200x/88/1f/d5/881fd530c10c36a454241d24da5fa9c5.jpg" },
    { id: 8, name: "BackDrop Stage", price: 30000, image: "https://i.pinimg.com/1200x/c8/35/ce/c835cef1ff633a030bdb2430bf04077c.jpg" },
    { id: 9, name: "Magal Outdoor Stage ", price: 50000, image: "https://i.pinimg.com/736x/c5/16/cf/c516cf724b4d2a4fcce9d224231252fc.jpg" },
    { id: 10, name: "Welcome Decor", price: 10000, image: "https://i.pinimg.com/736x/32/e0/46/32e046f4041482e338563299c49407b1.jpg" },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-12 bg-gradient-to-tr from-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-pink-700 mb-14 drop-shadow-sm">
          🌸 Popular Flower Garlands & Decorations
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 bg-pink-500 text-white text-xs px-3 py-1 rounded-full shadow-md">
                  ₹{product.price.toLocaleString()}
                </span>
              </div>

              <div className="mt-4 text-center">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-pink-600 transition">
                  {product.name}
                </h3>

                <button
                  onClick={() => {
                    addToCart(product);
                    navigate('/cart');
                  }}
                  className="mt-4 w-full bg-gradient-to-r from-orange-400 to-pink-500 text-white font-semibold px-5 py-2 rounded-lg shadow hover:scale-105 hover:shadow-md transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Homelist;
