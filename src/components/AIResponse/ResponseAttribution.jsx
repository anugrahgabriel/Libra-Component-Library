import React from 'react';
import './AIResponse.css';

const ResponseAttribution = ({ text = "Ask anything, type @ to mention you files or users" }) => {
  return (
    <div className="attribution-strip">
       <div className="attribution-text-zinc">{text}</div>
    </div>
  );
};

export default ResponseAttribution;
