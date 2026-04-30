import React, { useState } from 'react';
import SidebarMenu from '../SidebarMenu/SidebarMenu';
import './OnboardingFlow.css';
import { 
  Search, 
  Sparkles, 
  Video, 
  MessageSquare, 
  Briefcase, 
  Camera, 
  Users, 
  Mail, 
  Mic, 
  HelpCircle,
  SquareArrowOutUpRight,
  Diamond,
  Square,
  Circle,
  Plug2,
  Activity,
  Plus
} from 'lucide-react';
import Step1Graphic from './Step1Graphic';

const FigmaIcon = () => (
  <svg width="14" height="14" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38H19V28.5Z" fill="#1ABCFE"/>
    <path d="M0 47.5C0 42.2533 4.2533 38 9.5 38C14.7467 38 19 42.2533 19 47.5C19 52.7467 14.7467 57 9.5 57C4.2533 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
    <path d="M19 0H9.5C4.2533 0 0 4.2533 0 9.5C0 14.7467 4.2533 19 9.5 19H19V0Z" fill="#F24E1E"/>
    <path d="M19 0H28.5C33.7467 0 38 4.2533 38 9.5C38 14.7467 33.7467 19 28.5 19H19V0Z" fill="#FF7262"/>
    <path d="M19 19H9.5C4.2533 19 0 23.2533 0 28.5C0 33.7467 4.2533 38 9.5 38H19V19Z" fill="#A259FF"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const SlackIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.527 2.527 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.527 2.527 0 0 1 2.521 2.521 2.527 2.527 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.958 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.527 2.527 0 0 1-2.52 2.521h-2.522V8.834zM17.687 8.834a2.527 2.527 0 0 1-2.521 2.521 2.527 2.527 0 0 1-2.521-2.521V2.522A2.528 2.528 0 0 1 15.166 0a2.528 2.528 0 0 1 2.521 2.522v6.312zM15.166 18.958a2.528 2.528 0 0 1 2.521 2.522A2.528 2.528 0 0 1 15.166 24a2.527 2.527 0 0 1-2.522-2.52v-2.522h2.522zM15.166 17.688a2.527 2.527 0 0 1-2.522-2.521 2.527 2.527 0 0 1 2.522-2.521h6.312A2.528 2.528 0 0 1 24 15.167a2.528 2.528 0 0 1-2.522 2.521h-6.312z" fill="#4A154B"/>
  </svg>
);

const NotionIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.459 4.208c.731.621.841.776.841 1.635v11.854c0 .736-.155.971-.841 1.48L3 20.301V4.519l1.459-.311zm15.42 15.634l-1.008-.435c-.419-.187-.643-.374-.643-.809V6.43c0-.311.224-.623.774-.871l.877-.404v14.687zm-2.413-16.141c.621.28 1.056.84 1.056 1.835v12.289c0 .778-.249 1.151-.933 1.431l-4.229 1.709-4.881-8.52V18.17c0 .902.342 1.213 1.088 1.555l1.057.497v1.12H10.1l-1.026-.466-4.57-1.897V4.768l4.476-1.741 4.757 8.365V5.576c0-.996-.404-1.462-1.057-1.742l-1.057-.466V2.247h5.271v1.454z"/>
  </svg>
);

const SketchIcon = () => (
  <svg width="12" height="12" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 32L32 192L256 480L480 192L256 32Z" fill="#FDB300"/>
    <path d="M256 32L160 192H352L256 32Z" fill="#EA6C00"/>
  </svg>
);

const AdobeXDIcon = () => (
  <svg width="12" height="12" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="512" height="512" rx="64" fill="#2E001F"/>
    <path d="M180 150L240 362H195L150 200L105 362H60L120 150H180Z" fill="#FF61F6"/>
    <path d="M280 150H340C400 150 440 190 440 256C440 322 400 362 340 362H280V150ZM340 312C375 312 390 290 390 256C390 222 375 200 340 200H330V312H340Z" fill="#FF61F6"/>
  </svg>
);

const InVisionIcon = () => (
  <svg width="12" height="12" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="256" cy="256" r="256" fill="#FF3366"/>
    <path d="M150 150V362H200V250L300 362H362V150H312V262L212 150H150Z" fill="white"/>
  </svg>
);

