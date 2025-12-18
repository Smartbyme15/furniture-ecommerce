import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-amber-900 mb-4">
          Welcome to Splatter Furniture
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          Discover the finest furniture for your home
        </p>

        {user ? (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
            <p>Welcome back, {user.email}!</p>
          </div>
        ) : (
          <div className="flex gap-4 justify-center">
            <Link 
              to="/login" 
              className="bg-amber-800 text-white px-8 py-3 rounded hover:bg-amber-900 transition"
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded hover:bg-gray-300 transition"
            >
              Sign Up
            </Link>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-neutral-100 p-6 rounded">
            <h3 className="text-xl font-bold text-amber-900 mb-2">Quality Products</h3>
            <p className="text-gray-700">Premium furniture for every room</p>
          </div>
          <div className="bg-neutral-100 p-6 rounded">
            <h3 className="text-xl font-bold text-amber-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-700">Quick shipping across the country</p>
          </div>
          <div className="bg-neutral-100 p-6 rounded">
            <h3 className="text-xl font-bold text-amber-900 mb-2">Great Prices</h3>
            <p className="text-gray-700">Affordable luxury furniture</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;