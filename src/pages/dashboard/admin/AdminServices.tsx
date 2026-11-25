import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { adminApi } from '../../../api/services';
import { Plus, Package, Code, Edit2, Trash2 } from 'lucide-react';
import { ServiceFormModal } from './ServiceFormModal';
import { adminStore } from '../../../store/AdminStore';
import type { Service } from '../../../store/AdminStore';
import { FeatureID, FEATURE_METADATA } from '../../../constants/features';

export const AdminServices = observer(() => {
  const { services, isLoading } = adminStore;
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  useEffect(() => {
    adminStore.fetchServices();
    adminStore.fetchGlobalFeatures();
  }, []);

  const handleAddNew = () => {
    setEditingService(null);
    setShowModal(true);
  };

  const handleEditClick = (s: Service) => {
    setEditingService(s);
    setShowModal(true);
  };

  const handleModalSuccess = () => {
    setShowModal(false);
    adminStore.fetchServices(true); // Force refresh services
    adminStore.fetchPlans(true);    // Force refresh plans to sync new features
  };

  const handleDelete = async (id: string | number) => {
    if (!window.confirm("Are you sure you want to delete this service? It may affect existing plans.")) return;
    try {
      await adminApi.deleteService(id);
      adminStore.fetchServices(true);
      adminStore.fetchPlans(true);
    } catch (err) {
      console.error('Failed to delete', err);
      alert('Failed to delete service. It might be attached to a plan.');
    }
  };

  const handleRefresh = () => {
    adminStore.fetchServices(true);
    adminStore.fetchGlobalFeatures(true);
  };

  return (
    <div className="dashboard-settings">
      <div className="settings-header">
        <h1 className="glitch" data-text="SERVICES">SERVICES</h1>
        <p>Manage software modules and configurators</p>
      </div>

      <div className="settings-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <h3 style={{ margin: 0 }}>Available Services</h3>
            <button 
              onClick={handleRefresh} 
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '0.8rem' }}
              title="Refresh Data"
            >
              (Refresh List)
            </button>
          </div>
          <button className="submit-btn" onClick={handleAddNew} style={{ width: 'auto', padding: '0.5rem 1rem', marginTop: 0 }}>
            <Plus size={18} /> Add New
          </button>
        </div>

        {isLoading && services.length === 0 ? (
          <p className="glitch" data-text="SYNCHRONIZING WITH VST MATRIX...">SYNCHRONIZING WITH VST MATRIX...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {services.map(s => (
              <div key={s.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ padding: '0.75rem', background: 'rgba(255,0,255,0.1)', borderRadius: '8px', marginRight: '1rem', color: 'var(--primary)' }}>
                    {s.type === 'INTERNAL' ? <Package size={24} /> : <Code size={24} />}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 0.25rem 0' }}>{s.name}</h4>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--dash-muted)' }}>{s.description || 'No description'}</p>
                  </div>
                  
                  <div style={{ marginRight: '1.5rem' }}>
                    <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                      {s.type === 'INTERNAL' ? 'Internal Tool' : 'API License'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => handleEditClick(s)}
                      style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      title="Edit Service"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(s.id)}
                      style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#f87171', padding: '0.5rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      title="Delete Service"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {s.features && s.features.length > 0 && (
                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <h5 style={{ fontSize: '0.75rem', color: 'var(--dash-muted)', margin: '0 0 0.5rem 0', textTransform: 'uppercase' }}>Associated Technical Features</h5>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {s.features.map((f, i) => {
                        const meta = FEATURE_METADATA[f as FeatureID];
                        return (
                          <span key={i} style={{ fontSize: '0.75rem', background: 'rgba(0, 242, 254, 0.1)', color: 'var(--primary)', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(0, 242, 254, 0.2)' }}>
                            {meta ? meta.name : f}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {services.length === 0 && <p style={{ color: 'var(--dash-muted)' }}>No services created yet.</p>}
          </div>
        )}
      </div>

      {showModal && (
        <ServiceFormModal 
          editingService={editingService}
          onClose={() => setShowModal(false)}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  );
});
