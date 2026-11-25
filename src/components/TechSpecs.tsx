export const TechSpecs = () => {
  const specs = [
    { num: '100%', label: 'Mobile Responsive', desc: 'Automatic mesh compression and dynamic level-of-detail updates based on device capabilities.' },
    { num: '3x', label: 'Faster Loading', desc: 'Next-gen binary GLTF asset pipeline with mesh quantization and texture optimizations.' },
    { num: 'API', label: 'Cart Integrations', desc: 'Frictionless connectors for Shopify, WooCommerce, Magento, and custom ERP checkouts.' },
    { num: '0', label: 'External Plugins', desc: 'Pure HTML5 Canvas compilation working instantly without any installations or app stores.' }
  ];

  return (
    <section className="section-padding" id="specs">
      <div className="container">
        <div className="specs-container reveal">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="section-tag">Performance Architecture</span>
            <h2 className="section-title">Built For Speed</h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>Leveraging low-level WebGL architectures to ensure smooth frame rates and rapid load times on every browser.</p>
          </div>
          
          <div className="specs-grid">
            {specs.map((s, i) => (
              <div key={i} className="spec-item">
                <div className="spec-num">{s.num}</div>
                <h4 className="spec-label">{s.label}</h4>
                <p className="spec-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
