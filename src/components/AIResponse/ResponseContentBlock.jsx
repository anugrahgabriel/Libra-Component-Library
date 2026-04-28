import React from 'react';
import './AIResponse.css';

const ResponseContentBlock = ({ text = "Your Agent Project centralizes how users create, manage, and deplot AI agents across their worflows. The project centres on the three core pillars:" }) => {
  return (
    <div className="response-text-strip">
       <p className="response-text-zinc">{text}</p>
    </div>
  );
};

export default ResponseContentBlock;
