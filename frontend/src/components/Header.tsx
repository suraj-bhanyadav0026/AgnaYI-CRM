import React from 'react';
import { Bell, Search, User, Moon, Sun } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationContext';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

export const Header: React.FC = () => {
  const [isDark, setIsDark] = React.useState(true);
  const { unreadCount, markAllAsRead } = useNotifications();
  const { user } = useAuth();

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  };

  return (
    <header className="header glass-panel">
      <div className="header-search">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search leads, properties, deals..." 
          className="search-input"
        />
      </div>

      <div className="header-actions">
        <button className="icon-button theme-toggle" onClick={toggleTheme}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button className="icon-button notification-button" onClick={markAllAsRead}>
          <Bell size={20} />
          {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
        </button>

        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <span className="user-name">{user?.fullName || 'Admin User'}</span>
            <span className="user-role">{user?.role || 'Manager'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
