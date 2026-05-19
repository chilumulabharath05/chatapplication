import React from 'react';
import '../styles/Sidebar.css';
import ChatListItem from './ChatListItem';

function Sidebar({ chats, selectedChatId, onSelectChat, isVisible, onClose }) {
  return (
    <>
      {isVisible && <div className="sidebar-overlay" onClick={onClose}></div>}
      <aside className={`sidebar ${isVisible ? 'visible' : ''}`}>
        <div className="sidebar-header">
          <h1 className="sidebar-title">Chats</h1>
        </div>

        <div className="chat-list">
          {chats.length > 0 ? (
            chats.map(chat => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                isSelected={selectedChatId === chat.id}
                onSelect={() => onSelectChat(chat.id)}
              />
            ))
          ) : (
            <div className="no-chats">
              <p>No conversations found</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
