import React from 'react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'explore', icon: '🔍', label: 'Explore' },
    { id: 'notifications', icon: '🔔', label: 'Notifications' },
    { id: 'messages', icon: '💬', label: 'Messages' },
    { id: 'bookmarks', icon: '🔖', label: 'Bookmarks' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];

  const communityItems = [
    { id: 'communities', icon: '👥', label: 'Communities' },
    { id: 'events', icon: '📅', label: 'Events' },
    { id: 'jobs', icon: '💼', label: 'Jobs' },
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}

        <div className="sidebar-section">
          <div className="sidebar-section-title">Community</div>
          {communityItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
