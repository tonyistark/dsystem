import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Badge,
  Stack,
  Divider,
  ListItemIcon,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Share as ShareIcon,
} from '@mui/icons-material';
import { useAppSelector } from '../store';
import { selectCurrentUser } from '../store/slices/authSlice';

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const currentUser = useAppSelector(selectCurrentUser);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // TODO: Implement logout
    navigate('/login');
  };

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  const navigationItems = [
    { text: 'Leads', path: '/leads' },
    { text: 'Applications', path: '/applications' },
    { text: 'Accounting', path: '/accounting' },
    { text: 'Performance', path: '/performance' },
    { text: 'Marketing', path: '/marketing' },
    { text: 'Resources', path: '/resources' },
    { text: 'More', path: '/more' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Black Header with Voltron branding */}
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: '#0f172a',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
          borderBottom: 'none',
        }}
      >
        <Toolbar sx={{ height: 64 }}>
          {/* Voltron Logo/Name */}
          <Typography 
            variant="h5" 
            noWrap 
            component="div" 
            sx={{ 
              fontWeight: 600,
              letterSpacing: '-0.02em',
              mr: 4,
              color: '#ffffff',
            }}
          >
            VOLTRON
          </Typography>

          {/* Navigation Tabs */}
          <Stack direction="row" spacing={0} sx={{ flexGrow: 1 }}>
            {navigationItems.map((item) => (
              <Button
                key={item.text}
                onClick={() => navigate(item.path)}
                sx={{
                  color: isActive(item.path) ? '#ffffff' : 'rgba(255, 255, 255, 0.8)',
                  borderBottom: isActive(item.path) ? '2px solid #60a5fa' : '2px solid transparent',
                  borderRadius: 0,
                  px: 2,
                  py: 2.5,
                  fontWeight: isActive(item.path) ? 500 : 400,
                  fontSize: '0.875rem',
                  textTransform: 'none',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                  },
                }}
              >
                {item.text}
              </Button>
            ))}
          </Stack>

          {/* Share Button */}
          <Button
            variant="contained"
            startIcon={<ShareIcon />}
            sx={{
              mr: 2,
              backgroundColor: '#1e293b',
              color: '#ffffff',
              textTransform: 'none',
              borderRadius: 1.5,
              px: 2.5,
              py: 1,
              fontSize: '0.875rem',
              fontWeight: 500,
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              '&:hover': {
                backgroundColor: '#334155',
                transform: 'translateY(-1px)',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Share
          </Button>

          {/* Notifications */}
          <IconButton sx={{ color: 'white', mr: 1 }}>
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* User Avatar */}
          <IconButton onClick={handleUserMenuOpen} sx={{ p: 0 }}>
            <Avatar 
              sx={{ 
                width: 36, 
                height: 36, 
                bgcolor: '#8b5cf6',
                fontSize: '0.875rem',
              }}
            >
              {currentUser?.firstName?.[0] || 'U'}
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleUserMenuClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            sx={{
              mt: 1,
              '& .MuiPaper-root': {
                borderRadius: 2,
                minWidth: 200,
              },
            }}
          >
            <MenuItem onClick={() => { handleUserMenuClose(); navigate('/settings'); }}>
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              Profile
            </MenuItem>
            <MenuItem onClick={() => { handleUserMenuClose(); navigate('/settings'); }}>
              <ListItemIcon>
                <SettingsIcon fontSize="small" />
              </ListItemIcon>
              Settings
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Main Content Area with Light Grey Background */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: '64px', // Height of the AppBar
          backgroundColor: '#f8fafc', // Light grey background
          minHeight: 'calc(100vh - 64px)',
          width: '100%',
          margin: 0,
          padding: 0,
          overflowX: 'hidden',
          overflowY: 'auto',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
