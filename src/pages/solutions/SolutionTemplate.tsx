import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Footer } from '../../components/layout/Footer';
import { useNavigate } from 'react-router-dom';

interface SolutionProps {
  title: string;
  subtitle: string;
  description: string;
  demoUrl: string;
  features: string[];
  price: string;
}

export const SolutionTemplate: React.FC<SolutionProps> = ({ title, subtitle, description, demoUrl, features, price }) => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>{title} | VictorShell</title>
        <meta name="description" content={description} />
      </Helmet>

      <div style={{ padding: '6rem 5% 2rem', maxWidth: '1280px', margin: '0 auto', minHeight: '80vh' }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          &larr; Back to Home
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: 1.1 }}>{title}</h1>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontWeight: 400 }}>{subtitle}</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>{description}</p>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {features.map((feature, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                  <span style={{ color: 'var(--accent-1)' }}>✓</span> {feature}
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button className="cta-button primary large" onClick={() => navigate('/register')}>
                Start Free Trial
              </button>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Starting at {price}/mo</span>
            </div>
          </div>

          <div style={{ 
            background: 'var(--glass-bg)', 
            border: '1px solid var(--glass-border)', 
            borderRadius: '16px', 
            overflow: 'hidden',
            aspectRatio: '16/10',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
          }}>
            <iframe 
              src={demoUrl} 
              style={{ width: '100%', height: '100%', border: 'none' }}
              title={`${title} Demo`}
              allow="xr-spatial-tracking"
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
