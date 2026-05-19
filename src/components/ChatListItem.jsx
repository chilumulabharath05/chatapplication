import React from 'react';
import '../styles/ChatListItem.css';

function ChatListItem({ chat, isSelected, onSelect }) {
  const formatTime = (date) => {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'now';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const truncateMessage = (text, length = 40) => {
    return text.length > length ? text.substring(0, length) + '...' : text;
  };

  return (
    <div
      className={`chat-list-item ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
    >
      <div className="chat-avatar-container">
        <div className="chat-avatar">
          {chat.avatar}
        </div>
        {chat.isOnline && <div className="online-indicator"></div>}
      </div>

      <div className="chat-content">
        <div className="chat-header">
          <h3 className="chat-name">{chat.name}</h3>
          <span className="chat-time">{formatTime(chat.lastMessageTime)}</span>
        </div>
        <div className="chat-preview">
          <p className="last-message">{truncateMessage(chat.lastMessage)}</p>
          {chat.unreadCount > 0 && (
            <span className="unread-badge">{chat.unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatListItem;
