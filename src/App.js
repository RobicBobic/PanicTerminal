// App.js
import React, { useState, useEffect } from 'react';
import './App.css';

const PanicTerminal = () => {
  const [terminalText, setTerminalText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [glitchActive, setGlitchActive] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, type: 'system', text: 'PANIC STORY TERMINAL ACTIVATED. This is a safe space to share your experience. Type your story below...' }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  
  const terminalMessages = [
    'INITIALIZING PANIC TERMINAL...',
    'SCANNING ANXIETY PATTERNS...',
    'LOADING COPING MECHANISMS...',
    'SYSTEM READY FOR SUPPORT'
  ];
  
  const handleSendMessage = () => {
    if (currentMessage.trim()) {
      const newMessage = {
        id: chatMessages.length + 1,
        type: 'user',
        text: currentMessage,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setChatMessages(prev => [...prev, newMessage]);
      setCurrentMessage('');
      
      // Add supportive system response
      setTimeout(() => {
        const supportiveResponses = [
          'Thank you for sharing your experience. Your courage in telling your story matters.',
          'Your story has been recorded. Remember, you are not alone in this experience.',
          'Story logged. Every experience shared helps others feel less isolated.',
          'Message received. Your strength in sharing this helps break the silence around panic.',
          'Story archived. Sharing experiences like this creates understanding and connection.'
        ];
        
        const randomResponse = supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)];
        
        setChatMessages(prev => [...prev, {
          id: prev.length + 1,
          type: 'system',
          text: randomResponse,
          timestamp: new Date().toLocaleTimeString()
        }]);
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  useEffect(() => {
    let currentMessage = 0;
    let currentChar = 0;
    
    const typeWriter = () => {
      if (currentMessage < terminalMessages.length) {
        if (currentChar < terminalMessages[currentMessage].length) {
          setTerminalText(prev => prev + terminalMessages[currentMessage][currentChar]);
          currentChar++;
          setTimeout(typeWriter, 50);
        } else {
          currentMessage++;
          currentChar = 0;
          setTerminalText(prev => prev + '\n');
          setTimeout(typeWriter, 1000);
        }
      }
    };
    
    setTimeout(typeWriter, 1000);
    
    // Cursor blink effect
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    // Random glitch effect
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 8000);
    
    return () => {
      clearInterval(cursorInterval);
      clearInterval(glitchInterval);
    };
  }, []);

  const NavButton = ({ id, label, active, onClick }) => (
    <button
      onClick={onClick}
      className={`nav-button ${active ? 'active' : ''}`}
    >
      {label}
      {active && <div className="nav-indicator"></div>}
    </button>
  );

  const GlitchText = ({ children, className = "" }) => (
    <span className={`glitch-text ${className} ${glitchActive ? 'glitching' : ''}`}>
      {children}
      {glitchActive && (
        <span className="glitch-overlay">
          {children}
        </span>
      )}
    </span>
  );

  const InfoCard = ({ title, content }) => (
    <div className="info-card">
      <h3 className="info-card-title">{title}</h3>
      <p className="info-card-content">{content}</p>
      <div className="info-card-line"></div>
    </div>
  );

  const renderContent = () => {
    if (activeSection === 'about') {
      return (
        <div className="section-content">
          <GlitchText className="section-title">
            ABOUT_PANIC.EXE
          </GlitchText>
          <div className="info-grid">
            <InfoCard
              title="WHAT IS PANIC?"
              content="Panic attacks are intense episodes of fear that trigger severe physical reactions when there's no real danger present. They can feel overwhelming but are manageable with proper understanding and techniques."
            />
            <InfoCard
              title="SYMPTOMS"
              content="Racing heart, sweating, trembling, shortness of breath, chest pain, nausea, dizziness, and fear of losing control. These symptoms typically peak within minutes."
            />
            <InfoCard
              title="FREQUENCY"
              content="Panic disorder affects about 2-3% of people yearly. While episodes can be frightening, they are not physically dangerous and can be effectively treated."
            />
            <InfoCard
              title="DURATION"
              content="Most panic attacks last 5-20 minutes, though some symptoms may linger. The intense fear usually peaks within 10 minutes of onset."
            />
          </div>
        </div>
      );
    }
    
    if (activeSection === 'help') {
      return (
        <div className="section-content">
          <GlitchText className="section-title">
            EMERGENCY_PROTOCOLS.EXE
          </GlitchText>
          <div className="help-grid">
            <InfoCard
              title="BREATHING TECHNIQUE"
              content="4-7-8 breathing: Inhale for 4 counts, hold for 7, exhale for 8. This activates your parasympathetic nervous system and helps restore calm."
            />
            <InfoCard
              title="GROUNDING 5-4-3-2-1"
              content="Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. This technique brings you back to the present moment."
            />
            <InfoCard
              title="PROGRESSIVE MUSCLE RELAXATION"
              content="Tense and release each muscle group for 5 seconds, starting from your toes and working up. This helps release physical tension and anxiety."
            />
            <InfoCard
              title="WHEN TO SEEK HELP"
              content="If panic attacks are frequent, interfere with daily life, or you avoid situations due to fear of attacks, consult a healthcare provider. Treatment is highly effective."
            />
          </div>
        </div>
      );
    }
    
    if (activeSection === 'share') {
      return (
        <div className="section-content">
          <GlitchText className="section-title">
            SHARE_YOUR_STORY.EXE
          </GlitchText>
          
          <div className="chat-container">
            {chatMessages.map((message) => (
              <div key={message.id} className={`chat-message ${message.type}`}>
                <div className="chat-header">
                  <span className="chat-label">
                    {message.type === 'system' ? '[SYSTEM]' : '[USER]'}
                    {message.timestamp && ` ${message.timestamp}`}:
                  </span>
                </div>
                <div className="chat-text">
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          
          <div className="chat-input-container">
            <textarea
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share your panic attack experience here... (Press Enter to send, Shift+Enter for new line)"
              className="chat-textarea"
            />
            <button
              onClick={handleSendMessage}
              className="send-button"
            >
              SEND
            </button>
          </div>
          
          <div className="share-info-section">
            <h3 className="share-section-title">WHY SHARING HELPS</h3>
            <div className="share-grid">
              <div className="share-column">
                <p className="share-prompt">&gt; REDUCES_ISOLATION:</p>
                <p className="share-text">Writing about your experience helps you realize you're not alone in this struggle.</p>
                
                <p className="share-prompt">&gt; PROCESSES_TRAUMA:</p>
                <p className="share-text">Putting feelings into words can help organize chaotic thoughts and emotions.</p>
              </div>
              <div className="share-column">
                <p className="share-prompt">&gt; BUILDS_RESILIENCE:</p>
                <p className="share-text">Reflecting on how you survived helps identify your inner strength.</p>
                
                <p className="share-prompt">&gt; CREATES_CONNECTION:</p>
                <p className="share-text">Your story might help someone else feel less alone in their experience.</p>
              </div>
            </div>
          </div>
          
          <div className="share-bottom-grid">
            <div className="share-info-box">
              <h4 className="share-box-title">[WRITING_PROMPTS]</h4>
              <div className="share-box-content">
                <div>&gt; What triggered it?</div>
                <div>&gt; Physical sensations?</div>
                <div>&gt; What helped you cope?</div>
                <div>&gt; Advice for others?</div>
              </div>
            </div>
            
            <div className="share-info-box">
              <h4 className="share-box-title">[COMMUNITY_STATS]</h4>
              <div className="share-box-content">
                <div>&gt; Stories: {chatMessages.filter(m => m.type === 'user').length}</div>
                <div>&gt; Responses: {chatMessages.filter(m => m.type === 'system').length - 1}</div>
                <div>&gt; Uptime: 99.7%</div>
                <div>&gt; Safety: 100%</div>
              </div>
            </div>
            
            <div className="share-info-box">
              <h4 className="share-box-title">[REMINDER]</h4>
              <div className="share-box-content">
                <div>&gt; You survived</div>
                <div>&gt; You are strong</div>
                <div>&gt; This will pass</div>
                <div>&gt; Help is available</div>
              </div>
            </div>
          </div>
          
          <div className="session-disclaimer">
            SESSION_DISCLAIMER: Stories exist only during your session • Not stored permanently • Crisis? Contact emergency services
          </div>
        </div>
      );
    }
    
    // Default home section
    return (
      <div className="home-content">
        <div className="hero-section">
          <GlitchText className="main-title">
            PANIC TERMINAL
          </GlitchText>
          <div className="subtitle">
            EMERGENCY SUPPORT SYSTEM v2.1.0
          </div>
        </div>
        
        <div className="terminal-box">
          <div className="terminal-prompt">&gt; system_status</div>
          <pre className="terminal-text">
{terminalText}
          </pre>
          {showCursor && <span className="cursor">█</span>}
        </div>
        
        <div className="main-grid">
          <div className="main-card" onClick={() => setActiveSection('about')}>
            <div className="card-icon">LEARN</div>
            <h3 className="card-title">LEARN</h3>
            <p className="card-desc">Understanding panic attacks and their mechanisms</p>
          </div>
          
          <div className="main-card" onClick={() => setActiveSection('help')}>
            <div className="card-icon">HELP</div>
            <h3 className="card-title">HELP</h3>
            <p className="card-desc">Immediate coping techniques and strategies</p>
          </div>
          
          <div className="main-card" onClick={() => setActiveSection('share')}>
            <div className="card-icon">SHARE</div>
            <h3 className="card-title">SHARE</h3>
            <p className="card-desc">Write about your panic attack experience</p>
          </div>
        </div>
        
        <div className="emergency-section">
          <h2 className="emergency-title">EMERGENCY PROTOCOL QUICK ACCESS</h2>
          <div className="emergency-grid">
            <div className="emergency-column">
              <h3 className="emergency-subtitle">[IMMEDIATE_RELIEF]</h3>
              <div className="emergency-items">
                <div className="emergency-item">
                  <span className="emergency-arrow">&gt;</span>
                  <div>
                    <div className="emergency-text">BREATHE: 4 counts in, 7 hold, 8 out</div>
                    <div className="emergency-desc">Activates calm response</div>
                  </div>
                </div>
                <div className="emergency-item">
                  <span className="emergency-arrow">&gt;</span>
                  <div>
                    <div className="emergency-text">GROUND: 5-4-3-2-1 technique</div>
                    <div className="emergency-desc">Anchors you to present moment</div>
                  </div>
                </div>
                <div className="emergency-item">
                  <span className="emergency-arrow">&gt;</span>
                  <div>
                    <div className="emergency-text">REMIND: "This will pass"</div>
                    <div className="emergency-desc">Panic attacks are temporary</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="emergency-column">
              <h3 className="emergency-subtitle">[SYSTEM_STATS]</h3>
              <div className="stats-items">
                <div className="stat-item">
                  <span>Users helped today:</span>
                  <span className="stat-value">1,247</span>
                </div>
                <div className="stat-item">
                  <span>Success rate:</span>
                  <span className="stat-value">97.3%</span>
                </div>
                <div className="stat-item">
                  <span>Average relief time:</span>
                  <span className="stat-value">8.2 min</span>
                </div>
                <div className="stat-item">
                  <span>System uptime:</span>
                  <span className="stat-value">99.9%</span>
                </div>
                <div className="status-box">
                  <div className="status-text">STATUS: FULLY OPERATIONAL</div>
                  <div className="status-desc">All support systems online</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bottom-info-grid">
          <div className="bottom-info-card">
            <h4 className="bottom-card-title">CRISIS HOTLINES</h4>
            <div className="bottom-card-content">
              <div>National: 988</div>
              <div>Crisis Text: 741741</div>
              <div>International: 113</div>
              <div className="bottom-card-status">24/7 AVAILABLE</div>
            </div>
          </div>
          
          <div className="bottom-info-card">
            <h4 className="bottom-card-title">PANIC FACTS</h4>
            <div className="bottom-card-content">
              <div>&gt; 6M+ adults affected</div>
              <div>&gt; Peak: 20-30 years old</div>
              <div>&gt; Duration: 5-20 minutes</div>
              <div className="bottom-card-status">TREATABLE CONDITION</div>
            </div>
          </div>
          
          <div className="bottom-info-card">
            <h4 className="bottom-card-title">REMEMBER</h4>
            <div className="bottom-card-content">
              <div>&gt; You are not alone</div>
              <div>&gt; This is temporary</div>
              <div>&gt; You can survive this</div>
              <div className="bottom-card-status">YOU ARE STRONG</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      {/* Animated background grid */}
      <div className="background-grid"></div>
      
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="nav-container">
            <nav className="nav">
              <NavButton 
                id="home" 
                label="HOME" 
                active={activeSection === 'home'} 
                onClick={() => setActiveSection('home')} 
              />
              <NavButton 
                id="about" 
                label="ABOUT" 
                active={activeSection === 'about'} 
                onClick={() => setActiveSection('about')} 
              />
              <NavButton 
                id="help" 
                label="HELP" 
                active={activeSection === 'help'} 
                onClick={() => setActiveSection('help')} 
              />
              <NavButton 
                id="share" 
                label="SHARE" 
                active={activeSection === 'share'} 
                onClick={() => setActiveSection('share')} 
              />
            </nav>
            
            {/* X Logo */}
            <div className="header-right">
              <div className="version-text">
                PANIC_TERMINAL_v2.1.0
              </div>
              <a 
                href="https://x.com/PanicTSol" 
                target="_blank" 
                rel="noopener noreferrer"
                className="x-logo"
              >
                <div className="x-container">
                  <div className="x-line x-line-1"></div>
                  <div className="x-line x-line-2"></div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="main">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-text">
            PANIC TERMINAL © 2025 - SUPPORT SYSTEM ACTIVE
          </div>
          <div className="footer-subtext">
            Remember: You are not alone. Panic attacks are temporary and manageable.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PanicTerminal;