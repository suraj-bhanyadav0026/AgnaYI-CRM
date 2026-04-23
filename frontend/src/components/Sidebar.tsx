import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Home, Briefcase, MessageSquare, PieChart, Settings, LogOut } from 'lucide-react';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Leads', path: '/leads', icon: Users },
    { label: 'Clients', path: '/clients', icon: Users },
    { label: 'Properties', path: '/properties', icon: Home },
    { label: 'Deals', path: '/deals', icon: Briefcase },
    { label: 'Communications', path: '/communications', icon: MessageSquare },
    { label: 'Reports', path: '/reports', icon: PieChart },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-brand">
        <div className="brand-logo">A</div>
        <span className="brand-name">AgnaYI CRM</span>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon className="nav-icon" size={20} />
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-button">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
