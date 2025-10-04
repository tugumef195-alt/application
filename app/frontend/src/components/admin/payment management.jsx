// frontend/src/components/admin/PaymentManagement.js
import React, { useState, useEffect } from 'react';
import { paymentService } from '../../services/paymentService';
import './PaymentManagement.css';

const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');

  useEffect(() => {
    fetchPayments();
  }, [filter, selectedClass]);

  const fetchPayments = async () => {
    try {
      // Mock data - replace with actual API call
      const mockPayments = [
        {
          id: 1,
          studentName: 'John Doe',
          registrationNumber: 'REG2024001',
          className: 'Grade 10A',
          amountDue: 500,
          amountPaid: 500,
          hasPaid: true,
          dueDate: '2024-03-15'
        },
        {
          id: 2,
          studentName: 'Sarah Smith',
          registrationNumber: 'REG2024002',
          className: 'Grade 10B',
          amountDue: 500,
          amountPaid: 0,
          hasPaid: false,
          dueDate: '2024-03-15'
        }
      ];
      setPayments(mockPayments);
    } catch (error) {
      console.error('Failed to fetch payments:', error);
    }
  };

  const sendReminder = async (studentId) => {
    try {
      await paymentService.sendReminder(studentId);
      alert('Payment reminder sent successfully!');
    } catch (error) {
      alert('Failed to send reminder');
    }
  };

  const getStatusColor = (hasPaid) => {
    return hasPaid ? 'status-success' : 'status-danger';
  };

  const getStatusText = (hasPaid) => {
    return hasPaid ? 'Paid' : 'Pending';
  };

  return (
    <div className="payment-management">
      <div className="section-header">
        <h2>Payment Management</h2>
        <div className="filters">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
          </select>
          <select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Classes</option>
            <option value="10A">Grade 10A</option>
            <option value="10B">Grade 10B</option>
          </select>
        </div>
      </div>

      <div className="payments-table-container">
        <table className="payments-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Registration No.</th>
              <th>Class</th>
              <th>Amount Due</th>
              <th>Amount Paid</th>
              <th>Status</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.studentName}</td>
                <td>{payment.registrationNumber}</td>
                <td>{payment.className}</td>
                <td>${payment.amountDue}</td>
                <td>${payment.amountPaid}</td>
                <td>
                  <span className={getStatusColor(payment.hasPaid)}>
                    {getStatusText(payment.hasPaid)}
                  </span>
                </td>
                <td>{new Date(payment.dueDate).toLocaleDateString()}</td>
                <td>
                  {!payment.hasPaid && (
                    <button 
                      className="btn btn-sm btn-primary"
                      onClick={() => sendReminder(payment.id)}
                    >
                      Send Reminder
                    </button>
                  )}
                  <button className="btn btn-sm btn-secondary">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="payment-summary">
        <div className="summary-card">
          <h4>Total Collected</h4>
          <p className="amount">$24,500</p>
        </div>
        <div className="summary-card">
          <h4>Pending Payments</h4>
          <p className="amount pending">$2,500</p>
        </div>
        <div className="summary-card">
          <h4>Collection Rate</h4>
          <p className="amount rate">92%</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentManagement;