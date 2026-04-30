import React from 'react';
import './IntegrationsPage.css';

const IntegrationsPage = ({ viewMode = 'grid' }) => {
  const tools = [
    { name: 'Figma', desc: 'Access designs, sync assets, and bring visual context into your workflows.', icon: 'figma' },
    { name: 'Facebook', desc: 'Access designs, sync assets, and bring visual context into your workflows.', icon: 'facebook' },
    { name: 'Github', desc: 'Access designs, sync assets, and bring visual context into your workflows.', icon: 'github' },
    { name: 'Slack', desc: 'Access designs, sync assets, and bring visual context into your workflows.', icon: 'slack' },
    { name: 'Gmail', desc: 'Access designs, sync assets, and bring visual context into your workflows.', icon: 'gmail' },
  ];

  return (
    <div className="integrations-page-body">
      <div className={viewMode === 'grid' ? "integrations-grid" : "integrations-list"}>
        {tools.map((tool, index) => (
          <div key={index} className={viewMode === 'grid' ? "tool-connect-card" : "tool-connect-card-list"}>
            {viewMode === 'grid' ? (
              <>
                <div className="tool-card-details">
                  <div className="tool-card-about">
                    <div className="tool-icon-box">
                      <div className={`tool-icon-img ${tool.icon}`}></div>
                    </div>
                    <h3 className="tool-card-title">{tool.name}</h3>
                  </div>
                  <p className="tool-card-desc">{tool.desc}</p>
                </div>
                <div className="tool-card-actions">
                  <button className="list-connect-btn">Connect</button>
                </div>
              </>
            ) : (
              <>
                {/* Details: About (icon + title) + Desc */}
                <div className="list-details">
                  <div className="list-about">
                    <div className="tool-icon-box">
                      <div className={`tool-icon-img ${tool.icon}`}></div>
                    </div>
                    <h3 className="tool-card-title">{tool.name}</h3>
                  </div>
                  <p className="tool-card-desc">{tool.desc}</p>
                </div>
                {/* Actions: info icon + connect button */}
                <div className="list-actions">
                  <button className="list-connect-btn">Connect</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntegrationsPage;
