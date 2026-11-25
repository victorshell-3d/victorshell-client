import React, { useState, useEffect } from 'react';
import { Outlet, Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { authStore } from '../../store/auth/AuthStore';
import { ThemeProvider, createTheme, CssBaseline, Box, Drawer, AppBar, Toolbar, List, Typography, Divider, IconButton, ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar, useMediaQuery } from '@mui/material';
import { Dashboard, VpnKey, CreditCard, Settings as SettingsIcon, Menu as MenuIcon, Logout, Layers, Analytics, People } from '@mui/icons-material';

const drawerWidth = 240;

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#ec4899', // VictorShell Pink
    },
    secondary: {
      main: '#8b5cf6', // VictorShell Purple
    },
    background: {
      default: '#050505',
      paper: '#121212',
    },
    text: {
      primary: '#ffffff',
      secondary: '#a0a0a0',
    },
  },
  typography: {
    fontFamily: '"Inter", "Space Grotesk", sans-serif',
    fontSize: 13, // Make base font slightly smaller for a denser look
    h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 800, fontSize: '2rem' },
    h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '1.75rem' },
    h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '1.5rem' },
    h4: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '1.25rem' },
    h5: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600, fontSize: '1.1rem' },
    h6: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600, fontSize: '1rem' },
    button: { fontFamily: '"Space Mono", monospace', fontWeight: 500, textTransform: 'none' },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '4px 12px',
          minWidth: 0,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small', // Automatically use compact inputs everywhere
      },
    },
    MuiSelect: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '16px !important', // Force tighter padding inside cards
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(16px)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#0a0a0a',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(5, 5, 5, 0.6)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: 'none',
          minHeight: '48px', // Make header thinner
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '48px !important', // Make header thinner
        },
      },
    },
  },
});

export const DashboardLayout = observer(() => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery(darkTheme.breakpoints.down('sm'));

  useEffect(() => {
    document.body.classList.add('dashboard-body');
    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const handleLogout = () => {
    authStore.logout();
    navigate('/login');
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const isSuperAdmin = authStore.user?.role === 'SUPER_ADMIN';

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <Dashboard /> },
    { name: 'API Keys', path: '/dashboard/api-keys', icon: <VpnKey /> },
    { name: 'Billing & Subscriptions', path: '/dashboard/subscriptions', icon: <CreditCard /> },
    { name: 'Settings', path: '/dashboard/settings', icon: <SettingsIcon /> },
    { name: 'Plans', path: '/dashboard/plans', icon: <Layers /> },
  ];

  const adminItems = isSuperAdmin ? [
    { name: 'License Manager', path: '/dashboard/admin/license-manager', icon: <VpnKey /> },
    { name: 'Admin Analytics', path: '/dashboard/admin/analytics', icon: <Analytics /> },
    { name: 'Admin Services', path: '/dashboard/admin/services', icon: <Layers /> },
    { name: 'Admin Plans', path: '/dashboard/admin/plans', icon: <CreditCard /> },
    { name: 'Admin Users', path: '/dashboard/admin/users', icon: <People /> },
    { name: 'Neural Auditor', path: '/dashboard/admin/auditor', icon: <Analytics /> },
    { name: 'Billing Sandbox', path: '/dashboard/sandbox', icon: <CreditCard /> },
  ] : [];

  const drawer = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Toolbar sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 2, background: 'linear-gradient(90deg, #ec4899, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          VICTORSHELL
        </Typography>
      </Toolbar>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)' }} />
      <List sx={{ px: 2, py: 2 }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
              <ListItemButton 
                component={RouterLink} 
                to={item.path}
                onClick={isMobile ? handleDrawerToggle : undefined}
                sx={{ 
                  borderRadius: 2, 
                  backgroundColor: active ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  borderLeft: active ? '3px solid #6366f1' : '3px solid transparent',
                  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: active ? '#6366f1' : 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.name} primaryTypographyProps={{ fontWeight: active ? 600 : 400, color: active ? '#fff' : '#a0a0a0' }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      
      {adminItems.length > 0 && (
        <>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)', my: 1, mx: 2 }} />
          <Typography variant="overline" sx={{ px: 3, color: 'text.secondary', fontWeight: 600 }}>
            Super Admin
          </Typography>
          <List sx={{ px: 2 }}>
            {adminItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
                  <ListItemButton 
                    component={RouterLink} 
                    to={item.path}
                    onClick={isMobile ? handleDrawerToggle : undefined}
                    sx={{ 
                      borderRadius: 2, 
                      backgroundColor: active ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                      borderLeft: active ? '3px solid #6366f1' : '3px solid transparent',
                      '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' }
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: active ? '#6366f1' : 'inherit' }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.name} primaryTypographyProps={{ fontWeight: active ? 600 : 400, color: active ? '#fff' : '#a0a0a0' }} />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </>
      )}

      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ p: 2, mt: 'auto' }}>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, '&:hover': { backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' } }}>
            <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  );

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', position: 'relative', overflow: 'hidden', bgcolor: 'background.default' }}>
        <Box className="bg-glow" sx={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', filter: 'blur(120px)', zIndex: 0, opacity: 0.4, top: -200, left: -200, background: 'radial-gradient(circle, #6366f1, transparent 70%)', pointerEvents: 'none' }} />
        <Box className="bg-glow-2" sx={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', filter: 'blur(120px)', zIndex: 0, opacity: 0.4, bottom: '20%', right: -200, background: 'radial-gradient(circle, #c084fc, transparent 70%)', pointerEvents: 'none' }} />
        
        <AppBar
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
            zIndex: 10,
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                {authStore.user?.name?.charAt(0) || 'U'}
              </Avatar>
              <Typography variant="body2" sx={{ fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>
                {authStore.user?.name || 'User'}
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>

        <Box
          component="nav"
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 }, zIndex: 20 }}
          aria-label="mailbox folders"
        >
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, 
            }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
          >
            {drawer}
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', sm: 'block' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
            open
          >
            {drawer}
          </Drawer>
        </Box>

        <Box
          component="main"
          sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, width: { sm: `calc(100% - ${drawerWidth}px)` }, zIndex: 1, position: 'relative' }}
        >
          <Toolbar />
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
});
