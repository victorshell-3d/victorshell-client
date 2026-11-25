import React, { useState } from 'react';
import './ui.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => (
  <button className={`vs-btn vs-btn--${variant} vs-btn--${size} ${className}`} {...props}>
    {children}
  </button>
);

interface BadgeProps {
  variant?: 'default' | 'accent' | 'popular';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'default', children }) => (
  <span className={`vs-badge vs-badge--${variant}`}>{children}</span>
);

interface GlassCardProps {
  featured?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  featured = false,
  className = '',
  style,
  children,
}) => (
  <div className={`vs-card ${featured ? 'vs-card--featured' : ''} ${className}`} style={style}>
    {children}
  </div>
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => (
  <div className="vs-input-group">
    {label && <label className="vs-label">{label}</label>}
    <input className={`vs-input ${className}`} {...props} />
  </div>
);

interface TabsProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange }) => (
  <div className="vs-tabs">
    {tabs.map((tab) => (
      <button
        key={tab}
        type="button"
        className={`vs-tab ${activeTab === tab ? 'vs-tab--active' : ''}`}
        onClick={() => onChange(tab)}
      >
        {tab}
      </button>
    ))}
  </div>
);

interface AlertProps {
  variant?: 'info' | 'success' | 'warning';
  children: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({ variant = 'info', children }) => (
  <div className={`vs-alert ${variant !== 'info' ? `vs-alert--${variant}` : ''}`}>{children}</div>
);

interface AccordionItem {
  title: string;
  content: string;
}

export const Accordion: React.FC<{ items: AccordionItem[] }> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.title} className="vs-card" style={{ padding: '1rem 1.25rem' }}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'none',
                border: 'none',
                color: 'var(--text-main)',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span>{item.title}</span>
              <span style={{ fontFamily: "'Space Mono', monospace", color: 'var(--accent-1)' }}>
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: 0, fontSize: '0.9rem' }}>
                {item.content}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};
