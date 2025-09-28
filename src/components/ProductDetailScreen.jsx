import React, { useState } from 'react';
import { useApp } from './AppProvider';
import Toast from './Toast';

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const incrementQuantity = () => setQuantity(quantity + 1);
  
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setToastMessage(`${product.name} added to cart!`);
    setToastVisible(true);
  };

  const handleBackToHome = () => {
    // Navigate back to Home screen
    if (navigation?.navigate) {
      navigation.navigate('Home');
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  return (
    <div className="p-4">
      <button 
        onClick={handleBackToHome} 
        className="mb-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
      >
        ← Back to Home
      </button>

      <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded-md" />
      <h2 className="text-2xl font-bold mt-2">{product.name}</h2>
      <span className="text-gray-500">{product.category}</span>
      <p className="mt-2">${product.price.toFixed(2)}</p>
      <p className="mt-2">{product.description}</p>
      
      <div className="flex items-center mt-4">
        <button onClick={decrementQuantity} className="bg-gray-200 px-2">-</button>
        <span className="mx-2">{quantity}</span>
        <button onClick={incrementQuantity} className="bg-gray-200 px-2">+</button>
      </div>
      
      <button onClick={handleAddToCart} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">Add to Cart</button>
      
      <Toast visible={toastVisible} message={toastMessage} onDismiss={() => setToastVisible(false)} />
    </div>
  );
};

export default ProductDetailScreen;
