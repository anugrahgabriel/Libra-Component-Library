import React, { useState, useRef, useEffect } from 'react';
import { 
  Globe, 
  Plus, 
  ChevronRight, 
  Zap,
  Mail,
  Globe2,
  Calendar,
  Layers,
  GitBranch,
  Share2,
  Link,
  BarChart2
} from 'lucide-react';
import './SettingsMenu.css';

const SettingsMenu = ({ onClose, direction = 'down' }) => {
  const [webAccess, setWebAccess] = useState(true);
  const [showConnectors, setShowConnectors] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setShowConnectors(true);
  };

  const handleMouseLeave = () => {
    // Industrial debounce to prevent flickering during slant motion
    timeoutRef.current = setTimeout(() => {
      setShowConnectors(false);
    }, 150);
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className={`settings-menu-root direction-${direction}`}>
      <div className="settings-menu-section">
        {/* Web Access Row */}
        <div className="settings-row" onClick={() => setWebAccess(!webAccess)}>
          <div className="settings-row-left">
            <div className="settings-icon"><Globe size={16} /></div>
            <span className="settings-text">Web access</span>
          </div>
          <div className={`settings-toggle ${webAccess ? 'active' : ''}`}>
            <div className="toggle-handle" />
          </div>
        </div>

        {/* Add Tools Row (Parent for Connectors) */}
        <div 
          className="settings-row has-submenu" 
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="settings-row-left">
            <div className="settings-icon"><Plus size={16} /></div>
            <span className="settings-text">Add tools</span>
          </div>
          <div className="settings-row-right">
            <div className="settings-favicon-stack">
              <div className="stack-icon">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg" alt="Outlook" className="stack-brand-img" />
              </div>
              <div className="stack-icon">
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png" alt="Notion" className="stack-brand-img" />
              </div>
              <div className="stack-icon">
                <img src="https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg" alt="Slack" className="stack-brand-img" />
              </div>
            </div>
          </div>

          {/* Nested Connectors Menu - Relative to Row */}
          {showConnectors && (
            <div className="connectors-submenu-wrapper" onMouseEnter={handleMouseEnter}>
              <ConnectorsMenu />
            </div>
          )}
        </div>

        <div className="settings-divider" />

        {/* Personalize Row */}
        <div className="settings-row">
          <div className="settings-row-left">
            <div className="settings-emoji">⭐️</div>
            <span className="settings-text">Personalize</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ConnectorsMenu = () => {
  return (
    <div className="connectors-menu-root">
      <div className="connectors-list">
        <ConnectorRow name="GitHub" icon={<GitBranch size={15} />} />
        <ConnectorRow name="Gmail" icon={<Mail size={15} color="var(--red-400)" />} />
        <ConnectorRow name="Instagram" icon={<Share2 size={15} color="var(--red-400)" />} beta={true} />
        <ConnectorRow name="Outlook Mail" icon={<Mail size={15} color="var(--blue-500)" />} />
        <ConnectorRow name="Google Calendar" icon={<Calendar size={15} color="var(--green-500)" />} />
        <ConnectorRow name="Outlook Calendar" icon={<Calendar size={15} color="var(--blue-500)" />} />
      </div>
      
      <div className="connectors-footer-divider" />
      
      <div className="connectors-footer">
        <div className="connector-left">
          <div className="connector-icon-box"><Plus size={16} /></div>
          <span className="connector-name">Add connectors</span>
        </div>
        <div className="settings-favicon-stack">
          <div className="stack-icon">
            <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg" alt="Outlook" className="stack-brand-img" />
          </div>
          <div className="stack-icon">
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png" alt="Notion" className="stack-brand-img" />
          </div>
          <div className="stack-count">+71</div>
        </div>
      </div>
    </div>
  );
};

const ConnectorRow = ({ name, icon, beta }) => (
  <div className="connector-row">
    <div className="connector-left">
      <div className="connector-icon-box">{icon}</div>
      <span className="connector-name">{name}</span>
      {beta && <div className="beta-badge">Beta</div>}
    </div>
    <button className="connector-action-btn">Connect</button>
  </div>
);

export default SettingsMenu;
