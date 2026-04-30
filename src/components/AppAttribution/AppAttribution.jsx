import React, { useState, useEffect, useRef } from 'react';
import './AppAttribution.css';

const CONSTELLATION_COLOR = 'var(--text-tertiary)';

const DOTS = [
  { x: 5,  y: 7  },
  { x: 13, y: 4  },
  { x: 21, y: 10 },
  { x: 7,  y: 13 },
  { x: 8,  y: 17 },
  { x: 5,  y: 23 },
  { x: 19, y: 17 },
  { x: 22, y: 22 },
];

const LINES = [
  { x1: 5,  y1: 7,  x2: 13, y2: 4,  d: 9  },
  { x1: 13, y1: 4,  x2: 21, y2: 10, d: 10 },
  { x1: 21, y1: 10, x2: 5,  y2: 7,  d: 17 },
  { x1: 5,  y1: 7,  x2: 7,  y2: 13, d: 7  },
  { x1: 7,  y1: 13, x2: 8,  y2: 17, d: 5  },
  { x1: 8,  y1: 17, x2: 5,  y2: 23, d: 7  },
  { x1: 21, y1: 10, x2: 19, y2: 17, d: 8  },
  { x1: 19, y1: 17, x2: 22, y2: 22, d: 6  },
];

// Forward: dot then line draws to next dot
const BUILD_SEQUENCE = [
  { type: 'dot',         idx: 0, duration: 80  },
  { type: 'line',        idx: 0, duration: 400 },
  { type: 'dot',         idx: 1, duration: 80  },
  { type: 'line',        idx: 1, duration: 450 },
  { type: 'dot',         idx: 2, duration: 80  },
  { type: 'line',        idx: 2, duration: 580 },
  { x1: 5,  y1: 7,  x2: 7,  y2: 13, d: 7  },
  { type: 'line',        idx: 3, duration: 350 },
  { type: 'dot',         idx: 3, duration: 80  },
  { type: 'line',        idx: 4, duration: 280 },
  { type: 'dot',         idx: 4, duration: 80  },
  { type: 'line',        idx: 5, duration: 400 },
  { type: 'dot',         idx: 5, duration: 80  },
  { type: 'line',        idx: 6, duration: 380 },
  { type: 'dot',         idx: 6, duration: 80  },
  { type: 'line',        idx: 7, duration: 300 },
  { type: 'dot',         idx: 7, duration: 80  },
  { type: 'pause',                duration: 600 },
];

// Reverse: undo from last element up to first
const REVERSE_SEQUENCE = [
  { type: 'dot_hide',    idx: 7, duration: 80  },
  { type: 'line_undraw', idx: 7, duration: 280 },
  { type: 'dot_hide',    idx: 6, duration: 80  },
  { type: 'line_undraw', idx: 6, duration: 350 },
  { type: 'dot_hide',    idx: 5, duration: 80  },
  { type: 'line_undraw', idx: 5, duration: 380 },
  { type: 'dot_hide',    idx: 4, duration: 80  },
  { type: 'line_undraw', idx: 4, duration: 260 },
  { type: 'dot_hide',    idx: 3, duration: 80  },
  { type: 'line_undraw', idx: 3, duration: 330 },
  { type: 'line_undraw', idx: 2, duration: 560 },
  { type: 'dot_hide',    idx: 2, duration: 80  },
  { type: 'line_undraw', idx: 1, duration: 420 },
  { type: 'dot_hide',    idx: 1, duration: 80  },
  { type: 'line_undraw', idx: 0, duration: 370 },
  { type: 'dot_hide',    idx: 0, duration: 80  },
  { type: 'pause',                duration: 400 },
];

const FULL_SEQUENCE = [...BUILD_SEQUENCE, ...REVERSE_SEQUENCE];

