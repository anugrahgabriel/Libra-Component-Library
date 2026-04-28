import React from 'react';
import './AIResponse.css';

const ResponseOrderedList = ({ number = "1", text = "Ask anything, type @ to mention you files or users" }) => {
  return (
    <div className="response-ordered-list">
      <div className="ordered-number-container">
        <span className="ordered-number">{number}</span>
      </div>
      <div className="ordered-content-text-wrapper">
        <span className="list-item-text">{text}</span>
      </div>
    </div>
  );
};

export default ResponseOrderedList;
