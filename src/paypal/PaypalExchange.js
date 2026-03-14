import { useRecoilState, useRecoilValue } from "recoil";
import { backend_url } from "../utils";

import { useState } from "react";
import { paypalUserState } from "../recoil/paypaluser";
import { userState } from "../recoil/user";


function PaypalExchange() {
  const [loading, setLoading] = useState(false);
  const [coin, setCoin] = useState(10); // ✅ 사용자 입력 코인
const [user] = useRecoilState(userState);
  const paypalUser = useRecoilValue(paypalUserState);
  const email = paypalUser?.email || "";

  const handleExchange = async () => {
    if (coin <= 0) {
      alert("출금 코인은 1 이상이어야 합니다.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${backend_url}/paypal/exchange?coin=${coin}&payoutEmail=${email}`,
        {
          method: "POST",
        }
      );

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      alert("💸 출금 요청 완료!");
    } catch (err) {
      console.error(err);
      alert("❌ 출금 실패 (콘솔 로그 확인)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>💸 코인 출금</h2>

      <div style={{ marginBottom: 12 }}>
        <label>출금 코인</label>
        <input
          type="number"
          min={1}
          value={coin}
          onChange={(e) => setCoin(Number(e.target.value))}
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label>PayPal 이메일</label>
        <input type="email" value={email} disabled />
      </div>

      <button
        onClick={handleExchange}
        disabled={loading || !email}
      >
        {loading ? "출금 중..." : "출금하기"}
      </button>
    </div>
  );
}

export default PaypalExchange;