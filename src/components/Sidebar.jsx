import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-inner"></div>
      </div>
      <div className="sidebar-footer">
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={20} color="#858BB2" /> : <Sun size={20} color="#858BB2" />}
        </button>
        <div className="divider"></div>
        <div className="avatar">
          <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
