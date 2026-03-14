import React, { useState } from 'react';
import axios from 'axios';
import { backend_url } from '../utils';

const Checkout = () => {
  const [orderId, setOrderId] = useState('');

  const handleCheckout = async () => {
    const orderData = {
      intent: 'CAPTURE',
      purchaseUnits: [
        {
          amount: {
            value: '100.00',
            currencyCode: 'USD',
          },
        },
      ],
      applicationContext: {
        returnUrl: `${backend_url}/checkout/success`,
        brandName: 'jan92',
        landingPage: 'BILLING',
      },
    };

    try {
      const response = await axios.post(`${backend_url}/checkout`, orderData);
      setOrderId(response.data.id);
      // PayPal의 결제 창을 열기 위한 URL 생성 및 리디렉션
      window.location.href = `https://www.paypal.com/checkoutnow?token=${response.data.id}`;
    } catch (error) {
      console.error('Error during checkout', error);
    }
  };

  return (
    <div>
      <button onClick={handleCheckout}>Proceed to Checkout</button>
      {orderId && <p>Your Order ID: {orderId}</p>}
    </div>
  );
};

export default Checkout;
