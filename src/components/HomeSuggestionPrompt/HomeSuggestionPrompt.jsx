import React, { useState, useEffect } from 'react';
import './HomeSuggestionPrompt.css';

const IconAutomate = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const IconWrite = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconAnalyze = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconSummarize = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6h16M4 12h16M4 18h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="prompt-arrow-icon">
    <line x1="7" y1="17" x2="17" y2="7"/>
    <polyline points="7 7 17 7 17 17"/>
  </svg>
);

const SUGGESTIONS_DATA = {
  automate: [
    "Remind me every morning Monday to send a status update",
    "When I get a Slack message from a client, log it in Notion",
    "Auto-tag emails with ‘urgent’ if they mention deadline",
    "Create a new Jira ticket when a Bug is found in Sentry",
    "Sync my GitHub issues with my Todoist project every hour"
  ],
  write: [
    "Draft a reply to Sarah about the design review",
    "Rewrite this paragraph to be more professional",
    "Help me write an invitation for the team lunch",
    "Outline a blog post about the benefits of AI in design"
  ],
  analyze: [
    "Explain the drop in user engagement last month",
    "Summarize the key trends from this spreadsheet",
    "Compare our performance against the Q1 targets",
    "Find the correlation between site speed and conversion",
    "Identify the top 3 customer pain points from support logs"
  ],
  summarize: [
    "Summarize this long email thread into 3 bullets",
    "Give me the highlights from this meeting transcript",
    "Distill the main arguments from this PDF document"
  ]
};

const tabs = [
  { id: 'automate', label: 'Automate', icon: <IconAutomate /> },
  { id: 'write', label: 'Write & Reply', icon: <IconWrite /> },
  { id: 'analyze', label: 'Analyze', icon: <IconAnalyze /> },
  { id: 'summarize', label: 'Summarize', icon: <IconSummarize /> }
];

const AppIcon = ({ name }) => {
  const logos = {
    slack: 'https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg',
    notion: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
    gmail: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg'
  };
  
  return (
    <img 
      src={logos[name]} 
      alt={name}
      style={{ 
        width: '14px',
        height: '14px',
        marginRight: '6px',
        marginLeft: '2px',
        verticalAlign: 'middle',
        objectFit: 'contain'
      }} 
    />
  );
};

const SUGGESTIONS = [
  <>Remind me every morning Monday to send a status update</>,
  <>When I get a <AppIcon name="slack" /><span style={{ fontWeight: 500, letterSpacing: 'inherit' }}>Slack</span> message from a client, log it in <AppIcon name="notion" /><span style={{ fontWeight: 500, letterSpacing: 'inherit' }}>Notion</span></>,
  <>Auto-tag <AppIcon name="gmail" />emails with 'urgent' if they mention deadline</>
];

export default function HomeSuggestionPrompt() {
  return (
    <div className="suggestions-root">
      <div className="suggestions-header-v2">
        <div className="header-composer-state">
          <div className="header-content">
            {/* Try Libra label removed per request */}
          </div>
        </div>
      </div>

      <div className="suggestions-container">
        <div className="suggestion-integration-banner">
          <div className="banner-main-content">
            <span className="banner-promo-text">Connect your apps to power your agent’s pipeline</span>
          </div>
          <div className="banner-close-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#57514D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </div>
        </div>

        <div className="suggestions-inner-list">
          {SUGGESTIONS.map((prompt, index) => (
            <React.Fragment key={index}>
              <div 
                className="suggestion-row"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="suggestion-content">
                  <span className="suggestion-text">{prompt}</span>
                </div>
              </div>
              {index < SUGGESTIONS.length - 1 && (
                <div className="suggestion-divider">
                  <div className="vector-line" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
