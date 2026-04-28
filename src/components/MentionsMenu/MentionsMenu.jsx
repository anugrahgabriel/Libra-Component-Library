import React, { useMemo, useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import './MentionsMenu.css';

const DEFAULT_ITEMS = [
  { id: 1, type: 'Recents', title: 'Home', subtitle: '' },
  { id: 2, type: 'Recents', title: 'Contact Group', subtitle: '' },
  { id: 3, type: 'Recents', title: 'John Doe - john.doe@example.com', subtitle: '' },
  { id: 4, type: 'Contact', title: 'Home', subtitle: 'Connect your apps to power your agent’s pipeline' },
  { id: 5, type: 'Contact', title: 'Contact Group', subtitle: 'Connect your apps to power your agent’s pipeline' },
  { id: 6, type: 'Contact', title: 'John Doe - john.doe@example.com', subtitle: 'Connect your apps to power your agent’s pipeline' },
  { id: 7, type: 'Contact', title: 'Jane Smith - jane@example.com', subtitle: 'Connect your apps to power your agent’s pipeline' },
  { id: 8, type: 'Contact', title: 'Support Team', subtitle: 'Connect your apps to power your agent’s pipeline' },
];

const MentionsMenu = ({ filterQuery = '', onHighlight = () => {}, onClose = () => {} }) => {
  const [hoveredId, setHoveredId] = useState(null);
  const [feedback, setFeedback] = useState(null); // 'like', 'dislike', or null

  const filteredItems = useMemo(() => {
    if (!filterQuery) return DEFAULT_ITEMS;
    const lowerQuery = filterQuery.toLowerCase();
    return DEFAULT_ITEMS.filter(item => 
      item.title.toLowerCase().includes(lowerQuery) || 
      item.subtitle.toLowerCase().includes(lowerQuery)
    );
  }, [filterQuery]);

  useEffect(() => {
    if (hoveredId) {
      const item = filteredItems.find(i => i.id === hoveredId);
      if (item) {
        onHighlight(item.title);
        return;
      }
    }
    
    if (filteredItems.length > 0) {
      onHighlight(filteredItems[0].title);
    } else {
      onHighlight('');
    }
  }, [filteredItems, hoveredId, onHighlight]);

  const sections = useMemo(() => {
    const groups = {};
    filteredItems.forEach(item => {
      if (!groups[item.type]) groups[item.type] = [];
      groups[item.type].push(item);
    });
    return groups;
  }, [filteredItems]);

  const handleFeedback = (type) => {
    setFeedback(type);
    
    // Smoothly close after a brief delay so user sees the fill interaction
    setTimeout(() => {
      onClose();
    }, 300);
  };

  return (
    <div className={`mentions-menu-container ${filteredItems.length === 0 ? 'empty-hug' : ''}`}>
      {filteredItems.length > 0 ? (
        <div className="mentions-scroll-area">
          {Object.keys(sections).map(sectionTitle => (
            <div className="menu-section" key={sectionTitle}>
              <div className="section-label">{sectionTitle}</div>
              {sections[sectionTitle].map((item, idx) => {
                const isAutoActive = filterQuery && idx === 0 && !hoveredId;
                return (
                  <div 
                    className={`mention-item ${hoveredId === item.id || isAutoActive ? 'highlighted' : ''}`} 
                    key={item.id}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div className="mention-item-title">{item.title}</div>
                    {item.subtitle && (
                      <div className="mention-item-subtitle">{item.subtitle}</div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className="mention-empty-state">
          <div className="mention-item no-hover">
            <div className="mention-item-title no-results-text">No results</div>
          </div>
          
          <div className="mention-item feedback-row no-hover">
            <div className="feedback-content">
              <div className="empty-actions">
                <button 
                  className="feedback-btn" 
                  onClick={() => handleFeedback('like')}
                >
                  <ThumbsUp 
                    size={14} 
                    color={feedback === 'like' ? 'var(--text-primary)' : 'var(--text-muted)'} 
                    fill={feedback === 'like' ? 'var(--surface-interactive-hover)' : 'transparent'}
                    strokeWidth={feedback === 'like' ? 1.5 : 2}
                  />
                </button>
                <button 
                  className="feedback-btn" 
                  onClick={() => handleFeedback('dislike')}
                >
                  <ThumbsDown 
                    size={14} 
                    color={feedback === 'dislike' ? 'var(--text-primary)' : 'var(--text-muted)'} 
                    fill={feedback === 'dislike' ? 'var(--surface-interactive-hover)' : 'transparent'}
                    strokeWidth={feedback === 'dislike' ? 1.5 : 2}
                  />
                </button>
              </div>
              <div className="feedback-text">Give search feedback</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MentionsMenu;
