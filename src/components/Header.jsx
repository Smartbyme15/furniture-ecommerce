import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase/config';
import { signOut } from 'firebase/auth';

const Header = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert('Logged out successfully!');
      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <header className="bg-neutral-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-amber-900">🪑 Splatter</div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-amber-900 transition">Home</Link>
            <Link to="/shop" className="text-gray-700 hover:text-amber-900 transition">Shop</Link>
            <Link to="/about" className="text-gray-700 hover:text-amber-900 transition">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-amber-900 transition">Contact</Link>
            <Link to="/blog" className="text-gray-700 hover:text-amber-900 transition">Blog</Link>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4">
            <button className="text-gray-700 hover:text-amber-900">
              <Search size={20} />
            </button>
            
            {user ? (
              <>
                <Link to="/account" className="text-gray-700 hover:text-amber-900">
                  <User size={20} />
                </Link>
                <button onClick={handleLogout} className="text-gray-700 hover:text-amber-900 text-sm">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="text-gray-700 hover:text-amber-900">
                <User size={20} />
              </Link>
            )}

            <button className="text-gray-700 hover:text-amber-900">
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;