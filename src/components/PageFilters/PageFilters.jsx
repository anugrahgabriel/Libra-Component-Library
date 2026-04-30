import React from 'react';
import { Search, Filter, ArrowUpDown, Settings2, LayoutGrid, List, Plus, Upload } from 'lucide-react';
import './PageFilters.css';

const PageFilters = ({ tabs = [], activeFilter, onFilterChange, isIntegrations = false, isEmailAssistant = false, viewMode = 'grid', onViewModeChange }) => {
  const [indicatorStyle, setIndicatorStyle] = React.useState({ left: 0, width: 0 });
  const tabsRef = React.useRef({});

  React.useEffect(() => {
    const activeTab = tabsRef.current[activeFilter];
    if (activeTab) {
      setIndicatorStyle({
        left: activeTab.offsetLeft,
        width: activeTab.offsetWidth
      });
    }
  }, [activeFilter, tabs]);

  return (
    <section className="page-filters-section">
      <div className="filters-tabs">
        {tabs.map((tab) => (
          <button 
            key={tab}
            ref={el => tabsRef.current[tab] = el}
            className={`filter-tab ${activeFilter === tab ? 'active' : ''}`}
            onClick={() => onFilterChange(tab)}
          >
            <span className="filter-tab-text">{tab}</span>
          </button>
        ))}
        <div 
          className="sliding-tab-indicator" 
          style={{ 
            left: `${indicatorStyle.left}px`, 
            width: `${indicatorStyle.width}px` 
          }}
        ></div>
      </div>

      <div className={`page-function-bar ${isIntegrations ? 'is-integrations' : ''} ${isEmailAssistant ? 'is-email-assistant' : ''}`}>
        <div className="page-tools-group">
          {isIntegrations ? (
            <>
              <button 
                className={`tool-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => onViewModeChange && onViewModeChange('grid')}
              >
                <LayoutGrid size={14} color={viewMode === 'grid' ? "var(--text-primary)" : "var(--text-faint)"} />
              </button>
              <button 
                className={`tool-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => onViewModeChange && onViewModeChange('list')}
              >
                <List size={14} color={viewMode === 'list' ? "var(--text-primary)" : "var(--text-faint)"} />
              </button>
              <button className="tool-btn">
                <Filter size={14} color="var(--text-faint)" />
              </button>
            </>
          ) : isEmailAssistant ? (
            <>
              <button className="tool-btn">
                <Settings2 size={14} color="var(--text-faint)" />
              </button>
            </>
          ) : (
            <>
              <button className="tool-btn">
                <Filter size={14} color="var(--text-faint)" />
              </button>
              <button className="tool-btn">
                <ArrowUpDown size={14} color="var(--text-faint)" />
              </button>
              <button className="tool-btn">
                <Settings2 size={14} color="var(--text-faint)" />
              </button>
            </>
          )}
        </div>
        
        <div className="page-search-wrapper">
          <Search size={16} color="var(--text-faint)" />
          <input type="text" placeholder="Search" className="page-search-input" />
        </div>

        {isIntegrations && (
          <button className="mcp-cta-btn">
            <div className="plus-circle"><Plus size={10} strokeWidth={3} /></div>
            <span>MCP</span>
          </button>
        )}

        {isEmailAssistant && (
          <button className="ea-autolabel-btn">
            <Upload size={13} strokeWidth={2} />
            <span>Auto Label</span>
          </button>
        )}
      </div>
    </section>
  );
};

export default PageFilters;
