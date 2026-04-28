import React from 'react';
import Composer from '../Composer/Composer';
import HomeSuggestionPrompt from '../HomeSuggestionPrompt/HomeSuggestionPrompt';
import HomeSuggestionCard from '../HomeSuggestionCard/HomeSuggestionCard';
import SidebarMenu from '../SidebarMenu/SidebarMenu';
import FlickeringGrid from '../FlickeringGrid/FlickeringGrid';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page-root">
      <div className="home-sidebar-section">
        <SidebarMenu />
      </div>
      <div className="home-page-container">
        {/* Flickering grid ambient — behind composer */}
        <div className="home-flicker-bg">
          <FlickeringGrid
            squareSize={4}
            gridGap={6}
            color="var(--orange-300)"
            maxOpacity={0.25}
            flickerChance={0.08}
            width={676}
            height={320}
          />
        </div>
        <div className="home-page-content">
          <h1 className="home-greeting">Hi Anugrah, how can i help ?</h1>
          
          <div className="home-composer-wrapper">
            <Composer />
          </div>

          <div className="home-suggestions-wrapper">
            <div className="home-prompt-suggestions">
              <HomeSuggestionPrompt />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
