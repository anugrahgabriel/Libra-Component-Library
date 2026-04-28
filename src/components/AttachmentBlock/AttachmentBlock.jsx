import React, { useState } from 'react';
import './AttachmentBlock.css';

// Close X icon — two crossing lines at 45°
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="3" y1="3" x2="11" y2="11" stroke="var(--border-subtle)" strokeWidth="1.2" strokeLinecap="round"/>
    <line x1="11" y1="3" x2="3" y2="11" stroke="var(--border-subtle)" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

export default function AttachmentBlock({ icon, name = "Figma", context = "figma.com", onRemove }) {
  const [isHovered, setIsHovered] = useState(false);

  const renderIcon = () => {
    if (icon) return icon;
    // Default: Figma mark
    return (
      <svg width="22" height="22" viewBox="0 0 38 57" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 28.5A9.5 9.5 0 1 1 38 28.5A9.5 9.5 0 0 1 19 28.5Z" fill="var(--cerulean-300)"/>
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="var(--emerald-400)"/>
        <path d="M19 0L9.5 0C4.25329 0 0 4.25329 0 9.5C0 14.7467 4.25329 19 9.5 19H19V0Z" fill="var(--red-400)"/>
        <path d="M19 19H9.5C4.25329 19 0 23.2533 0 28.5C0 33.7467 4.25329 38 9.5 38H19V19Z" fill="var(--purple-400)"/>
        <path d="M38 9.5C38 4.25329 33.7467 0 28.5 0C23.2533 0 19 4.25329 19 9.5C19 14.7467 23.2533 19 28.5 19C33.7467 19 38 14.7467 38 9.5Z" fill="var(--red-300)"/>
      </svg>
    );
  };

  return (
    <div
      className="attachment-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon well */}
      <div className="attached-item-visual">
        <div className="tool-icon">
          {renderIcon()}
        </div>
      </div>

      {/* Name + context */}
      <div className="attachment-content">
        <div className="attachment-title-wrapper">
          <span className="attachment-title">{name}</span>
        </div>
        <div className="attachment-url-wrapper">
          <span className="attachment-url">{context}</span>
        </div>
      </div>

      {/* Remove button — gradient overlay, visible only on hover */}
      <div
        className="remove-button"
        onClick={(e) => { e.stopPropagation(); onRemove && onRemove(); }}
      >
        <div className="close-icon" style={{ width: '16px', height: '16px' }}>
          <CloseIcon />
        </div>
      </div>
    </div>
  );
}
