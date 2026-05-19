import React from 'react';
import '../styles/Message.css';

function Message({ message, showAvatar }) {
  const formatMessageTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const isUserMessage = message.sender === 'user';

  return (
    <div className={`message-wrapper ${isUserMessage ? 'user' : 'other'}`}>
      {!isUserMessage && showAvatar && <div className="message-avatar">👤</div>}
      {!isUserMessage && !showAvatar && <div className="message-avatar-spacer"></div>}

      <div className="message-group">
        {!isUserMessage && message.senderName && (
          <span className="message-sender-name">{message.senderName}</span>
        )}
        <div className={`message ${isUserMessage ? 'sent' : 'received'}`}>
          <p className="message-text">{message.text}</p>
          <div className="message-meta">
            <span className="message-time">{formatMessageTime(message.timestamp)}</span>
            {isUserMessage && (
              <span className="message-status">
                {message.seen ? '✓✓' : message.delivered ? '✓✓' : '✓'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Message;
