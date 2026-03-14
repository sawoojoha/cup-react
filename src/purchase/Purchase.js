import React, { useState } from 'react';
import List from '../layouts/List';
import PurchaseList from './PurchaseList';
import { backend_url } from '../utils';

const Purchase = () => {
  // 상태 관리
  const [userId, setUserId] = useState(1);
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');

  // 아이템 가격을 임의로 설정 (예: 100 코인)
  const itemPrice = 1; // 임의로 설정한 값

  const handlePurchase = async () => {
    if (!userId || !quantity) {
      setMessage('Please fill in all fields.');
      return;
    }
  
    try {
      const totalCost = itemPrice * quantity;
  
      // URL 쿼리 파라미터로 데이터 전송
      const response = await fetch(
        `${backend_url}/api/v1/purchase?userId=${userId}&itemPrice=${itemPrice}&quantity=${quantity}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',  // 여전히 content-type을 설정해야 하는 경우
          },
        }
      );
  
      if (response.ok) {
        const data = await response.json();
        setMessage(data); // 서버의 성공 메시지
      } else {
        const errorData = await response.json();
        setMessage(errorData); // 서버의 에러 메시지
      }
    } catch (error) {
      setMessage('An error occurred during the purchase');
    }
  };

  return (
    <div >
        <List />
      <h1>Item Purchase</h1>
      <div style={{ marginBottom: '10px' }}>
        <label>User ID: </label>
        <input
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter User ID"
          style={{ marginLeft: '10px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Quantity: </label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter Quantity"
          style={{ marginLeft: '10px' }}
        />
      </div>
      <button
        onClick={handlePurchase}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
        }}
      >
        Purchase
      </button>

      {message && (
        <div
          style={{
            marginTop: '20px',
            fontWeight: 'bold',
            color: message.includes('Not') ? 'red' : 'green',
          }}
        >
          {message}
        </div>
      )}
      <PurchaseList userId={userId}  />
    </div>
  );
};

export default Purchase;