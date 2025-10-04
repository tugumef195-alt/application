// backend/controllers/authController.js
const User = require('../models/User');
const Student = require('../models/Student');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const { createSendToken } = require('../middleware/auth');

exports.login = catchAsync(async (req, res, next) => {
  const { username, password, userType } = req.body;

  // 1) Check if username and password exist
  if (!username || !password) {
    return next(new AppError('Please provide username and password!', 400));
  }

  // 2) Check if user exists and password is correct
  const user = await User.findOne({ username, role: userType }).select('+password');
  
  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError('Incorrect username or password', 401));
  }

  // 3) Update last login
  user.lastLogin = Date.now();
  await user.save();

  // 4) If everything ok, send token to client
  createSendToken(user, 200, res);
});

exports.signup = catchAsync(async (req, res, next) => {
  const { username, email, password, passwordConfirm, role, profile } = req.body;

  // 1) Check if passwords match
  if (password !== passwordConfirm) {
    return next(new AppError('Passwords do not match!', 400));
  }

  // 2) Create user
  const newUser = await User.create({
    username,
    email,
    password,
    role,
    profile
  });

  // 3) If student, create student record
  if (role === 'student') {
    await Student.create({
      userId: newUser._id,
      registrationNumber: username, // Using username as registration number
      classId: req.body.classId,
      academicYear: req.body.academicYear
    });
  }

  createSendToken(newUser, 201, res);
});

exports.logout = (req, res) => {
  res.cookie('jwt', 'loggedout', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
  
  res.status(200).json({ status: 'success' });
};

exports.forgotPassword = catchAsync(async (req, res, next) => {
  // 1) Get user based on POSTed username/email
  const user = await User.findOne({
    $or: [
      { email: req.body.email },
      { username: req.body.username }
    ]
  });
  
  if (!user) {
    return next(new AppError('There is no user with that email address or username.', 404));
  }

  // 2) Generate the random reset token
  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  // 3) Send it to user's email (implementation depends on your email service)
  // For now, we'll just send the token in response (in production, send via email)
  res.status(200).json({
    status: 'success',
    message: 'Token sent to email!',
    resetToken // Remove this in production
  });
});

exports.resetPassword = catchAsync(async (req, res, next) => {
  // 1) Get user based on the token
  const hashedToken = crypto
    .createHash('sha256')
    .update(req.params.token)
    .digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() }
  });

  // 2) If token has not expired, and there is user, set the new password
  if (!user) {
    return next(new AppError('Token is invalid or has expired', 400));
  }

  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  // 3) Update changedPasswordAt property for the user
  // 4) Log the user in, send JWT
  createSendToken(user, 200, res);
});