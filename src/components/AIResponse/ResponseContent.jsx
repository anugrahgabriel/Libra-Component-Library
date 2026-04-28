import React from 'react';
import './AIResponse.css';

const ResponseContent = ({ 
  text = "Ask anything, type @ to mention you files or users",
  listItems = ["Ask anything, type @ to mention you files or users"]
}) => {
  return (
    <div className="response-content-block">
      <div className="response-main-text">
        <p className="ai-text-para">{text}</p>
      </div>
      {listItems && listItems.length > 0 && (
        <div className="response-list-wrapper">
          {listItems.map((item, index) => (
            <div key={index} className="response-list-item">
              <div className="list-dot-container">
                <div className="list-dot" />
              </div>
              <div className="list-content-text">
                {item}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResponseContent;
