import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form:', formData);
    alert('Message sent successfully!');
    setFormData({ fullName: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div 
        className="relative h-64 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200')`
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-5xl font-bold text-amber-900 mb-4">Contact</h1>
          <div className="flex items-center gap-2 text-amber-800">
            <Link to="/" className="hover:underline">Home</Link>
            <span>›</span>
            <span>Contact</span>
          </div>
        </div>
      </div>

      {/* Features Bar */}
      <div className="bg-neutral-100 border-y border-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="text-4xl">🏆</div>
            <div>
              <h3 className="font-bold text-amber-900">High Quality</h3>
              <p className="text-sm text-gray-600">Crafted from top materials</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-4xl">✅</div>
            <div>
              <h3 className="font-bold text-amber-900">Warranty Protection</h3>
              <p className="text-sm text-gray-600">Over 2 years</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-4xl">🚚</div>
            <div>
              <h3 className="font-bold text-amber-900">Free Shipping</h3>
              <p className="text-sm text-gray-600">Order over 150 $</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-4xl">💬</div>
            <div>
              <h3 className="font-bold text-amber-900">24/7 Support</h3>
              <p className="text-sm text-gray-600">Dedicated support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Get In Touch Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold text-amber-900 mb-4">Get In Touch With Us</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          For More Information About Our Product & Services. Please Feel Free To Drop Us An Email. 
          Our Staff Always Be There To Help You Out. Do Not Hesitate!
        </p>
      </div>

      {/* Contact Form & Info */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <MapPin className="text-amber-900" size={28} />
              </div>
              <div>
                <h3 className="font-bold text-xl text-amber-900 mb-2">Address</h3>
                <p className="text-gray-700">
                  1st Street, Gulkhogar, Angeles<br />
                  City, Pampanga 2009,<br />
                  Philippines
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Phone className="text-amber-900" size={28} />
              </div>
              <div>
                <h3 className="font-bold text-xl text-amber-900 mb-2">Phone</h3>
                <p className="text-gray-700">
                  (+63) 888-140-7878
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Clock className="text-amber-900" size={28} />
              </div>
              <div>
                <h3 className="font-bold text-xl text-amber-900 mb-2">Working Time</h3>
                <p className="text-gray-700">
                  Monday - Thursday: 9:00 - 22:00<br />
                  Saturday - Sunday: 9:00 - 21:00
                </p>
              </div>
            </div>

            {/* Office Images Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400" 
                alt="Office 1"
                className="rounded-lg w-full h-48 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400" 
                alt="Office 2"
                className="rounded-lg w-full h-48 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400" 
                alt="Office 3"
                className="rounded-lg w-full h-48 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400" 
                alt="Office 4"
                className="rounded-lg w-full h-48 object-cover"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white">
            <h3 className="text-2xl font-bold text-amber-900 mb-6">Send a Ticket</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full border-b-2 border-gray-300 px-0 py-2 focus:outline-none focus:border-amber-900 transition"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">E-mail</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border-b-2 border-gray-300 px-0 py-2 focus:outline-none focus:border-amber-900 transition"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full border-b-2 border-gray-300 px-0 py-2 focus:outline-none focus:border-amber-900 transition resize-none"
                  placeholder="Your message..."
                  required
                />
              </div>

              <button
                onClick={handleSubmit}
                className="bg-amber-800 text-white px-8 py-3 rounded hover:bg-amber-900 transition flex items-center gap-2"
              >
                <Send size={18} />
                Contact Us
              </button>
            </div>

            {/* Map */}
            <div className="mt-8 rounded-lg overflow-hidden border border-gray-200">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.7661234567!2d120.58876!3d15.15000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDA5JzAwLjAiTiAxMjDCsDM1JzE5LjUiRQ!5e0!3m2!1sen!2sph!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-amber-900 mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Nordic Chair', desc: 'Offering unmatched comfort and a futuristic flair for the modern workspace', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=400' },
              { name: 'Knoll Acre', desc: 'Elevate your space with the timeless and minimalist charm of the Knoll Acre', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400' },
              { name: 'Ergonomic Chair', desc: 'Prioritize your health and productivity with our Ergonomic Chair', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400' }
            ].map((product, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group">
                <div className="overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-amber-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.desc}</p>
                  <Link 
                    to="/shop"
                    className="text-amber-800 hover:text-amber-900 font-medium hover:underline"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;