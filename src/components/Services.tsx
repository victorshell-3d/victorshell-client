import { observer } from 'mobx-react-lite';
import { useRef, useEffect } from 'react';
import { CheckCircle, ArrowRight, Activity, Box, Sun, Aperture } from 'lucide-react';

export const Services = observer(() => {
  const dialogSportswear = useRef<HTMLDialogElement>(null);
  const dialogPackaging = useRef<HTMLDialogElement>(null);
  const dialogJewelry = useRef<HTMLDialogElement>(null);
  const dialogShowroom = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // Add scroll reveal observer
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding" id="services">
      <div className="container">
        <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="section-tag">Enterprise Products</span>
          <h2 className="section-title">Next-Gen 3D Configurators</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>Pioneering interactive solutions tailored for e-commerce, manufacturing, and immersive branding environments.</p>
        </div>

        <div className="services-grid">

          {/* Sportswear */}
          <div className="bento-card span-8 card-sportswear reveal" onClick={() => dialogSportswear.current?.showModal()} style={{ cursor: 'pointer' }}>
            <div className="bento-card-header">
              <div className="bento-card-icon"><Activity size={32} /></div>
              <h3 className="bento-card-title">Sportswear Configurators</h3>
              <p className="bento-card-desc">Highly optimized 3D apparel builders. Real-time sublimation pattern mapping, custom typography placement, infinite material textures, and direct production file output capability.</p>
            </div>
            <div className="bento-card-btn">
              <span>Explore Product Features</span> <ArrowRight size={16} />
            </div>
            <div className="bento-card-visual" style={{ backgroundImage: "url('/images/sportswear_visual.png')" }}></div>

            <dialog className="service-dialog" ref={dialogSportswear}>
              <div className="dialog-content">
                <button className="dialog-close" onClick={() => dialogSportswear.current?.close()}>✕</button>
                <div className="dialog-icon"><Activity size={32} /></div>
                <h3 className="dialog-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Sportswear Configurator</h3>
                <span className="dialog-subtitle">Apparel customization platform</span>
                <div className="dialog-body">
                  <p style={{ color: 'var(--text-secondary)' }}>Empower your customers to design their own teamwear. Our platform integrates directly with your manufacturing pipeline, exporting print-ready vector files alongside accurate 3D previews.</p>
                  <ul className="dialog-features-list">
                    <li><CheckCircle size={18} /> Real-time texture stitching</li>
                    <li><CheckCircle size={18} /> Warp-free jersey decals</li>
                    <li><CheckCircle size={18} /> Sublimation vector pipelines</li>
                    <li><CheckCircle size={18} /> Automatic bill-of-materials</li>
                  </ul>
                  <div style={{ marginTop: '24px' }}>
                    <a href="https://victorshell-3d.github.io/trikomi-react-demo/sportswear-configurator/index.html" target="_blank" rel="noopener noreferrer" className="cta-button primary" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Launch Live Demo</a>
                  </div>
                </div>
              </div>
            </dialog>
          </div>

          {/* Packaging */}
          <div className="bento-card span-4 card-packaging reveal" onClick={() => dialogPackaging.current?.showModal()} style={{ cursor: 'pointer' }}>
            <div className="bento-card-header">
              <div className="bento-card-icon"><Box size={32} /></div>
              <h3 className="bento-card-title">Box Packaging</h3>
              <p className="bento-card-desc">Accurate folding simulations, dimensions scale controls, dynamic artwork uploads, and varnish/matte texture previews.</p>
            </div>
            <div className="bento-card-btn">
              <span>Read Specs</span> <ArrowRight size={16} />
            </div>
            <div className="bento-card-visual" style={{ backgroundImage: "url('/images/packaging_visual.png')" }}></div>

            <dialog className="service-dialog" ref={dialogPackaging}>
              <div className="dialog-content">
                <button className="dialog-close" onClick={() => dialogPackaging.current?.close()}>✕</button>
                <div className="dialog-icon"><Box size={32} /></div>
                <h3 className="dialog-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Box Packaging</h3>
                <span className="dialog-subtitle">Dynamic Dimensional Visualizer</span>
                <div className="dialog-body">
                  <p style={{ color: 'var(--text-secondary)' }}>Validate structural designs before physical prototyping. Upload 2D dielines and instantly visualize them in 3D with interactive folding sequences and realistic print finishes.</p>
                  <ul className="dialog-features-list">
                    <li><CheckCircle size={18} /> Dynamic parametric sizing</li>
                    <li><CheckCircle size={18} /> Interactive folding animations</li>
                    <li><CheckCircle size={18} /> Emboss & Spot UV rendering</li>
                    <li><CheckCircle size={18} /> Custom die-line exports</li>
                  </ul>
                  <div style={{ marginTop: '24px' }}>
                    <a href="https://victorshell-3d.github.io/trikomi-react-demo/box-configurator/index.html" target="_blank" rel="noopener noreferrer" className="cta-button primary" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Launch Live Demo</a>
                  </div>
                </div>
              </div>
            </dialog>
          </div>

          {/* Jewelry */}
          <div className="bento-card span-4 card-jewelry reveal" onClick={() => dialogJewelry.current?.showModal()} style={{ cursor: 'pointer' }}>
            <div className="bento-card-header">
              <div className="bento-card-icon"><Sun size={32} /></div>
              <h3 className="bento-card-title">Jewelry Configurators</h3>
              <p className="bento-card-desc">Photorealistic materials representation. Physically-based gemstone refractors, precious metal alloy controls, and engraving customization.</p>
            </div>
            <div className="bento-card-btn">
              <span>Read Specs</span> <ArrowRight size={16} />
            </div>
            <div className="bento-card-visual" style={{ backgroundImage: "url('/images/jewelry_visual.png')" }}></div>

            <dialog className="service-dialog" ref={dialogJewelry}>
              <div className="dialog-content">
                <button className="dialog-close" onClick={() => dialogJewelry.current?.close()}>✕</button>
                <div className="dialog-icon"><Sun size={32} /></div>
                <h3 className="dialog-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Jewelry Configurators</h3>
                <span className="dialog-subtitle">Photorealistic Raytracing Engine</span>
                <div className="dialog-body">
                  <p style={{ color: 'var(--text-secondary)' }}>Bring the luxury showroom to the browser. Our specialized shaders simulate accurate light dispersion, internal reflections, and caustic effects for precious stones and metals.</p>
                  <ul className="dialog-features-list">
                    <li><CheckCircle size={18} /> Realistic gem dispersion</li>
                    <li><CheckCircle size={18} /> High-fidelity metal reflection</li>
                    <li><CheckCircle size={18} /> Custom metal engravings</li>
                    <li><CheckCircle size={18} /> Dynamic pricing logic</li>
                  </ul>
                  <div style={{ marginTop: '24px' }}>
                    <a href="https://victorshell-3d.github.io/trikomi-react-demo/jewelry-configurator/index.html" target="_blank" rel="noopener noreferrer" className="cta-button primary" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Launch Live Demo</a>
                  </div>
                </div>
              </div>
            </dialog>
          </div>

          {/* Showroom / Virtual Tours */}
          <div className="bento-card span-8 card-showroom reveal" onClick={() => dialogShowroom.current?.showModal()} style={{ cursor: 'pointer' }}>
            <div className="bento-card-header">
              <div className="bento-card-icon"><Aperture size={32} /></div>
              <h3 className="bento-card-title">3D Websites & 360 Tours</h3>
              <p className="bento-card-desc">Sleek WebXR virtual showrooms and real estate layouts. Dynamic hotspots, high-fidelity spatial audio, spatial environment triggers, and frictionless mobile performance.</p>
            </div>
            <div className="bento-card-btn">
              <span>Explore Product Features</span> <ArrowRight size={16} />
            </div>
            <div className="bento-card-visual" style={{ backgroundImage: "url('/images/showroom_visual.png')" }}></div>

            <dialog className="service-dialog" ref={dialogShowroom}>
              <div className="dialog-content">
                <button className="dialog-close" onClick={() => dialogShowroom.current?.close()}>✕</button>
                <div className="dialog-icon"><Aperture size={32} /></div>
                <h3 className="dialog-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>3D Websites & 360 Tours</h3>
                <span className="dialog-subtitle">SaaS Virtual Spaces</span>
                <div className="dialog-body">
                  <p style={{ color: 'var(--text-secondary)' }}>Create explorable digital twins of physical spaces. Integrate e-commerce checkout directly into virtual environments for a next-generation shopping experience.</p>
                  <ul className="dialog-features-list">
                    <li><CheckCircle size={18} /> Multi-node transitions</li>
                    <li><CheckCircle size={18} /> Virtual media hotspots</li>
                    <li><CheckCircle size={18} /> WebXR VR/AR compatibility</li>
                    <li><CheckCircle size={18} /> 3D spatialized audio</li>
                  </ul>
                  <div style={{ marginTop: '24px' }}>
                    <a href="https://victorshell-3d.github.io/trikomi-react-demo/360tour/index.html" target="_blank" rel="noopener noreferrer" className="cta-button primary" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Launch Live Demo</a>
                  </div>
                </div>
              </div>
            </dialog>
          </div>

        </div>
      </div>
    </section>
  );
});
