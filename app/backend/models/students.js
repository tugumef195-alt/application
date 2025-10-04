// backend/models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  guardian: {
    name: String,
    relationship: String,
    phone: String,
    email: String,
    address: String
  },
  enrollmentDate: {
    type: Date,
    default: Date.now
  },
  academicYear: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'graduated'],
    default: 'active'
  },
  paymentStatus: {
    hasPaid: { type: Boolean, default: false },
    amountDue: { type: Number, required: true },
    amountPaid: { type: Number, default: 0 },
    dueDate: Date,
    lastReminder: Date,
    paymentHistory: [{
      amount: Number,
      date: { type: Date, default: Date.now },
      method: String,
      transactionId: String,
      receipt: String,
      verified: { type: Boolean, default: false }
    }]
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for attendance percentage
studentSchema.virtual('attendancePercentage').get(function() {
  if (!this.attendance || this.attendance.length === 0) return 0;
  
  const total = this.attendance.length;
  const present = this.attendance.filter(a => a.present).length;
  return Math.round((present / total) * 100);
});

// Virtual for full name
studentSchema.virtual('fullName').get(function() {
  return `${this.userId.profile.firstName} ${this.userId.profile.lastName}`;
});

// Indexes
studentSchema.index({ registrationNumber: 1 });
studentSchema.index({ classId: 1 });
studentSchema.index({ 'paymentStatus.hasPaid': 1 });

module.exports = mongoose.model('Student', studentSchema);