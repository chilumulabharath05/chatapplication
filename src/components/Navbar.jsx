import React from 'react';
import '../styles/Navbar.css';

function Navbar({ onSearchChange, onToggleDarkMode, darkMode, onProfileClick, onMenuClick }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <button className="menu-btn" onClick={onMenuClick}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>
          <div className="logo">
            <svg className="logo-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12h-4v4h-4v-4H4v-4h4V6h4v4h4v4z" />
            </svg>
            <span className="logo-text">ChatApp</span>
          </div>
        </div>

        <div className="navbar-center">
          <div className="search-container">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search conversations..."
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        <div className="navbar-right">
          <button className="navbar-btn dark-mode-btn" onClick={onToggleDarkMode} title="Toggle dark mode">
            {darkMode ? (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3v1m6.16 1.84l-.71.71M21 12h-1m-3.64 6.16l-.71.71M12 20v1m-6.16-1.84l.71-.71M3 12h1m3.64-6.16l.71-.71M12 7a5 5 0 100 10 5 5 0 000-10z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          <button className="navbar-btn profile-btn" onClick={onProfileClick} title="Profile settings">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
