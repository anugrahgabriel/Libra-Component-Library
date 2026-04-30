import React from 'react';
import { Bell } from 'lucide-react';
import './PageNavbar.css';

const PageNavbar = ({ breadcrumbs = [] }) => {
  return (
    <nav className="page-navbar">
      <div className="page-breadcrumb">
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            <div className="breadcrumb-item">
              <span className={`breadcrumb-label ${index === breadcrumbs.length - 1 ? 'is-active' : ''}`}>
                {crumb}
              </span>
            </div>
            {index < breadcrumbs.length - 1 && (
              <div className="breadcrumb-separator">/</div>
            )}
          </React.Fragment>
        ))}
      </div>
      
      <div className="page-navbar-actions">
        <button className="navbar-icon-btn">
          <Bell size={16} strokeWidth={1.5} color="var(--text-faint)" />
        </button>
        <div className="navbar-divider"></div>
        <button className="navbar-icon-btn">
          <div className="vector-icon-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="4" width="16" height="16" rx="1" stroke="var(--text-faint)" strokeWidth="1.5" />
            </svg>
          </div>
        </button>
      </div>
    </nav>
  );
};

export default PageNavbar;
