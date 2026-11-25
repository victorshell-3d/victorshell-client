import React, { useEffect, useState } from 'react';
import { adminApi } from '../../../api/services';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  subscriptions?: any[];
}

export const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminApi.getUsers();
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async (userId: number, subId: number) => {
    if (!window.confirm('Are you sure you want to cancel this subscription immediately?')) return;
    try {
      await adminApi.cancelSubscription(subId);
      fetchUsers();
    } catch (err: any) {
      alert('Failed to cancel subscription: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', color: 'var(--text-main)' }}>Loading users...</div>;
  }

  return (
    <div className="dashboard-settings">
      <div className="settings-header">
        <h1 className="glitch" data-text="USER MANAGEMENT">USER MANAGEMENT</h1>
        <p>Manage users, roles, and subscriptions</p>
      </div>

      <div className="settings-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: 0 }}>Registered Users</h3>
          <button 
            onClick={fetchUsers} 
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '0.8rem' }}
            title="Refresh Data"
          >
            (Refresh List)
          </button>
        </div>

        <div style={{ 
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '8px',
          overflowX: 'auto'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.2)' }}>
                <th style={{ padding: '1rem', color: 'var(--dash-muted)', fontWeight: 500, fontSize: '0.85rem' }}>ID</th>
                <th style={{ padding: '1rem', color: 'var(--dash-muted)', fontWeight: 500, fontSize: '0.85rem' }}>Name</th>
                <th style={{ padding: '1rem', color: 'var(--dash-muted)', fontWeight: 500, fontSize: '0.85rem' }}>Email</th>
                <th style={{ padding: '1rem', color: 'var(--dash-muted)', fontWeight: 500, fontSize: '0.85rem' }}>Role</th>
                <th style={{ padding: '1rem', color: 'var(--dash-muted)', fontWeight: 500, fontSize: '0.85rem' }}>Active Plan</th>
                <th style={{ padding: '1rem', color: 'var(--dash-muted)', fontWeight: 500, fontSize: '0.85rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => {
                const activeSub = user.subscriptions && user.subscriptions.length > 0 ? user.subscriptions[0] : null;
                return (
                <tr key={user.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>{user.id}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>{user.name}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>{user.email}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      background: user.role === 'SUPER_ADMIN' ? 'rgba(251, 191, 36, 0.1)' : 'rgba(255,255,255,0.05)',
                      color: user.role === 'SUPER_ADMIN' ? '#fbbf24' : 'var(--text-main)',
                      padding: '0.3rem 0.6rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 600
                    }}>
                      {user.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Customer'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.9rem' }}>
                    {user.subscriptions && user.subscriptions.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {user.subscriptions.map((sub: any) => (
                          <div key={sub.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ 
                              color: sub.status === 'active' ? '#10b981' : sub.status === 'refund_requested' ? '#f59e0b' : '#94a3b8',
                              fontWeight: 600
                            }}>
                              {sub.plan?.name || 'Unknown Plan'}
                            </span>
                            <span style={{
                              fontSize: '0.65rem',
                              padding: '0.1rem 0.4rem',
                              borderRadius: '3px',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              background: sub.status === 'active' ? 'rgba(16, 185, 129, 0.15)' : sub.status === 'refund_requested' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                              color: sub.status === 'active' ? '#10b981' : sub.status === 'refund_requested' ? '#f59e0b' : '#94a3b8'
                            }}>
                              {sub.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span style={{ color: 'var(--dash-muted)' }}>None</span>
                    )}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    {user.subscriptions && user.subscriptions.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {user.subscriptions.map((sub: any) => (
                          <div key={sub.id} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            {sub.status === 'refund_requested' && (
                              <button
                                onClick={async () => {
                                  if (!window.confirm(`Approve and issue Razorpay refund for ${sub.plan?.name || 'this plan'}?`)) return;
                                  try {
                                    await adminApi.processRefund(sub.id);
                                    alert('Refund issued & license revoked successfully!');
                                    fetchUsers();
                                  } catch (err: any) {
                                    alert('Failed to process refund: ' + (err.response?.data?.message || err.message));
                                  }
                                }}
                                style={{
                                  background: 'rgba(245, 158, 11, 0.15)',
                                  color: '#f59e0b',
                                  border: '1px solid rgba(245, 158, 11, 0.3)',
                                  padding: '0.3rem 0.6rem',
                                  borderRadius: '4px',
                                  cursor: 'pointer',
                                  fontSize: '0.75rem',
                                  fontWeight: 600
                                }}
                              >
                                Approve Refund
                              </button>
                            )}
                            {['active', 'trialing'].includes(sub.status) && (
                              <button
                                onClick={() => handleCancelSubscription(user.id, sub.id)}
                                style={{
                                  background: 'rgba(239, 68, 68, 0.1)',
                                  color: '#ef4444',
                                  border: '1px solid rgba(239, 68, 68, 0.2)',
                                  padding: '0.3rem 0.6rem',
                                  borderRadius: '4px',
                                  cursor: 'pointer',
                                  fontSize: '0.75rem',
                                  fontWeight: 600
                                }}
                              >
                                Revoke
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </td>
                </tr>
              )})}
              {users.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: 'var(--dash-muted)' }}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
