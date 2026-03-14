import React, { useEffect, useState } from 'react';
import { backend_url } from '../utils';

const PurchaseList = ({ userId }) => {
  const [purchases, setPurchases] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const response = await fetch(`${backend_url}/api/v1/purchases?userId=${userId}`);

        if (response.ok) {
          const data = await response.json();
          setPurchases(data); // 구매 목록 저장
        } else {
          const errorData = await response.json();
          setMessage(errorData); // 에러 메시지 처리
        }
      } catch (error) {
        setMessage('An error occurred while fetching purchases.');
      }
    };

    if (userId) {
      fetchPurchases(); // userId가 있을 때만 요청
    }
  }, [userId]);

  return (
    <div>
      {message && <p>{message}</p>}
      {purchases.length > 0 ? (
        <div>
          <h2>Your Purchases</h2>
          <ul>
            {purchases.map((purchase) => (
              <li key={purchase.id}>
                <p>Item Price: {purchase.price}</p>
                <p>Quantity: {purchase.quantity}</p>
                <p>Total: {purchase.price * purchase.quantity}</p>
                <p>Purchase Date: {new Date(purchase.purchaseDate).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No purchases found.</p>
      )}
    </div>
  );
};

export default PurchaseList;