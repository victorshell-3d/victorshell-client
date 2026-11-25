import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useNavigate } from 'react-router-dom';
import { authStore } from '../../store/auth/AuthStore';
import { Alert, Button, Checkbox, Input } from '../../components/ui';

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
        
        {error && (
          <div style={{ marginBottom: '20px' }}>
            <Alert variant="warning">{error}</Alert>
          </div>
        )}
        
        <form onSubmit={handleRegister} className="auth-form" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Input
            label="Name"
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            label="Email"
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <Input
            label="Password"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Input
            label="Confirm Password"
            type="password"
            id="password_confirmation"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            required
          />
          <Checkbox
            label="I agree to the Privacy Policy and consent to GDPR data processing."
            checked={consent}
            onChange={setConsent}
          />
          
          <Button type="submit" variant="primary" disabled={loading} style={{ width: '100%', marginTop: '12px' }}>
            {loading ? 'INITIALIZING...' : 'CREATE ACCOUNT'}
          </Button>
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
