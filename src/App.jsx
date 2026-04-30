import React, { useState, useEffect } from 'react';
import { 
  Copy, Check, ChevronLeft, Pencil, Trash2, ExternalLink, Play, RefreshCw, Sun, Moon 
} from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Composer from './components/Composer/Composer';
import ModelSelector from './components/ModelSelector/ModelSelector';
import AttachmentBlock from './components/AttachmentBlock/AttachmentBlock';
import ConversationMessage from './components/ConversationMessage/ConversationMessage';
import AIInteractionSection from './components/AIResponse/AIInteractionSection';
import ResponseAttribution from './components/AIResponse/ResponseAttribution';
import ResponseActions from './components/AIResponse/ResponseActions';
import ResponseText from './components/AIResponse/ResponseText';
import ResponseOrderedList from './components/AIResponse/ResponseOrderedList';
import ResponseUnorderedList from './components/AIResponse/ResponseUnorderedList';
import ResponseContentBlock from './components/AIResponse/ResponseContentBlock';
import MentionsMenu from './components/MentionsMenu/MentionsMenu';
import HomeSuggestionCard from './components/HomeSuggestionCard/HomeSuggestionCard';
import AIVisualCard from './components/AIVisualCard/AIVisualCard';
import HomeSuggestionPrompt from './components/HomeSuggestionPrompt/HomeSuggestionPrompt';
import BubbleAttachment from './components/BubbleAttachment/BubbleAttachment';
import SidebarRow from './components/SidebarRow/SidebarRow';
import SidebarMenu from './components/SidebarMenu/SidebarMenu';
import HistoryMenu from './components/SidebarMenu/HistoryMenu';
import SettingsMenu, { ConnectorsMenu } from './components/SettingsMenu/SettingsMenu';
import RecentBlock, { RecentBlockGroup, BrandIcon } from './components/RecentBlock/RecentBlock';
import ActivityColumn from './components/RecentBlock/ActivityColumn';
import HomePage from './components/HomePage/HomePage';
import OnboardingFlow from './components/OnboardingFlow/OnboardingFlow';

import composerSource from './components/Composer/Composer.jsx?raw';
import composerCss from './components/Composer/Composer.css?raw';
import modelSelectorSource from './components/ModelSelector/ModelSelector.jsx?raw';
import modelSelectorCss from './components/ModelSelector/ModelSelector.css?raw';
import attachmentBlockSource from './components/AttachmentBlock/AttachmentBlock.jsx?raw';
import attachmentBlockCss from './components/AttachmentBlock/AttachmentBlock.css?raw';
import conversationMessageSource from './components/ConversationMessage/ConversationMessage.jsx?raw';
import conversationMessageCss from './components/ConversationMessage/ConversationMessage.css?raw';
import aiInteractionSource from './components/AIResponse/AIInteractionSection.jsx?raw';
import aiInteractionCss from './components/AIResponse/AIResponse.css?raw';
import attributionSource from './components/AIResponse/ResponseAttribution.jsx?raw';
import textSource from './components/AIResponse/ResponseText.jsx?raw';
import orderedListSource from './components/AIResponse/ResponseOrderedList.jsx?raw';
import unorderedListSource from './components/AIResponse/ResponseUnorderedList.jsx?raw';
import contentBlockSource from './components/AIResponse/ResponseContentBlock.jsx?raw';
import mentionsMenuSource from './components/MentionsMenu/MentionsMenu.jsx?raw';
import mentionsMenuCss from './components/MentionsMenu/MentionsMenu.css?raw';
import aiVisualCardSource from './components/AIVisualCard/AIVisualCard.jsx?raw';
import aiVisualCardCss from './components/AIVisualCard/AIVisualCard.css?raw';
import homeSuggestionSource from './components/HomeSuggestionPrompt/HomeSuggestionPrompt.jsx?raw';
import homeSuggestionCss from './components/HomeSuggestionPrompt/HomeSuggestionPrompt.css?raw';
import appAttributionSource from './components/AppAttribution/AppAttribution.jsx?raw';
import appAttributionCss from './components/AppAttribution/AppAttribution.css?raw';
import bubbleAttachmentSource from './components/BubbleAttachment/BubbleAttachment.jsx?raw';
import bubbleAttachmentCss from './components/BubbleAttachment/BubbleAttachment.css?raw';
import sidebarRowSource from './components/SidebarRow/SidebarRow.jsx?raw';
import sidebarRowCss from './components/SidebarRow/SidebarRow.css?raw';
import sidebarMenuSource from './components/SidebarMenu/SidebarMenu.jsx?raw';
import sidebarMenuCss from './components/SidebarMenu/SidebarMenu.css?raw';
import settingsMenuSource from './components/SettingsMenu/SettingsMenu.jsx?raw';
import settingsMenuCss from './components/SettingsMenu/SettingsMenu.css?raw';
import recentBlockSource from './components/RecentBlock/RecentBlock.jsx?raw';
import recentBlockCss from './components/RecentBlock/RecentBlock.css?raw';
import activityColumnSource from './components/RecentBlock/ActivityColumn.jsx?raw';

