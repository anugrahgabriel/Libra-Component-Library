import React, { useState, useRef, useEffect } from 'react';
import { Reply, ChevronDown, Calendar, Paperclip, Check, Send, X, Plus } from 'lucide-react';
import { ConstellationIcon } from '../AppAttribution/AppAttribution';
import './AutoDraftPanel.css';

/* ── small AI spark icon ── */
const SparkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M7 1v2M7 11v2M1 7h2M11 7h2M3.05 3.05l1.41 1.41M9.54 9.54l1.41 1.41M9.54 4.46l1.41-1.41M3.05 10.95l1.41-1.41" stroke="#9B9B9B" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

/* ── Draft body lines — each line highlighted ── */
const DRAFT_LINES = [
  { id: 'greet',  text: 'Hi [Name],' },
  { id: 'line1',  text: "Got your message - sounds like a plan. I'm in." },
  { id: 'line2',  text: 'Happy to go ahead with this. Let me know what timing works for' },
  { id: 'line3',  text: "you, and if there's anything I should prepare beforehand." },
  { id: 'best',   text: 'Best,' },
  { id: 'name',   text: '[Your Name]' },
];

const AutoDraftPanel = ({ onClose, sender = 'Nathan Chan' }) => {
  const [accepted, setAccepted]       = useState(false);
  const [showAIInput, setShowAIInput] = useState(false);
  const [editMode, setEditMode]       = useState(false);
  const [aiText, setAiText]           = useState('');
  const [editableBody, setEditableBody] = useState(
    "Hi [Name],\n\nGot your message - sounds like a plan. I'm in.\nHappy to go ahead with this. Let me know what timing works for\nyou, and if there's anything I should prepare beforehand.\n\nBest,\n[Your Name]"
  );
  const aiInputRef = useRef(null);

  useEffect(() => {
    if (showAIInput && aiInputRef.current) aiInputRef.current.focus();
  }, [showAIInput]);

  const handleAccept = () => {
    setAccepted(true);
    setShowAIInput(false);
  };

  const handleAISubmit = () => {
    if (!aiText.trim()) return;
    setShowAIInput(false);
    setAiText('');
  };

  return (
    <div className="adp-overlay-frame">
      <div className="adp-panel">

        {/* ── HEADER ── */}
        <div className="adp-header">
          <div className="adp-receiver-row">
            <div className="adp-mode-group">
              <Reply size={18} strokeWidth={1.4} color="#5E5E5E" />
              <div className="adp-receiver-chip">
                <span className="adp-receiver-text">{sender}</span>
              </div>
            </div>
            <div className="adp-cc-bcc">
              <span className="adp-cc-label">Cc</span>
              <span className="adp-cc-label">Bcc</span>
            </div>
          </div>

          <div className="adp-subject-row">
            <span className="adp-subject-re">Re:</span>
            <span className="adp-subject-val">Partnership Proposal — Deadline Today</span>
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="adp-divider" />

        {/* ── BODY ── */}
        <div className="adp-body">
          {editMode ? (
            <textarea
              className="adp-edit-textarea"
              value={editableBody}
              onChange={e => setEditableBody(e.target.value)}
              autoFocus
            />
          ) : (
            <div className="adp-draft-content">
              {DRAFT_LINES.map((line, i) => (
                <span
                  key={line.id}
                  className={`adp-draft-line ${accepted ? 'adp-draft-line--accepted' : ''} ${
                    i === 0 || i >= DRAFT_LINES.length - 2 ? 'adp-draft-line--salutation' : ''
                  }`}
                >
                  {line.text}
                </span>
              ))}
            </div>
          )}

          {/* ── Text block actions (Accept / Ask Libra / Edit) ── */}
          {!accepted && !editMode && (
            <div className={`adp-text-actions ${showAIInput ? 'adp-text-actions--expanded' : ''}`}>
              {!showAIInput ? (
                <>
                  <button className="adp-text-action-btn" onClick={handleAccept}>
                    <Check size={14} strokeWidth={1.8} color="#9B9B9B" />
                    <span>Accept</span>
                  </button>

                  <div className="adp-text-action-divider" />

                  <button
                    className="adp-text-action-btn"
                    onClick={() => setShowAIInput(true)}
                  >
                    <ConstellationIcon size={14} isStart={true} />
                    <span>Ask Libra</span>
                  </button>

                  <div className="adp-text-action-divider" />

                  <button className="adp-text-action-btn" onClick={() => setEditMode(true)}>
                    <span>Edit</span>
                  </button>
                </>
              ) : (
                <div className="adp-ai-input-inner">
                  <button className="adp-ai-add-btn">
                    <Plus size={16} strokeWidth={2} color="#9B9B9B" />
                  </button>
                  <input
                    ref={aiInputRef}
                    className="adp-ai-input"
                    placeholder="Ask Libra to improve this draft…"
                    value={aiText}
                    onChange={e => setAiText(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleAISubmit(); else if (e.key === 'Escape') setShowAIInput(false); }}
                  />
                  <button
                    className={`adp-ai-send-btn ${aiText.trim() ? 'adp-ai-send-btn--active' : ''}`}
                    onClick={handleAISubmit}
                  >
                    <div className={`adp-ai-cursor-mask ${aiText.trim() ? 'active' : ''}`} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── FOOTER ── */}
        <div className="adp-footer">
          <div className="adp-footer-left">
            <div className="adp-send-group">
              <button className="adp-send-btn">
                <span>Send</span>
              </button>
              <button className="adp-send-chevron">
                <ChevronDown size={14} strokeWidth={2} color="#E6DEDE" />
              </button>
            </div>
            <span className="adp-draft-saved">Draft Saved</span>
          </div>

          <div className="adp-footer-right">
            <button className="adp-footer-icon-btn" title="Schedule">
              <Calendar size={16} strokeWidth={1.4} color="#5A5A5A" />
            </button>
            <button className="adp-footer-icon-btn" title="Attach">
              <Paperclip size={16} strokeWidth={1.4} color="#5A5A5A" />
            </button>
          </div>
        </div>

        {/* ── close ── */}
        <button className="adp-close-btn" onClick={onClose}>
          <X size={14} strokeWidth={1.8} color="#5E5E5E" />
        </button>
      </div>
    </div>
  );
};

export default AutoDraftPanel;
