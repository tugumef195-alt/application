// Enhanced StudentDashboard.js
const StudentDashboard = () => {
  // ... existing code ...

  return (
    <div className="dashboard">
      {/* ... existing header ... */}
      
      <div className="stats-grid">
        <PaymentStatus status={studentData.paymentStatus} />
        <AttendanceChart attendance={studentData.attendance} />
        <AttendanceStats stats={studentData.attendanceStats} />
        
        <div className="stat-card">
          <div className="stat-header">
            <h3>📚 Current Subjects</h3>
            <span className="stat-badge">{studentData.subjects?.length || 0}</span>
          </div>
          <div className="subjects-list">
            {studentData.subjects?.map((subject, index) => (
              <span key={index} className="subject-tag">{subject}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-row">
          <ReportsList reports={studentData.academicRecords} />
          <AttendanceHistory />
        </div>
      </div>
    </div>
  );
};