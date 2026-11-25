import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useNavigate } from 'react-router-dom';
import { authStore } from '../../store/auth/AuthStore';

export const Register = observer(() => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [consent, setConsent] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if (email && password && name) {
      if (password !== passwordConfirmation) {
        setError('Passwords do not match.');
        setLoading(false);
        return;
      }
      const success = await authStore.register(email, password, name, passwordConfirmation);
      if (success) {
        const pendingPlanId = localStorage.getItem('selected_plan_id');
        if (pendingPlanId) {
          navigate('/dashboard/subscriptions');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError(authStore.error || 'Registration failed.');
      }
    } else {
      setError('Please fill in all fields.');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative'
    }}>
      <div className="bg-glow"></div>
      <div className="bg-glow-2"></div>

      <div className="glass-card auth-card" style={{
        maxWidth: '450px',
        width: '100%',
        padding: '40px',
        borderRadius: '24px',
        border: '1px solid var(--glass-border)',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(20px)'
      }}>
        <h2 className="auth-title" style={{
          fontSize: '2rem',
          fontWeight: 800,
          marginBottom: '8px',
          textAlign: 'center'
        }}>Register</h2>
        <p className="auth-subtitle" style={{
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
          marginBottom: '32px',
          textAlign: 'center'
        }}>Initialize your account access</p>
        
        {error && <div className="auth-error" style={{
          background: 'rgba(239, 68, 68, 0.1)',
          color: '#ef4444',
          padding: '12px',
          borderRadius: '8px',
          marginBottom: '20px',
          fontSize: '0.9rem',
          border: '1px solid rgba(239, 68, 68, 0.2)'
        }}>{error}</div>}
        
        <form onSubmit={handleRegister} className="auth-form" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="name" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Name</label>
            <input 
              type="text" 
              id="name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
          </div>

          <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="email" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Email</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
          </div>
          
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="password" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Password</label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
          </div>

          <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="password_confirmation" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Confirm Password</label>
            <input 
              type="password" 
              id="password_confirmation" 
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              required 
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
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
          
          <button type="submit" className="cta-button primary" disabled={loading} style={{ border: 'none', cursor: 'pointer', marginTop: '12px' }}>
            {loading ? 'INITIALIZING...' : 'CREATE ACCOUNT'}
          </button>
        </form>
        
        <div className="auth-links" style={{
          marginTop: '24px',
          textAlign: 'center',
          fontSize: '0.9rem',
          color: 'var(--text-muted)'
        }}>
          <span>Already have access? </span>
          <Link to="/login" style={{ color: 'var(--accent-1)', textDecoration: 'none', fontWeight: 600 }}>Login</Link>
        </div>
      </div>
    </div>
  );
});
