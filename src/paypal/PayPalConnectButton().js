import React from "react";
import { backend_url } from '../utils';
import { useRecoilValue } from "recoil";
import { userState } from "../recoil/user";

function PayPalConnectButton() {
  // ✅ 컴포넌트 최상단에서 훅 호출
  const user = useRecoilValue(userState);

  const connectPayPal = () => {
    // 백엔드 PayPal 로그인 시작 엔드포인트로 이동
    window.location.href = `${backend_url}/paypal/login`;
  };

  return <button onClick={connectPayPal}>PayPal 계정 연결</button>;
}

export default PayPalConnectButton;