import { useEffect, useState } from 'react';
import { adminApi } from '../../../api/services';
import { Box, Typography, Card, CardContent, Grid, CircularProgress, Alert } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Analytics, TrendingUp, AttachMoney, People, GroupRemove } from '@mui/icons-material';

export const AdminAnalytics = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await adminApi.getAnalytics();
        setData(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load analytics data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box sx={{ pb: 4, maxWidth: 1200 }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 4, textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Analytics fontSize="large" color="primary" /> Revenue & Analytics
      </Typography>

      <Grid container spacing={3} sx={{ mb: 6 }}>
        {/* MRR Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AttachMoney fontSize="small" /> Monthly Recurring Revenue
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, mt: 2, color: '#10b981' }}>
                ${data.mrr.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Active Subscriptions Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <People fontSize="small" /> Active Subscriptions
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, mt: 2, color: '#3b82f6' }}>
                {data.active_subscriptions}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Churn Rate Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <GroupRemove fontSize="small" /> 30-Day Churn Rate
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, mt: 2, color: data.churn_rate > 5 ? '#ef4444' : '#10b981' }}>
                {data.churn_rate}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <TrendingUp /> Revenue Over Time (Last 6 Months)
      </Typography>

      <Card sx={{ bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.05)', p: 2 }}>
        <Box sx={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <AreaChart data={data.revenue_chart} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" tickFormatter={(value) => `$${value}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
                formatter={(value: number) => [`$${value}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Card>
    </Box>
  );
};
