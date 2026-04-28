import React from 'react';
import './ChatBubble.css';

const ChatBubble = ({ role = 'ai', content, avatar, timestamp, isStreaming }) => {
  const isAI = role === 'ai';
  
  return (
    <div className={`chat-bubble-wrapper ${isAI ? 'role-ai' : 'role-user'}`}>
      {isAI && (
        <div className="avatar-container">
          {avatar ? <img src={avatar} alt="AI" /> : <div className="avatar-placeholder">AI</div>}
        </div>
      )}
      <div className="bubble-content-group">
        <div className={`bubble-body ${isStreaming ? 'streaming' : ''}`}>
          <div className="bubble-text">{content}</div>
          {isAI && isStreaming && <span className="cursor" />}
        </div>
        {timestamp && <span className="bubble-timestamp">{timestamp}</span>}
      </div>
      {!isAI && (
        <div className="avatar-container user-avatar">
          {avatar ? <img src={avatar} alt="User" /> : <div className="avatar-placeholder">U</div>}
        </div>
      )}
    </div>
  );
};

export default ChatBubble;
