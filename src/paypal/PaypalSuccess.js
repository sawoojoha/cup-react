import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { userState } from '../recoil/user';
import { backend_url } from '../utils';

function PaypalSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
      const [user] = useRecoilState(userState);
  const paymentId = queryParams.get('paymentId');
  const token = queryParams.get('token');
  const payerId = queryParams.get('PayerID');
  const [amount, setAmount] = useState(0)

  useEffect(() => {
    const sendPaymentData = async () => {
      try {
        // 서버에 결제 정보 전송
const token = localStorage.getItem('jwt');
console.log(token)
const response = await fetch(
  `${backend_url}/api/paypal/payment/execute?paymentId=${paymentId}&payerId=${payerId}`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`, // ⭐⭐⭐ 이게 핵심
    },
  }
);


        // 응답 상태가 성공적이면 JSON 데이터 받기
        if (!response.ok) {
          throw new Error('Payment execution failed');
        }
  
        // 서버에서 반환한 결제 데이터 (paymentData)
        const paymentData = await response.json();
        const amount = paymentData.amount;
        setAmount(amount);  // amount를 상태로 저장
  
        console.log('결제 데이터:', paymentData);

              // ✅ 3. 결제 성공 후 코인 정보 조회
      const coinResponse = await fetch(`${backend_url}/api/v1/user/get/coin/${user.userId}`);
      if (!coinResponse.ok) {
        throw new Error('Failed to fetch coin info');
      }

      const coinData = await coinResponse.json();
      console.log('현재 코인 정보:', coinData);


  
        // 결제 후 사용자 정보 업데이트 요청
        const userResponse = await fetch(`${backend_url}/api/v1/user/amount?amount=${paymentData.amount}&userId=${user.userId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });
  
        // 사용자의 정보 업데이트 후 추가 작업
        if (!userResponse.ok) {
          throw new Error('User update failed');
        }
  
        // 필요에 따라 응답을 받아서 처리할 수 있습니다
        const userUpdateData = await userResponse.json();
        console.log('User updated:', userUpdateData);
  
        // 결제 및 사용자 정보 업데이트가 모두 성공했을 때 홈페이지로 이동
        navigate('/');
  
      } catch (error) {
        console.error('결제 실패:', error);
      }
    };
  
    // 결제 정보가 있을 때만 실행
    if (paymentId && payerId) {
      sendPaymentData();
    }
  }, [paymentId, payerId, user.userId, navigate]);


  return (
    <div>
      <h1>결제 성공!</h1>
      <p>결제 ID: {paymentId}</p>
      <p>토큰: {token}</p>
      <p>결제자 ID: {payerId}</p>
      <p>결제 금액:{amount} </p>
      <p><Link to="/">돌아가기</Link></p>
    </div>
  );
}

export default PaypalSuccess;