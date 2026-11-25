import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { adminApi } from '../../../api/services';
import { X, Check } from 'lucide-react';
import { adminStore } from '../../../store/AdminStore';
import type { Plan, Service } from '../../../store/AdminStore';
import { FeatureID, FEATURE_METADATA } from '../../../constants/features';

interface PlanFormModalProps {
  editingPlan: Plan | null;
  availableServices: Service[];
  onClose: () => void;
  onSuccess: () => void;
}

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
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(5px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
    }}>
      <div style={{
        background: '#1a1b26',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '2rem',
        width: '90%',
        maxWidth: '700px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h4 style={{ margin: 0, color: 'var(--primary)', fontSize: '1.25rem' }}>
            {editingPlan ? 'Edit Access Plan' : 'Create New Access Plan'}
          </h4>
          <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--dash-muted)', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <form className="settings-form" onSubmit={handleCreateOrUpdate}>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {availableServices.map(s => {
                const isChecked = String(s.id) in selectedServices;
                return (
                  <div key={s.id} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: isChecked ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.05)' }}>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', margin: 0 }}>
                      <input type="checkbox" checked={isChecked} onChange={() => handleToggleService(s.id)} style={{ width: '18px', height: '18px' }} />
                      <span style={{ fontSize: '1rem', fontWeight: 600, marginLeft: '0.75rem', color: isChecked ? 'white' : 'var(--dash-muted)' }}>{s.name}</span>
                    </label>
                    
                    {isChecked && (
                      <div style={{ marginTop: '1.25rem', paddingLeft: '1.5rem', borderLeft: '2px solid rgba(0, 242, 254, 0.2)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          {(Array.isArray(s.features) ? s.features : (typeof s.features === 'string' ? JSON.parse(s.features || '[]') : [])).map((fid: any) => {
                            const meta = FEATURE_METADATA[fid as FeatureID];
                            const currentVal = selectedServices[String(s.id)]?.[fid];
                            
                            return (
                              <div key={fid} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                  {meta ? meta.name : fid}
                                  {meta?.status && (
                                    <span style={{ 
                                      fontSize: '0.6rem', padding: '0.1rem 0.3rem', borderRadius: '3px', fontWeight: 'bold',
                                      background: meta.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.1)' : meta.status === 'WIP' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                                      color: meta.status === 'ACTIVE' ? '#10b981' : meta.status === 'WIP' ? '#f59e0b' : '#818cf8'
                                    }}>
                                      {meta.status}
                                    </span>
                                  )}
                                </div>
                                <div style={{ display: 'flex', gap: '0.25rem' }}>
                                  <button 
                                    type="button"
                                    onClick={() => handleUpdateFeatureLimit(s.id, fid, 'unlimited')}
                                    style={{ padding: '0.2rem 0.5rem', fontSize: '0.65rem', background: currentVal === -1 ? 'var(--primary)' : 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '4px', cursor: 'pointer', color: currentVal === -1 ? 'black' : 'white' }}
                                  >Unlimited</button>
                                  <button 
                                    type="button"
                                    onClick={() => handleUpdateFeatureLimit(s.id, fid, 'disabled')}
                                    style={{ padding: '0.2rem 0.5rem', fontSize: '0.65rem', background: currentVal === 0 ? '#ef4444' : 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '4px', cursor: 'pointer', color: currentVal === 0 ? 'white' : 'white' }}
                                  >Disable</button>
                                  <input 
                                    type="number" 
                                    placeholder="Limit"
                                    value={currentVal > 0 ? currentVal : ''} 
                                    onChange={(e) => handleUpdateFeatureLimit(s.id, fid, e.target.value)}
                                    style={{ width: '60px', padding: '0.2rem', fontSize: '0.7rem', borderRadius: '4px', background: 'black', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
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

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="danger-btn" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
            <button type="submit" className="submit-btn" style={{ flex: 1, marginTop: 0 }}>{editingPlan ? 'Save Changes' : 'Create Plan'}</button>
          </div>
        </form>
      </div>
    </div>
  );
});
