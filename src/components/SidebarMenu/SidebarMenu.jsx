import React, { useState, useRef, useEffect } from 'react';
import { 
  Home, BarChart2, Zap, Mail, Video, LayoutGrid, Settings, 
  MoreHorizontal, Pencil, Trash2, ExternalLink, MessageSquare 
} from 'lucide-react';
import SidebarRow from '../SidebarRow/SidebarRow';
import HistoryMenu from './HistoryMenu';
import './SidebarMenu.css';

const SidebarMenu = ({ items }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [menuPosition, setMenuPosition] = useState(null);

  const defaultItems = [
    "hi, what's up",
    "improve home page",
    "document summary",
    "google meet link",
    "libra AI roadmap structu...",
    "improve home page feat...",
  ];

  const historyItems = items || defaultItems;

  const handleToggle = () => setIsMinimized(!isMinimized);

  const handleMoreClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Reverted to 'right-top' position for optimal ergonomic travel
    setMenuPosition({
      x: rect.left - 168, // Shifted right
      y: rect.top - 4      // Aligned to trigger top
    });
  };

  useEffect(() => {
    const handleClose = () => setMenuPosition(null);
    if (menuPosition) {
      window.addEventListener('click', handleClose);
      window.addEventListener('scroll', handleClose, true); // Close on any scroll event
    }
    return () => {
      window.removeEventListener('click', handleClose);
      window.removeEventListener('scroll', handleClose, true);
    };
  }, [menuPosition]);

  return (
    <div className={`sidebar-menu-root ${isMinimized ? 'is-sidebar-minimized' : ''}`}>
      {/* Header */}
      <div 
        className="sidebar-header" 
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => setIsHeaderHovered(false)}
      >
        <div className="sidebar-header-left-aligned" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          opacity: isMinimized ? 0 : 1,
          width: isMinimized ? 0 : 'auto',
          overflow: 'hidden',
          transition: 'opacity 0.2s, width 0.4s'
        }}>
          <div className="sidebar-branding">
            <div className="sidebar-logo"></div>
            <span className="sidebar-brand-name">Libra</span>
          </div>
        </div>

        <div className="sidebar-minimise-btn" onClick={handleToggle} style={{ 
          width: isMinimized ? '30px' : '20px', 
          height: '20px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexShrink: 0
        }}>
          {isMinimized ? (
            isHeaderHovered ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--border-subtle)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(180deg)' }}>
                <line x1="21" y1="3" x2="21" y2="21" />
                <path d="M3 12h14" />
                <polyline points="10 5 17 12 10 19" />
              </svg>
            ) : (
              <div className="sidebar-logo"></div>
            )
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--border-subtle)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="21" y1="3" x2="21" y2="21" />
              <path d="M3 12h14" />
              <polyline points="10 5 17 12 10 19" />
            </svg>
          )}
        </div>
      </div>

      {/* Main Container */}
      <div className="sidebar-main-wrapper" style={{ width: '100%', overflow: 'hidden' }}>
        
        {/* Top Navigation */}
        <div className="sidebar-top-nav">
          <SidebarRow icon={<Home size={15} />} label="Home" isSelected={true} isMinimised={isMinimized} />
          <SidebarRow icon={<BarChart2 size={15} />} label="Arc" isMinimised={isMinimized} />
          <SidebarRow icon={<Zap size={15} />} label="Workflow" isMinimised={isMinimized} />
          <SidebarRow icon={<Mail size={15} />} label="Email Assistant" isMinimised={isMinimized} />
          <SidebarRow icon={<Video size={15} />} label="Meeting" isMinimised={isMinimized} />
          <SidebarRow icon={<LayoutGrid size={15} />} label="Integration" isMinimised={isMinimized} />
        </div>

        {/* History Section */}
        <div 
          className="sidebar-history-section" 
          style={{ 
            opacity: isMinimized ? 0 : 1, 
            maxHeight: isMinimized ? '0' : '1000px',
            transition: 'opacity 0.2s, maxHeight 0.4s ease',
            pointerEvents: isMinimized ? 'none' : 'auto',
            overflow: 'hidden'
          }}
        >
          <div className="sidebar-section-label">History</div>
          <div className="sidebar-scroll-container">
            <div className="sidebar-history-list" style={{ minHeight: '100px', display: 'flex', flexDirection: 'column', justifyContent: historyItems.length === 0 ? 'center' : 'flex-start' }}>
              {historyItems.length > 0 ? (
                historyItems.map((item, idx) => (
                  <SidebarRow 
                    key={idx} 
                    label={item}
                    showMore={true}
                    onMoreClick={handleMoreClick}
                  />
                ))
              ) : (
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  height: '100px',
                  gap: '8px',
                  marginTop: '20px'
                }}>
                  <MessageSquare size={16} color="var(--text-faint)" strokeWidth={1.5} />
                  <div style={{ 
                    fontSize: '14px',
                    color: 'var(--text-tertiary)',
                    fontFamily: 'Inter',
                    fontWeight: '500'
                  }}>
                    No chats yet
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`sidebar-footer ${isMinimized ? 'is-minimized' : ''}`} style={{ position: 'relative' }}>
          <SidebarRow 
            icon={<Settings size={15} color="var(--text-tertiary)" />} 
            label="Settings" 
            isMinimised={isMinimized}
          />
          
          <div className="sidebar-user-block" style={{ height: '34px', position: 'relative' }}>
            <div className="sidebar-user-info-wrapper" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              opacity: isMinimized ? 0 : 1,
              width: isMinimized ? 0 : 'auto',
              overflow: 'hidden',
              transition: 'opacity 0.2s, width 0.4s'
            }}>
              <div className="sidebar-user-avatar"></div>
              <span className="sidebar-user-name">Anugrah Gabriel</span>
            </div>
            
            <div className="sidebar-footer-dots-wrapper" style={{ 
              position: 'absolute', 
              right: 6, 
              display: 'flex', 
              alignItems: 'center',
              opacity: isMinimized ? 0 : 1,
              transition: 'opacity 0.2s'
            }}>
              <MoreHorizontal size={15} color="var(--text-tertiary)" />
            </div>

            {isMinimized && (
              <div style={{ 
                position: 'absolute', 
                left: '5px', 
                top: '50%',
                transform: 'translateY(-50%)',
                width: '20px', 
                height: '20px',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <div className="sidebar-user-avatar"></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <HistoryMenu position={menuPosition} onClose={() => setMenuPosition(null)} />
    </div>
  );
};

export default SidebarMenu;
