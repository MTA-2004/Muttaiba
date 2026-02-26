import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Products = ({ addToCart }) => {
  const [products] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      description: "High quality sound with noise cancellation",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 199.99,
      description: "Track your fitness and stay connected",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 79.99,
      description: "Comfortable shoes for daily runs",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
      id: 4,
      name: "Backpack",
      price: 49.99,
      description: "Durable and waterproof backpack",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    }
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Our Products</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;