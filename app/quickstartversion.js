const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Simple in-memory database for testing (replace with MongoDB for production)
let users = [
  {
    id: 1,
    username: 'REG2024001',
    password: 'password123',
    role: 'student',
    profile: { firstName: 'John', lastName: 'Doe' }
  },
  {
    id: 2,
    username: 'STAFF001',
    password: 'admin123',
    role: 'admin',
    profile: { firstName: 'Admin', lastName: 'User' }
  }
];

let students = [
  {
    id: 1,
    userId: 1,
    registrationNumber: 'REG2024001',
    classId: 1,
    paymentStatus: {
      hasPaid: true,
      amountDue: 500,
      amountPaid: 500
    },
    attendance: [
      { date: '2024-01-15', subject: 'Mathematics', present: true },
      { date: '2024-01-16', subject: 'Science', present: true },
      { date: '2024-01-17', subject: 'English', present: false }
    ]
  }
];

// Auth Routes
app.post('/api/v1/auth/login', (req, res) => {
  const { username, password, userType } = req.body;
  
  const user = users.find(u => u.username === username && u.role === userType);
  
  if (!user || user.password !== password) {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid credentials'
    });
  }

  // Mock JWT token
  const token = 'mock_jwt_token_' + user.id;
  
  res.json({
    status: 'success',
    token,
    data: {
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        profile: user.profile
      }
    }
  });
});

// Student Routes
app.get('/api/v1/students/dashboard', (req, res) => {
  const student = students[0]; // Mock data
  
  // Calculate attendance percentage
  const totalClasses = student.attendance.length;
  const presentClasses = student.attendance.filter(a => a.present).length;
  const attendancePercentage = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0;
  
  res.json({
    status: 'success',
    data: {
      studentInfo: {
        name: `${student.profile?.firstName} ${student.profile?.lastName}`,
        registrationNumber: student.registrationNumber,
        class: 'Grade 10A'
      },
      paymentStatus: student.paymentStatus,
      attendance: {
        percentage: attendancePercentage,
        recent: student.attendance.slice(-5),
        totalClasses,
        present: presentClasses
      },
      subjects: ['Mathematics', 'Science', 'English', 'History', 'Geography'],
      todaySchedule: [
        { time: '09:00-10:00', subject: 'Mathematics', room: 'Room 101' },
        { time: '10:15-11:15', subject: 'Science', room: 'Lab 201' },
        { time: '11:30-12:30', subject: 'English', room: 'Room 102' }
      ]
    }
  });
});

// Socket.io for real-time features
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join-class', (classId) => {
    socket.join(`class-${classId}`);
    console.log(`User ${socket.id} joined class ${classId}`);
  });
  
  socket.on('send-message', (data) => {
    io.to(`class-${data.classId}`).emit('new-message', data);
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Backend Server running on http://localhost:${PORT}`);
  console.log(`📚 School Management System Backend`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV}`);
});