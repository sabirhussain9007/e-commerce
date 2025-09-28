import React from 'react';
import { AppProvider } from './components/AppProvider';
import HomeScreen from './components/HomeScreen';
import ProductDetailScreen from './components/ProductDetailScreen';
import CartScreen from './components/CartScreen';
import CheckoutScreen from './components/CheckoutScreen';
import { useState } from 'react';


const App = () => {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [productDetail, setProductDetail] = useState(null);
  
  const navigation = {
    navigate: (screenName, params = {}) => {
      setCurrentScreen(screenName);
      if (screenName === 'ProductDetail') {
        setProductDetail(params.product);
      }
    },
    goBack: () => {
      if (currentScreen === 'ProductDetail' || currentScreen === 'Cart') {
        setCurrentScreen('Home');
      } else if (currentScreen === 'Checkout') {
        setCurrentScreen('Cart');
      }
    },
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen navigation={navigation} />;
      case 'ProductDetail':
        return <ProductDetailScreen route={{ params: { product: productDetail } }} navigation={navigation} />;
      case 'Cart':
        return <CartScreen navigation={navigation} />;
      case 'Checkout':
        return <CheckoutScreen navigation={navigation} />;
      default:
        return <HomeScreen navigation={navigation} />;
    }
  };

  return (
    <AppProvider>
      {renderCurrentScreen()}
    </AppProvider>
  );
};

export default App;