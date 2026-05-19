import React, { useState, useEffect } from 'react';
import './styles/App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { useLocalStorage } from './hooks/useLocalStorage';
import { initialChats } from './data/chatsData';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    return savedDarkMode !== null ? JSON.parse(savedDarkMode) : false;
  });

  const [chats, setChats] = useLocalStorage('chats', initialChats);
  const [selectedChatId, setSelectedChatId] = useState(chats[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [darkMode]);

  const selectedChat = chats.find(chat => chat.id === selectedChatId);

  const handleSendMessage = (messageText) => {
    setChats(prevChats =>
      prevChats.map(chat => {
        if (chat.id === selectedChatId) {
          const newMessage = {
            id: Date.now(),
            text: messageText,
            sender: 'user',
            timestamp: new Date(),
            seen: true,
            delivered: true
          };
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: messageText,
            lastMessageTime: new Date(),
            unreadCount: 0
          };
        }
        return chat;
      })
    );
  };

  const handleSelectChat = (chatId) => {
    setSelectedChatId(chatId);
    setShowMobileSidebar(false);
    
    // Mark as read
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
      )
    );
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="app-container">
      <Navbar
        onSearchChange={setSearchQuery}
        onToggleDarkMode={toggleDarkMode}
        darkMode={darkMode}
        onProfileClick={() => setShowProfileSettings(!showProfileSettings)}
        onMenuClick={() => setShowMobileSidebar(!showMobileSidebar)}
      />

      <div className="app-body">
        <Sidebar
          chats={filteredChats}
          selectedChatId={selectedChatId}
          onSelectChat={handleSelectChat}
          isVisible={showMobileSidebar}
          onClose={() => setShowMobileSidebar(false)}
        />

        {selectedChat ? (
          <ChatWindow
            chat={selectedChat}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <div className="empty-state">
            <div className="empty-state-content">
              <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h2>No Chat Selected</h2>
              <p>Select a conversation from the sidebar to start messaging</p>
            </div>
          </div>
        )}
      </div>

      {showProfileSettings && (
        <ProfileSettings
          onClose={() => setShowProfileSettings(false)}
        />
      )}
    </div>
  );
}

function ProfileSettings({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content profile-settings" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Profile Settings</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="profile-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" defaultValue="You" />
          </div>
          <div className="form-group">
            <label>Status</label>
            <input type="text" defaultValue="Available" />
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea defaultValue="Product designer & developer"></textarea>
          </div>
          <div className="form-actions">
            <button className="btn-primary" onClick={onClose}>Save</button>
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
