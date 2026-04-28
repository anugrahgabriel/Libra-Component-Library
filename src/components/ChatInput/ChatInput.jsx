import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic } from 'lucide-react';
import './ChatInput.css';

const ChatInput = ({ onSend, placeholder = "Ask me anything..." }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  const handleInput = (e) => {
    setMessage(e.target.value);
    
    // Auto-resize
    const textarea = textareaRef.current;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  };

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
      setMessage('');
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-input-container">
      <div className="chat-input-actions-left">
        <button className="input-action-btn" title="Attach file">
          <Paperclip size={18} />
        </button>
      </div>
      
      <div className="textarea-wrapper">
        <textarea
          ref={textareaRef}
          rows="1"
          placeholder={placeholder}
          value={message}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
        />
      </div>

      <div className="chat-input-actions-right">
        <button className="input-action-btn" title="Voice input">
          <Mic size={18} />
        </button>
        <button 
          className={`send-btn ${message.trim() ? 'active' : ''}`}
          onClick={handleSend}
          disabled={!message.trim()}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
