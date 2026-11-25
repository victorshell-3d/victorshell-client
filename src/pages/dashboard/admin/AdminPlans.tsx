import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { adminApi } from '../../../api/services';
import { Plus, Edit2, Trash2, CheckCircle } from 'lucide-react';
import { PlanFormModal } from './PlanFormModal';
import { adminStore } from '../../../store/AdminStore';
import type { Plan } from '../../../store/AdminStore';
import { FeatureID, FEATURE_METADATA } from '../../../constants/features';

import { useNavigate } from 'react-router-dom';

export const AdminPlans = observer(() => {
  const navigate = useNavigate();
  const { plans, services: availableServices, isLoading } = adminStore;

  const [showDisabled, setShowDisabled] = useState(true);

  useEffect(() => {
    adminStore.fetchPlans();
    adminStore.fetchServices();
    adminStore.fetchGlobalFeatures();
  }, []);

  const handleAddNew = () => {
    navigate('/dashboard/admin/plans/new');
  };

  const handleEditClick = (p: Plan) => {
    navigate(`/dashboard/admin/plans/${p.id}/edit`);
  };

  const handleDelete = async (id: string | number) => {
    if (!window.confirm("Are you sure you want to delete this plan?")) return;
    try {
      await adminApi.deletePlan(id);
      adminStore.fetchPlans(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRefresh = () => {
    adminStore.fetchPlans(true);
    adminStore.fetchServices(true);
    adminStore.fetchGlobalFeatures(true);
  };

  return (
    <div className="dashboard-settings">
      <div className="settings-header">
        <h1 className="glitch" data-text="ACCESS PLANS">PLANS</h1>
        <p>Configure subscription plans and VST Matrix access</p>
      </div>

      <div className="settings-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <h3 style={{ margin: 0 }}>Subscription Plans</h3>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button 
                onClick={handleRefresh} 
                style={{ background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.2)', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.75rem', padding: '0.3rem 0.6rem', borderRadius: '4px' }}
              >REFRESH</button>

              <button 
                onClick={async () => {
                  try {
                    const res = await adminApi.syncPlans();
                    if (res.data?.plans) {
                      adminStore.setPlans(res.data.plans);
                    }
                    alert(res.data?.message || 'Razorpay plan synchronization complete.');
                  } catch (err: any) {
                    alert('Sync failed: ' + (err.response?.data?.message || err.message));
                  }
                }}
                style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10b981', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, padding: '0.3rem 0.6rem', borderRadius: '4px' }}
              >
                SYNC WITH RAZORPAY
              </button>

              <button 
                onClick={() => setShowDisabled(!showDisabled)} 
                style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'white', cursor: 'pointer', fontSize: '0.75rem', padding: '0.3rem 0.6rem', borderRadius: '4px' }}
              >
                {showDisabled ? 'HIDE DISABLED' : 'SHOW DISABLED'}
              </button>
            </div>
          </div>
          <button className="submit-btn" onClick={handleAddNew} style={{ width: 'auto', padding: '0.5rem 1rem', marginTop: 0 }}>
            <Plus size={18} /> Add Plan
          </button>
        </div>

        {isLoading && plans.length === 0 ? (
          <p className="glitch" data-text="DECRYPTING ACCESS TIERS...">DECRYPTING ACCESS TIERS...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {plans.map(p => (
              <div key={p.id} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.15rem', color: 'white' }}>{p.name}</h4>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700 }}>${p.monthlyPrice}/mo</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--dash-muted)' }}>•</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>${p.oneTimePrice} Lifetime</span>
                      </div>
                      <div style={{ marginTop: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                        <span style={{ fontSize: '0.7rem', color: p.razorpay_monthly_plan_id ? '#10b981' : '#ef4444', fontFamily: 'monospace' }}>
                          RP Monthly: {p.razorpay_monthly_plan_id || 'Not Synced'}
                        </span>
                        {p.yearlyPrice && (
                          <span style={{ fontSize: '0.7rem', color: p.razorpay_yearly_plan_id ? '#10b981' : '#ef4444', fontFamily: 'monospace' }}>
                            RP Yearly: {p.razorpay_yearly_plan_id || 'Not Synced'}
                          </span>
                        )}
                      </div>
                    </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => handleEditClick(p)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', padding: '0.4rem', borderRadius: '4px', cursor: 'pointer' }}><Edit2 size={14} /></button>
                    <button onClick={() => handleDelete(p.id)} style={{ background: 'rgba(239,68,68,0.1)', border: 'none', color: '#ef4444', padding: '0.4rem', borderRadius: '4px', cursor: 'pointer' }}><Trash2 size={14} /></button>
                  </div>
                </div>

                <div style={{ flex: 1, maxHeight: '340px', overflowY: 'auto' }} className="custom-scrollbar">
                  {p.services.map(s => {
                    const featureIds = s.features || [];
                    if (featureIds.length === 0) return null;

                    // SORT: Active features first, then Disabled
                    const sortedFeatures = [...featureIds].sort((a, b) => {
                      const limitA = s.featureLimits?.[a] === 0 ? 1 : 0;
                      const limitB = s.featureLimits?.[b] === 0 ? 1 : 0;
                      return limitA - limitB;
                    });

                    return (
                      <div key={s.id} style={{ marginBottom: '1.25rem' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.2rem' }}>
                          {s.name}
                        </div>
                        
                        <div style={{ paddingLeft: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                          {sortedFeatures.map(fid => {
                            const limit = s.featureLimits?.[fid];
                            const isUnlimited = limit === -1 || limit === 'unlimited' || limit === undefined;
                            const isDisabled = limit === 0;
                            
                            if (isDisabled && !showDisabled) return null;

                            const meta = FEATURE_METADATA[fid as FeatureID];

                            return (
                              <div key={fid} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', opacity: isDisabled ? 0.4 : 1 }}>
                                <span style={{ color: isDisabled ? 'var(--dash-muted)' : 'rgba(255,255,255,0.7)', textDecoration: isDisabled ? 'line-through' : 'none' }}>
                                  {meta ? meta.name : fid}
                                </span>
                                {isUnlimited ? (
                                  <span style={{ color: '#10b981', fontWeight: 700, fontSize: '0.65rem' }}>UNLIMITED</span>
                                ) : isDisabled ? (
                                  <span style={{ color: '#ef4444', fontWeight: 700, fontSize: '0.65rem' }}>DISABLED</span>
                                ) : (
                                  <span style={{ background: 'rgba(0, 242, 254, 0.1)', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.6rem', color: 'var(--primary)' }}>{limit} UNITS</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});
