import React from 'react';
import { Sidebar, Bell, Tag, Archive, ArrowRight } from 'lucide-react';
import './AIVisualCard.css';

/**
 * AIVisualCard - A high-fidelity industrial card for AI-generated content summaries.
 * Built precisely to studio Figma specifications.
 */
const AIVisualCard = ({ 
  title = "AI Visual Card", 
  message = "The user wants more gap between cards. Sub-step needs 12px top gap.",
  reason = "Increase left gap by 8px from 16px to 24px. Gap between cards: change sub-step-items-list gap."
}) => {
  return (
    <div className="ai-visual-card-wrap">
      <div className="ai-visual-card-container">
        <div className="ai-visual-card-content">
          {/* Header Section */}
          <div className="ai-visual-card-header">
            <div className="ai-visual-card-label-group">
              <span className="ai-visual-card-label-text">A</span>
            </div>
            <div className="ai-visual-card-route">
              <div className="ai-visual-card-icon-box" title="Sidebar">
                <Sidebar size={14} />
              </div>
              <div className="ai-visual-card-icon-box" title="Alarm">
                 <Bell size={14} />
              </div>
              <div className="ai-visual-card-icon-box" title="Tag">
                 <Tag size={14} />
              </div>
              <div className="ai-visual-card-icon-box" title="Archive">
                 <Archive size={14} />
              </div>
            </div>
          </div>

          {/* Response Cards / Main Body content */}
          <div className="ai-visual-card-body">
            <div className="ai-visual-card-alert-strip">
              <p className="ai-visual-card-alert-message">{message}</p>
            </div>
            <div className="ai-visual-card-reason-strip">
              <p className="ai-visual-card-alert-reason">{reason}</p>
            </div>
          </div>

          {/* Actions Section */}
          <div className="ai-visual-card-actions">
            <button className="ai-visual-card-btn">
              <div className="ai-visual-card-btn-inner">
                <span className="ai-visual-card-btn-text">Review Visual Card</span>
                <div className="ai-visual-card-btn-icon">
                   <ArrowRight size={14} />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIVisualCard;
