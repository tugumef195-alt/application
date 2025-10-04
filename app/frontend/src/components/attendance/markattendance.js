// frontend/src/components/attendance/MarkAttendance.js
import React, { useState, useEffect } from 'react';
import { attendanceService } from '../../services/attendanceService';
import { classService } from '../../services/classService';
import { useAuth } from '../../contexts/AuthContext';
import './MarkAttendance.css';

const MarkAttendance = () => {
  const { user } = useAuth();
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [students, setStudents] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchStudentsByClass();
    }
  }, [selectedClass]);

  const fetchClasses = async () => {
    try {
      const response = await classService.getClasses();
      setClasses(response.data);
    } catch (error) {
      console.error('Failed to fetch classes:', error);
    }
  };

  const fetchStudentsByClass = async () => {
    try {
      const response = await classService.getClassStudents(selectedClass);
      const studentsWithAttendance = response.data.map(student => ({
        ...student,
        present: true // Default to present
      }));
      setStudents(studentsWithAttendance);
    } catch (error) {
      console.error('Failed to fetch students:', error);
    }
  };

  const toggleAttendance = (studentId) => {
    setStudents(prev => 
      prev.map(student => 
        student._id === studentId 
          ? { ...student, present: !student.present }
          : student
      )
    );
  };

  const handleSubmitAttendance = async (e) => {
    e.preventDefault();
    if (!selectedClass || !selectedSubject) {
      alert('Please select class and subject');
      return;
    }

    setIsSubmitting(true);
    try {
      const attendanceRecords = students.map(student => ({
        studentId: student._id,
        classId: selectedClass,
        subject: selectedSubject,
        date: attendanceDate,
        present: student.present,
        teacherId: user.id
      }));

      await attendanceService.markAttendance(attendanceRecords);
      alert('Attendance marked successfully!');
      
      // Reset form
      setStudents([]);
      setSelectedSubject('');
    } catch (error) {
      alert('Failed to mark attendance');
      console.error('Attendance submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getClassSubjects = () => {
    const classObj = classes.find(c => c._id === selectedClass);
    return classObj?.subjects || [];
  };

  const presentCount = students.filter(s => s.present).length;
  const absentCount = students.length - presentCount;

  return (
    <div className="mark-attendance">
      <div className="section-header">
        <h2>📝 Mark Attendance</h2>
        <div className="attendance-summary">
          <span className="summary-item present">Present: {presentCount}</span>
          <span className="summary-item absent">Absent: {absentCount}</span>
          <span className="summary-item total">Total: {students.length}</span>
        </div>
      </div>

      <form onSubmit={handleSubmitAttendance} className="attendance-form">
        <div className="form-row">
          <div className="form-group">
            <label>Select Class</label>
            <select 
              value={selectedClass} 
              onChange={(e) => setSelectedClass(e.target.value)}
              required
            >
              <option value="">Choose a class</option>
              {classes.map(classItem => (
                <option key={classItem._id} value={classItem._id}>
                  {classItem.name} - {classItem.grade}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Subject</label>
            <select 
              value={selectedSubject} 
              onChange={(e) => setSelectedSubject(e.target.value)}
              required
              disabled={!selectedClass}
            >
              <option value="">Choose a subject</option>
              {getClassSubjects().map((subject, index) => (
                <option key={index} value={subject.name}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input 
              type="date" 
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
              required
            />
          </div>
        </div>

        {students.length > 0 && (
          <>
            <div className="students-list">
              <div className="list-header">
                <span>Student Name</span>
                <span>Registration No.</span>
                <span>Status</span>
                <span>Action</span>
              </div>
              
              {students.map(student => (
                <div key={student._id} className="student-row">
                  <span className="student-name">
                    {student.userId?.profile?.firstName} {student.userId?.profile?.lastName}
                  </span>
                  <span className="reg-number">
                    {student.registrationNumber}
                  </span>
                  <span className={`status ${student.present ? 'present' : 'absent'}`}>
                    {student.present ? 'Present ✅' : 'Absent ❌'}
                  </span>
                  <button 
                    type="button"
                    className={`toggle-btn ${student.present ? 'absent' : 'present'}`}
                    onClick={() => toggleAttendance(student._id)}
                  >
                    Mark as {student.present ? 'Absent' : 'Present'}
                  </button>
                </div>
              ))}
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn btn-primary submit-btn"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Attendance'}
              </button>
              
              <button 
                type="button"
                className="btn btn-secondary"
                onClick={() => setStudents(prev => prev.map(s => ({ ...s, present: true })))}
              >
                Mark All Present
              </button>
              
              <button 
                type="button"
                className="btn btn-secondary"
                onClick={() => setStudents(prev => prev.map(s => ({ ...s, present: false })))}
              >
                Mark All Absent
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default MarkAttendance;