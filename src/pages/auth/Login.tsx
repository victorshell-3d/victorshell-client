import { useState, useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useNavigate } from 'react-router-dom';
import { authStore } from '../../store/auth/AuthStore';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';

export const Login = observer(() => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');




  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if (email && password) {
      const success = await authStore.login(email, password);
      if (success) {
        navigate('/dashboard');
      } else {
        setError(authStore.error || 'Login failed.');
      }
    } else {
      setError('Please enter valid credentials.');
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
        }}>Login</h2>
        <p className="auth-subtitle" style={{
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
          marginBottom: '32px',
          textAlign: 'center'
        }}>Access your control panel</p>
        
        {error && <div className="auth-error" style={{
          background: 'rgba(239, 68, 68, 0.1)',
          color: '#ef4444',
          padding: '12px',
          borderRadius: '8px',
          marginBottom: '20px',
          fontSize: '0.9rem',
          border: '1px solid rgba(239, 68, 68, 0.2)'
        }}>{error}</div>}
        
        <form onSubmit={handleLogin} className="auth-form" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
          
          <button type="submit" className="cta-button primary" disabled={loading} style={{ border: 'none', cursor: 'pointer', marginTop: '12px' }}>
            {loading ? 'AUTHENTICATING...' : 'ENTER'}
          </button>
        </form>
        
        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || 'your-google-client-id.apps.googleusercontent.com'}>
            <GoogleLogin
              onSuccess={async (credentialResponse) => {
                if (credentialResponse.credential) {
                  const success = await authStore.googleLogin(credentialResponse.credential);
                  if (success) {
                    navigate('/dashboard');
                  } else {
                    setError(authStore.error || 'Google Login failed.');
                  }
                }
              }}
              onError={() => {
                setError('Google Login failed.');
              }}
              useOneTap
              ux_mode="popup"
              theme="filled_black"
              shape="rectangular"
              text="continue_with"
              size="large"
            />
          </GoogleOAuthProvider>
        </div>
        
        <div className="auth-links" style={{
          marginTop: '24px',
          textAlign: 'center',
          fontSize: '0.9rem',
          color: 'var(--text-muted)'
        }}>
          <span>Don't have an account? </span>
          <Link to="/register" style={{ color: 'var(--accent-1)', textDecoration: 'none', fontWeight: 600 }}>Request Access</Link>
        </div>
      </div>
    </div>
  );
});
