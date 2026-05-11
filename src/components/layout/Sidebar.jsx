import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, KeyRound, MonitorSmartphone, Settings, HelpCircle, LogOut, Package, CreditCard } from 'lucide-react';
import './Sidebar.css';
import logoUrl from '../../assets/icons/alpaca-logo.svg';

const Sidebar = ({ isCollapsed, onToggle }) => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.clear();
    navigate('/login');
  };

  const adminItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Licenses', path: '/licenses', icon: <KeyRound size={20} /> },
    { name: 'Devices', path: '/devices', icon: <MonitorSmartphone size={20} /> },
    { name: 'Releases', path: '/releases', icon: <Package size={20} /> },
  ];

  const customerItems = [
    { name: 'Overview', path: '/customer', icon: <LayoutDashboard size={20} /> },
    { name: 'My Devices', path: '/customer/devices', icon: <MonitorSmartphone size={20} /> },
    { name: 'Subscription', path: '/customer/plan', icon: <CreditCard size={20} /> },
  ];

  const navItems = userRole === 'admin' ? adminItems : customerItems;

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-top">
        <div className="sidebar-logo">
          {!isCollapsed && <img src={logoUrl} alt="Alpaca Logo" className="brand-logo" />}
          <div className="logo-collapse-icon" onClick={onToggle}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <polyline points={isCollapsed ? "13 8 17 12 13 16" : "13 8 9 12 13 16"} />
            </svg>
          </div>
        </div>
        
        <div className="sidebar-section">
          {!isCollapsed && <div className="sidebar-heading">{userRole === 'admin' ? 'Administration' : 'Customer Portal'}</div>}
          <nav className="sidebar-nav">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li className="nav-item" key={item.path}>
                  <NavLink 
                    to={item.path} 
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    end={true}
                  >
                    <div className="nav-link-left">
                      {item.icon}
                      {!isCollapsed && <span>{item.name}</span>}
                    </div>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="sidebar-bottom">
        <nav className="sidebar-nav">
          <ul className="nav-list bottom-nav">
            <li className="nav-item">
              <a href="#" className="nav-link">
                {!isCollapsed && <span>Settings</span>}
                <Settings size={20} />
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                {!isCollapsed && <span>Help</span>}
                <HelpCircle size={20} />
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={handleLogout}>
                {!isCollapsed && <span>Logout</span>}
                <LogOut size={20} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
