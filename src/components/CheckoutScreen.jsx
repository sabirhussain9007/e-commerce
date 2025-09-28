
import React, { useState } from 'react';
import { useApp } from './AppProvider';

const CheckoutScreen = ({ navigation }) => {
  const { checkout, showToast } = useApp(); // Destructure showToast from useApp
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expDate, setExpDate] = useState('');
  const [cvv, setCvv] = useState('');


  // Function to validate the form inputs
  const validateForm = () => {
    if (!address || !city || !state || !zip || !cardName || !cardNumber || !expDate || !cvv) {
      showToast('Please fill in all fields', 'error'); // Use showToast instead of Toast.show
      return false;
    }
    if (cvv.length !== 3) {
      showToast('CVV must be 3 digits', 'error');
      return false;
    }
    if (!/^\d{4} \d{4} \d{4} \d{4}$/.test(cardNumber)) {
      showToast('Card number must be in the format XXXX XXXX XXXX XXXX', 'error');
      return false;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expDate)) {
      showToast('Expiration date must be in the format MM/YY', 'error');
      return false;
    }
    return true;
  };

  // Function to handle placing the order
  const handlePlaceOrder = () => {
    // Validate form fields
    if (!validateForm()) {
      return;
    }
    const paymentDetails = {
      cardName,
      cardNumber: cardNumber.replace(/\s/g, '').slice(-4), // Only keep the last 4 digits
      expDate,
    };


    checkout(paymentDetails);


    // Reset form fields after placing the order
    setAddress('');
    setCity('');
    setState('');
    setZip('');
    setCardName('');
    setCardNumber('');
    setExpDate('');
    setCvv('');
    // Navigate to home screen after placing the order
    navigation.navigate('Home');


    showToast('Order placed successfully!', 'success'); // Use showToast instead of Toast.show
  };


  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div>
        <h2 className="text-lg font-semibold">Shipping Address</h2>
        <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} className="border rounded p-2 w-full mb-2" />
        <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="border rounded p-2 w-full mb-2" />
        <input type="text" placeholder="State" value={state} onChange={(e) => setState(e.target.value)} className="border rounded p-2 w-full mb-2" />
        <input type="text" placeholder="ZIP Code" value={zip} onChange={(e) => setZip(e.target.value)} className="border rounded p-2 w-full mb-2" />
      </div>
      <div>
        <h2 className="text-lg font-semibold">Payment Information</h2>
        <input type="text" placeholder="Name on Card" value={cardName} onChange={(e) => setCardName(e.target.value)} className="border rounded p-2 w-full mb-2" />
        <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="border rounded p-2 w-full mb-2" />
        <input type="text" placeholder="MM/YY" value={expDate} onChange={(e) => setExpDate(e.target.value)} className="border rounded p-2 w-full mb-2" />
        <input type="text" placeholder="CVV" value={cvv} onChange={(e) => setCvv(e.target.value)} className="border rounded p-2 w-full mb-2" />
      </div>
      <button onClick={handlePlaceOrder} className="bg-blue-500 text-white px-4 py-2 rounded">Place Order</button>
    </div>
  );
};


export default CheckoutScreen;
