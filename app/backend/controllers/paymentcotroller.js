// backend/controllers/paymentController.js
const Payment = require('../models/Payment');
const Student = require('../models/Student');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.processPayment = catchAsync(async (req, res, next) => {
  const { studentId, amount, method, transactionId, receipt } = req.body;

  const student = await Student.findById(studentId);
  if (!student) {
    return next(new AppError('No student found with that ID', 404));
  }

  // Create payment record
  const payment = await Payment.create({
    studentId,
    amount,
    method,
    transactionId,
    receipt,
    status: 'completed'
  });

  // Update student payment status
  student.paymentStatus.hasPaid = true;
  student.paymentStatus.amountPaid += amount;
  student.paymentStatus.paymentHistory.push({
    amount,
    method,
    transactionId,
    receipt,
    verified: true
  });

  await student.save();

  res.status(201).json({
    status: 'success',
    data: {
      payment
    }
  });
});

exports.getPaymentStatus = catchAsync(async (req, res, next) => {
  const students = await Student.find({ classId: req.params.classId })
    .populate('userId', 'profile firstName lastName')
    .select('registrationNumber paymentStatus classId');

  const paymentSummary = students.map(student => ({
    id: student._id,
    name: `${student.userId.profile.firstName} ${student.userId.profile.lastName}`,
    registrationNumber: student.registrationNumber,
    hasPaid: student.paymentStatus.hasPaid,
    amountDue: student.paymentStatus.amountDue,
    amountPaid: student.paymentStatus.amountPaid
  }));

  res.status(200).json({
    status: 'success',
    data: {
      payments: paymentSummary
    }
  });
});

exports.sendPaymentReminder = catchAsync(async (req, res, next) => {
  const students = await Student.find({
    'paymentStatus.hasPaid': false,
    'paymentStatus.dueDate': { $lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } // Due within 7 days
  }).populate('userId', 'email profile');

  // In production, this would send actual emails
  const reminders = students.map(student => ({
    studentId: student._id,
    studentName: `${student.userId.profile.firstName} ${student.userId.profile.lastName}`,
    email: student.userId.email,
    amountDue: student.paymentStatus.amountDue,
    dueDate: student.paymentStatus.dueDate
  }));

  // Update last reminder date
  await Student.updateMany(
    { _id: { $in: students.map(s => s._id) } },
    { $set: { 'paymentStatus.lastReminder': new Date() } }
  );

  res.status(200).json({
    status: 'success',
    results: reminders.length,
    data: {
      reminders
    }
  });
});