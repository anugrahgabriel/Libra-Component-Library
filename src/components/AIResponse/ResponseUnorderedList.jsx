import React from 'react';
import './AIResponse.css';

const ResponseUnorderedList = ({ text = "Ask anything, type @ to mention you files or users" }) => {
  return (
    <div className="response-unordered-list">
      <div className="unordered-dot-container">
        <div className="list-dot" />
      </div>
      <div className="unordered-content-text-wrapper">
        <span className="list-item-text">{text}</span>
      </div>
    </div>
  );
};

export default ResponseUnorderedList;
