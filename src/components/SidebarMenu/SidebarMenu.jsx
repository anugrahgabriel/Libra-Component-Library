import React, { useState, useEffect } from 'react';
import { 
  Home, Command, Activity, Sparkle, User, Puzzle, MoreHorizontal, Plus, Layout, Gift, Settings
} from 'lucide-react';
import SidebarRow from '../SidebarRow/SidebarRow';
import HistoryMenu from './HistoryMenu';
import './SidebarMenu.css';

/* Chronicle Icon — matches snippet */
const ChronicleIcon = () => (
  <svg fill="none" viewBox="0 0 16 16" width="18" height="18">
    <path d="M8.65018 5.4879C9.16626 4.67519 9.56266 3.79672 9.83006 2.875C10.9145 5.20115 13.2729 6.81704 16.0009 6.81704V9.1861C15.9933 9.1861 15.9857 9.18609 15.978 9.18607C12.2255 9.18607 9.17231 12.2437 9.17231 16.0016H6.80664L6.80664 16.0001C6.80664 12.5685 8.69556 9.57077 11.4874 7.99472C10.3772 7.3635 9.41067 6.50705 8.65018 5.4879Z" fill="currentColor" />
    <path d="M6.15982 13.0907C5.11231 10.8661 2.89764 9.29664 0.311717 9.17931C0.2081 9.18277 0.104184 9.18451 0 9.18453L4.02769e-06 6.8032C0.104583 6.8032 0.20876 6.80496 0.312505 6.80846C2.0124 6.73195 3.60033 6.03221 4.81265 4.81955C6.09899 3.53285 6.80425 1.81973 6.80425 0L9.16992 1.03545e-07C9.16992 2.45345 8.21626 4.75884 6.48341 6.49417C5.88941 7.08902 5.22852 7.59219 4.51771 7.99662C5.6234 8.62593 6.58646 9.47873 7.34514 10.4933C6.83611 11.2908 6.43412 12.1635 6.15982 13.0907Z" fill="currentColor" />
  </svg>
);

/* Close/Minimise icon — matches snippet */
const CloseIcon = () => (
  <svg fill="none" viewBox="0 0 256 256" width="18" height="18">
    <path fill="currentColor" d="M236,128a12,12,0,0,1-12,12H109l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L109,116H224A12,12,0,0,1,236,128ZM40,28A12,12,0,0,0,28,40V216a12,12,0,0,0,24,0V40A12,12,0,0,0,40,28Z" />
  </svg>
);

/* Selector icon (Up/Down) */
const SelectorIcon = () => (
  <svg fill="none" viewBox="0 0 256 256" width="16" height="16">
    <path fill="currentColor" d="M184.49,167.51a12,12,0,0,1,0,17l-48,48a12,12,0,0,1-17,0l-48-48a12,12,0,0,1,17-17L128,207l39.51-39.52A12,12,0,0,1,184.49,167.51Zm-96-79L128,49l39.51,39.52a12,12,0,0,0,17-17l-48-48a12,12,0,0,0-17,0l-48,48a12,12,0,0,0,17,17Z" />
  </svg>
);

/* Trash icon */
const TrashIcon = () => (
  <svg fill="none" viewBox="0 0 256 256" width="14" height="14">
    <path fill="currentColor" d="M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z" />
  </svg>
);

/* Help icon */
const HelpIcon = () => (
  <svg fill="none" viewBox="0 0 256 256" width="14" height="14">
    <path fill="currentColor" d="M144,180a16,16,0,1,1-16-16A16,16,0,0,1,144,180Zm92-52A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128ZM128,64c-24.26,0-44,17.94-44,40v4a12,12,0,0,0,24,0v-4c0-8.82,9-16,20-16s20,7.18,20,16-9,16-20,16a12,12,0,0,0-12,12v8a12,12,0,0,0,23.73,2.56C158.31,137.88,172,122.37,172,104,172,81.94,152.26,64,128,64Z" />
  </svg>
);

