import React from 'react';
import './Header.css';

const Header = ({ title, subtitle, badge, actions }) => {
  return (
    <header className="header">
      <div className="header-main" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 0 }}>
        <div className="header-title-section" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h1 className="header-title" style={{ margin: 0, fontSize: '24px', fontWeight: 600, color: 'var(--gray-900)' }}>{title}</h1>
            {badge}
          </div>
          {subtitle && <p className="header-subtitle" style={{ margin: '4px 0 0 0', fontSize: '14px', color: 'var(--gray-500)' }}>{subtitle}</p>}
        </div>

        {actions && (
          <div className="header-actions" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {actions}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
