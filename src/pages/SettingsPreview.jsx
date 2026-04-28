import React, { useState } from 'react';
import SettingsMenu, { ConnectorsMenu } from '../components/SettingsMenu/SettingsMenu';
import { Settings2, ArrowLeft } from 'lucide-react';
import './SettingsPreview.css';

const SettingsPreview = () => {
  const [showSettings, setShowSettings] = useState(true);
  const [showConnectors, setShowConnectors] = useState(false);

  return (
    <div className="preview-page-root">
      <div className="preview-header">
        <button className="back-btn">
          <ArrowLeft size={16} />
          <span>Back to Alpha</span>
        </button>
        <div className="preview-title-group">
          <h1>Settings Module</h1>
          <p>Industrial Popover Design System v2</p>
        </div>
      </div>

      <div className="preview-content">
        <div className="preview-demo-container">
          <div className="preview-label">Live Interactive Preview</div>
          
          <div className="demo-stage">
            <button 
              className={`demo-trigger-btn ${showSettings ? 'active' : ''}`}
              onClick={() => setShowSettings(!showSettings)}
            >
              <Settings2 size={18} />
              <span>Configure Workspace</span>
            </button>

            {showSettings && (
              <div className="demo-popover-anchor">
                <SettingsMenu 
                  onClose={() => setShowSettings(false)}
                  onAddSourcesHover={setShowConnectors}
                />
                
                {showConnectors && (
                  <div className="demo-nested-anchor">
                    <ConnectorsMenu />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="preview-specs">
          <div className="spec-card">
            <h3>Materiality</h3>
            <div className="token-list">
              <div className="token-item">
                <div className="color-swatch grey-800" />
                <span>Surface: Grey 800</span>
              </div>
              <div className="token-item">
                <div className="color-swatch grey-700" />
                <span>Stroke: Grey 700</span>
              </div>
            </div>
          </div>

          <div className="spec-card">
            <h3>Dynamics</h3>
            <p>27px industrial row height. 4px item radius. Sequential popover reveal with nested connector logic.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPreview;
