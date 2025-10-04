// backend/controllers/studentController.js
const Student = require('../models/Student');
const User = require('../models/User');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.getAllStudents = catchAsync(async (req, res, next) => {
  const students = await Student.find()
    .populate('userId', 'profile firstName lastName email')
    .populate('classId', 'name grade section');

  res.status(200).json({
    status: 'success',
    results: students.length,
    data: {
      students
    }
  });
});

exports.getStudent = catchAsync(async (req, res, next) => {
  const student = await Student.findById(req.params.id)
    .populate('userId')
    .populate('classId')
    .populate('attendance');

  if (!student) {
    return next(new AppError('No student found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      student
    }
  });
});

exports.getStudentByRegistration = catchAsync(async (req, res, next) => {
  const student = await Student.findOne({ 
    registrationNumber: req.params.regNo.toUpperCase() 
  })
    .populate('userId')
    .populate('classId');

  if (!student) {
    return next(new AppError('No student found with that registration number', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      student
    }
  });
});

exports.updateStudent = catchAsync(async (req, res, next) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!student) {
    return next(new AppError('No student found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      student
    }
  });
});

exports.deleteStudent = catchAsync(async (req, res, next) => {
  const student = await Student.findById(req.params.id);
  
  if (!student) {
    return next(new AppError('No student found with that ID', 404));
  }

  // Also delete the associated user account
  await User.findByIdAndDelete(student.userId);
  await Student.findByIdAndDelete(req.params.id);

  res.status(204).json({
    status: 'success',
    data: null
  });
});

exports.getStudentDashboard = catchAsync(async (req, res, next) => {
  const student = await Student.findOne({ userId: req.user.id })
    .populate('classId')
    .populate('attendance');

  if (!student) {
    return next(new AppError('No student found for this user', 404));
  }

  // Calculate recent attendance (last 30 days)
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const recentAttendance = student.attendance.filter(
    record => new Date(record.date) >= thirtyDaysAgo
  );

  const dashboardData = {
    studentInfo: {
      name: `${req.user.profile.firstName} ${req.user.profile.lastName}`,
      registrationNumber: student.registrationNumber,
      class: student.classId.name,
      academicYear: student.academicYear
    },
    paymentStatus: student.paymentStatus,
    attendance: {
      percentage: student.attendancePercentage,
      recent: recentAttendance,
      totalClasses: student.attendance.length,
      present: student.attendance.filter(a => a.present).length
    },
    upcomingClasses: [] // Would be populated from timetable
  };

  res.status(200).json({
    status: 'success',
    data: dashboardData
  });
});