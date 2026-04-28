import React from 'react';
import { Copy, ThumbsUp, ThumbsDown, RotateCcw, GitBranch } from 'lucide-react';
import './AIResponse.css';

const ResponseActions = () => {
  return (
    <div className="ai-actions-row">
      <div className="ai-action-icon-box" title="Copy">
        <Copy size={14} color="var(--text-muted)" />
      </div>
      <div className="ai-action-icon-box" title="Good Response">
        <ThumbsUp size={14} color="var(--text-muted)" />
      </div>
      <div className="ai-action-icon-box" title="Bad Response">
        <ThumbsDown size={14} color="var(--text-muted)" />
      </div>
      <div className="ai-action-icon-box" title="Retry">
        <RotateCcw size={14} color="var(--text-muted)" />
      </div>
      <div className="ai-action-icon-box" title="Branch">
        <GitBranch size={14} color="var(--text-muted)" />
      </div>
    </div>
  );
};

export default ResponseActions;
