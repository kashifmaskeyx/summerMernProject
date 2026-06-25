import React, { useState } from 'react';

export default function Sidebar({ currentView, onViewChange }) {
  // Manage whether the sidebar is collapsed or fully expanded
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  // Wrapper layout styles
  const sidebarStyles = {
    width: isCollapsed ? '70px' : '240px',
    height: '100vh',
    backgroundColor: '#1e1e2f',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    transition: 'width 0.3s ease',
    overflowX: 'hidden',
    fontFamily: 'Arial, sans-serif',
    boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
  };

  const headerStyles = {
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: isCollapsed ? 'center' : 'space-between',
    borderBottom: '1px solid #2d2d44',
  };

  const toggleBtnStyles = {
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '1.2rem',
  };

  const navStyles = {
    flex: 1,
    padding: '10px 0',
  };

  const itemStyles = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '14px 20px',
    cursor: 'pointer',
    backgroundColor: isActive ? '#33334d' : 'transparent',
    color: isActive ? '#4fc3f7' : '#b0bec5',
    transition: 'background-color 0.2s ease',
    textDecoration: 'none',
  });

  const iconStyles = {
    marginRight: isCollapsed ? '0' : '15px',
    fontSize: '1.2rem',
  };

  return (
    <div style={sidebarStyles}>
      {/* Header with Toggle Button */}
      <div style={headerStyles}>
        {!isCollapsed && <span style={{ fontWeight: 'bold' }}>MyApp</span>}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)} 
          style={toggleBtnStyles}
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? '▶' : '◀'}
        </button>
      </div>

      {/* Navigation Links */}
      <nav style={navStyles}>
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onViewChange(item.id)}
              style={itemStyles(isActive)}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = '#252538';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span style={iconStyles}>{item.icon}</span>
              {!isCollapsed && <span>{item.label}</span>}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