const OnboardingFlow = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [autoLabelEnabled, setAutoLabelEnabled] = useState(true);

  const validateEmail = (email) => {
    return /^\S+@\S+\.\S+$/.test(String(email).toLowerCase());
  };

  const isFormValid = name.trim().split(" ").length >= 2 && validateEmail(email);

  const [enabledFeatures, setEnabledFeatures] = useState([]); // Default empty

  const toggleFeature = (index) => {
    if (enabledFeatures.includes(index)) {
      setEnabledFeatures(enabledFeatures.filter(i => i !== index));
    } else {
      setEnabledFeatures([...enabledFeatures, index]);
    }
  };

  const [selectedRole, setSelectedRole] = useState('Engineering');

  const roleDefinitions = {
    'Product': {
      tools: [
        { name: 'Jira', slug: 'jira', color: '#0052CC' },
        { name: 'Notion', slug: 'notion', color: '#000000' },
        { name: 'Productboard', slug: 'productboard', color: '#252525' },
        { name: 'Confluence', slug: 'confluence', color: '#0052CC' }
      ],
      focus: '👉 Focus: planning, docs, roadmaps'
    },
    'Engineering': {
      tools: [
        { name: 'GitHub', slug: 'github', color: '#181717' },
        { name: 'GitLab', slug: 'gitlab', color: '#FC6D26' },
        { name: 'Slack', slug: 'slack', color: '#4A154B' },
        { name: 'Docker', slug: 'docker', color: '#2496ED' }
      ],
      focus: '👉 Focus: code, collaboration, deployment'
    },
    'Marketing': {
      tools: [
        { name: 'Google Analytics', slug: 'googleanalytics', color: '#E37400' },
        { name: 'HubSpot', slug: 'hubspot', color: '#FF7A59' },
        { name: 'Mailchimp', slug: 'mailchimp', color: '#FFE01B' },
        { name: 'Hootsuite', slug: 'hootsuite', color: '#000000' }
      ],
      focus: '👉 Focus: campaigns, analytics, content'
    },
    'Sales': {
      tools: [
        { name: 'Salesforce', slug: 'salesforce', color: '#00A1E0' },
        { name: 'HubSpot', slug: 'hubspot', color: '#FF7A59' },
        { name: 'Pipedrive', slug: 'pipedrive', color: '#222222' },
        { name: 'Zoom', slug: 'zoom', color: '#2D8CFF' }
      ],
      focus: '👉 Focus: deals, calls, pipeline'
    },
    'Operations': {
      tools: [
        { name: 'Google Sheets', slug: 'googlesheets', color: '#34A853' },
        { name: 'Airtable', slug: 'airtable', color: '#18BFFF' },
        { name: 'Zapier', slug: 'zapier', color: '#FF4F00' },
        { name: 'Asana', slug: 'asana', color: '#F06292' }
      ],
      focus: '👉 Focus: processes, tracking, automation'
    },
    'Design': {
      tools: [
        { name: 'Figma', slug: 'figma', color: '#F24E1E' },
        { name: 'Adobe Photoshop', slug: 'adobephotoshop', color: '#31A8FF' },
        { name: 'Adobe Illustrator', slug: 'adobeillustrator', color: '#FF9A00' },
        { name: 'Framer', slug: 'framer', color: '#0055FF' }
      ],
      focus: '👉 Focus: UI, visuals, prototyping'
    },
    'Other': {
      tools: [
        { name: 'Slack', slug: 'slack', color: '#4A154B' },
        { name: 'Google Drive', slug: 'googledrive', color: '#4285F4' },
        { name: 'Notion', slug: 'notion', color: '#000000' }
      ],
      focus: '👉 Focus: General productivity'
    }
  };

  return (
    <div className="onboarding-page-root">
      <div className="onboarding-page-container">
        
        {step === 1 && (
          /* ... Step 1 stays same ... */
          <div className="feature-review-config-card animate-in">
             <div className="top-graphic-container">
               <Step1Graphic />
            </div>
            
            <div className="onboarding-form-container">
              <div className="desc-action-block">
                <div className="header-wrapper">
                  <h1 className="welcome-headline">Welcome to Libra</h1>
                </div>
                <div className="context-block">
                  <p className="onboarding-description">
                    One AI for all your work. Connect your tools, and get things done - from answers to actions.
                  </p>
                </div>
              </div>

              <div className="signup-section">
                <div className="onboarding-form-group">
                  <input 
                    type="text" 
                    className={`onboarding-input-field ${name.trim().length > 0 ? 'filled' : ''}`} 
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <input 
                    type="email" 
                    className={`onboarding-input-field ${email.trim().length > 0 ? 'filled' : ''}`} 
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="onboarding-actions-group">
                  <button 
                    className={`onboarding-primary-btn ${isFormValid ? 'enabled' : ''}`} 
                    onClick={() => isFormValid && setStep(2)}
                    disabled={!isFormValid}
                  >
                    Continue
                  </button>
                  
                  <div className="onboarding-divider">
                    <div className="divider-line" />
                  </div>

                  <button className="onboarding-cancel-btn">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Discovery */}
        {step === 2 && (
          <div className="feature-review-config-card step2-variant animate-in">
            <div className="desc-action-section-v2">
              <div className="desc-action-header-v2 left-aligned">
                <div className="header-v2">
                  <h3 className="step2-headline">How did you hear about us?</h3>
                </div>
                <div className="context-v2">
                  <p className="step2-description">
                    We’d love to know what brought you here!
                  </p>
                </div>
              </div>

              <div className="features-scroll-container">
                <div className="features-section-v2">
                  {[
                    { label: 'Google search', color: 'var(--blue-400)', icon: Search },
                    { label: 'ChatGPT / Claude / Perplexity', color: 'var(--purple-400)', icon: Sparkles },
                    { label: 'YouTube', color: 'var(--red-400)', icon: Video },
                    { label: 'X / Twitter', color: 'var(--cerulean-400)', icon: MessageSquare },
                    { label: 'LinkedIn', color: 'var(--blue-500)', icon: Briefcase },
                    { label: 'TikTok / Instagram', color: 'var(--flamingo-400)', icon: Camera },
                    { label: 'Reddit / Hacker News / Slack community', color: 'var(--orange-400)', icon: Users },
                    { label: 'Friend or colleague', color: 'var(--green-400)', icon: Users },
                    { label: 'Newsletter or blog post', color: 'var(--purple-600)', icon: Mail },
                    { label: 'Podcast', color: 'var(--yellow-400)', icon: Mic },
                    { label: 'Other', color: 'var(--grey-500)', icon: HelpCircle }
                  ].map((option, i) => {
                    const isSelected = enabledFeatures.includes(i);
                    const IconComponent = option.icon;
                    return (
                      <div 
                        key={i} 
                        className={`feature-enable-state-row ${isSelected ? 'isSelected' : ''}`}
                        onClick={() => toggleFeature(i)}
                      >
                        <div className="feature-left-group">
                          <div className="feature-icon-box" style={{ backgroundColor: option.color }}>
                            <IconComponent className="feature-icon-glyph" size={14} />
                          </div>
                          <span className="feature-label-v2">{option.label}</span>
                        </div>
                        <div className="toggle-button-v2">
                          <div className={`toggle-button-state-v2 ${isSelected ? 'on' : 'off'}`}>
                            <div className={isSelected ? 'on-ellipse-v2' : 'off-ellipse-v2'}></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="action-row-v2 split-actions">
                <button className="onboarding-back-btn" onClick={() => setStep(1)}>Back</button>
                <button 
                  className={`onboarding-primary-btn step2-continue ${enabledFeatures.length > 0 ? 'enabled' : ''}`} 
                  onClick={() => enabledFeatures.length > 0 && setStep(3)}
                  disabled={enabledFeatures.length === 0}
                >
                  Continue
                </button>
              </div>
              <div className="step2-footer-spacer" />
            </div>
          </div>
        )}

        {/* Step 3: Workflow Selection (Wide Card 886px) */}
        {step === 3 && (
          <div className="feature-review-config-card step3-variant animate-in">
            {/* Left Column: Selection */}
            <div className="desc-action-section-v3">
              <div className="top-content-v3">
                <div className="desc-action-header-v3 left-aligned">
                  <div className="header-v3">
                    <h3 className="step2-headline">What describes you best?</h3>
                  </div>
                  <div className="context-v2">
                    <p className="step2-description">
                      We’ll personalise libra to your current workflow!
                    </p>
                  </div>
                </div>

                <div className="selection-list-v3">
                  {Object.keys(roleDefinitions).map((role) => {
                    const isSelected = selectedRole === role;
                    return (
                      <div 
                        key={role} 
                        className={`feature-enable-state-row-v3 ${isSelected ? 'isSelected' : ''}`}
                        onClick={() => setSelectedRole(role)}
                      >
                        <div className="feature-left-group">
                           <span className="feature-label-v3">{role}</span>
                        </div>
                        <div className="toggle-button-v2">
                          <div className={`toggle-button-state-v2 ${isSelected ? 'on' : 'off'}`}>
                            <div className={isSelected ? 'on-ellipse-v2' : 'off-ellipse-v2'}></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="action-row-v2 split-actions">
                <button className="onboarding-back-btn" onClick={() => setStep(2)}>Back</button>
                <button className="onboarding-primary-btn enabled" onClick={() => setStep(4)}>
                  Continue
                </button>
              </div>
            </div>

            {/* Right Column: Preview Context */}
            <div className="preview-context-block">
              <div className="orange-frame-overlay" />
              <div className="auto-label-example-view">
                <div className="preview-title-row">
                   <Plug2 size={12} color="#AFAFAF" />
                   <span className="integrations-label">Integrations</span>
                </div>
                
                <div key={selectedRole} className="preview-integrations-list slide-in-left">
                  {roleDefinitions[selectedRole].tools.map((tool, idx) => (
                    <div 
                      key={idx} 
                      className="preview-tool-row" 
                      style={{ animationDelay: `${idx * 0.08}s` }}
                    >
                      <div className="tool-icon-box-v3">
                        {tool.slug === 'figma' ? <FigmaIcon /> :
                         tool.slug === 'github' ? <GitHubIcon /> :
                         tool.slug === 'slack' ? <SlackIcon /> :
                         tool.slug === 'notion' ? <NotionIcon /> :
                         <img 
                           src={`https://cdn.simpleicons.org/${tool.slug}/${tool.slug === 'notion' ? 'white' : ''}`} 
                           alt={tool.name}
                           className="tool-logo-img"
                         />
                        }
                      </div>
                      <span className="tool-name-label-v3">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Connect Apps */}
        {step === 4 && (
          <div className="feature-review-config-card step3-variant animate-in">
            <div className="desc-action-section-v4">
              <div className="top-content-v4">
                <div className="desc-action-header-v4">
                  <h3 className="step4-headline">Connect apps to charge your workflow</h3>
                </div>

                <div className="credit-meter-section">
                  <div className="credit-label-row">
                    <span className="credit-value">0 / 1500 Credits</span>
                  </div>
                  <div className="credit-progress-track">
                    <div className="credit-progress-fill" />
                  </div>
                </div>

                <div className="app-search-box">
                  <Search size={14} color="#727171" />
                  <span className="search-placeholder">Search 24 apps</span>
                </div>

                <div className="all-apps-section">
                  <div className="apps-header">
                    <span className="apps-header-title">All Apps</span>
                  </div>
                  <div className="apps-rows">
                    {[
                      { name: 'Gmail', icon: Mail },
                      { name: 'Enable Auto - Label', icon: Activity },
                      { name: 'Figma', icon: FigmaIcon }
                    ].map((app, i) => (
                      <div key={i} className="feature-enable-state-row step4-row">
                        <div className="feature-left-group">
                          <div className="tool-icon-box-v3">
                            {typeof app.icon === 'function' ? <app.icon /> : <app.icon size={14} color="#969696" />}
                          </div>
                          <span className="step4-tool-name">{app.name}</span>
                        </div>
                        <Plus size={16} color="#57514D" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="action-row-v2 split-actions">
                <button className="onboarding-back-btn" onClick={() => setStep(3)}>Back</button>
                <button className="onboarding-primary-btn enabled" onClick={() => alert('Onboarding Complete!')}>
                  Start Workflow
                </button>
              </div>
            </div>

            {/* Right Column: Config Context */}
            <div className="preview-context-block">
              <div className="orange-frame-overlay-v4" />
              <div className="auto-label-example-view config-variant">
                <div className="preview-title-row">
                   <Mail size={12} color="#AFAFAF" />
                   <span className="integrations-label">Integrations</span>
                </div>
                
                <div className="tool-connect-card-list">
                  <div className="tool-details-section">
                    <div className="tool-about-row">
                      <div className="tool-icon-box-v4">
                         <Mail size={20} color="#EA4335" />
                      </div>
                      <span className="tool-title-v4">Gmail</span>
                    </div>
                    <div className="tool-desc-v4">
                      Access and manage your emails in one place.
                    </div>
                  </div>

                  <div className="api-config-section">
                    <div className="api-title-row">
                       <span className="api-label">API key ( Required )</span>
                    </div>
                    <div className="api-input-box">
                      <span className="api-placeholder">xxxxxxxxxxxxxxxxxxxxx</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingFlow;
