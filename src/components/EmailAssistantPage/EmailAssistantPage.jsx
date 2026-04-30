import React, { useState } from 'react';
import { PanelRight, Ban, Tag, Archive, ArrowRight, ChevronsUpDown, ArrowUpRight } from 'lucide-react';
import { ConstellationIcon } from '../AppAttribution/AppAttribution';
import AutoDraftPanel from './AutoDraftPanel';
import './EmailAssistantPage.css';

/* ─── small inline SVG icons matching the Figma spec ─── */
const FilterAltIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M3 4.5h12M5.25 9h7.5M7.5 13.5h3" stroke="#727171" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
const SortIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 4h12M2 8h8M2 12h4" stroke="#727171" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M12 6l2 2-2 2" stroke="#727171" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const SettingsIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <circle cx="7.5" cy="7.5" r="5.5" stroke="#727171" strokeWidth="1.1" />
    <circle cx="7.5" cy="7.5" r="2" stroke="#727171" strokeWidth="1.1" />
  </svg>
);
const SignatureIcon = ({ color = '#DB8353', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none">
    <path d="M6 7l6-4M11 11l2 3M3 11l2 3" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 13h12" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 4l8 8M12 4l-8 8" stroke="#5B5651" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
const ActionRequiredIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 2v8" stroke="#E12F2F" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="8" cy="13" r="1" fill="#E12F2F" />
  </svg>
);
const TimeSensitiveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="5.5" stroke="#DFA528" strokeWidth="1.1" />
    <path d="M8 5v3l2 1.5" stroke="#DFA528" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="5.5" stroke="#3A7FFF" strokeWidth="1.1" />
    <path d="M8 7v4M8 5.5v.5" stroke="#3A7FFF" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/* ─── Filter pill ─── */
const FilterPill = ({ label, active, onClick }) => (
  <button
    className={`ea-filter-pill ${active ? 'ea-filter-pill--active' : ''}`}
    onClick={onClick}
  >
    {label}
  </button>
);

/* ─── Priority badge ─── */
/* ─── Priority label tag ─── */
const PRIORITY_TAG_MAP = {
  'action-required': {
    label: 'Security Alert',
    className: 'ea-tag--red',
  },
  'time-sensitive': {
    label: 'Time Sensitive',
    className: 'ea-tag--amber',
  },
  'info': {
    label: 'FYI',
    className: 'ea-tag--cerulean',
  },
  'star': {
    label: 'Starred',
    className: 'ea-tag--orange',
  },
};

const PriorityTag = ({ type }) => {
  const cfg = PRIORITY_TAG_MAP[type] || PRIORITY_TAG_MAP['info'];
  return (
    <span className={`ea-priority-tag ${cfg.className}`}>
      {cfg.label}
    </span>
  );
};

/* ─── Mail Summary row ─── */
const MailRow = ({ mail, isHovered, onHover, onLeave, onReviewClick }) => (
  <div
    className={`ea-mail-row ${isHovered ? 'ea-mail-row--hovered' : ''} ${mail.isUnread ? 'ea-mail-row--unread' : ''}`}
    onMouseEnter={onHover}
    onMouseLeave={onLeave}
  >
    {/* LEFT — sender */}
    <div className="ea-mail-from">
      <span className="ea-mail-sender">{mail.sender}</span>
    </div>

    {/* CENTRE — subject + AI summary */}
    <div className="ea-mail-content">
      <div className="ea-mail-subject">{mail.subject}</div>
      <div className="ea-mail-ai-summary">
        <span className="ea-summary-header">{mail.summaryHeader}</span>
        <ul className="ea-summary-points">
          {mail.summaryPoints.map((pt, i) => (
            <li key={i} className="ea-summary-point">{pt}</li>
          ))}
        </ul>
      </div>
    </div>

    {/* RIGHT — time-slot (time/icons swap) + bottom review button */}
    <div className="ea-mail-actions-col">
      <div className="ea-mail-time-slot">
        <span className="ea-mail-time">{mail.time}</span>
        <div className="ea-action-icons">
          <button className="ea-action-icon-btn" title="Open">
            <PanelRight size={15} strokeWidth={1.6} />
          </button>
          <button className="ea-action-icon-btn" title="Ignore">
            <Ban size={15} strokeWidth={1.6} />
          </button>
          <button className="ea-action-icon-btn" title="Label">
            <Tag size={15} strokeWidth={1.6} />
          </button>
          <button className="ea-action-icon-btn" title="Archive">
            <Archive size={15} strokeWidth={1.6} />
          </button>
        </div>
      </div>
      <button className="ea-review-btn" onClick={(e) => { e.stopPropagation(); onReviewClick(mail); }}>
        Review Auto-Draft <ArrowRight size={13} strokeWidth={1.8} />
      </button>
    </div>
  </div>
);


/* ─── Divider ─── */
const Divider = () => <div className="ea-divider" />;

/* ─── Mock data ─── */
const PRIORITY_MAILS = [
  {
    id: 1,
    priority: 'action-required',
    sender: 'Google',
    subject: 'Security Alert — New sign-in',
    summaryHeader: 'Third-party app requested elevated Gmail & Drive access at 3:32 AM.',
    summaryPoints: [
      'Permission scope includes read, move, and delete — no secondary prompt.',
      'Access origin: Perplexity Connector, not initiated by you.',
      'Recommend revoking immediately from Google Account settings.',
    ],
    time: '1:42 PM',
    isUnread: true,
  },
  {
    id: 2,
    priority: 'time-sensitive',
    sender: 'Nathan Chan — Founder',
    subject: 'Re: Partnership Proposal — Deadline Today',
    summaryHeader: 'Co-marketing contract window closes at midnight — decision pending.',
    summaryPoints: [
      'Nathan is awaiting final confirmation on the revenue share split.',
      'No reply sent in the last 48 hours — follow-up is overdue.',
      'Contract auto-expires if unsigned by 11:59 PM tonight.',
    ],
    time: '11:18 AM',
    isUnread: true,
  },
  {
    id: 3,
    priority: 'action-required',
    sender: 'Stripe',
    subject: 'Action Required: Update payment method',
    summaryHeader: 'Pro plan renewal failed — service interruption in 24 hours.',
    summaryPoints: [
      'Card ending 4242 was declined during automatic renewal.',
      'All team members will lose access if billing is not updated.',
      'Update payment details in Stripe dashboard to restore.',
    ],
    time: '9:05 AM',
    isUnread: true,
  },
  {
    id: 4,
    priority: 'time-sensitive',
    sender: 'Linear — Workspace',
    subject: 'Sprint 14 review scheduled for today',
    summaryHeader: '6 open issues flagged for 3:00 PM review — 3 still unassigned.',
    summaryPoints: [
      'Issues LBR-214, LBR-219, LBR-223 have no owner assigned.',
      'Unassigned items roll over to Sprint 15 if not resolved before meeting.',
      'Review starts in ~4 hours.',
    ],
    time: '8:44 AM',
    isUnread: false,
  },
  {
    id: 5,
    priority: 'star',
    sender: 'Notion HQ',
    subject: 'Your Q2 workspace report is ready',
    summaryHeader: 'Q2 workspace activity summary across your team.',
    summaryPoints: [
      '142 new pages created, 1,280 total edits across all docs.',
      '3 new members onboarded — workspace growing 18% QoQ.',
      'Flagged by you for quarterly metrics review.',
    ],
    time: 'Yesterday',
    isUnread: false,
  },
  {
    id: 6,
    priority: 'info',
    sender: 'GitHub',
    subject: 'Dependabot alert: 2 vulnerabilities',
    summaryHeader: 'Critical & high severity vulnerabilities in libra-core dependencies.',
    summaryPoints: [
      'lodash@4.17.20 — Prototype pollution (CVE-2021-23337, Critical).',
      'axios@0.21.1 — SSRF vulnerability (CVE-2021-3749, High).',
      'Automated PR #47 is open — merge to resolve both.',
    ],
    time: 'Yesterday',
    isUnread: false,
  },
];

/* ─── Banners ─── */
const Banners = ({ showLeft, showRight, onCloseLeft, onCloseRight }) => {
  if (!showLeft && !showRight) return null;
  return (
    <div className="ea-banners-container">
      {showLeft && (
        <div className="ea-autolabel-banner">
          <div className="ea-autolabel-message">
            <div className="ea-autolabel-emoticon">
              <ConstellationIcon isStart={true} isDone={false} size={12} />
            </div>
            <div className="ea-autolabel-text">
              <span className="ea-autolabel-copy">Auto-labelled 18 emails</span>
            </div>
          </div>
          <button className="ea-autolabel-close" onClick={onCloseLeft} aria-label="Dismiss banner">
            <CloseIcon />
          </button>
        </div>
      )}

      {showRight && (
        <div className="ea-autodraft-banner">
          <div className="ea-autodraft-message">
            <span className="ea-autodraft-title">
              <ArrowUpRight size={13} strokeWidth={2} /> Enable auto draft
            </span>
            <span className="ea-autodraft-desc">
              — Get auto curated replies for important emails, so you can review, tweak, and send quickly.
            </span>
          </div>
          <button className="ea-autolabel-close" onClick={onCloseRight} aria-label="Dismiss banner">
            <CloseIcon />
          </button>
        </div>
      )}
    </div>
  );
};

/* ─── Group Header ─── */
const PRIORITY_GROUP_MAP = {
  'action-required': { label: 'Security Alert', headerClass: 'ea-group--red' },
  'time-sensitive': { label: 'Time Sensitive', headerClass: 'ea-group--amber' },
  'info': { label: 'FYI', headerClass: 'ea-group--cerulean' },
  'star': { label: 'Starred', headerClass: 'ea-group--orange' },
};

const GroupHeader = ({ type, isCollapsed, onToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cfg = PRIORITY_GROUP_MAP[type] || PRIORITY_GROUP_MAP['info'];

  return (
    <div className="ea-group-header-wrapper">
      <div 
        className="ea-group-header" 
        onClick={onToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={`ea-group-label ${cfg.headerClass}`}>
          <span>{cfg.label}</span>
        </div>
        <div className="ea-group-icon-area">
          {isCollapsed ? (
            <ChevronsUpDown size={14} color="#3F3F3F" />
          ) : isHovered ? (
            <span className="ea-group-collapse-text">Collapse</span>
          ) : null}
        </div>
      </div>
      <div className="ea-group-divider" />
    </div>
  );
};

/* ─── Main component ─── */
const EmailAssistantPage = ({ activeFilter = 'All' }) => {
  const [hoveredId, setHoveredId] = useState(null);
  const [showAutoLabelBanner, setShowAutoLabelBanner] = useState(true);
  const [showAutoDraftBanner, setShowAutoDraftBanner] = useState(true);
  const [activeDraft, setActiveDraft] = useState(null);
  const [collapsedGroups, setCollapsedGroups] = useState({
    'action-required': true,
    'time-sensitive': true,
    'star': true,
    'info': true
  });

  const toggleGroup = (priority) => {
    setCollapsedGroups(prev => ({
      ...prev,
      [priority]: !prev[priority]
    }));
  };

  const filteredMails = PRIORITY_MAILS.filter(mail => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Unread') return mail.isUnread;
    if (activeFilter === 'Action Required') return mail.priority === 'action-required';
    if (activeFilter === 'Time Sensitive') return mail.priority === 'time-sensitive';
    return true;
  });

  const groupedMails = filteredMails.reduce((acc, mail) => {
    if (!acc[mail.priority]) acc[mail.priority] = [];
    acc[mail.priority].push(mail);
    return acc;
  }, {});

  // Order of groups
  const GROUP_ORDER = ['action-required', 'time-sensitive', 'star', 'info'];

  return (
    <div className="ea-content">
      {/* Mail list */}
      <div className="ea-priority-list">
        {/* Banners */}
        <Banners 
          showLeft={showAutoLabelBanner}
          showRight={showAutoDraftBanner}
          onCloseLeft={() => setShowAutoLabelBanner(false)}
          onCloseRight={() => setShowAutoDraftBanner(false)}
        />

        {activeFilter === 'All' ? (
          GROUP_ORDER.map(priority => {
            const mailsInGroup = groupedMails[priority];
            if (!mailsInGroup || mailsInGroup.length === 0) return null;

            const isCollapsed = collapsedGroups[priority];

            return (
              <div key={priority} className="ea-mail-group">
                <GroupHeader 
                  type={priority} 
                  isCollapsed={isCollapsed} 
                  onToggle={() => toggleGroup(priority)} 
                />
                
                <div className={`ea-group-items-wrapper ${isCollapsed ? 'ea-group-items-wrapper--collapsed' : ''}`}>
                  <div className="ea-group-items">
                    {mailsInGroup.map((mail, idx) => (
                      <React.Fragment key={mail.id}>
                        <MailRow
                          mail={mail}
                          isHovered={hoveredId === mail.id || activeDraft?.id === mail.id}
                          onHover={() => setHoveredId(mail.id)}
                          onLeave={() => setHoveredId(null)}
                          onReviewClick={(m) => setActiveDraft(m)}
                        />
                        {idx < mailsInGroup.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="ea-mail-group" style={{ marginTop: '10px' }}>
            <div className="ea-group-items">
              {filteredMails.map((mail, idx) => (
                <React.Fragment key={mail.id}>
                  <MailRow
                    mail={mail}
                    isHovered={hoveredId === mail.id || activeDraft?.id === mail.id}
                    onHover={() => setHoveredId(mail.id)}
                    onLeave={() => setHoveredId(null)}
                    onReviewClick={(m) => setActiveDraft(m)}
                  />
                  {idx < filteredMails.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {filteredMails.length === 0 && (
          <div className="ea-empty-state">
            <span>No emails match this filter.</span>
          </div>
        )}
      </div>

      {activeDraft && (
        <AutoDraftPanel 
          sender={activeDraft.sender} 
          onClose={() => setActiveDraft(null)} 
        />
      )}
    </div>
  );
};

export default EmailAssistantPage;
