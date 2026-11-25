import { observer } from 'mobx-react-lite';
import { appStore } from '../store/AppStore';

export const Configurator = observer(() => {
  return (
    <section id="configurator" className="configurator-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tagline">// MODULE 01 // INTERACTIVE LABORATORY</span>
          <h2 className="section-title">VICTORSHELL ENGINE DEMO</h2>
          <div className="glowing-divider"></div>
        </div>

        <div className="configurator-grid">
          {/* 3D Interactive Canvas Viewport Placeholder */}
          <div className="viewport-container glass-panel">
            <div className="viewport-hud">
              <div className="hud-status"><span className="pulse-dot"></span> LIVE WEBGL ENGINE</div>
              <div className="hud-fps" id="hud-fps">FPS: 60</div>
            </div>
            
            <div id="configurator-canvas-placeholder" className="configurator-canvas" style={{ background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <span style={{ color: '#00f2fe' }}>[ Interactive WebGPU Canvas Placeholder ]</span>
            </div>
            
            <div className="viewport-overlay-instructions">
              <span>DRAG TO ROTATE // SCROLL TO ZOOM</span>
            </div>
          </div>

          {/* Customizer Glassmorphic Cyber-Dashboard */}
          <div className="controls-panel glass-panel">
            <div className="panel-header">
              <div className="panel-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <h3>RENDER PARAMETERS</h3>
            </div>
            
            <div className="control-group">
              <label htmlFor="core-color-primary">
                <span>SCENE ENVIRONMENT</span>
                <span id="val-color-primary" className="param-value-tag">{appStore.primaryAccent}</span>
              </label>
              <div className="color-presets">
                {['#00f2fe', '#d400ff', '#00ff66', '#ff3366'].map(color => (
                  <button 
                    key={color}
                    className={`color-preset-btn ${appStore.primaryAccent === color ? 'active' : ''}`}
                    style={{ background: color }}
                    onClick={() => appStore.setPrimaryAccent(color)}
                  />
                ))}
              </div>
            </div>

            <div className="control-group">
              <label htmlFor="core-shield-color">
                <span>MATERIAL TONE</span>
                <span id="val-color-shield" className="param-value-tag">{appStore.shieldColor}</span>
              </label>
              <div className="color-presets">
                {['#7000ff', '#002eff', '#ff9900', '#00ffff'].map(color => (
                  <button 
                    key={color}
                    className={`color-preset-btn ${appStore.shieldColor === color ? 'active' : ''}`}
                    style={{ background: color }}
                    onClick={() => appStore.setShieldColor(color)}
                  />
                ))}
              </div>
            </div>

            <div className="control-group">
              <div className="label-with-value">
                <label htmlFor="core-rotation-speed">ROTATION VELOCITY</label>
                <span id="val-rotation-speed" className="param-value">{appStore.rotationSpeed.toFixed(1)}x</span>
              </div>
              <input 
                type="range" 
                id="core-rotation-speed" 
                min="0" max="3" step="0.1" 
                value={appStore.rotationSpeed} 
                onChange={(e) => appStore.setRotationSpeed(parseFloat(e.target.value))}
                className="cyber-slider" 
              />
            </div>

            <div className="control-group">
              <div className="label-with-value">
                <label htmlFor="core-complexity">MESH DENSITY</label>
                <span id="val-complexity" className="param-value">{appStore.complexity}</span>
              </div>
              <input 
                type="range" 
                id="core-complexity" 
                min="1" max="3" step="1" 
                value={appStore.complexity} 
                onChange={(e) => appStore.setComplexity(parseInt(e.target.value))}
                className="cyber-slider" 
              />
            </div>

            <div className="control-group toggles-row">
              <div className="cyber-toggle-wrapper">
                <label htmlFor="toggle-hologram" className="toggle-label">REAL-TIME GI (SSGI)</label>
                <button 
                  id="toggle-hologram" 
                  className={`cyber-switch ${appStore.hologramEnabled ? 'active' : ''}`} 
                  onClick={appStore.toggleHologram}
                  aria-label="Toggle Holographic Shield"
                ></button>
              </div>
              <div className="cyber-toggle-wrapper">
                <label htmlFor="toggle-float" className="toggle-label">SOFT SHADOWS</label>
                <button 
                  id="toggle-float" 
                  className={`cyber-switch ${appStore.levitationEnabled ? 'active' : ''}`} 
                  onClick={appStore.toggleLevitation}
                  aria-label="Toggle Levitation Engine"
                ></button>
              </div>
            </div>

            <button id="cyber-action-burst" className="cyber-btn-accent" data-sound="click">
              <span>INITIALIZE RENDER PIPELINE</span>
              <span className="glow-effect"></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});
