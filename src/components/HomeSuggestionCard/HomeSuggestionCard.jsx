import React from 'react';
import { MousePointer2, Zap, Search, MessageSquare, ArrowUpRight } from 'lucide-react';
import './HomeSuggestionCard.css';

/**
 * SourceLogo - Adaptive placeholder for brand logos (Notion, Slack, etc.)
 * Provides a clean circular/square industrial container for icons.
 */
const SourceLogo = ({ type = 'notion' }) => {
  const bgColor = {
    notion: 'var(--white)',
    slack: 'var(--purple-800)',
    github: 'var(--surface-tertiary)',
    linear: 'var(--purple-400)',
    figma: 'var(--red-400)'
  }[type] || 'var(--surface-tertiary)';

  const char = type.charAt(0).toUpperCase();

  return (
    <div className={`source-logo-box type-${type}`} style={{ backgroundColor: bgColor }}>
      <span className="source-logo-char">{char}</span>
    </div>
  );
};

/**
 * LogoMosaic - Renders a cluster of brand logos in a premium offset stack.
 */
const LogoMosaic = ({ logos = ['notion', 'slack', 'github'] }) => {
  return (
    <div className="logo-mosaic-container">
      {logos.slice(0, 3).map((logo, i) => (
        <div key={i} className={`mosaic-item pos-${i}`}>
          <SourceLogo type={logo} />
        </div>
      ))}
    </div>
  );
};

const HomeSuggestionCard = ({ 
  title = "Analyze my Notion workspace", 
  subtitle = "Get insights on structure, content, and collaboration.",
  logos = ['notion', 'linear', 'figma'],
  imageUrl,
  onClick = () => {}
}) => {
  return (
    <div className="home-suggestion-card-root" onClick={onClick}>
      <div className="suggestion-card-main">
        <div className="suggestion-card-info">
          <h3 className="suggestion-card-title">{title}</h3>
          <p className="suggestion-card-subtitle">{subtitle}</p>
        </div>
        <div className="suggestion-card-visual">
          {imageUrl ? (
            <div className="suggestion-card-image-wrap">
              <img src={imageUrl} alt={title} className="suggestion-card-img" />
            </div>
          ) : (
            <LogoMosaic logos={logos} />
          )}
        </div>
      </div>
      <div className="suggestion-card-hover-indicator">
        <ArrowUpRight size={14} color="var(--text-faint)" />
      </div>
    </div>
  );
};

export default HomeSuggestionCard;