import AppAttribution, { ThinkingHeader, ThoughtDone, ThinkingSubStep, ProcessingChip, ReasoningStream, RSHeading, RSPara, RSOList, RSUList } from './components/AppAttribution/AppAttribution';
import './App.css';

const Home = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-home"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const BarChart2 = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bar-chart-2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
const Zap = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const Mail = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94(removed)5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;

const CopyButton = ({ code }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className="quick-copy-btn" onClick={handleCopy}>
      {copied ? <Check size={14} /> : <Copy size={14} />}
      <span>{copied ? 'Copied' : 'Copy Code'}</span>
    </button>
  );
};

const CodeBox = ({ code }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="code-box-container">
      <button className="copy-btn-icon" onClick={handleCopy} title="Copy code">
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      <SyntaxHighlighter 
        language="javascript" 
        style={vscDarkPlus}
        customStyle={{
          padding: '24px',
          borderRadius: '12px',
          fontSize: '13px',
          backgroundColor: 'var(--surface-primary)',
          border: '1px solid var(--border-faint)',
          maxHeight: '400px'
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

const DEMO_ITEMS = [
  { type: 'notion', name: 'Design project - Agent automation' },
  { type: 'linear', name: 'Agent automation' },
];

const DEMO_REASONING_CONTENT = [
  <RSHeading>Revising Component Design</RSHeading>,
  <RSPara>Diving into updating the Chat Component using the detailed CSS. Focusing on structural aspects first to ensure the foundation is solid before integrating finer stylistic details.</RSPara>,
  <RSHeading>Analyzing New Design Specs</RSHeading>,
  <RSUList items={[
    'Main container has new dimensions and padding',
    'Content section now houses Alert Message and Alert Reason',
    'Defined height for response cards',
    'AI label and icons remain with specific color codes',
  ]} />,
  <RSHeading>Calculating Dimensions</RSHeading>,
  <RSOList items={[
    'Re-examine heights for the Response Cards section',
    'Triple-check padding values for the total 202px container height',
    'Note the hidden sparkles-fill vector and alarm icon header actions',
    "Confirm the Action's height and total",
  ]} />,
  <RSHeading>Resolving Height Discrepancies</RSHeading>,
  <RSPara>Wrestling with conflicting height values — how the Content section's designated 130px conflicts with the individual heights of header, response cards, and actions. Optimizing based on visual spacing and provided color and font tokens.</RSPara>,
];

// 0: thinking | 1: reading label | 2: card1 | 3: card2 | 4: reading done | 5: reasoning active | 6: reasoning done
const STEP_DURATIONS = [1800, 900, 800, 1000, 800, 6500, 3000];

const OrchestrationDemo = () => {
  const step = React.useRef(0);
  const [uiStep, setUiStep] = React.useState(0);

  React.useEffect(() => {
    let timer;
    const advance = () => {
      const next = (step.current + 1) % (STEP_DURATIONS.length + 1);
      step.current = next;
      setUiStep(next);
      timer = setTimeout(advance, STEP_DURATIONS[next % STEP_DURATIONS.length]);
    };
    timer = setTimeout(advance, STEP_DURATIONS[0]);
    return () => clearTimeout(timer);
  }, []);

  const numCards     = Math.min(Math.max(0, uiStep - 1), DEMO_ITEMS.length);
  const readingDone     = uiStep >= 4;
  const showReasoning   = uiStep >= 5;
  const reasoningDone   = uiStep >= 6;

  return (
    <AppAttribution>
      <ThinkingHeader label="Thinking" isExpanded={true} />
      {uiStep >= 1 && (
        <div className="sub-steps-rail">
          <div key="reading" style={{ animation: 'substep-enter 0.35s ease forwards' }}>
            <ThinkingSubStep
              label="Reading 2 attachments"
              items={readingDone ? DEMO_ITEMS : DEMO_ITEMS.slice(0, numCards)}
              isDone={readingDone}
            />
          </div>
          {showReasoning && (
            <div key="reasoning" style={{ animation: 'substep-enter 0.35s ease forwards' }}>
              <ReasoningStream isDone={reasoningDone} sections={DEMO_REASONING_CONTENT} />
            </div>
          )}
        </div>
      )}
    </AppAttribution>
  );
};

const MOCK_ACTIVITY_DATA = {
  upcoming: [
    { title: "Stefan, Joseph", isLink: true, linkText: "Join", date: "April 12", type: "meet" },
    { title: "Weekly sync with George", desc: "12 AM", date: "April 14", type: "calendar" }
  ],
  toolNotifications: [
    { title: "Slack intake #newprospects", desc: "Incoming slack message", date: "April 20", type: "slack" }
  ],
  recentFiles: [
    { title: "Landing page : Libra Design Documentation", desc: "PDF", date: "2d ago", type: "doc" }
  ]
};

const ActivityColumnShowcase = () => {
  return (
    <div className="activity-column-showcase" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div className="showcase-section">
        <div className="showcase-header" style={{ marginBottom: '24px' }}>
          <h4 style={{ color: 'var(--text-tertiary)', fontSize: '16px', fontWeight: '400', margin: 0 }}>Recent Activity Feed</h4>
        </div>
        
        <div className="showcase-demo-container" style={{ padding: '0px', background: 'transparent', width: 'fit-content' }}>
           <ActivityColumn data={MOCK_ACTIVITY_DATA} />
        </div>

        <div style={{ marginTop: '24px' }}>
          <h5 style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '12px' }}>USAGE</h5>
          <CodeBox code={`<ActivityColumn data={activityData} />`} />
        </div>
      </div>
    </div>
  );
};

const IconsShowcase = () => {
  return (
    <div className="icons-showcase" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div className="showcase-section">
        <div className="showcase-header" style={{ marginBottom: '24px' }}>
          <h4 style={{ color: 'var(--text-tertiary)', fontSize: '16px', fontWeight: '400', margin: 0 }}>Industrial Icons</h4>
        </div>
        
        <div className="icon-grid-container" style={{ 
          display: 'flex',
          gap: '40px',
          padding: '16px 0'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <BrandIcon type="calendar" />
            <span style={{ color: 'var(--text-faint)', fontSize: '10px', fontWeight: '600', letterSpacing: '0.05em' }}>CALENDAR</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <BrandIcon type="slack" />
            <span style={{ color: 'var(--text-faint)', fontSize: '10px', fontWeight: '600', letterSpacing: '0.05em' }}>TOOL NOTIFICATIONS</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <BrandIcon type="doc" />
            <span style={{ color: 'var(--text-faint)', fontSize: '10px', fontWeight: '600', letterSpacing: '0.05em' }}>DOCUMENT</span>
          </div>
        </div>

        <div style={{ marginTop: '32px' }}>
          <h5 style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '12px' }}>USAGE</h5>
          <CodeBox code={`<BrandIcon type="calendar" />`} />
        </div>
      </div>
    </div>
  );
};

const SidebarRowShowcase = () => {
  const [activeMenuId, setActiveMenuId] = useState(null);

  return (
    <div className="sidebar-row-showcase-container" style={{ display: 'flex', flexDirection: 'row', gap: '64px', width: '100%', maxWidth: '1100px', alignItems: 'flex-start' }}>
      {/* Column 1: Primary Navigation */}
      <div className="showcase-section" style={{ flex: 1 }}>
        <h4 style={{ color: 'var(--text-tertiary)', fontSize: '16px', fontWeight: '400', marginBottom: '20px' }}>Primary Navigation</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxWidth: '238px', marginBottom: '20px' }}>
          <SidebarRow icon={<Home size={15} />} label="Home" isSelected={true} />
          <SidebarRow icon={<BarChart2 size={15} />} label="Arc" />
          <SidebarRow icon={<Zap size={15} />} label="Workflow" />
        </div>
        <CodeBox code={`<SidebarRow \n  icon={<Home size={15} />} \n  label="Home" \n  isSelected={true} \n/>`} />
      </div>

      {/* Column 2: History Threads */}
      <div className="showcase-section" style={{ flex: 1 }}>
        <h4 style={{ color: 'var(--text-tertiary)', fontSize: '16px', fontWeight: '400', marginBottom: '20px' }}>Conversation Threads</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '20px', maxWidth: '238px' }}>
          <SidebarRow 
            label="hi, what's up" 
            showMore={true} 
            isMenuOpen={activeMenuId === 't1'}
            onMenuToggle={(isOpen) => setActiveMenuId(isOpen ? 't1' : null)}
          />
          <SidebarRow 
            label="improve home page" 
            showMore={true} 
            isMenuOpen={activeMenuId === 't2'}
            onMenuToggle={(isOpen) => setActiveMenuId(isOpen ? 't2' : null)}
          />
          <SidebarRow 
            label="document summary" 
            showMore={true} 
            isMenuOpen={activeMenuId === 't3'}
            onMenuToggle={(isOpen) => setActiveMenuId(isOpen ? 't3' : null)}
          />
        </div>
        <CodeBox code={`<SidebarRow \n  label="Conversation Title" \n  showMore={true} \n  isMenuOpen={isOpen} \n  onMenuToggle={setIsOpen} \n/>`} />
      </div>

      {/* Column 3: Context Actions */}
      <div className="showcase-section" style={{ flex: 1 }}>
        <h4 style={{ color: 'var(--text-tertiary)', fontSize: '16px', fontWeight: '400', marginBottom: '20px' }}>Action Controls</h4>
        <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '20px', position: 'relative', height: '220px' }}>
          <div className="thread-options-menu-root" style={{ position: 'relative', animation: 'none', width: '192px' }}>
            <div className="thread-options-container">
              <div className="options-items-list">
                <div className="option-nav-item">
                  <div className="option-item-icon-box"><Pencil size={16} /></div>
                  <div className="option-item-content"><span className="option-item-label">Rename</span></div>
                </div>
                <div className="option-nav-item">
                  <div className="option-item-icon-box"><ExternalLink size={16} /></div>
                  <div className="option-item-content"><span className="option-item-label">Open in New Tab</span></div>
                </div>
                <div className="option-nav-item is-danger">
                  <div className="option-item-icon-box"><Trash2 size={16} /></div>
                  <div className="option-item-content"><span className="option-item-label">Move to Trash</span></div>
                </div>
                <div className="option-divider-item" />
                <div className="option-metadata-section">
                  <div className="metadata-line is-caption">Last edited by Gabriel</div>
                  <div className="metadata-line is-caption">Apr 17, 2026, 3:22 AM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CodeBox code={`<ThreadOptionsMenu \n  onClose={close} \n  anchorRect={rect} \n/>`} />
      </div>
    </div>
  );
};