const ConstellationAnimator = ({ color, size = 20 }) => {
  const [lineStates, setLineStates] = useState(() =>
    LINES.map((l) => ({ offset: l.d, trans: 'none' }))
  );
  const [dotVisible, setDotVisible] = useState(() => DOTS.map(() => false));
  const timerRef = useRef(null);

  const updateLine = (idx, offset, duration) => {
    setLineStates(prev => {
      const next = [...prev];
      next[idx] = {
        offset,
        trans: duration > 0 ? `stroke-dashoffset ${duration}ms ease-in-out` : 'none',
      };
      return next;
    });
  };

  const updateDot = (idx, visible) => {
    setDotVisible(prev => {
      const next = [...prev];
      next[idx] = visible;
      return next;
    });
  };

  useEffect(() => {
    let stepIdx = 0;
    const runStep = () => {
      if (stepIdx >= FULL_SEQUENCE.length) {
        stepIdx = 0;
      }
      const step = FULL_SEQUENCE[stepIdx++];
      if (step.type === 'dot') {
        updateDot(step.idx, true);
      } else if (step.type === 'dot_hide') {
        updateDot(step.idx, false);
      } else if (step.type === 'line') {
        updateLine(step.idx, 0, step.duration);
      } else if (step.type === 'line_undraw') {
        updateLine(step.idx, LINES[step.idx].d, step.duration);
      }
      timerRef.current = setTimeout(runStep, step.duration);
    };
    timerRef.current = setTimeout(runStep, 100);
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <svg viewBox="0 0 27 27" width={size} height={size} style={{ overflow: 'visible' }}>
      <g>
        {LINES.map((l, i) => (
          <line
            key={i}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke={color || CONSTELLATION_COLOR}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray={l.d}
            strokeDashoffset={lineStates[i].offset}
            style={{ transition: lineStates[i].trans }}
          />
        ))}
      </g>
      <g>
        {DOTS.map((d, i) => (
          <circle
            key={i}
            cx={d.x} cy={d.y} r="1.0"
            fill={color || CONSTELLATION_COLOR}
            style={{
              opacity: dotVisible[i] ? 1 : 0,
              transform: dotVisible[i] ? 'scale(1)' : 'scale(0)',
              transformOrigin: `${d.x}px ${d.y}px`,
              transition: 'opacity 0.12s ease, transform 0.12s ease',
            }}
          />
        ))}
      </g>
    </svg>
  );
};

export const ConstellationIcon = ({ state = 'searching', isDone = false, isStart = false, className = '', size = 20 }) => {
  const iconColor = (isDone || isStart) ? '#FFE7D9' : 'var(--red-50)'; // Light cream for contrast on orange bg

  if (!isDone && !isStart) return <ConstellationAnimator color={iconColor} size={size} />;
  
  return (
    <svg viewBox="0 0 27 27" className={`constellation-svg ${isDone ? 'is-done' : ''} ${className}`} width={size} height={size} style={{ overflow: 'visible' }}>
      <g>
        {LINES.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke={iconColor} strokeWidth="1.4" strokeLinecap="round" />
        ))}
      </g>
      <g>
        {DOTS.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r="1.2" fill={iconColor} />
        ))}
      </g>
    </svg>
  );
};

