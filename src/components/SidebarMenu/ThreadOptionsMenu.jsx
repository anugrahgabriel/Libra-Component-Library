import React from 'react';
import { createPortal } from 'react-dom';
import { Edit2, ExternalLink, Trash2 } from 'lucide-react';
import './ThreadOptionsMenu.css';

export default function ThreadOptionsMenu({ onClose, anchorRect }) {
  if (!anchorRect) return null;

  const style = {
    position: 'fixed',
    top: anchorRect.bottom - 2, // Overlapping last 2px of trigger bottom
    left: anchorRect.left, // Left edge aligned to menu left edge
    zIndex: 9999
  };

  return createPortal(
    <div className="thread-options-menu-root" style={style} onClick={(e) => e.stopPropagation()}>
      <div className="thread-options-container">
        {/* Actions List */}
        <div className="options-items-list">
          <div className="option-nav-item">
            <div className="option-item-icon-box">
              <Edit2 size={16} />
            </div>
            <div className="option-item-content">
              <span className="option-item-label">Rename</span>
            </div>
          </div>
          
          <div className="option-nav-item">
            <div className="option-item-icon-box">
              <ExternalLink size={16} />
            </div>
            <div className="option-item-content">
              <span className="option-item-label">Open in New Tab</span>
            </div>
          </div>
          
          <div className="option-nav-item is-danger">
            <div className="option-item-icon-box">
              <Trash2 size={16} />
            </div>
            <div className="option-item-content">
              <span className="option-item-label">Move to Trash</span>
            </div>
          </div>

          {/* Divider */}
          <div className="option-divider-item" />

          {/* Metadata Section */}
          <div className="option-metadata-section">
            <div className="metadata-line is-caption">Last edited by Anugrah Gabriel</div>
            <div className="metadata-line is-caption">Apr 17, 2026, 3:22 AM</div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
