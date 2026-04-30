import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal } from 'lucide-react';
import ThreadOptionsMenu from '../SidebarMenu/ThreadOptionsMenu';
import './SidebarRow.css';

export default function SidebarRow({ 
  icon, 
  label = "Label", 
  isSelected = false, 
  isMinimised = false,
  isMuted = false,
  showMore = false,
  onMoreClick = () => {},
  isMenuOpen = false,
  onMenuToggle = () => {},
  onClick = () => {}
}) {
  const [anchorRect, setAnchorRect] = useState(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      const isInsideMenu = event.target.closest('.thread-options-menu-root');
      if (menuRef.current && !menuRef.current.contains(event.target) && !isInsideMenu) {
        if (isMenuOpen) onMenuToggle(false);
      }
    }
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen, onMenuToggle]);

  const handleMoreClick = (e) => {
    e.stopPropagation();
    if (!isMenuOpen && buttonRef.current) {
      setAnchorRect(buttonRef.current.getBoundingClientRect());
    }
    onMenuToggle(!isMenuOpen);
    onMoreClick(e);
  };
  return (
    <div 
      className={`sidebar-row-root${isSelected ? ' is-selected' : ''}${isMinimised ? ' is-minimised' : ''}${isMuted ? ' is-muted' : ''}${isMenuOpen ? ' has-menu-open' : ''}`}
      onClick={onClick}
    >

      {/* menu icon — 28×28 box, flush left (0 row padding for primary, 6px for history) */}
      {icon && (
        <div className="sidebar-row-icon-box">
          {icon}
        </div>
      )}

      {/* label — flex-grow: 1, fills remaining space */}
      {!isMinimised && (
        <span className="sidebar-row-label">{label}</span>
      )}

      {/* options-horizontal — 20×20, hidden by default, reveals on row hover */}
      {showMore && !isMinimised && (
        <div className="sidebar-row-more-wrapper" ref={menuRef}>
          <div
            ref={buttonRef}
            className={`sidebar-row-more-btn${isMenuOpen ? ' is-active' : ''}`}
            onClick={handleMoreClick}
          >
            <MoreHorizontal size={12} strokeWidth={1.5} />
          </div>
          {isMenuOpen && <ThreadOptionsMenu onClose={() => onMenuToggle(false)} anchorRect={anchorRect} />}
        </div>
      )}
    </div>
  );
}
