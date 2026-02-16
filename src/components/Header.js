import React from 'react';

function Header({ title, totalStudents, darkMode, onToggleDarkMode }) {
  return (
    <header className="header">
      <div className="header-content">
        <div>
          <h1>{title}</h1>
          <p className="subtitle">
            Total Students: <span className="badge">{totalStudents}</span>
          </p>
        </div>
        
    
        <button 
          className="theme-toggle"
          onClick={onToggleDarkMode}
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}

export default Header;