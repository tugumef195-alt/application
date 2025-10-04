// backend/routes/students.js
const express = require('express');
const studentController = require('../controllers/studentController');
const { protect, restrictTo } = require('../middleware/auth');

const router = express.Router();

// Protect all routes
router.use(protect);

router.get('/dashboard', studentController.getStudentDashboard);
router.get('/:id', restrictTo('admin', 'teacher'), studentController.getStudent);
router.get('/reg/:regNo', restrictTo('admin', 'teacher'), studentController.getStudentByRegistration);

router.use(restrictTo('admin'));

router.get('/', studentController.getAllStudents);
router.patch('/:id', studentController.updateStudent);
router.delete('/:id', studentController.deleteStudent);

module.exports = router;