import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Splatter Info */}
          <div>
            <h3 className="text-lg font-bold text-amber-900 mb-4">Splatter</h3>
            <p className="text-sm text-gray-700">
              1st Street, Gulkhogar, Angeles<br />
              City, Pampanga 2009,<br />
              Philippines
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-amber-900 mb-4">Quick links</h3>
            <ul className="space-y-2">
              <li><Link to="/blog" className="text-sm text-gray-700 hover:text-amber-900">Blog</Link></li>
              <li><Link to="/about" className="text-sm text-gray-700 hover:text-amber-900">About us</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-700 hover:text-amber-900">Contact us</Link></li>
            </ul>
          </div>

          {/* Cart */}
          <div>
            <h3 className="text-lg font-bold text-amber-900 mb-4">Cart</h3>
            <ul className="space-y-2">
              <li><Link to="/cart" className="text-sm text-gray-700 hover:text-amber-900">Check Cart</Link></li>
              <li><Link to="/checkout" className="text-sm text-gray-700 hover:text-amber-900">Checkout</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-bold text-amber-900 mb-4">Social</h3>
            <div className="flex gap-4">
              <a href="#" className="text-gray-700 hover:text-amber-900">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-700 hover:text-amber-900">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-700 hover:text-amber-900">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-400 mt-8 pt-4 text-center">
          <p className="text-sm text-gray-700">Copyright ©2025 Splatter. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;