const SidebarMenu = ({ items, isDark: isDarkProp, activeView = 'home', onViewChange }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeRow, setActiveRow] = useState(activeView);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [menuPosition, setMenuPosition] = useState(null);
  const [isDarkState, setIsDarkState] = useState(
    () => typeof document !== 'undefined' && document.body.classList.contains('is-dark')
  );

  useEffect(() => {
    if (isDarkProp !== undefined) return;
    const observer = new MutationObserver(() => {
      setIsDarkState(document.body.classList.contains('is-dark'));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [isDarkProp]);

  const isDark = isDarkProp !== undefined ? isDarkProp : isDarkState;

  const defaultItems = [
    "hi, what's up",
    "improve home page",
    "document summary",
    "google meet link",
    "libra AI roadmap structu...",
  ];

  const historyItems = items !== undefined ? items : defaultItems;
  const isEmpty = historyItems.length === 0;

  const handleToggle = () => setIsMinimized(prev => !prev);

  const handleMoreClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({
      x: rect.left - 168,
      y: rect.top - 4,
    });
  };

  useEffect(() => {
    const handleClose = () => setMenuPosition(null);
    if (menuPosition) {
      window.addEventListener('click', handleClose);
      window.addEventListener('scroll', handleClose, true);
    }
    return () => {
      window.removeEventListener('click', handleClose);
      window.removeEventListener('scroll', handleClose, true);
    };
  }, [menuPosition]);

  return (
    <div className={`sidebar-menu-root ${isMinimized ? 'is-sidebar-minimized' : ''} ${isDark ? 'is-dark' : ''}`}>
      <aside className="sidebar-container">
        
        {/* ── Header ───────────────────────────────────────── */}
        <div className="sidebar-header">
          <div className="sidebar-account-row" onClick={isMinimized ? handleToggle : undefined}>
            <div className="sidebar-admin-avatar-box">
              <div className="sidebar-admin-avatar">A</div>
            </div>
            {!isMinimized && (
              <>
                <div className="sidebar-account-info">
                  <div className="sidebar-user-name">Anugrah's Workspace</div>
                  <div className="sidebar-plan-label">Free plan</div>
                </div>
                <div className="sidebar-account-chevron" onClick={handleToggle} title="Collapse sidebar">
                  <CloseIcon />
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── Main Menu ────────────────────────────────────── */}
        <div className="sidebar-main-wrapper">

          {/* Primary Nav */}
          <div className="sidebar-primary-menu">
            <SidebarRow 
              icon={<Home size={14} />} 
              label="Home" 
              isSelected={activeRow === 'home'} 
              isMinimised={isMinimized} 
              onClick={() => { setActiveRow('home'); onViewChange?.('home'); }}
            />
            <SidebarRow 
              icon={<Command size={14} />} 
              label="Arc" 
              isSelected={activeRow === 'arc'} 
              isMinimised={isMinimized} 
              onClick={() => { setActiveRow('arc'); onViewChange?.('arc'); }}
            />
            <SidebarRow 
              icon={<Activity size={14} />} 
              label="Workflow" 
              isSelected={activeRow === 'workflow'}
              isMinimised={isMinimized} 
              onClick={() => { setActiveRow('workflow'); onViewChange?.('workflow'); }}
            />
            <SidebarRow 
              icon={<Sparkle size={14} />} 
              label="Email Assistant" 
              isSelected={activeRow === 'email-assistant'}
              isMinimised={isMinimized} 
              onClick={() => { setActiveRow('email-assistant'); onViewChange?.('email-assistant'); }}
            />
            <SidebarRow 
              icon={<User size={14} />} 
              label="Meeting" 
              isSelected={activeRow === 'meeting'}
              isMinimised={isMinimized} 
              onClick={() => { setActiveRow('meeting'); onViewChange?.('meeting'); }}
            />
            <SidebarRow 
              icon={<Puzzle size={14} />} 
              label="Integrations" 
              isSelected={activeRow === 'integrations'}
              isMinimised={isMinimized} 
              onClick={() => { setActiveRow('integrations'); onViewChange?.('integrations'); }}
            />
            <SidebarRow icon={<MoreHorizontal size={14} />} label="More" isMinimised={isMinimized} />
          </div>

          {/* Thread / History Section */}
          <div className="sidebar-history-section">
            <div className="sidebar-history-header">
              <div className="sidebar-section-label">Recents</div>
            </div>

            {!isMinimized && (
              <div className="sidebar-scroll-container">
                <div className="sidebar-history-list">
                  {historyItems.map((item, idx) => (
                    <SidebarRow
                      key={idx}
                      label={item}
                      showMore={true}
                      isMinimised={isMinimized}
                      isMenuOpen={activeMenuId === `history-${idx}`}
                      onMenuToggle={(isOpen) => setActiveMenuId(isOpen ? `history-${idx}` : null)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Footer ───────────────────────────────────────── */}
        <div className="sidebar-footer">
          <div className="sidebar-footer-left">
            <div className="sidebar-footer-settings" title="Deleted">
              <TrashIcon />
            </div>
            <div className="sidebar-footer-settings" title="Settings">
              <Settings size={14} />
            </div>
            <div className="sidebar-footer-settings" title="Help">
              <HelpIcon />
            </div>
          </div>
        </div>
      </aside>

      <HistoryMenu position={menuPosition} onClose={() => setMenuPosition(null)} />
    </div>
  );
};

export default SidebarMenu;
