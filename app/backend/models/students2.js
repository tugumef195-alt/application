// backend/models/Student2.js
const studentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  registrationNumber: { type: String, required: true, unique: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  paymentStatus: {
    hasPaid: { type: Boolean, default: false },
    amountDue: Number,
    amountPaid: Number,
    dueDate: Date,
    lastReminder: Date,
    paymentHistory: [{
      amount: Number,
      date: Date,
      method: String,
      receipt: String
    }]
  },
  attendance: [{
    date: Date,
    subject: String,
    present: Boolean,
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }],
  academicRecords: [{
    term: String,
    subject: String,
    score: Number,
    grade: String,
    reportFile: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    uploadDate: Date
  }]
});

studentSchema.virtual('attendancePercentage').get(function() {
  const total = this.attendance.length;
  const present = this.attendance.filter(a => a.present).length;
  return total > 0 ? Math.round((present / total) * 100) : 0;
});

module.exports = mongoose.model('Student', studentSchema);