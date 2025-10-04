// frontend/src/components/messaging/ChatRoom.js
import React, { useState, useEffect, useRef } from 'react';
import { useSocket } from '../../contexts/SocketContext';
import { useAuth } from '../../contexts/AuthContext';
import './ChatRoom.css';

const ChatRoom = ({ classId, isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const { socket, onlineUsers } = useSocket();
  const { user } = useAuth();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (socket && classId) {
      socket.emit('join-class', classId);
      
      socket.on('new-message', (message) => {
        setMessages(prev => [...prev, message]);
      });

      // Load previous messages
      loadPreviousMessages();
    }

    return () => {
      if (socket) {
        socket.off('new-message');
      }
    };
  }, [socket, classId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadPreviousMessages = async () => {
    // Load chat history from API
    const mockMessages = [
      {
        id: 1,
        user: { name: 'Teacher John', role: 'teacher' },
        message: 'Welcome to our class chat!',
        timestamp: new Date(Date.now() - 3600000)
      }
    ];
    setMessages(mockMessages);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageData = {
      classId,
      user: {
        id: user.id,
        name: `${user.profile.firstName} ${user.profile.lastName}`,
        role: user.role
      },
      message: newMessage,
      timestamp: new Date()
    };

    socket.emit('send-message', messageData);
    setNewMessage('');
  };

  if (!isOpen) return null;

  return (
    <div className="chat-room-overlay">
      <div className="chat-room">
        <div className="chat-header">
          <div className="chat-info">
            <h3>Class Chat - Grade 10A</h3>
            <span className="online-count">
              {onlineUsers.length} online
            </span>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="messages-container">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`message ${msg.user.id === user.id ? 'own-message' : ''}`}
            >
              <div className="message-header">
                <strong>{msg.user.name}</strong>
                <span className="message-time">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <div className="message-content">
                {msg.message}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="message-input-form">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="message-input"
          />
          <button type="submit" className="send-btn">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatRoom;