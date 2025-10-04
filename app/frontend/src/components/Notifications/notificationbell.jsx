// frontend/src/components/notifications/NotificationBell.js
import React, { useState } from 'react';
import { useSocket } from '../../contexts/SocketContext';
import './NotificationBell.css';

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, markNotificationAsRead } = useSocket();

  const unreadCount = notifications.filter(n => !n.read).length;

  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  const handleNotificationClick = (notification) => {
    markNotificationAsRead(notification.id);
    // Handle notification action
    if (notification.link) {
      window.location.href = notification.link;
    }
  };

  return (
    <div className="notification-bell">
      <button 
        className="bell-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        🔔
        {unreadCount > 0 && (
          <span className="notification-count">{unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h4>Notifications</h4>
            <button 
              className="mark-all-read"
              onClick={() => notifications.forEach(n => markNotificationAsRead(n.id))}
            >
              Mark all as read
            </button>
          </div>
          
          <div className="notification-list">
            {notifications.length === 0 ? (
              <div className="no-notifications">
                No new notifications
              </div>
            ) : (
              notifications.slice(0, 5).map(notification => (
                <div 
                  key={notification.id}
                  className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="notification-icon">
                    {notification.type === 'payment' && '💰'}
                    {notification.type === 'attendance' && '📅'}
                    {notification.type === 'report' && '📚'}
                    {notification.type === 'message' && '💬'}
                  </div>
                  <div className="notification-content">
                    <p className="notification-title">{notification.title}</p>
                    <p className="notification-message">{notification.message}</p>
                    <span className="notification-time">
                      {new Date(notification.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;