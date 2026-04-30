import React, { useState } from 'react';
import Composer from '../Composer/Composer';
import HomeSuggestionPrompt from '../HomeSuggestionPrompt/HomeSuggestionPrompt';
import SidebarMenu from '../SidebarMenu/SidebarMenu';
import ArcPage from '../ArcPage/ArcPage';
import IntegrationsPage from '../IntegrationsPage/IntegrationsPage';
import EmailAssistantPage from '../EmailAssistantPage/EmailAssistantPage';
import PageNavbar from '../PageNavbar/PageNavbar';
import PageHeader from '../PageHeader/PageHeader';
import PageFilters from '../PageFilters/PageFilters';
import { ConstellationIcon } from '../AppAttribution/AppAttribution';
import './HomePage.css';

const HomePage = () => {
  const [activeView, setActiveView] = useState('home');
  const [viewFilters, setViewFilters] = useState({
    arc: 'All',
    workflow: 'All',
    integrations: 'All',
    'email-assistant': 'All',
    meeting: 'All'
  });
  const [viewMode, setViewMode] = useState('grid');

  const setActiveFilter = (newVal) => {
    setViewFilters(prev => ({ ...prev, [activeView]: newVal }));
  };

  const activeFilter = viewFilters[activeView] || 'All';

  const getViewTitle = (view) => {
    switch(view) {
      case 'arc': return 'Arc';
      case 'workflow': return 'Workflow';
      case 'email-assistant': return 'Email Assistant';
      case 'meeting': return 'Meeting';
      case 'integrations': return 'Integrations';
      default: return 'Home';
    }
  };

  const getBreadcrumbs = (view) => {
    if (view === 'home') return ['Home'];
    return [getViewTitle(view)];
  };

  return (
    <div className="home-page-root">
      <div className="home-sidebar-section">
        <SidebarMenu activeView={activeView} onViewChange={setActiveView} />
      </div>
      <div className="home-page-container">
        <div className={`home-page-content no-padding`}>
          <PageNavbar breadcrumbs={getBreadcrumbs(activeView)} />
          
          <div className="page-view-wrapper">
            {activeView === 'home' ? (
              <div className="home-main-workflow">
                <div className="home-composer-wrapper">
                  <div className="home-greeting-container">
                    <div className="home-thinking-icon-wrapper">
                      <div className="thinking-icon-themed-container" style={{ width: '32px', height: '32px' }}>
                        <ConstellationIcon isStart={true} size={24} />
                      </div>
                    </div>
                    <h1 className="home-greeting">Hi Anugrah, how can i help ?</h1>
                  </div>
                  <Composer />
                </div>

                <div className="home-suggestions-wrapper">
                  <div className="home-prompt-suggestions">
                    <HomeSuggestionPrompt />
                  </div>
                </div>
              </div>
            ) : (
              <div className={`internal-page-container ${activeView === 'integrations' ? 'is-integrations' : ''}`}>
                <PageHeader title={getViewTitle(activeView)} />
                <PageFilters 
                  tabs={activeView === 'integrations' ? ['All', 'Connected'] : activeView === 'email-assistant' ? ['All', 'Unread', 'Action Required', 'Time Sensitive'] : ['All', 'Recent', 'Drafts', 'Shared']} 
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                  isIntegrations={activeView === 'integrations'}
                  isEmailAssistant={activeView === 'email-assistant'}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
                
                <div className="internal-page-body">
                  {activeView === 'arc' ? (
                    <ArcPage />
                  ) : activeView === 'integrations' ? (
                    <IntegrationsPage viewMode={viewMode} />
                  ) : activeView === 'email-assistant' ? (
                    <EmailAssistantPage activeFilter={activeFilter} />
                  ) : (
                    <div className="generic-page-content">
                      <div className="placeholder-content">
                        <p>Content for {getViewTitle(activeView)} view</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
