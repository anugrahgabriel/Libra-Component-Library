import React, { useState, useRef, useEffect } from 'react';
import { Paperclip, Cloud, CloudOff, Send, Mic, ChevronUp, ChevronDown, Settings2 } from 'lucide-react';
import ModelSelector from '../ModelSelector/ModelSelector';
import AttachmentBlock from '../AttachmentBlock/AttachmentBlock';
import MentionsMenu from '../MentionsMenu/MentionsMenu';
import SettingsMenu, { ConnectorsMenu } from '../SettingsMenu/SettingsMenu';
import './Composer.css';
import '../AIResponse/AIResponse.css';

const Composer = ({ isEmbedded = false, onSend, menuDirection = 'down' }) => {
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const [isMenuHovered, setIsMenuHovered] = useState(false);
  const [showMentions, setShowMentions] = useState(false);
  const [hasAttachment, setHasAttachment] = useState(false);
  const [highlightedMention, setHighlightedMention] = useState('');
  const [mentionQuery, setMentionQuery] = useState('');
  const [isLightMode, setIsLightMode] = useState(document.body.classList.contains('is-light-mode'));
  const [isCloudOff, setIsCloudOff] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showConnectors, setShowConnectors] = useState(false);

  const containerRef = useRef(null);
  const textareaRef = useRef(null);
  const modelMenuRef = useRef(null);
  const settingsRef = useRef(null);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsLightMode(document.body.classList.contains('is-light-mode'));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);



  useEffect(() => {
    const handleClickOutside = (e) => {
      // If menu is open, close it if click is outside the menu AND outside the trigger
      if (isMenuOpened && modelMenuRef.current && !modelMenuRef.current.contains(e.target)) {
        // We only want to close it if we're NOT clicking the button (the button handles its own toggle)
        const trigger = e.target.closest('.model-menu-trigger');
        if (!trigger) {
          setIsMenuOpened(false);
        }
      }
      
      if (isSettingsOpen && settingsRef.current && !settingsRef.current.contains(e.target)) {
        const trigger = e.target.closest('.settings-trigger');
        if (!trigger) setIsSettingsOpen(false);
      }

      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsMenuOpened(false);
        setShowMentions(false);
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpened, isSettingsOpen]);

  const handlePaperclip = () => {
    setHasAttachment(!hasAttachment);
  };

  const handleMenuToggle = (e) => {
    e.stopPropagation();
    setIsMenuOpened(!isMenuOpened);
    setShowMentions(false);
  };

  const isActive = text.trim().length > 0;
  
  const containerClass = `${isEmbedded ? "interaction-composer-root" : "composer-container"} ${(isFocused || isActive || isMenuOpened) ? 'highlighted' : ''}`;

  const handleSubmit = () => {
    if (isActive && onSend) {
      onSend(text);
      setText('');
      setHasAttachment(false);
      if (textareaRef.current) {
        textareaRef.current.style.height = '24px';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e) => {
    const value = e.target.value;
    setText(value);
    
    // Check if the current cursor position is after an @
    const cursorPosition = e.target.selectionStart;
    const lastAtPos = value.lastIndexOf('@', cursorPosition - 1);
    
    if (lastAtPos !== -1) {
      const query = value.substring(lastAtPos + 1, cursorPosition);
      // Only keep it open if there aren't spaces between @ and cursor
      if (!query.includes(' ')) {
        setShowMentions(true);
        setMentionQuery(query);
        setIsMenuOpened(false);
      } else {
        setShowMentions(false);
      }
    } else {
      setShowMentions(false);
    }

    e.target.style.height = '24px';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  // Improved ghost text logic: show full suggestion if just '@' is typed
  const getGhostText = () => {
    if (!showMentions || !highlightedMention) return '';
    
    // If user just typed '@', show the full suggestion
    if (mentionQuery === '') {
      return highlightedMention;
    }
    
    // If they started typing, show the remainder
    if (highlightedMention.toLowerCase().startsWith(mentionQuery.toLowerCase())) {
      return highlightedMention.substring(mentionQuery.length);
    }
    
    return '';
  };

  const ghostText = getGhostText();

  const renderModelArrow = () => {
    if (isMenuOpened) {
      return <ChevronDown size={14} color="var(--text-muted)" style={{marginLeft: '4px'}} />;
    }
    if (isMenuHovered) {
      return <ChevronUp size={14} color="var(--text-muted)" style={{marginLeft: '4px'}} />;
    }
    return null;
  };

  return (
    <div 
      className="composer-ultimate-wrapper" 
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: isEmbedded ? '100%' : '684px' }}
    >
      <div className={containerClass} ref={containerRef} style={{ zIndex: 10, width: '100%' }}>

        {showMentions && (
          <div className="composer-mentions-popover">
            <MentionsMenu 
              filterQuery={mentionQuery} 
              onHighlight={(title) => setHighlightedMention(title)}
              onClose={() => setShowMentions(false)}
            />
          </div>
        )}

        <div className="composer-input-attachment-group">
          {hasAttachment && (
            <div className="composer-attachments-row" style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', padding: '14px 14px 3px', gap: '8px', width: '100%', boxSizing: 'border-box' }}>
              <AttachmentBlock onRemove={() => setHasAttachment(false)} />
            </div>
          )}
          <div className={isEmbedded ? "interaction-composer-input-strip" : "composer-input-wrapper"}>
            <div className="input-with-ghost-wrapper" style={{ position: 'relative', width: '100%' }}>
                <div className="ghost-text-mirror">
                    {text}
                    <span className="ghost-suggestion">
                      {ghostText}
                    </span>
                </div>

                <textarea 
                  ref={textareaRef}
                  className="composer-input"
                  placeholder="Ask anything, type @ to mention you files or users"
                  value={text}
                  onChange={handleInput}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  rows={1}
                  style={{
                    ...(isEmbedded ? { padding: 0 } : {}),
                    position: 'relative',
                    zIndex: 1,
                    background: 'transparent'
                  }}
                />
            </div>
          </div>
        </div>

        <div className={isEmbedded ? "interaction-composer-controls-strip" : "composer-controls"}>
          <div className="controls-inner">
            <div className="controls-left-group">
              <div className="action-tools-group">
                <button className="action-icon-btn" onClick={handlePaperclip}>
                  <Paperclip size={16} strokeWidth={2} color={isLightMode ? "var(--text-tertiary)" : "var(--text-muted)"} />
                </button>
                <button className="action-icon-btn" onClick={() => setIsCloudOff(!isCloudOff)}>
                  {isCloudOff ? (
                    <CloudOff size={18} strokeWidth={2} color={isLightMode ? "var(--text-tertiary)" : "var(--text-muted)"} />
                  ) : (
                    <Cloud size={18} strokeWidth={2} color={isLightMode ? "var(--text-tertiary)" : "var(--text-muted)"} />
                  )}
                </button>
                <div style={{ position: 'relative' }}>
                  <button 
                    className={`action-icon-btn settings-trigger ${isSettingsOpen ? 'active' : ''}`} 
                    onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                  >
                    <Settings2 size={18} strokeWidth={2} color={isLightMode ? "var(--text-tertiary)" : "var(--text-muted)"} />
                  </button>
                  {isSettingsOpen && (
                    <div 
                      className="composer-settings-popover"
                      ref={settingsRef}
                    >
                      <SettingsMenu 
                        onClose={() => setIsSettingsOpen(false)} 
                        direction={menuDirection}
                      />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="controls-divider"></div>
              
              <div className="model-menu-wrapper">
                {isMenuOpened && (
                  <div className="composer-model-popover" ref={modelMenuRef}>
                    <ModelSelector />
                  </div>
                )}
                <button 
                  className={`model-menu-trigger ${isMenuOpened ? 'active' : ''}`}
                  onMouseEnter={() => setIsMenuHovered(true)}
                  onMouseLeave={() => setIsMenuHovered(false)}
                  onClick={handleMenuToggle}
                >
                  <span className="model-menu-label">Libra ultra 0.1</span>
                  {renderModelArrow()}
                </button>
              </div>
            </div>

            <div className="controls-right-group">
              <button className="mic-btn-wrapper">
                 <Mic size={18} strokeWidth={2} color={isLightMode ? "var(--text-tertiary)" : "var(--text-muted)"} />
              </button>
              <button className={`send-btn-wrapper ${isActive ? 'active' : ''}`} onClick={handleSubmit}>
                 <div 
                   style={{ 
                     width: '14px', 
                     height: '14px',
                     backgroundColor: isActive ? 'var(--red-50)' : 'var(--orange-600)',
                     WebkitMask: 'url(/UIs/cursor.svg) no-repeat center',
                     mask: 'url(/UIs/cursor.svg) no-repeat center',
                     WebkitMaskSize: 'contain',
                     maskSize: 'contain',
                     transform: 'rotate(12deg) translateX(-2px)',
                   }} 
                 />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Composer;
