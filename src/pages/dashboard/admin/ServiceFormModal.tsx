import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { adminApi } from '../../../api/services';
import { X, Check } from 'lucide-react';
import { adminStore } from '../../../store/AdminStore';
import type { Service } from '../../../store/AdminStore';

interface ServiceFormModalProps {
  editingService: Service | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const ServiceFormModal = observer(({ editingService, onClose, onSuccess }: ServiceFormModalProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'INTERNAL' | 'EXTERNAL_API'>('INTERNAL');
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([]);
  
  const { globalFeatures, isLoading } = adminStore;

  useEffect(() => {
    adminStore.fetchGlobalFeatures();
    if (editingService) {
      setName(editingService.name);
      setDescription(editingService.description || '');
      setType(editingService.type);
      setSelectedFeatureIds(editingService.features || []);
    }
  }, [editingService]);

  const toggleFeature = (id: string) => {
    setSelectedFeatureIds(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = { 
      name, 
      description, 
      type, 
      feature_ids: selectedFeatureIds,
      isActive: true 
    };

    try {
      if (editingService) {
        await adminApi.updateService(editingService.id, payload);
      } else {
        await adminApi.createService(payload);
      }
      onSuccess();
    } catch (err) {
      console.error('Failed to save service', err);
    }
  };

  // Group features by category
  const groupedFeatures = globalFeatures.reduce((acc, f) => {
    const cat = f.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(f);
    return acc;
  }, {} as Record<string, typeof globalFeatures>);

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
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h4 style={{ margin: 0, color: 'var(--primary)', fontSize: '1.25rem' }}>
            {editingService ? 'Edit Service' : 'Create New Service'}
          </h4>
          <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--dash-muted)', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <form className="settings-form" onSubmit={handleCreateOrUpdate}>
          <div className="form-group">
            <label>Service Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="e.g. Diamond Configurator" />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="Short description of the service"
              style={{ width: '100%', padding: '0.75rem', background: 'rgba(0, 0, 0, 0.4)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: '8px', minHeight: '80px', resize: 'vertical' }}
            />
          </div>

          <div className="form-group">
            <label>Service Type</label>
            <select value={type} onChange={e => setType(e.target.value as any)} style={{ width: '100%', padding: '0.75rem', background: 'rgba(0, 0, 0, 0.4)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: '8px' }}>
              <option value="INTERNAL">Internal Dashboard Tool</option>
              <option value="EXTERNAL_API">External Embeddable API</option>
            </select>
          </div>

          <div className="form-group">
            <label style={{ marginBottom: '1rem', display: 'block' }}>Technical Features (VST Matrix)</label>
            {isLoading && globalFeatures.length === 0 ? <p>Loading features...</p> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {Object.entries(groupedFeatures).map(([category, features]) => (
                  <div key={category}>
                    <h5 style={{ fontSize: '0.7rem', color: 'var(--dash-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.25rem' }}>
                      {category}
                    </h5>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                      {features.map(f => {
                        const isSelected = selectedFeatureIds.includes(f.id);
                        return (
                          <div 
                            key={f.id} 
                            onClick={() => toggleFeature(f.id)}
                            style={{ 
                              padding: '0.5rem 0.75rem', 
                              background: isSelected ? 'rgba(0, 242, 254, 0.1)' : 'rgba(255,255,255,0.02)', 
                              border: `1px solid ${isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.05)'}`,
                              borderRadius: '6px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            <span style={{ fontSize: '0.75rem', color: isSelected ? 'white' : 'var(--dash-text)' }}>{f.name}</span>
                            {isSelected && <Check size={14} color="var(--primary)" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="danger-btn" onClick={onClose} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', color: 'white' }}>
              Cancel
            </button>
            <button type="submit" className="submit-btn" style={{ flex: 1, marginTop: 0 }}>
              {editingService ? 'Save Changes' : 'Create Service'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});
