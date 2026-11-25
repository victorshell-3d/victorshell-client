import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import { appStore } from '../../store/AppStore';
import { userStore } from '../../store/UserStore';
import { userApi } from '../../api/services';
import { useRazorpay } from 'react-razorpay';
import { Box, Typography, Card, CardContent, Grid, Button, CircularProgress, Chip, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { Zap, Check } from 'lucide-react';

export const UserPlans = observer(() => {
  const { plans, isPublicDataLoading } = appStore;
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly' | 'onetime'>('monthly');
  const [processingId, setProcessingId] = useState<string | number | null>(null);
  const { Razorpay } = useRazorpay();

  useEffect(() => {
    appStore.fetchPublicData();
    userStore.fetchMyData();
  }, []);

  const handleBuy = async (planId: number) => {
    setProcessingId(planId);
    try {
      const { data } = await userApi.createSubscriptionOrder(planId, billingCycle);
      if (data.free) {
        alert('Free plan activated successfully!');
        userStore.fetchMyData(true);
        return;
      }
      const options: any = {
        key: data.key,
        name: "VictorShell",
        description: "License Purchase",
        ...(data.subscription_id ? { subscription_id: data.subscription_id, currency: 'USD' } : { order_id: data.order_id, amount: data.amount, currency: data.currency }),
        handler: async (res: any) => {
          try {
            await userApi.verifySubscriptionPayment({
              plan_id: planId,
              cycle: billingCycle,
              razorpay_order_id: res.razorpay_order_id,
              razorpay_subscription_id: res.razorpay_subscription_id,
              razorpay_payment_id: res.razorpay_payment_id,
              razorpay_signature: res.razorpay_signature,
            });
            alert('Subscription activated successfully!');
            userStore.fetchMyData(true);
          } catch (err: any) {
            alert(err.response?.data?.message || 'Payment verification failed');
          }
        },
        theme: { color: "#6366f1" },
      };
      const rzp = new Razorpay(options);
      rzp.open();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to initiate purchase');
    } finally {
      setProcessingId(null);
    }
  };

  const handleTrial = async (planId: number) => {
    setProcessingId(planId);
    try {
      await userApi.activateTrial(planId);
      alert('Free Trial activated!');
      userStore.fetchMyData(true);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to activate trial');
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, textTransform: 'uppercase', letterSpacing: 1 }}>
            AVAILABLE PLANS
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select a plan to purchase, upgrade, or start a trial.
          </Typography>
        </Box>

        <ToggleButtonGroup
          value={billingCycle}
          exclusive
          onChange={(_, value) => value && setBillingCycle(value)}
          size="small"
          sx={{
            bgcolor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            '& .MuiToggleButton-root': {
              color: 'text.secondary',
              px: 2,
              py: 0.75,
              fontWeight: 600,
              fontSize: '0.8rem',
              '&.Mui-selected': {
                bgcolor: '#6366f1',
                color: '#fff',
                '&:hover': { bgcolor: '#4f46e5' }
              }
            }
          }}
        >
          <ToggleButton value="monthly">Monthly</ToggleButton>
          <ToggleButton value="yearly">Yearly (Save 20%)</ToggleButton>
          <ToggleButton value="onetime">Lifetime</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {isPublicDataLoading && plans.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(auto-fill, minmax(300px, 1fr))' }, 
          gap: 3, 
          alignItems: 'stretch' 
        }}>
          {plans.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : billingCycle === 'yearly' ? plan.yearlyPrice : plan.oneTimePrice;
            const periodLabel = billingCycle === 'monthly' ? '/month' : billingCycle === 'yearly' ? '/year' : ' one-time';
            const isSubscribed = userStore.subscriptions.some(s => Number(s.plan_id) === Number(plan.id) && s.status === 'active');

            return (
              <Card 
                key={plan.id}
                elevation={0}
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  bgcolor: 'rgba(15, 23, 42, 0.6)',
                  border: isSubscribed ? '1px solid #10b981' : '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 3,
                  p: 2.5,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: isSubscribed ? '#10b981' : 'rgba(99, 102, 241, 0.4)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <CardContent sx={{ p: '0 !important', mb: 2, flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>
                      {plan.name}
                    </Typography>
                    {isSubscribed && (
                      <Chip label="ACTIVE" size="small" color="success" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 800 }} />
                    )}
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h4" component="span" sx={{ fontWeight: 800, color: '#fff' }}>
                      {price !== null ? `$${price}` : 'Custom'}
                    </Typography>
                    <Typography variant="body2" component="span" color="text.secondary" sx={{ ml: 0.5 }}>
                      {price !== null ? periodLabel : ''}
                    </Typography>
                  </Box>

                  {plan.services && plan.services.length > 0 && (
                    <Box sx={{ mt: 'auto', pt: 1 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 1 }}>
                        INCLUDED MODULES:
                      </Typography>
                      {plan.services.map((svc: any) => (
                        <Box key={svc.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Check size={14} color="#10b981" />
                          <Typography variant="body2" sx={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)' }}>
                            {svc.name}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </CardContent>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 'auto' }}>
                  <Button
                    variant="contained"
                    fullWidth
                    disabled={processingId === plan.id || isSubscribed}
                    onClick={() => handleBuy(Number(plan.id))}
                    startIcon={processingId === plan.id ? <CircularProgress size={16} color="inherit" /> : <Zap size={16} />}
                    sx={{
                      bgcolor: '#6366f1',
                      color: '#fff',
                      fontWeight: 700,
                      py: 1,
                      textTransform: 'none',
                      '&:hover': { bgcolor: '#4f46e5' }
                    }}
                  >
                    {isSubscribed ? 'Subscribed' : 'Purchase Plan'}
                  </Button>

                  {!isSubscribed && plan.trialDays > 0 && (
                    <Button
                      variant="outlined"
                      fullWidth
                      disabled={processingId === plan.id}
                      onClick={() => handleTrial(Number(plan.id))}
                      sx={{
                        borderColor: 'rgba(255,255,255,0.15)',
                        color: 'text.secondary',
                        fontWeight: 600,
                        py: 0.75,
                        fontSize: '0.8rem',
                        textTransform: 'none',
                        '&:hover': { borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }
                      }}
                    >
                      Start {plan.trialDays >= 30 ? '1-Month' : `${plan.trialDays}-Day`} Free Trial
                    </Button>
                  )}
                </Box>
              </Card>
            );
          })}
        </Box>
      )}
    </Box>
  );
});
