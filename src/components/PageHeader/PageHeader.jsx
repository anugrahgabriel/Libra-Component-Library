import React from 'react';
import './PageHeader.css';

const PageHeader = ({ title, showGreeting = false }) => {
  return (
    <header className="page-header-container">
      <div className="page-title-group">
        <h1 className="page-main-title">
          {title}
        </h1>
      </div>
    </header>
  );
};

export default PageHeader;
