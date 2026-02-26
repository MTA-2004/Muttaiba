import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Home = () => {
  return (
    <div>
      <div className="text-center py-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl text-white mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to MiniShop</h1>
        <p className="text-xl mb-6">Discover amazing products at great prices</p>
        <Link to="/products">
          <Button variant="secondary" className="text-blue-600 bg-white hover:bg-gray-100">
            Shop Now
          </Button>
        </Link>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Categories</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        {['Electronics', 'Clothing', 'Books'].map(cat => (
          <Link 
            key={cat} 
            to="/products"
            className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800">{cat}</h3>
            <p className="text-blue-600 mt-2">View Products →</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;