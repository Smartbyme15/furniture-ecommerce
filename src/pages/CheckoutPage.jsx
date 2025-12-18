import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CheckoutPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    country: 'Philippines',
    street: '',
    city: '',
    province: 'Western Province',
    zip: '',
    phone: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Order placed:', formData);
    alert('Order placed successfully!');
  };

  const orderItems = [
    { name: 'Constance', quantity: 4, price: 11000 },
    { name: 'Jaliyah', quantity: 1, price: 14000 }
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
          <h1 className="text-5xl font-bold text-amber-900 mb-4">Checkout</h1>
          <div className="flex items-center gap-2 text-amber-800">
            <Link to="/" className="hover:underline">Home</Link>
            <span>›</span>
            <span>Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Billing Form */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Billing details</h2>
            
            <div className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Company Name (Optional)</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Country / Region</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                >
                  <option>Philippines</option>
                  <option>USA</option>
                  <option>UK</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Street address</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Town / City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Province</label>
                <select
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                >
                  <option>Western Province</option>
                  <option>Central Province</option>
                  <option>Eastern Province</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ZIP code</label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2"
                  required
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-neutral-50 border border-gray-200 rounded p-6 sticky top-4">
              <div className="flex justify-between font-bold text-lg mb-6 pb-4 border-b">
                <span>Product</span>
                <span>Subtotal</span>
              </div>

              {orderItems.map((item, idx) => (
                <div key={idx} className="flex justify-between text-gray-700 mb-3">
                  <span>{item.name} × {item.quantity}</span>
                  <span>₱{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}

              <div className="flex justify-between font-medium mb-3 pt-3 border-t">
                <span>Total</span>
                <span className="text-2xl font-bold text-amber-900">
                  ₱{subtotal.toLocaleString()}
                </span>
              </div>

              <div className="mb-6 pt-4 border-t">
                <label className="flex items-start text-sm mb-4">
                  <input type="radio" name="payment" className="mt-1 mr-2" defaultChecked />
                  <div>
                    <div className="font-medium">Cash On Delivery</div>
                    <p className="text-gray-600 text-xs mt-1">
                      Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our privacy policy.
                    </p>
                  </div>
                </label>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-amber-800 text-white py-3 rounded hover:bg-amber-900 transition font-medium"
              >
                Place order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;