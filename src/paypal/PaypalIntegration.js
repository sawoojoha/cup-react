import React, { useState } from "react";
import { backend_url } from "../utils";
import List from "../layouts/List";
import Header from "../layouts/Header";
import PayPalConnectButton from "./PayPalConnectButton()";
import PaypalExchange from "./PaypalExchange";
import { useRecoilValue } from "recoil";
import { paypalUserState } from "../recoil/paypaluser";


const PaypalIntegration = () => {

  const paypalUser = useRecoilValue(paypalUserState);

  // ✅ email 확인
  console.log('PayPal email:', paypalUser?.email);
  const [formData, setFormData] = useState({
    method: "Paypal",
    amount: 10.0,
    currency: "USD",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await fetch(`${backend_url}/api/paypal/payment/create`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        if (response.ok) {
            const result = await response.text(); // 서버에서 받은 리다이렉트 URL을 문자열로 처리
            window.location.href = result; // PayPal 승인 URL로 리다이렉트
        } else {
            console.error("Payment failed:", response.statusText);
        }
    } catch (error) {
        console.error("Error submitting payment:", error);
    }
};

  return (
    <>
    <Header />
    <div className="container">
      <h1 className="text-center mt-5">PayPal Payment Integration</h1>
      <form onSubmit={handleSubmit} className="mt-5 card p-3">
        <div className="mb-3">
          <label htmlFor="method" className="form-label">
            Payment method
          </label>
          <input
            id="method"
            type="text"
            className="form-control"
            name="method"
            value={formData.method}
            readOnly
          />
        </div>
        <div className="mb-3">
          <label htmlFor="amount" className="form-label">
            Amount
          </label>
          <input
            id="amount"
            type="number"
            className="form-control"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="currency" className="form-label">
            Currency
          </label>
          <select
            className="form-control"
            id="currency"
            name="currency"
            value={formData.currency}
            onChange={handleChange}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <input
            id="description"
            type="text"
            className="form-control"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <div className="d-flex justify-content-center">
          <button type="submit" className="btn btn-primary">
            Pay with PayPal
          </button>
        </div>
      </form>
    </div>

    <PayPalConnectButton />
    <PaypalExchange />
    </>
  );
};

export default PaypalIntegration;
