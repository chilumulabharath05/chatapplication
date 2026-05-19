import React, { useState, useEffect, useRef } from 'react';
import '../styles/ChatWindow.css';
import Message from './Message';
import MessageInput from './MessageInput';

function ChatWindow({ chat, onSendMessage }) {
  const [messages, setMessages] = useState(chat.messages);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setMessages(chat.messages);
  }, [chat.messages]);

  useEffect(() => {
    // Auto-scroll to latest message
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = (messageText) => {
    onSendMessage(messageText);
    // Update local messages state after send
    const newMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
      seen: true,
      delivered: true
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="chat-avatar">
            {chat.avatar}
          </div>
          <div className="chat-info">
            <h2 className="chat-title">{chat.name}</h2>
            <p className="chat-status">
              {chat.isOnline ? (
                <span className="status-online">• Online</span>
              ) : (
                <span className="status-offline">• Offline</span>
              )}
            </p>
          </div>
        </div>
        <div className="chat-header-actions">
          <button className="header-action-btn" title="Call">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <button className="header-action-btn" title="Video call">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button className="header-action-btn" title="More options">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="messages-container">
        {messages.length > 0 ? (
          <div className="messages-list">
            {messages.map((message, index) => (
              <Message
                key={message.id}
                message={message}
                showAvatar={
                  chat.isGroup &&
                  (index === 0 || messages[index - 1].sender !== message.sender)
                }
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        ) : (
          <div className="empty-messages">
            <div className="empty-messages-content">
              <div className="empty-icon">💬</div>
              <h3>No messages yet</h3>
              <p>Start a conversation by typing a message below</p>
            </div>
          </div>
        )}
      </div>

      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
}

export default ChatWindow;