const AIInteractionShowcase = () => {
  const [phase, setPhase] = useState('idle'); // idle, sent, thinking, typing, finished
  const [userText, setUserText] = useState('');
  const [activeStep, setActiveStep] = useState(0); // 1, 2
  const [step1Done, setStep1Done] = useState(false);
  const [streamDone, setStreamDone] = useState(false);
  const [isOverallDone, setIsOverallDone] = useState(false);
  const [isStopped, setIsStopped] = useState(false);
  const [isManuallyExpanded, setIsManuallyExpanded] = useState(false);
  const [visibleWords, setVisibleWords] = useState(0);

  const fullText = "Libra AI projects help you centralize and automate complex workflows. By indexing your local files and connecting to your team's cloud storage, it provides a unified context for every interaction.";
  const words = fullText.split(' ');

  const handleSend = (text) => {
    setUserText(text);
    setPhase('sent');
    
    setTimeout(() => {
      setPhase('thinking');
      
      // Delay before the first inner state appears
      setTimeout(() => {
        setActiveStep(1);
        
        setTimeout(() => {
          setStep1Done(true); // Inner Collapse
          
          // Step 2: Reasoning Stream (Deep Thought)
          setTimeout(() => {
            setActiveStep(2);
            
            // Allow stream to run (auto-scrolls inside)
            setTimeout(() => {
              setStreamDone(true); // Inner Collapse
              
              // Phase 3: Final Pivot to Response (Synchronized)
              setTimeout(() => {
                setIsOverallDone(true); // Full Block Collapse to "Thought"
                setPhase('typing');   // Response Stream Start
                
                let count = 0;
                const interval = setInterval(() => {
                  count++;
                  setVisibleWords(count);
                  if (count >= words.length) {
                    clearInterval(interval);
                    setTimeout(() => setPhase('finished'), 400);
                  }
                }, 25);
              }, 300); // Tight delay after inner collapse before summary anchor
            }, 3500);
          }, 400); // Gap after step 1 collapse
        }, 1600);
      }, 800); // Delay between "Thinking" header and Step 1
    }, 600);
  };

  const handleStop = () => {
    setIsStopped(true);
    setIsOverallDone(true);
    setPhase('finished');
  };

  const handleReset = () => {
    setPhase('idle');
    setActiveStep(0);
    setStep1Done(false);
    setStreamDone(false);
    setIsOverallDone(false);
    setIsStopped(false);
    setIsManuallyExpanded(false);
    setVisibleWords(0);
    setUserText('');
  };

  const streamSections = [
    <RSPara>Analyzing the local workspace structure and identifying core automation nodes...</RSPara>,
    <RSUList items={["authentication-provider.js", "logic-orchestrator.py", "integration-hub.ts"]} />,
    <RSPara>Found 3 high-confidence connectors. Synthesizing unified context for the team workflow.</RSPara>,
    <RSPara>Finalizing project-aware mapping logic...</RSPara>
  ];

  const headerLabel = isOverallDone ? "Thought for 6.2s" : "Thinking";

  return (
    <div className="ai-interaction-section" style={{ height: 'auto', minHeight: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      <div className="response-container">
        {(phase !== 'idle') && (
          <div style={{ width: '100%' }}>
             <ConversationMessage text={userText} isEntering={true} />
          </div>
        )}

        {(phase === 'thinking' || phase === 'typing' || phase === 'finished') && (
          <div className="ai-response-block" style={{ marginTop: '24px' }}>
            
            <AppAttribution>
               <ThinkingHeader 
                 label={headerLabel} 
                 isExpanded={!isOverallDone || isManuallyExpanded} 
                 isDone={isOverallDone}
                 isStopped={isStopped}
                 onToggle={() => isOverallDone && setIsManuallyExpanded(!isManuallyExpanded)}
                 onStop={handleStop}
               />
               
               <div className={`collapsible-wrapper ${(!isOverallDone || isManuallyExpanded) ? 'is-open' : ''}`}>
                 <div className="collapsible-inner">
                   <div className="reasoning-inner-rail">
                     {activeStep >= 1 && (
                       <ThinkingSubStep 
                         label="Checking integrations" 
                         isDone={step1Done} 
                         items={[
                           { type: 'github', name: 'main_repo' },
                           { type: 'slack', name: '#libra-dev' }
                         ]}
                       />
                     )}
                     {activeStep >= 2 && (
                       <ReasoningStream 
                         sections={streamSections} 
                         isDone={streamDone} 
                       />
                     )}
                   </div>
                 </div>
               </div>
            </AppAttribution>

            {(phase === 'typing' || phase === 'finished') && (
              <div style={{ animation: 'fade-in 0.5s ease', width: '100%', marginTop: '2px' }}>
                <div className="response-text-strip" style={{ marginTop: '0px' }}>
                  <p className="response-text-zinc">
                    {words.slice(0, visibleWords).join(' ')}
                  </p>
                </div>
              </div>
            )}

            {phase === 'finished' && (
              <div style={{ animation: 'action-reveal-from-top 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards', marginTop: '0px' }}>
                <ResponseActions />
              </div>
            )}
          </div>
        )}

        {phase === 'idle' && (
          <div className="item-preview-fullscreen" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', color: 'var(--surface-interactive-hover)', fontSize: '14px', fontStyle: 'italic', textAlign: 'center' }}>
            Type a message below to start the <br/> orchestrated reasoning & response simulation...
          </div>
        )}
      </div>

      <div className="composer-footer-container" style={{ marginTop: 'auto', paddingBottom: '0px' }}>
        <Composer onSend={handleSend} menuDirection="up" />
      </div>

      {phase !== 'idle' && (
        <button onClick={handleReset} className="quick-copy-btn" style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 100 }}>
          <RefreshCw size={14} /> Clear
        </button>
      )}

      <style>{`
        .reasoning-inner-rail {
          padding-top: 4px;
          display: flex;
          flex-direction: column;
          gap: 0px;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes action-reveal-from-top {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const componentsData = [
  {
    id: 'mentions-menu',
    name: 'Mentions Menu',
    description: 'A sophisticated stone-themed popover for @mentions, featuring industrial minimalist sections for recents and contacts.',
    component: <MentionsMenu />,
    source: `/* MentionsMenu.jsx */\n${mentionsMenuSource}\n\n/* MentionsMenu.css */\n${mentionsMenuCss}`
  },
  {
    id: 'ai-visual-card',
    name: 'AI Visual Card',
    description: 'A high-fidelity industrial card for displaying AI-generated content summaries, optimized for emails and code blocks.',
    component: <AIVisualCard />,
    source: `/* AIVisualCard.jsx */\n${aiVisualCardSource}\n\n/* AIVisualCard.css */\n${aiVisualCardCss}`
  },
  {
    id: 'attachment-block',
    name: 'Attachment Block',
    description: 'A Composer attachment link item displaying a custom stroke glow loop on mount.',
    component: <AttachmentBlock />,
    source: `/* AttachmentBlock.jsx */\n${attachmentBlockSource}\n\n/* AttachmentBlock.css */\n${attachmentBlockCss}`
  },
  {
    id: 'model-selector',
    name: 'Model Selector',
    description: 'A popover menu to switch AI models, featuring intelligent hover state descriptions.',
    component: <ModelSelector />,
    source: `/* ModelSelector.jsx */\n${modelSelectorSource}\n\n/* ModelSelector.css */\n${modelSelectorCss}`
  },
  {
    id: 'bubble-attachment',
    name: 'Bubble Attachment',
    description: 'A compact (32px high) attachment variant optimized for display within message bubbles and conversational threads.',
    component: <BubbleAttachment />,
    source: `/* BubbleAttachment.jsx */\n${bubbleAttachmentSource}\n\n/* BubbleAttachment.css */\n${bubbleAttachmentCss}`
  },
  {
    id: 'icons',
    name: 'Icons',
    description: 'Standalone industrial brand frames for events, files, and tools.',
    component: <IconsShowcase />,
    source: `/* RecentBlock.jsx */\n${recentBlockSource}\n\n/* RecentBlock.css */\n${recentBlockCss}`
  },
  {
    id: 'activity',
    name: 'Recent Activity Feed',
    description: 'Tiered activity feed for upcoming, notifications, and files.',
    component: <ActivityColumnShowcase />,
    source: `/* RecentBlock.jsx */\n${recentBlockSource}\n\n/* RecentBlock.css */\n${recentBlockCss}\n\n/* ActivityColumn.jsx */\n${activityColumnSource}`
  },
  {
    id: 'sidebar-row',
    name: 'Sidebar Rows',
    description: 'The industrial maritime logic for all navigational nodes, supporting icon-led primary tools, text-only conversation threads, and context-aware action menus.',
    component: <SidebarRowShowcase />,
    source: `/* SidebarRow.jsx */\n${sidebarRowSource}\n\n/* SidebarRow.css */\n${sidebarRowCss}`
  },
  {
    id: 'sidebar-menu',
    name: 'Sidebar Menu',
    description: 'The complete navigational sidebar assembly — populated with thread history and empty state variant (no chats yet).',
    component: (
      <div style={{ padding: '20px', height: '1000px', display: 'flex', justifyContent: 'center', gap: '32px' }}>
        <SidebarMenu />
        <SidebarMenu items={[]} />
      </div>
    ),
    source: `/* SidebarMenu.jsx */\n${sidebarMenuSource}\n\n/* SidebarMenu.css */\n${sidebarMenuCss}`
  },
  {
    id: 'composer',
    name: 'Composer',
    description: 'The primary input section with multi-model support and integrated attachment handling.',
    component: <Composer />,
    source: `/* Composer.jsx */\n${composerSource}\n\n/* Composer.css */\n${composerCss}`
  },
  {
    id: 'conversation-message',
    name: 'Conversation Message',
    description: 'Highly interactive user message bubble with stacking attachment cluster logic.',
    component: <ConversationMessage />,
    source: `/* ConversationMessage.jsx */\n${conversationMessageSource}\n\n/* ConversationMessage.css */\n${conversationMessageCss}`
  },
  {
    id: 'response-attribution',
    name: 'App Attribution Block',
    description: 'A layout for attribution text, typically used to show context or source labeling.',
    component: <ResponseAttribution />,
    source: attributionSource
  },
  {
    id: 'response-text',
    name: 'Response Text',
    description: 'Standardized paragraph component for AI responses.',
    component: <ResponseText />,
    source: textSource
  },
  {
    id: 'ordered-list',
    name: 'Ordered List',
    description: 'A standardized numbered list item layout.',
    component: <ResponseOrderedList />,
    source: orderedListSource
  },
  {
    id: 'unordered-list',
    name: 'Unordered List',
    description: 'A standardized bulleted list item layout.',
    component: <ResponseUnorderedList />,
    source: unorderedListSource
  },
  {
    id: 'response-content-block',
    name: 'Response Content Block',
    description: 'Composite block wrapper for text and list primitives.',
    component: <ResponseContentBlock />,
    source: contentBlockSource
  },
  {
    id: 'home-suggestion',
    name: 'Home Suggestion',
    description: 'High-fidelity prompt suggestion cards indexed by workflow categories like Automate, Analyze, and Summarize.',
    component: <HomeSuggestionPrompt />,
    source: `/* HomeSuggestionPrompt.jsx */\n${homeSuggestionSource}\n\n/* HomeSuggestionPrompt.css */\n${homeSuggestionCss}`
  },
  {
    id: 'interaction-components',
    name: 'Interaction Layout',
    description: 'A higher-fidelity simulation of the AI message lifecycle, featuring bubble slide-in, word-by-word streaming, and sequential control reveals.',
    component: <AIInteractionShowcase />,
    source: `/* Full Lifecycle Simulation */\n<AIInteractionShowcase />`
  },
  {
    id: 'thinking-header',
    name: 'Thinking Header',
    description: 'The primary AI status bar with animated constellation icon and live elapsed timer.',
    component: (
      <div style={{ padding: '40px', width: '100%', maxWidth: '540px' }}>
        <ThinkingHeader label="Thinking" isExpanded={true} />
      </div>
    ),
    source: `/* AppAttribution.jsx */\n${appAttributionSource}\n\n/* AppAttribution.css */\n${appAttributionCss}`
  },
  {
    id: 'thinking-substep',
    name: 'Thinking Sub-Step',
    description: 'A modular reasoning step that supports indented lists of processing chips and smooth content expansion.',
    component: (
      <div style={{ padding: '40px', width: '100%', maxWidth: '540px' }}>
        <ThinkingSubStep label="Reading 2 attachments" items={[
          { type: 'notion', name: 'Design project' },
          { type: 'linear', name: 'Sprint goals' },
        ]} />
      </div>
    ),
    source: `/* AppAttribution.jsx */\n${appAttributionSource}\n\n/* AppAttribution.css */\n${appAttributionCss}`
  },
  {
    id: 'reasoning-stream',
    name: 'Reasoning Stream',
    description: 'A self-scrolling text block for progressive AI reasoning streaming with edge-fade masking.',
    component: (
      <div style={{ padding: '40px', width: '100%', maxWidth: '540px' }}>
        <ReasoningStream sections={DEMO_REASONING_CONTENT.slice(0, 3)} />
      </div>
    ),
    source: `/* AppAttribution.jsx */\n${appAttributionSource}\n\n/* AppAttribution.css */\n${appAttributionCss}`
  },
  {
    id: 'processing-chip',
    name: 'Processing Chip',
    description: 'A compact, favicon-styled card used for identifying source materials (Notion, Figma, Slack, etc.).',
    component: (
      <div style={{ padding: '40px', display: 'flex', gap: '8px' }}>
        <ProcessingChip type="notion" name="Product Spec" />
        <ProcessingChip type="figma" name="Design V2" />
        <ProcessingChip type="slack" name="#general" />
      </div>
    ),
    source: `/* AppAttribution.jsx */\n${appAttributionSource}\n\n/* AppAttribution.css */\n${appAttributionCss}`
  },
  {
    id: 'home-suggestion-card',
    name: 'Home Suggestion Card',
    description: 'A high-fidelity interaction node featuring a premium logo-mosaic for identifying cross-app workflows.',
    component: (
      <div style={{ padding: '40px', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        <HomeSuggestionCard 
          title="Analyze performance trends" 
          subtitle="Visualize growth and engagement metrics across platforms."
          imageUrl="/UIs/chart-prev.png"
        />
        <HomeSuggestionCard 
          title="Review all Visual Cards" 
          subtitle="Consolidate all auto-generated summaries into a single view."
          imageUrl="/UIs/slides-prev.png"
        />
        <HomeSuggestionCard 
          title="Sync workspace integrations" 
          subtitle="Map files and issues between Notion, Slack, and GitHub."
          logos={['notion', 'slack', 'github']}
        />
      </div>
    ),
    source: `/* HomeSuggestionCard.jsx */\nimport HomeSuggestionCard from './components/HomeSuggestionCard/HomeSuggestionCard';`
  },
  {
    id: 'reasoning-orchestration',
    name: 'Reasoning Orchestration',
    description: 'The full composite view showing the complete transition from active thinking to finalized thought history.',
    component: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', width: '100%', maxWidth: '1100px', padding: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'row', gap: '64px', width: '100%', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <h4 style={{ color: 'var(--text-tertiary)', fontSize: '16px', fontWeight: '400', marginBottom: '20px', lineHeight: '1.5' }}>Active Pipeline</h4>
            <OrchestrationDemo />
          </div>

          <div style={{ flex: 1 }}>
            <h4 style={{ color: 'var(--text-tertiary)', fontSize: '16px', fontWeight: '400', marginBottom: '20px', lineHeight: '1.5' }}>Completed History</h4>
            <AppAttribution>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <ThoughtDone totalTime="4s" />
                <ThoughtDone isStopped={true} />
              </div>
            </AppAttribution>
          </div>
        </div>
      </div>
    ),
    source: `/* AppAttribution.jsx */\n${appAttributionSource}\n\n/* AppAttribution.css */\n${appAttributionCss}`
  },
  {
    id: 'settings-menu',
    name: 'Settings Module',
    description: 'Industrial tiered popover system for workspace and connector management.',
    component: <div style={{ padding: '40px' }}><SettingsMenu onAddSourcesHover={() => {}} /></div>,
    source: `/* SettingsMenu.jsx */\n${settingsMenuSource}\n\n/* SettingsMenu.css */\n${settingsMenuCss}`
  },
  {
    id: 'home-page',
    name: 'Home Page',
    description: 'The primary dashboard view featuring a personalized greeting, centralized composer, and contextual workflow suggestions.',
    component: <HomePage />,
    source: `/* HomePage.jsx */\n// Import HomePage from './components/HomePage/HomePage';\n<HomePage />`
  },
  {
    id: 'onboarding-flow',
    name: 'Onboarding Flow',
    description: 'A premium, multi-step onboarding experience featuring smooth transitions and industrial design tokens.',
    component: <OnboardingFlow />,
    source: `/* OnboardingFlow.jsx */\n// Import OnboardingFlow from './components/OnboardingFlow/OnboardingFlow';\n<OnboardingFlow />`
  }
];


function App() {
  const [activeId, setActiveId] = useState(null);
  const activeComponent = componentsData.find(c => c.id === activeId);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('is-dark');
      document.body.classList.remove('is-light-mode');
    } else {
      document.body.classList.add('is-light-mode');
      document.body.classList.remove('is-dark');
    }
  }, [darkMode]);

  return (
    <div className="app-layout">
      <header className="top-header" style={{
        ...(['home-page', 'onboarding-flow'].includes(activeId) ? { display: 'none' } : {}),
        ...(['home-page', 'onboarding-flow'].includes(activeId) ? { justifyContent: 'center' } : {})
      }}>
        <div className="header-left" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          ...(activeId === 'home-page' ? { position: 'absolute', left: '50%', transform: 'translateX(-50%)' } : {})
        }}>
          <h1 onClick={() => setActiveId(null)} style={{ cursor: 'pointer' }}>Libra UI</h1>
          {activeId && (
            <>
              <div style={{ width: '1px', height: '14px', background: 'var(--surface-tertiary)' }} />
              <button className="back-lib-btn" onClick={() => setActiveId(null)}>
                Back
              </button>
            </>
          )}
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <button 
            className="theme-toggle-btn" 
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} color="var(--text-faint)" />}
          </button>
        </div>
      </header>

      <main className={`main-content ${activeId ? 'detail-mode' : ''} ${activeId === 'interaction-components' ? 'is-interaction' : ''} ${activeId === 'reasoning-orchestration' ? 'is-orchestration' : ''} ${['home-page', 'onboarding-flow'].includes(activeId) ? 'is-full-width' : ''}`}>
        {!activeComponent ? (
          <div className="home-view">
            <h2 className="home-title">Components Library</h2>
            <p className="home-subtitle">
              Browse the complete collection of high-fidelity Libra AI components and primitives.
            </p>
            <div className="components-grid">
              {componentsData.map(comp => (
                <div key={comp.id} className="component-link" onClick={() => setActiveId(comp.id)}>
                  {comp.name}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="detail-view">
            <div className="item-preview-fullscreen">
              <div className="showcase-component-wrapper">
                {activeComponent.component}
              </div>
            </div>
            
            <div className="below-the-fold">
              {['home-page', 'onboarding-flow'].includes(activeId) && (
                <section className="component-info-section" style={{ borderBottom: '1px solid var(--surface-tertiary)', marginBottom: '40px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '20px' }}>
                    <h1 onClick={() => setActiveId(null)} style={{ cursor: 'pointer', fontSize: '16px', margin: 0, color: 'var(--text-tertiary)' }}>Libra UI</h1>
                    <div style={{ width: '1px', height: '14px', background: 'var(--surface-tertiary)' }} />
                    <button className="back-lib-btn" onClick={() => setActiveId(null)}>Back</button>
                  </div>
                </section>
              )}
              <section className="component-info-section">
                <h2 className="item-name">{activeComponent.name}</h2>
                <p className="item-desc">{activeComponent.description}</p>
                <div className="item-actions">
                  <CopyButton code={activeComponent.source} />
                </div>
              </section>

              <div className="detail-code-section">
                <h3 className="section-title">Source Code</h3>
                <CodeBox code={activeComponent.source} />
              </div>
              
              {activeId === 'sidebar-menu' && (
                <div style={{ marginTop: '60px', borderTop: '1px solid var(--surface-secondary)', paddingTop: '40px' }}>
                  <h3 className="section-title" style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Sidebar Menu (Empty State)</h3>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <SidebarMenu items={[]} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


export default App;
