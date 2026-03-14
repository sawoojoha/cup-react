// App.js 또는 PaypalSuccess 컴포넌트
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { useSetRecoilState } from 'recoil';
import { paypalUserState } from '../recoil/paypaluser';




function PaypalLoginSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const setPaypalUser = useSetRecoilState(paypalUserState);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (!token) return;

    // 1️⃣ JWT 저장
    localStorage.setItem('jwt', token);

    // 2️⃣ 디코딩
    const decoded = jwtDecode(token);

    // 3️⃣ Recoil 저장
    setPaypalUser({
      isAuthenticated: true,
      email: decoded.email,
      userId: decoded.sub,
      exp: decoded.exp * 1000,
    });

    console.log('PayPal 로그인 완료:', decoded.email);

    // 4️⃣ 이동 ⭐
    navigate('/paypal', { replace: true });

  }, [location, setPaypalUser, navigate]);

  return <h1>PayPal 연결 성공!</h1>;
}

export default PaypalLoginSuccess;