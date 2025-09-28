import React from 'react';
import { useApp } from './AppProvider';
import Toast from './Toast';

const CartScreen = ({ navigation }) => {
  const { cart, removeFromCart, updateCartItemQuantity, getCartTotal } = useApp();

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    updateCartItemQuantity(productId, newQuantity);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Toast.show('Your cart is empty. Please add items before checking out.', 'error');
      return;
    }
    navigation.navigate('Checkout');
  };

  const handleBackToHome = () => {
    navigation.navigate('Home'); // Navigate back to Home screen
  };

  return (
    <div className="p-4">
      <button 
        onClick={handleBackToHome} 
        className="mb-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
      >
        ← Back to Home
      </button>
      
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      {cart.length > 0 ? (
        <>
          {cart.map((item) => (
            <div key={item.product.id} className="flex justify-between items-center border-b py-2">
              <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover" />
              <div className="flex-1 mx-2">
                <h2 className="font-semibold">{item.product.name}</h2>
                <p>${item.product.price.toFixed(2)}</p>
                <div className="flex items-center">
                  <button onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)} className="bg-gray-200 px-2">-</button>
                  <span className="mx-2">{item.quantity}</span>
                  <button onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)} className="bg-gray-200 px-2">+</button>
                </div>
              </div>
              <button onClick={() => handleRemoveItem(item.product.id)} className="text-red-500">Remove</button>
            </div>
          ))}
          <div className="flex justify-between mt-4">
            <span className="font-bold">Total: ${getCartTotal().toFixed(2)}</span>
            <button onClick={handleCheckout} className="bg-blue-500 text-white px-4 py-2 rounded">Proceed to Checkout</button>
          </div>
        </>
      ) : (
        <div>Your cart is empty</div>
      )}
    </div>
  );
};

export default CartScreen;
