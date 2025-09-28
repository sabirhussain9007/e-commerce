import React, { useEffect, useState } from 'react';
import { useApp } from './AppProvider';

const ProductCard = ({ product, onPress }) => {
  const { addToCart, wishlist, setWishlist } = useApp();
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    setIsWishlisted(wishlist.some((item) => item.id === product.id));
  }, [wishlist, product.id]);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    if (isWishlisted) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const handleAddToCart = (e) => {
    
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="border rounded-lg p-4 m-2 shadow-md hover:shadow-lg transition-shadow" onClick={() => onPress(product)}>
      <div className="relative">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md" />
        <button onClick={toggleWishlist} className="absolute top-2 right-2">
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="mt-2">
        <span className="text-gray-500">{product.category}</span>
        <h3 className="font-semibold">{product.name}</h3>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          <button onClick={handleAddToCart} className="bg-blue-500 text-white px-2 py-1 rounded">Add</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;