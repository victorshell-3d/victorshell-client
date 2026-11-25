import React, { useState } from 'react';
import './ui.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}) => (
  <button className={`vs-btn vs-btn--${variant} vs-btn--${size} ${fullWidth ? 'vs-btn--full' : ''} ${className}`} {...props}>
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

/* 3D Configurator Controls */

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  label: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  active = false,
  label,
  className = '',
  children,
  ...props
}) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    className={`vs-icon-btn ${active ? 'vs-icon-btn--active' : ''} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const Toolbar: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="vs-toolbar">{children}</div>
);

interface SwatchPickerProps {
  colors: { name: string; hex: string }[];
  value: string;
  onChange: (hex: string) => void;
}

export const SwatchPicker: React.FC<SwatchPickerProps> = ({ colors, value, onChange }) => (
  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
    {colors.map((c) => (
      <button
        key={c.name}
        type="button"
        title={c.name}
        aria-label={c.name}
        onClick={() => onChange(c.hex)}
        className={`vs-swatch ${value === c.hex ? 'vs-swatch--active' : ''}`}
        style={{
          background: `radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 48%), ${c.hex}`,
        }}
      />
    ))}
  </div>
);

interface SliderControlProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange,
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 600 }}>
        {value}{unit}
      </span>
    </div>
    <input
      type="range"
      className="vs-slider"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  </div>
);

interface ControlPanelProps {
  title: string;
  badge?: string;
  children: React.ReactNode;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ title, badge, children }) => (
  <div className="vs-panel">
    <div className="vs-panel__header">
      <span>{title}</span>
      {badge && <Badge variant="accent">{badge}</Badge>}
    </div>
    <div className="vs-panel__body">{children}</div>
  </div>
);

interface SwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Switch: React.FC<SwitchProps> = ({ label, checked, onChange }) => (
  <label className="vs-control-row" onClick={() => onChange(!checked)}>
    <span className={`vs-switch ${checked ? 'vs-switch--on' : ''}`}>
      <span className="vs-switch__thumb" />
    </span>
    <span>{label}</span>
  </label>
);

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => (
  <label className="vs-control-row" onClick={() => onChange(!checked)}>
    <span className={`vs-check ${checked ? 'vs-check--on' : ''}`}>
      {checked && (
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
    <span>{label}</span>
  </label>
);

interface RadioGroupProps {
  options: string[];
  value: string;
  onChange: (val: string) => void;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ options, value, onChange }) => (
  <div className="vs-radio-pills">
    {options.map((opt) => (
      <button
        key={opt}
        type="button"
        onClick={() => onChange(opt)}
        className={`vs-radio-pill ${value === opt ? 'vs-radio-pill--on' : ''}`}
      >
        {opt}
      </button>
    ))}
  </div>
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: string[];
}

export const Select: React.FC<SelectProps> = ({ label, options, className = '', ...props }) => (
  <div className="vs-input-group">
    {label && <label className="vs-label">{label}</label>}
    <select className={`vs-select ${className}`} {...props}>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

interface StepperProps {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (val: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({ label, value, min = 1, max = 99, onChange }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
    {label && <span className="vs-label">{label}</span>}
    <div className="vs-stepper">
      <button type="button" className="vs-stepper__btn" onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <span className="vs-stepper__val">{value}</span>
      <button type="button" className="vs-stepper__btn" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  </div>
);

export const ProgressBar: React.FC<{ value: number; label?: string }> = ({ value, label }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
    {label && (
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>{label}</span>
        <span style={{ fontFamily: "'Space Mono', monospace" }}>{value}%</span>
      </div>
    )}
    <div className="vs-progress">
      <div className="vs-progress__bar" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  </div>
);

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ open, title, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="vs-modal-backdrop" onClick={onClose}>
      <div className="vs-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{title}</h3>
          <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.25rem', cursor: 'pointer' }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => (
  <span className="vs-tooltip-wrap">
    {children}
    <span className="vs-tooltip">{text}</span>
  </span>
);

export const Toast: React.FC<{ open: boolean; message: string }> = ({ open, message }) => {
  if (!open) return null;
  return <div className="vs-toast">{message}</div>;
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, className = '', ...props }) => (
  <div className="vs-input-group">
    {label && <label className="vs-label">{label}</label>}
    <textarea className={`vs-input ${className}`} {...props} />
  </div>
);

export const PageContainer: React.FC<{ size?: 'sm' | 'md' | 'lg'; children: React.ReactNode }> = ({
  size = 'lg',
  children,
}) => <div className={`vs-page vs-page--${size}`}>{children}</div>;

interface PageHeaderProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  highlight,
  subtitle,
  align = 'left',
}) => (
  <div className={`vs-page-header ${align === 'center' ? 'vs-page-header--center' : ''}`}>
    <h1 className="vs-page-header__title">
      {title} {highlight && <span className="gradient-text" style={{ fontWeight: 300 }}>{highlight}</span>}
    </h1>
    {subtitle && <p className="vs-page-header__sub">{subtitle}</p>}
  </div>
);

export const Stack: React.FC<{ gap?: 'sm' | 'md' | 'lg'; children: React.ReactNode }> = ({
  gap = 'md',
  children,
}) => <div className={`vs-stack vs-stack--${gap}`}>{children}</div>;

export const Row: React.FC<{
  gap?: 'sm' | 'md';
  justify?: 'start' | 'between' | 'end';
  children: React.ReactNode;
}> = ({ gap = 'md', justify = 'start', children }) => (
  <div className={`vs-row vs-row--${gap} ${justify !== 'start' ? `vs-row--${justify}` : ''}`}>
    {children}
  </div>
);
