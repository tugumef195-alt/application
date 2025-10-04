// frontend/src/components/PaymentStatus.js
import React from 'react';

const PaymentStatus = ({ status }) => {
  const getStatusColor = () => {
    return status?.hasPaid ? 'success' : 'danger';
  };

  const getStatusText = () => {
    return status?.hasPaid ? 'Fees Paid' : 'Fees Pending';
  };

  return (
    <div className={`payment-status-card ${getStatusColor()}`}>
      <div className="status-header">
        <h3>💰 Payment Status</h3>
        <span className={`status-badge ${getStatusColor()}`}>
          {getStatusText()}
        </span>
      </div>
      
      {!status?.hasPaid && (
        <div className="payment-details">
          <p>Amount Due: <strong>${status?.amountDue}</strong></p>
          <p>Due Date: <strong>{new Date(status?.dueDate).toLocaleDateString()}</strong></p>
          <button className="pay-now-btn">Pay Now</button>
        </div>
      )}
      
      {status?.hasPaid && (
        <div className="payment-success">
          <p>✅ Last payment: {new Date(status?.paymentHistory[0]?.date).toLocaleDateString()}</p>
        </div>
      )}
    </div>
  );
};

export default PaymentStatus;