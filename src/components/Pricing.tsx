import { useEffect, useState, useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { useNavigate } from 'react-router-dom';
import { appStore, type PlanServiceItem } from '../store/AppStore';
import { FeatureID, FEATURE_METADATA } from '../constants/features';
import { userApi } from '../api/services';
import { useRazorpay } from 'react-razorpay';
import { authStore } from '../store/auth/AuthStore';
import { userStore } from '../store/UserStore';
import type { RazorpayCheckoutOptions, RazorpayFailureResponse, RazorpaySuccessResponse } from '../types/razorpay';
import { createRazorpayCheckout } from '../utils/razorpay';
import { getErrorMessage } from '../utils/errors';

export const Pricing = observer(() => {
  const { plans, isPublicDataLoading } = appStore;
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly' | 'onetime'>('monthly');
  const navigate = useNavigate();
  const { Razorpay } = useRazorpay();
  const [isProcessing, setIsProcessing] = useState<string | number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (plans.length > 0) {
      const paidPlans = plans.filter(p => (p.monthlyPrice ?? 0) > 0);
      if (paidPlans.length > 0) setBillingCycle('monthly');
    }
  }, [plans]);

  const handleSubscribe = async (planId: string | number) => {
    if (!authStore.isAuthenticated) {
      navigate('/register');
      return;
    }

    setIsProcessing(planId);
    try {
      const { data } = await userApi.createSubscriptionOrder(planId as number, billingCycle);
      
      if (data.free) {
        alert('Free plan activated successfully!');
        navigate('/dashboard');
        return;
      }

      const options: RazorpayCheckoutOptions = {
        key: data.key,
        name: "Victor Shell",
        description: "Software License",
        ...(data.subscription_id
          ? { subscription_id: data.subscription_id }
          : { order_id: data.order_id, amount: data.amount, currency: data.currency }),
        handler: async (res: RazorpaySuccessResponse) => {
          try {
            await userApi.verifySubscriptionPayment({
              plan_id: planId,
              cycle: billingCycle,
              razorpay_order_id: res.razorpay_order_id,
              razorpay_subscription_id: res.razorpay_subscription_id,
              razorpay_payment_id: res.razorpay_payment_id,
              razorpay_signature: res.razorpay_signature,
            });
            alert('Subscription active. Welcome to Victor Shell.');
            userStore.fetchMyData(true);
            navigate('/dashboard/subscriptions');
          } catch (err: unknown) {
            console.error('Payment verification failed', err);
            alert(getErrorMessage(err, 'Payment verification failed'));
          }
        },
        theme: {
          color: "#0071e3",
        },
      };

      const rzp = createRazorpayCheckout(Razorpay, options);
      rzp.on('payment.failed', (response: RazorpayFailureResponse) => {
        alert(`Payment Failed: ${response.error.description}`);
      });
      rzp.open();
    } catch (err: unknown) {
      console.error('Failed to initiate subscription', err);
      alert(getErrorMessage(err, 'Failed to initiate purchase'));
    } finally {
      setIsProcessing(null);
    }
  };

  if (isPublicDataLoading && (plans?.length || 0) === 0) {
    return (
      <section id="pricing" className="section-padding" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading licensing data...</p>
      </section>
    );
  }

  const fallbackPlans = [
    {
      id: 1, name: 'Starter', monthlyPrice: 99, yearlyPrice: 950, oneTimePrice: null,
      services: [{ id: 1, name: 'Basic Configurator', features: ['basic_3d', 'email_support'] }]
    },
    {
      id: 2, name: 'Professional Bundle', monthlyPrice: 299, yearlyPrice: 2800, oneTimePrice: null,
      services: [{ id: 2, name: 'Advanced Configurator', features: ['basic_3d', 'custom_materials', 'priority_support'] }]
    },
    {
      id: 3, name: 'Enterprise', monthlyPrice: null, yearlyPrice: null, oneTimePrice: null,
      services: [{ id: 3, name: 'Full Platform Access', features: ['basic_3d', 'custom_materials', 'api_access', 'Dedicated Post-Launch Maintenance'] }]
    }
  ];

  const displayPlans = (plans?.length || 0) > 0 ? plans : fallbackPlans;

  const hasMonthly = displayPlans.some(p => p.monthlyPrice !== null && p.monthlyPrice > 0);
  const hasYearly = displayPlans.some(p => p.yearlyPrice !== null && p.yearlyPrice > 0);
  const hasOneTime = displayPlans.some(p => p.oneTimePrice !== null && p.oneTimePrice > 0);

  const bundlePlan = displayPlans.find(p => p.name.includes('Bundle'));
  const foundationPlan = displayPlans.find(p => p.name.includes('Starter') || p.name.includes('Foundation') || p.name.includes('Basic'));
  const modulePlans = displayPlans.filter(p => p.id !== bundlePlan?.id && p.id !== foundationPlan?.id);

  const orderedPlans = [
    ...(foundationPlan ? [foundationPlan] : []),
    ...modulePlans,
    ...(bundlePlan ? [bundlePlan] : [])
  ];

  return (
    <section id="pricing" className="section-padding">
      <div className="container">
        
        <div className="section-header reveal" style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-tag">Software Licensing</span>
          <h2 className="section-title">Flexible Pricing Tiers</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Choose your technical foundation and layer specialized 3D modules.
          </p>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '48px' }} className="reveal">
          <div style={{ 
            display: 'flex', 
            background: 'var(--card-bg)', 
            borderRadius: '999px', 
            padding: '4px', 
            border: '1px solid var(--border-color)',
            backdropFilter: 'blur(10px)' 
          }}>
            {hasMonthly && (
              <button 
                onClick={() => setBillingCycle('monthly')} 
                style={{ 
                  background: billingCycle === 'monthly' ? 'var(--accent-blue)' : 'transparent', 
                  color: billingCycle === 'monthly' ? 'white' : 'var(--text-secondary)', 
                  border: 'none', padding: '10px 24px', borderRadius: '999px', cursor: 'pointer', 
                  fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700,
                  transition: 'var(--transition-fast)' 
                }}
              >Monthly</button>
            )}
            {hasYearly && (
              <button 
                onClick={() => setBillingCycle('yearly')} 
                style={{ 
                  background: billingCycle === 'yearly' ? 'var(--accent-blue)' : 'transparent', 
                  color: billingCycle === 'yearly' ? 'white' : 'var(--text-secondary)', 
                  border: 'none', padding: '10px 24px', borderRadius: '999px', cursor: 'pointer', 
                  fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700,
                  transition: 'var(--transition-fast)' 
                }}
              >Yearly</button>
            )}
            {hasOneTime && (
              <button 
                onClick={() => setBillingCycle('onetime')} 
                style={{ 
                  background: billingCycle === 'onetime' ? 'var(--accent-blue)' : 'transparent', 
                  color: billingCycle === 'onetime' ? 'white' : 'var(--text-secondary)', 
                  border: 'none', padding: '10px 24px', borderRadius: '999px', cursor: 'pointer', 
                  fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700,
                  transition: 'var(--transition-fast)' 
                }}
              >Lifetime</button>
            )}
          </div>
        </div>

        <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="reveal">
          <div ref={carouselRef} className="pricing-carousel">
            {orderedPlans.map((plan) => {
              const isFoundation = plan.id === foundationPlan?.id;
              const isFeatured = plan.id === bundlePlan?.id || plan.id === foundationPlan?.id; 

              let displayPrice = null;
              let displayCycle = '';
              if (billingCycle === 'monthly') { displayPrice = plan.monthlyPrice; displayCycle = '/mo'; } 
              else if (billingCycle === 'yearly') { displayPrice = plan.yearlyPrice; displayCycle = '/yr'; } 
              else if (billingCycle === 'onetime') { displayPrice = plan.oneTimePrice; displayCycle = ' one-time'; }

              const isPriceAvailable = displayPrice !== null;
              const isFree = isFoundation && displayPrice === 0;

              const activePlanIds = userStore.subscriptions.filter(s => s.status === 'active').map(s => s.plan.id);
              const isActive = activePlanIds.includes(plan.id);

              return (
                <div key={plan.id} className={`pricing-card ${isFeatured ? 'featured' : ''}`}>
                  {isFeatured && <div className="pricing-badge">Popular</div>}
                  
                  <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.5rem', margin: 0, color: 'white', fontFamily: 'var(--font-title)', letterSpacing: '-0.02em' }}>{plan.name}</h3>
                    <div className="price-val">
                      {isFree ? (
                        <span style={{ color: 'var(--accent-purple)' }}>Open</span>
                      ) : isPriceAvailable ? (
                        <>${displayPrice}<span>{displayCycle}</span></>
                      ) : (
                        <span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>Custom</span>
                      )}
                    </div>
                  </div>

                  <ul className="price-features">
                    {plan.services.map((s: PlanServiceItem) => {
                      const featureIds = s.features || [];
                      if (featureIds.length === 0) return null;
                      return (
                        <li key={s.id} style={{ flexDirection: 'column', gap: '8px' }}>
                          <div style={{ fontWeight: 600, color: 'white', fontSize: '0.85rem' }}>{s.name}</div>
                          {featureIds.map((fid: string) => {
                            const limit = s.featureLimits?.[fid];
                            const isDisabled = limit === 0;
                            if (isDisabled && !isFoundation) return null;

                            return (
                              <div key={fid} style={{ display: 'flex', gap: '8px', opacity: isDisabled ? 0.4 : 1, fontSize: '0.9rem' }}>
                                <CheckCircle size={16} />
                                <span>{FEATURE_METADATA[fid as FeatureID]?.name || fid}</span>
                              </div>
                            );
                          })}
                        </li>
                      );
                    })}
                  </ul>

                  <button 
                    onClick={() => handleSubscribe(plan.id)} 
                    disabled={isProcessing === plan.id || isActive} 
                    className={`price-btn ${isFeatured ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ opacity: (isProcessing === plan.id || isActive) ? 0.7 : 1 }}
                  >
                    {isActive ? 'Current Plan' : isProcessing === plan.id ? 'Processing...' : isFree ? 'Get Started' : isPriceAvailable ? 'Subscribe Now' : 'Contact Sales'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Carousel Arrow Navigation Buttons */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
            <button 
              onClick={scrollLeft}
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                color: 'white',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                backdropFilter: 'blur(10px)'
              }}
              className="carousel-nav-btn"
              title="Scroll Left"
            >
              ❮
            </button>
            <button 
              onClick={scrollRight}
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                color: 'white',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                backdropFilter: 'blur(10px)'
              }}
              className="carousel-nav-btn"
              title="Scroll Right"
            >
              ❯
            </button>
          </div>
        </div>

        {/* Global Synergy & Licensing Policy Footer */}
        <div style={{ 
          marginTop: '64px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '32px',
        }} className="reveal">
          <div className="specs-container" style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, var(--accent-blue), transparent)' }}></div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '16px', fontFamily: 'var(--font-title)' }}>
              Global Feature Synergy
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Our architecture is modular and interlinked. Capabilities unlocked in one module are globally synchronized across your workspace. These features will automatically activate in any other compatible module you access, at no additional cost.
            </p>
          </div>

          <div className="specs-container" style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, var(--accent-purple), transparent)' }}></div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '16px', fontFamily: 'var(--font-title)' }}>
              Deployment & API Keys
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Every subscription tier includes 1 Core API Key by default, licensed for use on a single primary commercial domain. Additional API keys can be generated dynamically at a +50% cost of your base plan.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
});
