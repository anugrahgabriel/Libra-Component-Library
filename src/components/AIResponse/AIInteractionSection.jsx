import React from 'react';
import ConversationMessage from '../ConversationMessage/ConversationMessage';
import ResponseAttribution from './ResponseAttribution';
import ResponseContentBlock from './ResponseContentBlock';
import ResponseActions from './ResponseActions';
import Composer from '../Composer/Composer';
import './AIResponse.css';

const AIInteractionSection = () => {
  return (
    <div className="ai-interaction-section">
      <div className="response-container">
        {/* Using the real ConversationMessage from the library */}
        <ConversationMessage text="Please summarize my agent project" />
        
        <div className="ai-response-block" style={{ height: 'auto', flexGrow: 1 }}>
          <div className="ai-content-block-header">
             <ResponseAttribution />
             <ResponseContentBlock />
          </div>
          <ResponseActions />
        </div>
      </div>

      <div className="response-shimmer" />

      <div className="composer-footer-container">
        {/* Using the real Composer from the library in embedded mode */}
        <Composer isEmbedded={true} />
      </div>
    </div>
  );
};

export default AIInteractionSection;
