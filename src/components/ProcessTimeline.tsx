export const ProcessTimeline = () => {
  const steps = [
    { num: '01', title: 'Scope & Concept', desc: 'We evaluate your existing 3D models (CAD/OBJ/FBX) and map customization requirements.' },
    { num: '02', title: 'Planning', desc: 'Establish cost-effective asset optimization strategies and e-commerce API specifications.' },
    { num: '03', title: 'UI & Shader Design', desc: 'Design a bespoke Apple-grade user interface and write photorealistic custom materials shaders.' },
    { num: '04', title: 'Integration', desc: 'Program the logic using optimized WebGL libraries and connect it to your database/payment gateway.' },
    { num: '05', title: 'Triple-Stage QA', desc: 'Execute cross-device, frame-rate performance, and sandbox checkout validations prior to deployment.' }
  ];

  return (
    <section className="section-padding" id="process">
      <div className="container">
        <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="section-tag">Deployment Process</span>
          <h2 className="section-title">How We Deliver</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>Our streamlined software development life-cycle guarantees rapid onboarding and seamless platform launches.</p>
        </div>
        
        <div className="process-timeline">
          {steps.map((step, i) => (
            <div key={i} className="process-step reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="step-num">{step.num}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
