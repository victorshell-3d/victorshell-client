import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Footer } from '../../components/layout/Footer';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '', platform: '' });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', company: '', message: '', platform: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Sales | VictorShell</title>
        <meta name="description" content="Get in touch with the VictorShell team to discuss your custom 3D configurator needs." />
      </Helmet>

      <div style={{ padding: '6rem 5% 4rem', maxWidth: '600px', margin: '0 auto', minHeight: '70vh' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>Contact Sales</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', textAlign: 'center' }}>
          Let's discuss how we can accelerate your business. Our engineering team responds to all inquiries within 24 hours.
        </p>

        {status === 'success' ? (
          <div style={{ padding: '20px', background: 'rgba(0, 255, 128, 0.1)', border: '1px solid var(--accent-cyan)', borderRadius: '8px', color: 'white', textAlign: 'center' }}>
            Thank you! Your message has been received successfully. Our team will be in touch shortly.
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Business Email</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                required
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>E-Commerce Platform</label>
              <select 
                required
                value={formData.platform}
                onChange={e => setFormData({...formData, platform: e.target.value})}
                style={{ width: '100%', padding: '12px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: '4px', fontFamily: 'inherit' }}
              >
                <option value="" disabled style={{ color: 'var(--text-muted)' }}>Select your platform</option>
                <option value="shopify" style={{ color: 'black' }}>Shopify</option>
                <option value="woocommerce" style={{ color: 'black' }}>WooCommerce</option>
                <option value="magento" style={{ color: 'black' }}>Magento</option>
                <option value="bigcommerce" style={{ color: 'black' }}>BigCommerce</option>
                <option value="custom" style={{ color: 'black' }}>Custom / Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Project Details</label>
              <textarea 
                rows={5} 
                placeholder="Tell us about your vision..."
                required
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
              <input 
                type="checkbox" 
                id="gdpr_consent" 
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label htmlFor="gdpr_consent" style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.4 }}>
                I agree to the <Link to="/privacy" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Privacy Policy</Link> and consent to the processing of my personal data in accordance with the GDPR requirements.
              </label>
            </div>
            {status === 'error' && <p style={{ color: '#ff4d4f', fontSize: '0.9rem' }}>Message failed to send. Please try again or email us directly.</p>}
            <button type="submit" className="cta-button primary w-100" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
      <Footer />
    </>
  );
};
