import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Tag, Search } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'New Version Of Nordic Chairs',
    author: 'Shantel Cute',
    date: 'Sep 24, 2024',
    readTime: '5 min read',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800',
    excerpt: 'When it comes to furnishing your space, selecting the right chair can significantly impact both comfort and aesthetics. The Nordic Chair embodies the essence of Scandinavian design...'
  },
  {
    id: 2,
    title: 'Minimalist Living Room Ideas',
    author: 'John Designer',
    date: 'Sep 20, 2024',
    readTime: '4 min read',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    excerpt: 'Discover how to create a minimalist living room that combines functionality with aesthetic appeal. Simple yet elegant design choices...'
  },
  {
    id: 3,
    title: 'Choosing The Right Sofa',
    author: 'Sarah Wilson',
    date: 'Sep 15, 2024',
    readTime: '6 min read',
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800',
    excerpt: 'A comprehensive guide to selecting the perfect sofa for your home. Consider size, material, color, and comfort...'
  },
  {
    id: 4,
    title: 'Modern Lighting Solutions',
    author: 'Mike Johnson',
    date: 'Sep 10, 2024',
    readTime: '3 min read',
    category: 'Lighting',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
    excerpt: 'Explore the latest trends in modern lighting design. From pendant lights to floor lamps, find the perfect illumination...'
  }
];

const categories = ['All', 'Design', 'Interior', 'Furniture', 'Lighting', 'Tips'];
const recentPosts = blogPosts.slice(0, 3);

const BlogPage = () => {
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
          <h1 className="text-5xl font-bold text-amber-900 mb-4">Blog</h1>
          <div className="flex items-center gap-2 text-amber-800">
            <Link to="/" className="hover:underline">Home</Link>
            <span>›</span>
            <span>Blog</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Blog Content */}
          <div className="lg:col-span-2">
            {blogPosts.map(post => (
              <article key={post.id} className="mb-12 group">
                <Link to={`/blog/${post.id}`}>
                  <div className="overflow-hidden rounded-lg mb-4">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag size={16} />
                    <span>{post.category}</span>
                  </div>
                </div>

                <Link to={`/blog/${post.id}`}>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3 group-hover:text-amber-900 transition">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-gray-700 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <Link 
                  to={`/blog/${post.id}`}
                  className="inline-block text-amber-800 hover:text-amber-900 font-medium hover:underline"
                >
                  Read more →
                </Link>
              </article>
            ))}

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              <button className="px-4 py-2 bg-amber-800 text-white rounded hover:bg-amber-900">1</button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">2</button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">3</button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">Next</button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Search */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Search posts..."
                  className="w-full border border-gray-300 rounded px-4 py-2 pr-10"
                />
                <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-neutral-50 border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-amber-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    className="block w-full text-left px-4 py-2 rounded hover:bg-amber-100 hover:text-amber-900 transition"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-neutral-50 border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-amber-900 mb-4">Recent Posts</h3>
              <div className="space-y-4">
                {recentPosts.map(post => (
                  <Link 
                    key={post.id}
                    to={`/blog/${post.id}`}
                    className="flex gap-3 group"
                  >
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 group-hover:text-amber-900 transition line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">{post.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="bg-neutral-50 border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-amber-900 mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {['Furniture', 'Design', 'Modern', 'Nordic', 'Chair', 'Sofa', 'Lighting'].map(tag => (
                  <button 
                    key={tag}
                    className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm hover:bg-amber-100 hover:border-amber-300 transition"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;