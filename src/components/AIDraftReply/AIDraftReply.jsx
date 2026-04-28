import React from 'react';
import './AIDraftReply.css';

const AIDraftReply = () => {
  return (
    <div className="ai-draft-reply-container">
      <div className="draft-main-content">
        {/* Header Section */}
        <div className="draft-header-v2">
          <div className="header-title-group">
            <div className="sparkles-icon">
              <div className="sparkles-vector-1"></div>
              <div className="sparkles-vector-2"></div>
            </div>
            <div className="ai-label-text">AI Draft Reply</div>
          </div>
          <div className="header-route-icons">
            {/* Sidebar Icon */}
            <div className="header-icon-v2">
              <div className="icon-sidebar-vector-1"></div>
              <div className="icon-sidebar-vector-2"></div>
            </div>
            {/* Square/Dot Icon */}
            <div className="header-icon-v2">
              <div className="icon-square-vector"></div>
              <div className="icon-square-dot"></div>
            </div>
            {/* Tag Icon */}
            <div className="header-icon-v2">
              <div className="icon-tag-wrapper">
                <div className="icon-tag-vector-1"></div>
                <div className="icon-tag-vector-2"></div>
              </div>
            </div>
            {/* Archive Icon */}
            <div className="header-icon-v2">
              <div className="icon-archive-wrapper">
                <div className="icon-archive-vector-1"></div>
                <div className="icon-archive-vector-2"></div>
                <div className="icon-archive-vector-3"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Response Cards Section */}
        <div className="response-cards-v2">
          <div className="alert-message">
            The user wants more gap between cards. Sub-step needs 12px top gap.
          </div>
          <div className="alert-reason">
            Increase left gap by 8px from 16px to 24px. Gap between cards: change sub-step-items-list gap. Top gap for sub-step: add marginTop to thinking-sub-step-root.
          </div>
        </div>

        {/* Actions Section */}
        <div className="actions-v2">
          <button className="review-button-v2">
            <div className="review-button-text-v2">Review Auto-Draft</div>
            <div className="button-arrow-right">
              <div className="arrow-vector-1"></div>
              <div className="arrow-vector-2"></div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIDraftReply;
