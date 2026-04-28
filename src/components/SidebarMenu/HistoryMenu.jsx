import React from 'react';
import { Pencil, Trash2, ExternalLink } from 'lucide-react';

const HistoryMenu = ({ position, onClose }) => {
  if (!position) return null;

  return (
    <div className="history-dropdown-menu" style={{ 
      position: 'fixed', 
      top: position.y, 
      left: position.x,
      zIndex: 1000,
      width: '176px'
    }}>
      <div className="history-menu-item">
        <Pencil size={14} className="menu-item-icon" />
        <span>Rename</span>
      </div>
      <div className="history-menu-item">
        <Trash2 size={14} className="menu-item-icon" />
        <span>Delete</span>
      </div>
      <div className="history-menu-item" onClick={() => window.open('#', '_blank')}>
        <ExternalLink size={14} className="menu-item-icon" />
        <span>Open in new tab</span>
      </div>
      <div className="history-menu-divider" />
      <div className="history-menu-footer">
        Last updated just now
      </div>
    </div>
  );
};

export default HistoryMenu;
