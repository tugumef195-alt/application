// frontend/src/components/payments/PaymentStatus.js
import React from 'react';
import './PaymentStatus.css';

const PaymentStatus = ({ status }) => {
  const getStatusColor = () => {
    return status?.hasPaid ? 'success' : 'danger';
  };

  const getStatusText = () => {
    return status?.hasPaid ? 'Fees Paid' : 'Fees Pending';
  };

  const getStatusIcon = () => {
    return status?.hasPaid ? '✅' : '❌';
  };

  return (
    <div className={`payment-status-card ${getStatusColor()}`}>
      <div className="status-header">
        <h3>💰 Payment Status</h3>
        <span className={`status-badge ${getStatusColor()}`}>
          {getStatusIcon()} {getStatusText()}
        </span>
      </div>
      
      {!status?.hasPaid && (
        <div className="payment-details">
          <div className="payment-info">
            <div className="info-item">
              <span className="label">Amount Due:</span>
              <span className="value">${status?.amountDue || 0}</span>
            </div>
            <div className="info-item">
              <span className="label">Amount Paid:</span>
              <span className="value">${status?.amountPaid || 0}</span>
            </div>
            <div className="info-item">
              <span className="label">Due Date:</span>
              <span className="value">
                {status?.dueDate ? new Date(status.dueDate).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>
          <button className="btn btn-primary pay-now-btn">
            Pay Now
          </button>
        </div>
      )}
      
      {status?.hasPaid && (
        <div className="payment-success">
          <div className="success-message">
            <p>✅ All fees have been paid for this term</p>
          </div>
          {status?.paymentHistory?.length > 0 && (
            <div className="last-payment">
              <p>Last payment: {new Date(status.paymentHistory[0]?.date).toLocaleDateString()}</p>
              <p>Amount: ${status.paymentHistory[0]?.amount}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentStatus;