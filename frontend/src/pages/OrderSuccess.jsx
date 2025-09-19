import React from 'react';
import './OrderSuccess.css'; // make sure this path is correct
import { useNavigate } from 'react-router-dom';

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="order-success">
      <h1>✅ Payment Completed!</h1>
      <p>Thank you for your order. Your food will be delivered shortly.</p>

      <button onClick={() => navigate('/myorders')}>
        View My Orders
      </button>

      <br />

      <a href="/">Back to Home</a>
    </div>
  );
};

export default OrderSuccess;