export const ThinkingHeader = ({ 
  label = 'Thinking', 
  isExpanded = true, 
  isDone = false, 
  isStopped = false,
  onToggle = () => {},
  onStop = null
}) => {
  const [dotCount, setDotCount] = useState(1);
  const [elapsed, setElapsed] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isExpanded || isDone) return;
    const interval = setInterval(() => {
      setDotCount(prev => (prev % 3) + 1);
    }, 500);
    return () => clearInterval(interval);
  }, [isExpanded, isDone]);

  useEffect(() => {
    if (!isExpanded || isDone) return;
    setElapsed(0);
    const interval = setInterval(() => {
      setElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isExpanded, isDone]);

  const formatElapsed = (secs) => {
    if (secs < 60) return `${secs}s`;
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return s === 0 ? `${m}m` : `${m}m ${s}s`;
  };

  const showStopAction = isExpanded && !isDone && isHovered;

  return (
    <div 
      className={`thinking-header-root reasoning-header-box ${isExpanded && !isDone ? 'active' : ''}`} 
      onClick={onToggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="thinking-icon-themed-container">
        <ConstellationIcon state="searching" isDone={isDone} />
      </div>
      <div className="label-wrapper">
        <span className="thinking-label-text">{isStopped && isDone ? 'Agent stopped' : label}</span>
        {!showStopAction && isExpanded && !isDone && <span className="trailing-dots-text">{'.'.repeat(dotCount)}</span>}
      </div>
      
      {showStopAction ? (
        <span 
          className="stop-action-text" 
          onClick={(e) => { e.stopPropagation(); onStop && onStop(); }}
        >
          Stop
        </span>
      ) : (
        isExpanded && !isDone && elapsed > 0 && (
          <span className="thinking-elapsed">{formatElapsed(elapsed)}</span>
        )
      )}
    </div>
  );
};

export const ThinkingSubStep = ({ label = 'Reading', items = [], isDone = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const displayLabel = isDone 
    ? label.replace('Reading', 'Read').replace('Checking', 'Checked').replace('Syncing', 'Synced') 
    : label;

  const showStopAction = !isDone && isHovered;

  return (
    <div className="thinking-sub-step-root">
      <div 
        className="sub-step-header-row reasoning-header-box"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => isDone ? setIsExpanded(prev => !prev) : null}
      >
        <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '6px' }}>
          <span className={isDone ? 'thought-done-text' : 'sub-step-label-text'}>
            {isDone ? displayLabel : <WordFlow text={displayLabel} />}
          </span>

          {showStopAction && <span className="stop-action-text" style={{ marginLeft: 'auto' }}>Stop</span>}

          {!showStopAction && isDone && (
            <span className={`thought-done-arrow visible ${isExpanded ? 'rotated' : ''}`} style={{ marginLeft: 'auto' }}>
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path fill="none" stroke="currentColor" strokeWidth="2" d="M9 18l6-6-6-6" />
              </svg>
            </span>
          )}
        </div>
      </div>

      <div className={`collapsible-wrapper ${(!isDone || isExpanded) ? 'is-open' : ''}`}>
        <div className="collapsible-inner">
          {items.length > 0 && (
            <div className="sub-step-items-list" style={{ paddingLeft: '0px' }}>
              {items.map((item, i) => (
                <ProcessingChip key={`${item.name}-${i}`} type={item.type} name={item.name} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LOADING_PAIRS = [
  ['Carving', 'Carved'],
  ['Noodling', 'Noodled'],
  ['Generating', 'Generated']
];

export const ProcessingChip = ({ type = 'notion', name = 'Untitled', style = {} }) => {
  const fav = { bg: 'var(--surface-secondary)', label: 'N', color: 'var(--surface-interactive-hover)' }; // Simplified for now
  return (
    <div className="processing-chip-root" style={style}>
      <div className="processing-chip-favicon" style={{ background: fav.bg, color: fav.color }}>{fav.label}</div>
      <span className="processing-chip-label">{name}</span>
    </div>
  );
};

const WordFlow = ({ text }) => {
  const words = text.split(' ');
  return (
    <span style={{ display: 'inline' }}>
      {words.map((word, i) => (
        <span
          key={`${text}-${i}`}
          className="word-flow-token"
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          {word}{' '}
        </span>
      ))}
    </span>
  );
};

export const ReasoningStream = ({ sections = [], isDone = false }) => {
  const [phase, setPhase] = useState('loading');
  const [pair] = useState(() => LOADING_PAIRS[Math.floor(Math.random() * LOADING_PAIRS.length)]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [scrollDone, setScrollDone] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isDone) return;
    const t = setTimeout(() => setPhase('body'), 1400);
    return () => clearTimeout(t);
  }, [isDone]);

  useEffect(() => {
    if (phase !== 'body' || isDone) return;
    if (visibleCount >= sections.length) { setScrollDone(true); return; }
    const t = setTimeout(() => setVisibleCount(c => c + 1), 450);
    return () => clearTimeout(t);
  }, [phase, visibleCount, sections.length, isDone]);

  useEffect(() => {
    if (!scrollRef.current || visibleCount === 0) return;
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [visibleCount]);

  const isCollapsed = isDone && scrollDone;
  const displayLabel = isCollapsed ? pair[1] : `${pair[0]}...`;
  const showStopAction = !isCollapsed && isHovered;

  return (
    <div className="thinking-sub-step-root">
      <div 
        className="sub-step-header-row reasoning-header-box"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => isCollapsed ? setIsExpanded(prev => !prev) : null}
      >
        <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '6px' }}>
          <span className={isCollapsed ? 'thought-done-text' : 'sub-step-label-text'}>
            {isCollapsed ? displayLabel : <WordFlow text={displayLabel} />}
          </span>
          {showStopAction && <span className="stop-action-text" style={{ marginLeft: 'auto' }}>Stop</span>}
          {!showStopAction && isCollapsed && (
            <span className={`thought-done-arrow visible ${isExpanded ? 'rotated' : ''}`} style={{ marginLeft: 'auto' }}>
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path fill="none" stroke="currentColor" strokeWidth="2" d="M9 18l6-6-6-6" />
              </svg>
            </span>
          )}
        </div>
      </div>
      <div className={`collapsible-wrapper ${(!isCollapsed || isExpanded) ? 'is-open' : ''}`}>
        <div className="collapsible-inner">
          {(phase === 'body' || isCollapsed) && (
            <div className="reasoning-stream-block" ref={scrollRef} style={{ marginLeft: '16px' }}>
              <div className="rs-content">
                {(isCollapsed ? sections : sections.slice(0, visibleCount)).map((section, i) => (
                  <div key={i} style={{ animation: 'substep-enter 0.25s ease forwards' }}>{section}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ThoughtDone = ({ totalTime = '4s', isStopped = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div className="thought-done-root">
      <div
        className="thought-done-header reasoning-header-box"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsExpanded(prev => !prev)}
      >
        <div className="thinking-icon-themed-container" style={{ marginLeft: '-4px' }}>
          <ConstellationIcon state="searching" isDone={true} />
        </div>
        <span className="thought-done-text" style={{ marginLeft: '4px' }}>
          {isStopped ? 'Agent stopped' : `Thought for ${totalTime}`}
        </span>
        <span className={`thought-done-arrow ${isHovered ? 'visible' : ''} ${isExpanded ? 'rotated' : ''}`}>
          <svg viewBox="0 0 24 24" width="14" height="14">
            <path fill="none" stroke="currentColor" strokeWidth="2" d="M9 18l6-6-6-6" />
          </svg>
        </span>
      </div>
    </div>
  );
};

const AppAttribution = ({ children }) => (
  <div className="reasoning-container-root">{children}</div>
);

export const RSHeading = ({ children }) => <div className="rs-heading">{children}</div>;
export const RSPara = ({ children }) => <p className="rs-para">{children}</p>;
export const RSOList = ({ items = [] }) => (
  <div className="rs-list">
    {items.map((item, i) => (
      <div key={i} className="rs-list-item">
        <span className="rs-list-marker">{i + 1}.</span>
        <span className="rs-list-text">{item}</span>
      </div>
    ))}
  </div>
);
export const RSUList = ({ items = [] }) => (
  <div className="rs-list">
    {items.map((item, i) => (
      <div key={i} className="rs-list-item">
        <div className="rs-list-dot" />
        <span className="rs-list-text">{item}</span>
      </div>
    ))}
  </div>
);

export default AppAttribution;
