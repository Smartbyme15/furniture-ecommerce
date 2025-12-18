import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Constance',
      color: 'Quartered beige',
      price: 11000,
      quantity: 4,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200'
    },
    {
      id: 2,
      name: 'Jaliyah',
      color: 'Laced bright burgundy',
      price: 14000,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=200'
    }
  ]);

  const updateQuantity = (id, change) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 200;
  const shipping = 0;
  const total = subtotal - discount + shipping;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div 
        className="relative h-64 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200')`
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-5xl font-bold text-amber-900 mb-4">Cart</h1>
          <div className="flex items-center gap-2 text-amber-800">
            <Link to="/" className="hover:underline">Home</Link>
            <span>›</span>
            <span>Cart</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Cart - {cartItems.length} ITEMS</h2>
            
            {cartItems.map(item => (
              <div key={item.id} className="flex gap-4 border-b border-gray-200 pb-6 mb-6">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">Color: {item.color}</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-4 py-1 border-x border-gray-300">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">Php {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}

            <p className="text-sm text-gray-600 mt-4">
              💳 10% instant Discount with Federal Bank Debit Cards on a min spend of $850.
              <Link to="#" className="text-amber-700 hover:underline ml-1">TCA</Link>
            </p>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-neutral-50 border border-gray-200 rounded p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Price</span>
                  <span>₱{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Discount</span>
                  <span className="text-green-600">-₱{discount}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="border-t border-gray-300 pt-3 flex justify-between font-bold text-lg">
                  <span>TOTAL</span>
                  <span>₱{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <label className="flex items-center text-sm mb-2">
                  <input type="radio" name="payment" className="mr-2" defaultChecked />
                  Cash On Delivery
                </label>
                <p className="text-xs text-gray-600">
                  Your personal data will be used to support your experience throughout this website.
                </p>
              </div>

              <div className="flex gap-2 mb-4">
                <input 
                  type="text" 
                  placeholder="Coupon Code"
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                />
                <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm">
                  Apply
                </button>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-amber-800 text-white text-center py-3 rounded hover:bg-amber-900 transition font-medium"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;