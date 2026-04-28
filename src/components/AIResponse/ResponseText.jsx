import React from 'react';
import './AIResponse.css';

const ResponseText = ({ text = "Ask anything, type @ to mention you files or users" }) => {
  return (
    <div className="response-text-primitive">
      <p className="ai-text-para-p">{text}</p>
    </div>
  );
};

export default ResponseText;
