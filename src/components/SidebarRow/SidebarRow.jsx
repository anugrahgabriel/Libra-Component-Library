import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import './SidebarRow.css';

const DefaultIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 8V12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default function SidebarRow({ 
  icon, 
  label = "Label", 
  isSelected = false, 
  isMinimised = false,
  showMore = false,
  onMoreClick = () => {}
}) {
  return (
    <div className={`sidebar-row-root ${isSelected ? 'is-selected' : ''} ${isMinimised ? 'is-minimised' : ''}`}>
      <div className="sidebar-row-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexGrow: 1, overflow: 'hidden' }}>
          {icon && (
            <div className="sidebar-row-icon-box">
              {icon}
            </div>
          )}
          {!isMinimised && (
            <span className="sidebar-row-label">{label}</span>
          )}
        </div>
        
        {showMore && !isMinimised && (
          <div className="sidebar-row-more-btn" onClick={(e) => {
            e.stopPropagation();
            onMoreClick(e);
          }}>
            <MoreHorizontal size={14} />
          </div>
        )}
      </div>
    </div>
  );
}
