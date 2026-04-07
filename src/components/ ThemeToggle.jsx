
import React from 'react';

const ThemeToggle = ({ darkMode, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="fixed top-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 cursor-pointer"
      style={{
        background: darkMode ? '#fff' : '#1F2937',
        color: darkMode ? '#1F2937' : '#FBBF24'
      }}
      aria-label="تبديل الوضع الليلي والنهاري"
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;