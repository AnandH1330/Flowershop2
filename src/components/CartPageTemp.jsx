import React, { useState } from 'react';
import { useCart } from '../Context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useCart();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  // Calculate subtotal
  const subtotal = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price);
    const qty = Number(item.quantity);
    return sum + (isNaN(price * qty) ? 0 : price * qty);
  }, 0);

  // Calculate final total after discount
  const total = subtotal - discount;

  // Dynamic reward progress bar
  const rewardThreshold = 1000;
  const progress = Math.min((subtotal / rewardThreshold) * 100, 100);

  // Handle coupon application
  const handleApplyCoupon = () => {
    if (couponApplied) {
      alert('Coupon already applied!');
      return;
    }

    if (coupon.trim().toUpperCase() === 'DISCOUNT10') {
      const discountValue = subtotal * 0.1;
      setDiscount(discountValue);
      setCouponApplied(true);
    } else {
      alert('Invalid coupon code');
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-start py-10 px-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Review Your Cart ({cartItems.length})
        </h2>

        {/* Reward progress bar */}
        <div className="text-sm text-center text-green-600 font-medium mb-4">
          {progress >= 100
            ? 'Congrats! You have unlocked all the rewards.'
            : `Spend ₹${Math.ceil(rewardThreshold - subtotal)} more to unlock rewards!`}
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Cart Items */}
        {cartItems.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-500 mb-4">Your cart is empty.</p>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-gray-200 mb-6">
              {cartItems.map((item) => {
                const itemTotal = parseFloat(item.price) * Number(item.quantity);

                return (
                  <li key={item.id} className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image || 'https://via.placeholder.com/60'}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-gray-800 font-medium">{item.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => decreaseQty(item.id)}
                        className="px-2 py-1 text-lg bg-gray-100 rounded hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400"
                      >
                        −
                      </button>
                      <span className="font-semibold">{item.quantity}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => increaseQty(item.id)}
                        className="px-2 py-1 text-lg bg-gray-100 rounded hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400"
                      >
                        +
                      </button>
                      <p className="font-semibold text-gray-700 ml-4">
                        ₹{itemTotal.toLocaleString()}
                      </p>
                      <button
                        aria-label="Remove item"
                        onClick={() => removeFromCart(item.id)}
                        className="ml-3 text-red-500 hover:text-red-700 focus:outline-none"
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Coupon Field */}
            <div className="mb-6">
              <label htmlFor="coupon" className="block text-gray-700 mb-2 font-medium">
                Got a discount code?
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  id="coupon"
                  placeholder="Coupon Code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <p className="text-green-600 mt-2 text-sm font-medium">Coupon applied successfully!</p>
              )}
            </div>

            {/* Subtotal */}
            <div className="border-t pt-4 text-gray-800 text-lg font-semibold mb-2 flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            </div>

            {discount > 0 && (
              <div className="text-gray-700 text-md mb-2 flex justify-between">
                <span>Discount</span>
                <span className="text-green-600">− ₹{discount.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              </div>
            )}

            <div className="text-gray-800 text-lg font-bold mb-6 flex justify-between">
              <span>Total</span>
              <span>₹{total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            </div>

            <p className="text-sm text-gray-500 mb-6">
              Shipping may be re-calculated at checkout.
            </p>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-4">
              <button
                onClick={() => navigate('/')}
                className="w-full md:w-1/2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-medium transition"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => navigate('/payment')}
                className="w-full md:w-1/2 bg-gradient-to-r from-orange-400 to-pink-500 text-white hover:opacity-90 transition py-3 rounded-lg font-semibold"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
