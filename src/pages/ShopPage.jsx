import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Grid, List, Star } from 'lucide-react';

const products = [
  { id: 1, name: 'Modern Lounge Chair', price: 55000, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', category: 'chair', rating: 4.6, reviews: 550 },
  { id: 2, name: 'Alberte', price: 8999, image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400', category: 'chair', rating: 4.5, sale: '-30%' },
  { id: 3, name: 'Aliyah', price: 10000, image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=400', category: 'chair', rating: 4.3, sale: '-20%' },
  { id: 4, name: 'Anneliese', price: 12000, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400', category: 'sofa', rating: 4.7, sale: '-50%' },
  { id: 5, name: 'Cappucine', price: 25000, image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400', category: 'sofa', rating: 4.8 },
  { id: 6, name: 'Beatrix', price: 6000, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', category: 'lamp', rating: 4.2 },
  { id: 7, name: 'Benoite', price: 12000, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', category: 'sofa', rating: 4.4 },
  { id: 8, name: 'Brunhilde', price: 8000, image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400', category: 'sofa', rating: 4.1, sale: '-60%' },
];

const ShopPage = () => {
  const [view, setView] = useState('grid');
  const [sortBy, setSortBy] = useState('default');
  const [filterCategory, setFilterCategory] = useState('all');

  const filteredProducts = products.filter(p => 
    filterCategory === 'all' || p.category === filterCategory
  );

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
          <h1 className="text-5xl font-bold text-amber-900 mb-4">Shop</h1>
          <div className="flex items-center gap-2 text-amber-800">
            <Link to="/" className="hover:underline">Home</Link>
            <span>›</span>
            <span>Shop</span>
          </div>
        </div>
      </div>

      {/* Filters and Sort Bar */}
      <div className="bg-neutral-100 border-y border-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-gray-700 hover:text-amber-900">
              <Filter size={20} />
              <span>Filter</span>
            </button>
            <div className="flex gap-2">
              <button 
                onClick={() => setView('grid')}
                className={`p-2 ${view === 'grid' ? 'text-amber-900' : 'text-gray-500'}`}
              >
                <Grid size={20} />
              </button>
              <button 
                onClick={() => setView('list')}
                className={`p-2 ${view === 'list' ? 'text-amber-900' : 'text-gray-500'}`}
              >
                <List size={20} />
              </button>
            </div>
            <span className="text-sm text-gray-600">
              Showing 1-{filteredProducts.length} of {products.length} results
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Show</span>
            <select className="border border-gray-300 rounded px-3 py-1">
              <option>16</option>
              <option>32</option>
              <option>48</option>
            </select>
            <span className="text-sm text-gray-600">Sort by</span>
            <select 
              className="border border-gray-300 rounded px-3 py-1"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6">
          {['all', 'chair', 'sofa', 'lamp'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded capitalize ${
                filterCategory === cat 
                  ? 'bg-amber-800 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <Link 
              key={product.id}
              to={`/product/${product.id}`}
              className="group bg-white border border-gray-200 rounded overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                {product.sale && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full z-10">
                    {product.sale}
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-amber-900 transition">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center text-yellow-500">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm ml-1 text-gray-600">{product.rating}</span>
                  </div>
                  {product.reviews && (
                    <span className="text-xs text-gray-500">({product.reviews})</span>
                  )}
                </div>
                <p className="text-lg font-bold text-amber-900">
                  Php {product.price.toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-12">
          <button className="px-4 py-2 bg-amber-800 text-white rounded hover:bg-amber-900">1</button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">2</button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">3</button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">Next</button>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-neutral-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-2">🏆</div>
            <h3 className="font-bold text-amber-900 mb-1">High Quality</h3>
            <p className="text-sm text-gray-600">Crafted from top materials</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">✅</div>
            <h3 className="font-bold text-amber-900 mb-1">Warranty Protection</h3>
            <p className="text-sm text-gray-600">Over 2 years</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">🚚</div>
            <h3 className="font-bold text-amber-900 mb-1">Free Shipping</h3>
            <p className="text-sm text-gray-600">Order over 150 $</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">💬</div>
            <h3 className="font-bold text-amber-900 mb-1">24/7 Support</h3>
            <p className="text-sm text-gray-600">Dedicated support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;