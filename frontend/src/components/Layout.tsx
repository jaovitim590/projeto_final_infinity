import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button,
  Chip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Inventory as InventoryIcon,
  People as PeopleIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, role, user } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Recursos', icon: <InventoryIcon />, path: '/resources' },
  ];

  if (role === 'manager' || role === 'security_admin') {
    menuItems.push({ text: 'Usuários', icon: <PeopleIcon />, path: '/admin' });
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="fixed"
        sx={{
          bgcolor: 'background.paper',
          borderBottom: '2px solid',
          borderColor: 'primary.main',
          boxShadow: '0 2px 12px rgba(253, 184, 19, 0.1)',
        }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setDrawerOpen(true)}
            sx={{
              mr: 2,
              '&:hover': {
                bgcolor: 'rgba(253, 184, 19, 0.1)',
              },
            }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 1,
                bgcolor: 'rgba(253, 184, 19, 0.15)',
                border: '1px solid',
                borderColor: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography sx={{ color: 'primary.main', fontWeight: 700, fontSize: '1.2rem' }}>
                W
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.05em' }}>
              WAYNE INDUSTRIES
            </Typography>
          </Box>

          <Chip
            label={user?.username}
            size="small"
            sx={{
              mr: 2,
              bgcolor: 'rgba(253, 184, 19, 0.1)',
              color: 'primary.main',
              fontWeight: 600,
            }}
          />

          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{
              color: 'text.primary',
              '&:hover': {
                bgcolor: 'rgba(253, 184, 19, 0.1)',
                color: 'primary.main',
              },
            }}
          >
            Sair
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 250, pt: 2 }}>
          <Box sx={{ px: 2, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700 }}>
              WAYNE
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {role?.replace('_', ' ').toUpperCase()}
            </Typography>
          </Box>

          <List>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.path}
                selected={location.pathname === item.path}
                onClick={() => {
                  navigate(item.path);
                  setDrawerOpen(false);
                }}
                sx={{
                  '&.Mui-selected': {
                    bgcolor: 'rgba(253, 184, 19, 0.1)',
                    borderRight: '3px solid',
                    borderColor: 'primary.main',
                  },
                }}
              >
                <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.main' : 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, pt: 8 }}>
        <Outlet />
      </Box>
    </Box>
  );
}