import React, { useState } from 'react';
import { PenLine, Copy, FileText, Video, PenTool } from 'lucide-react';
import AttachmentBlock from '../AttachmentBlock/AttachmentBlock';
import './ConversationMessage.css';

const ConversationMessage = ({ text = "Please summarize my agent project", hasAttachments = true, isEntering = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`conversation-message-container ${isEntering ? 'is-entering' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bubble-plus-attachments">
         {hasAttachments && (
           <div 
             className={`bubble-attachments-stack ${isExpanded ? 'is-expanded' : 'is-grouped'}`}
             onClick={() => setIsExpanded(!isExpanded)}
             style={{ cursor: 'pointer' }}
           >
             <div className="attachment-layer layer-3">
               <AttachmentBlock name="Reference docs" context="google.com" showRemove={false} />
             </div>
             <div className="attachment-layer layer-1">
               <AttachmentBlock name="Design project" context="figma.com" showRemove={false} />
             </div>
             <div className="attachment-layer layer-2">
               <AttachmentBlock name="Agent automation" context="figma.com" showRemove={false} />
             </div>
             <div className={`attachment-fadeout ${isExpanded ? 'is-hidden' : ''}`} />
           </div>
         )}
         <div className="message-bubble">
            <div className="message-text">
              {text}
            </div>
         </div>
      </div>

      <div className={`bubble-actions ${isHovered ? 'visible' : ''}`}>
         <div className="bubble-action-icon-box" title="Edit">
            <PenLine size={14} color="var(--text-muted)" />
         </div>
         <div className="bubble-action-icon-box" title="Copy">
            <Copy size={14} color="var(--text-muted)" />
         </div>
      </div>
    </div>
  );
};

export default ConversationMessage;
