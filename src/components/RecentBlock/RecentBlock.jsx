import React, { useState } from 'react';
import { Settings2, Video, Calendar, File, MessageSquare } from 'lucide-react';
import './RecentBlock.css';

export const BrandIcon = ({ type = 'calendar' }) => {
  const renderIcon = () => {
    switch (type) {
      case 'meet':
      case 'calendar': 
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body - Filled */}
            <rect x="3" y="10" width="18" height="11" rx="2" fill="var(--cerulean-400)" />
            {/* Outline Frame */}
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="var(--cerulean-400)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 2V6" stroke="var(--cerulean-400)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8 2V6" stroke="var(--cerulean-400)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 10H21" stroke="var(--cerulean-400)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'slack': return <MessageSquare size={14} color="currentColor" fill="currentColor" strokeWidth={2.4} />;
      case 'doc': 
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <mask id="doc-mask">
                <rect width="24" height="24" fill="white" />
                <path d="M13 2L20 9V2H13Z" fill="black" />
                <path d="M8 14H16" stroke="black" strokeWidth="2" strokeLinecap="round" />
                <path d="M8 18H13" stroke="black" strokeWidth="2" strokeLinecap="round" />
              </mask>
            </defs>
            <path d="M13 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V9L13 2Z" fill="var(--blue-500)" mask="url(#doc-mask)" />
            <path d="M13 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V9L13 2Z" stroke="var(--blue-500)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 2V9H20" stroke="var(--blue-500)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      default: return <File size={18} color="currentColor" fill="currentColor" strokeWidth={2.4} />;
    }
  };

  return (
    <div className={`recent-icon-frame ${type}-bg`}>
      {renderIcon()}
    </div>
  );
};

const RecentBlock = ({ 
  title, 
  desc, 
  date, 
  type = 'meet', 
  isLink = false,
  linkText = 'Join'
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`recent-block-item type-${type}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="recent-block-about">
        <BrandIcon type={type} />
        <div className="recent-detail">
          <div className="recent-title">{title}</div>
          <div className="recent-desc">
            {isLink ? (
              <span className="recent-link-text">{linkText}</span>
            ) : (
              desc
            )}
          </div>
        </div>
      </div>
      <div className="recent-date-area">
        {isHovered ? (
          <div className="recent-settings-icon" style={{ animation: 'settings-reveal 0.2s ease' }}>
            <Settings2 size={14} />
          </div>
        ) : (
          <span className="recent-date-text">{date}</span>
        )}
      </div>
    </div>
  );
};

export const RecentBlockGroup = ({ title, children }) => (
  <div className="recent-group-root">
    <div className="recent-group-header">
      <span className="recent-group-label">{title}</span>
    </div>
    <div className="recent-group-list">
      {children}
    </div>
  </div>
);

export default RecentBlock;
