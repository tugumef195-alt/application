// Add to AdminDashboard.js
const AdminDashboard = () => {
  // ... existing code ...

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <StatsOverview stats={stats} />;
      case 'payments':
        return <PaymentManagement />;
      case 'classes':
        return <ClassManagement />;
      case 'students':
        return <StudentManagement />;
      case 'attendance':
        return (
          <div className="attendance-admin">
            <MarkAttendance />
            <AttendanceHistory />
          </div>
        );
      case 'reports':
        return <ReportsManagement />;
      default:
        return <StatsOverview stats={stats} />;
    }
  };

  // ... existing code ...
};