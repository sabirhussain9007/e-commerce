
import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { useApp } from './AppProvider';
import PRODUCTS from '../data/PRODUCTS.js';

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const { cart } = useApp();
  
  const categories = ['All', 'Electronics', 'Wearables', 'Apparel', 'Kitchen', 'Accessories'];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const navigateToProductDetail = (product) => {
    navigation.navigate('ProductDetail', { product });
  };

  return (
    <div className="p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Discover</h1>
        <button onClick={() => navigation.navigate('Cart')} className="relative">
          🛒
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full px-1 text-xs">
              {cart.length}
            </span>
          )}
        </button>
      </header>
      
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>
      
      <div className="flex space-x-2 mb-4">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded ${activeCategory === category ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} onPress={navigateToProductDetail} />
          ))
        ) : (
          <div className="col-span-2 text-center">No products found</div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
