import React, { useState } from 'react';
import { Pencil, Copy, FileText, Video, PenTool } from 'lucide-react';
import BubbleAttachment from '../BubbleAttachment/BubbleAttachment';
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
             className={`bubble-attachments-row ${isExpanded ? 'expanded' : 'grouped'}`}
             onClick={() => setIsExpanded(!isExpanded)}
             title="Click to toggle group/expand"
           >
             <div className="attachment-container-grouped">
               <BubbleAttachment context="docs.google.com..." />
             </div>
             <div className="attachment-container-grouped-offset">
               <BubbleAttachment context="meet.google.com..." />
             </div>
             <div className="attachment-container-grouped-offset-double">
               <BubbleAttachment context="figma.com/desi..." />
             </div>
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
            <Pencil size={14} color="var(--text-muted)" />
         </div>
         <div className="bubble-action-icon-box" title="Copy">
            <Copy size={14} color="var(--text-muted)" />
         </div>
      </div>
    </div>
  );
};

export default ConversationMessage;
