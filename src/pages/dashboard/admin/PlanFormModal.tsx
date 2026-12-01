import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { adminApi } from '../../../api/services';
import { X } from 'lucide-react';
import type { Plan, Service } from '../../../store/AdminStore';
import { FeatureID, FEATURE_METADATA } from '../../../constants/features';

interface PlanFormModalProps {
  editingPlan: Plan | null;
  availableServices: Service[];
  onClose: () => void;
  onSuccess: () => void;
}

const parseFeatureIds = (features: unknown): string[] => {
  if (Array.isArray(features)) {
    return features.map(String);
  }
  if (typeof features === 'string') {
    try {
      const parsed: unknown = JSON.parse(features || '[]');
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
};

export const PlanFormModal = observer(({ editingPlan, availableServices, onClose, onSuccess }: PlanFormModalProps) => {
  const [name, setName] = useState('');
  const [monthlyPrice, setMonthlyPrice] = useState<number | ''>('');
  const [yearlyPrice, setYearlyPrice] = useState<number | ''>('');
  const [oneTimePrice, setOneTimePrice] = useState<number | ''>('');
  const [trialDays, setTrialDays] = useState<number>(0);
  
  // Maps serviceId -> { featureId: numberLimit }
  const [selectedServices, setSelectedServices] = useState<Record<string, Record<string, number | string>>>({});

  useEffect(() => {
    if (editingPlan) {
      setName(editingPlan.name);
      setMonthlyPrice(editingPlan.monthlyPrice ?? '');
      setYearlyPrice(editingPlan.yearlyPrice ?? '');
      setOneTimePrice(editingPlan.oneTimePrice ?? '');
      setTrialDays(editingPlan.trialDays);
      
      const svcs: Record<string, Record<string, number | string>> = {};
      editingPlan.services.forEach(s => {
        svcs[String(s.id)] = s.featureLimits || {};
      });
      setSelectedServices(svcs);
    }
  }, [editingPlan]);

  const handleToggleService = (id: string | number) => {
    const stringId = String(id);
    const newSet = { ...selectedServices };
    if (stringId in newSet) {
      delete newSet[stringId];
    } else {
      // Default: All features active but unlimited (-1)
      const service = availableServices.find(s => String(s.id) === stringId);
      const defaultLimits: Record<string, number> = {};
      if (service) {
        service.features.forEach(f => {
          defaultLimits[f] = -1; 
        });
      }
      newSet[stringId] = defaultLimits;
    }
    setSelectedServices(newSet);
  };

  const handleUpdateFeatureLimit = (serviceId: string | number, featureId: string, limitValue: string) => {
    const stringId = String(serviceId);
    setSelectedServices(prev => {
      const serviceLimits = { ...prev[stringId] };
      if (limitValue === 'unlimited') {
        serviceLimits[featureId] = -1;
      } else if (limitValue === 'disabled') {
        serviceLimits[featureId] = 0;
      } else {
        serviceLimits[featureId] = parseInt(limitValue, 10);
      }
      return { ...prev, [stringId]: serviceLimits };
    });
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedServices = Object.keys(selectedServices).map(id => ({
      id,
      featureLimits: selectedServices[id]
    }));

    const payload = {
      name,
      monthlyPrice: monthlyPrice === '' ? undefined : Number(monthlyPrice),
      yearlyPrice: yearlyPrice === '' ? undefined : Number(yearlyPrice),
      oneTimePrice: oneTimePrice === '' ? undefined : Number(oneTimePrice),
      trialDays: Number(trialDays),
      services: formattedServices,
      isActive: true
    };

    try {
      if (editingPlan) {
        await adminApi.updatePlan(editingPlan.id, payload);
      } else {
        await adminApi.createPlan(payload);
      }
      onSuccess();
    } catch (err) {
      console.error('Failed to save plan', err);
    }
  };

  return (
    <div className="vs-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="vs-modal" style={{ maxWidth: '720px' }} onClick={(e) => e.stopPropagation()}>
        <div className="vs-modal__header">
          <h4 className="vs-modal__title" style={{ color: 'var(--accent-1)' }}>
            {editingPlan ? 'Edit Access Plan' : 'Create New Access Plan'}
          </h4>
          <button type="button" onClick={onClose} className="vs-modal__close" aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form className="settings-form settings-form--full" onSubmit={handleCreateOrUpdate}>
          <div className="form-group">
            <label>Plan Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="e.g. Enterprise Suite" />
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ flex: '1 1 120px' }}>
              <label>Monthly ($)</label>
              <input type="number" value={monthlyPrice} onChange={e => setMonthlyPrice(e.target.value === '' ? '' : Number(e.target.value))} min="0" step="0.01" />
            </div>
            <div className="form-group" style={{ flex: '1 1 120px' }}>
              <label>Yearly ($)</label>
              <input type="number" value={yearlyPrice} onChange={e => setYearlyPrice(e.target.value === '' ? '' : Number(e.target.value))} min="0" step="0.01" />
            </div>
            <div className="form-group" style={{ flex: '1 1 120px' }}>
              <label>Lifetime ($)</label>
              <input type="number" value={oneTimePrice} onChange={e => setOneTimePrice(e.target.value === '' ? '' : Number(e.target.value))} min="0" step="0.01" />
            </div>
          </div>

          <div className="form-group">
            <label style={{ marginBottom: '1rem', display: 'block' }}>Service Access & VST Matrix Configuration</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {availableServices.map(s => {
                const isChecked = String(s.id) in selectedServices;
                return (
                  <div key={s.id} style={{ padding: '1.25rem', background: isChecked ? 'var(--accent-bg-subtle)' : 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', border: isChecked ? '1px solid var(--accent-1)' : '1px solid var(--border-subtle)' }}>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', margin: 0 }}>
                      <input type="checkbox" checked={isChecked} onChange={() => handleToggleService(s.id)} style={{ width: '18px', height: '18px' }} />
                      <span style={{ fontSize: '1rem', fontWeight: 600, marginLeft: '0.75rem', color: isChecked ? 'var(--text-main)' : 'var(--text-muted)' }}>{s.name}</span>
                    </label>
                    
                    {isChecked && (
                      <div style={{ marginTop: '1.25rem', paddingLeft: '1.25rem', borderLeft: '2px solid var(--accent-1)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          {parseFeatureIds(s.features).map((fid: string) => {
                            const meta = FEATURE_METADATA[fid as FeatureID];
                            const currentVal = selectedServices[String(s.id)]?.[fid];
                            
                            return (
                              <div key={fid} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                  {meta ? meta.name : fid}
                                  {meta?.status && (
                                    <span style={{ 
                                      fontSize: '0.6rem', padding: '0.1rem 0.35rem', borderRadius: '3px', fontWeight: 700,
                                      background: meta.status === 'ACTIVE' ? 'var(--status-success-bg)' : meta.status === 'WIP' ? 'var(--status-warning-bg)' : 'var(--accent-bg-subtle)',
                                      color: meta.status === 'ACTIVE' ? 'var(--status-success-text)' : meta.status === 'WIP' ? 'var(--status-warning-text)' : 'var(--accent-1)'
                                    }}>
                                      {meta.status}
                                    </span>
                                  )}
                                </div>
                                <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                                  <button 
                                    type="button"
                                    onClick={() => handleUpdateFeatureLimit(s.id, fid, 'unlimited')}
                                    style={{ padding: '0.25rem 0.55rem', fontSize: '0.65rem', fontWeight: 600, background: currentVal === -1 ? 'var(--accent-1)' : 'var(--surface-hover)', border: '1px solid var(--border-subtle)', borderRadius: '4px', cursor: 'pointer', color: currentVal === -1 ? 'var(--text-on-accent)' : 'var(--text-main)' }}
                                  >Unlimited</button>
                                  <button 
                                    type="button"
                                    onClick={() => handleUpdateFeatureLimit(s.id, fid, 'disabled')}
                                    style={{ padding: '0.25rem 0.55rem', fontSize: '0.65rem', fontWeight: 600, background: currentVal === 0 ? 'var(--status-error)' : 'var(--surface-hover)', border: '1px solid var(--border-subtle)', borderRadius: '4px', cursor: 'pointer', color: currentVal === 0 ? 'var(--text-on-accent)' : 'var(--text-main)' }}
                                  >Disable</button>
                                  <input 
                                    type="number" 
                                    placeholder="Limit"
                                    value={Number(currentVal) > 0 ? currentVal : ''} 
                                    onChange={(e) => handleUpdateFeatureLimit(s.id, fid, e.target.value)}
                                    style={{ width: '68px', padding: '0.25rem 0.4rem', fontSize: '0.7rem', borderRadius: '4px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--input-text)' }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <button type="button" className="danger-btn" onClick={onClose} style={{ flex: '1 1 140px' }}>Cancel</button>
            <button type="submit" className="submit-btn" style={{ flex: '1 1 140px', marginTop: 0 }}>{editingPlan ? 'Save Changes' : 'Create Plan'}</button>
          </div>
        </form>
      </div>
    </div>
  );
});
