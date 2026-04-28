import React, { useState } from 'react';
import './ModelSelector.css';

const menuItems = [
  { id: 'auto', label: 'Auto' },
  { id: 'standard', label: 'Libra Standard 0.9', description: 'Everyday tasks and knowledge work' },
  { id: 'pro', label: 'Libra Pro 1.0', description: 'Coding, writing and analysis' },
  { id: 'ultra', label: 'Libra Ultra 1.0', description: 'Advanced coding, reasoning and research' },
  { id: 'max', label: 'Libra Max 1.0', description: 'Complex tasks requiring highest accuracy' },
  { id: 'titan', label: 'Libra Titan', description: 'Unmatched performance for frontier use cases' }
];

export default function ModelSelector() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeId, setActiveId] = useState('ultra');

  return (
    <div className="model-menu">
        {menuItems.map((item) => {
          if (item.divider) {
            return <div key={item.id} className="menu-divider" />;
          }
          return (
            <div 
              key={item.id} 
              className={`menu-item ${activeId === item.id ? 'active' : ''}`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setActiveId(item.id)}
            >
              <div className="menu-item-text">{item.label}</div>
              
              {hoveredId === item.id && item.description && (
                <div className="menu-tooltip">
                  {item.description}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
}
