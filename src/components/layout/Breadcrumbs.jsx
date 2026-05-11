import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './Breadcrumbs.css';

const Breadcrumbs = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathnames = location.pathname.split('/').filter(x => x);

  const userRole = localStorage.getItem('userRole');
  const homePath = userRole === 'admin' ? '/' : '/customer';

  return (
    <div className="breadcrumbs" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      {pathnames.length > 0 && (
        <button 
          onClick={() => navigate(-1)} 
          className="icon-btn" 
          style={{ 
            background: 'transparent', 
            border: 'none', 
            padding: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            color: 'var(--gray-500)',
            marginRight: '8px'
          }}
          title="Go Back"
        >
          <ArrowLeft size={16} />
        </button>
      )}

      <Link to={homePath} style={{ display: 'flex', alignItems: 'center', color: 'var(--gray-500)' }}>
        <svg className="home-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      </Link>
      
      {pathnames.length === 0 ? (
        <>
          <svg className="breadcrumb-separator" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px', color: 'var(--gray-400)' }}>
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
          <span className="breadcrumb-item active" style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brand-solid)' }}>Dashboard</span>
        </>
      ) : (
        pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const displayName = name.charAt(0).toUpperCase() + name.slice(1);

          return (
            <React.Fragment key={name}>
              <svg className="breadcrumb-separator" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px', color: 'var(--gray-400)' }}>
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
              {isLast ? (
                <span className="breadcrumb-item active" style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brand-solid)' }}>{displayName}</span>
              ) : (
                <Link to={routeTo} className="breadcrumb-item" style={{ fontSize: '13px', color: 'var(--gray-500)', textDecoration: 'none' }}>
                  {displayName}
                </Link>
              )}
            </React.Fragment>
          );
        })
      )}
    </div>
  );
};

export default Breadcrumbs;
