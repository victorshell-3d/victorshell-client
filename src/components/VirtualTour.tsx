export const VirtualTour = () => {
  return (
    <section id="virtual-tour" className="virtual-tour-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tagline">// MODULE 02 // PANORAMIC EXPERIENCES</span>
          <h2 className="section-title">360° HYBRID TOUR NEBULA</h2>
          <div className="glowing-divider"></div>
        </div>
      </div>

      <div className="tour-viewer-wrapper glass-panel">
        <div className="tour-hud-top">
          <div className="tour-location-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span id="current-location-text">CYBER SHOWROOM A-1</span>
          </div>
          <div className="tour-hotspot-indicator">
            <span className="glowing-node"></span>
            <span>CLICKS REVEAL SYSTEMS</span>
          </div>
        </div>

        <div id="tour-canvas-placeholder" className="tour-canvas" style={{ background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '500px' }}>
          <span style={{ color: '#00f2fe' }}>[ 360° Tour Iframe / Bundle Placeholder ]</span>
        </div>

        <div className="tour-nav-overlay">
          <div className="teleport-panel glass-panel">
            <h4>TELEPORT COORDINATES</h4>
            <div className="teleport-nodes">
              <button className="teleport-btn active" data-location="showroom" data-name="CYBER SHOWROOM A-1">
                <span className="node-dot"></span> SHOWROOM A-1
              </button>
              <button className="teleport-btn" data-location="museum" data-name="DEEP SPACE GALLERY">
                <span className="node-dot"></span> DEEP COSMOS
              </button>
              <button className="teleport-btn" data-location="core-room" data-name="REACTOR CORE VAULT">
                <span className="node-dot"></span> REACTOR VAULT
              </button>
            </div>
          </div>
        </div>

        <div className="tour-instructions-bubble">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
          <span>DRAG THE ENVIRONMENT TO NAVIGATE DEEPER</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>
    </section>
  );
};
