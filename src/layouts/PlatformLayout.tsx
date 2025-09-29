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
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Collapse,
  Chip,
  Stack,
  TextField,
  InputAdornment,
  Tooltip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Apps as AppsIcon,
  Dashboard as DashboardIcon,
  ExpandLess,
  ExpandMore,
  Search as SearchIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Business as BusinessIcon,
  SwapHoriz as SwitchIcon,
  Store as MarketplaceIcon,
  DataUsage as DataIcon,
  Extension as IntegrationIcon,
  Assessment as AnalyticsIcon,
  People as CRMIcon,
  DirectionsCar as InventoryIcon,
  Build as ServiceIcon,
  AccountBalance as FinanceIcon,
  Campaign as MarketingIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store';
import { 
  selectCurrentUser, 
  selectCurrentOrganization,
  selectActiveModules,
  selectSidebarCollapsed,
  selectTheme,
  selectUnreadNotifications,
  toggleSidebar,
  setTheme,
  setCurrentModule,
  markNotificationRead,
  setSwitchingOrganization,
} from '../store/slices/platformSlice';

const DRAWER_WIDTH = 280;

const moduleIcons: Record<string, React.ReactNode> = {
  'financing': <FinanceIcon />,
  'crm': <CRMIcon />,
  'inventory': <InventoryIcon />,
  'service': <ServiceIcon />,
  'marketing': <MarketingIcon />,
  'analytics': <AnalyticsIcon />,
  'integration': <IntegrationIcon />,
  'marketplace': <MarketplaceIcon />,
  'data': <DataIcon />,
};

const PlatformLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  
  const currentUser = useAppSelector(selectCurrentUser);
  const currentOrganization = useAppSelector(selectCurrentOrganization);
  const activeModules = useAppSelector(selectActiveModules);
  const sidebarCollapsed = useAppSelector(selectSidebarCollapsed);
  const theme = useAppSelector(selectTheme);
  const unreadNotifications = useAppSelector(selectUnreadNotifications);
  
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
  const [notificationMenuAnchor, setNotificationMenuAnchor] = useState<null | HTMLElement>(null);
  const [orgSwitcherAnchor, setOrgSwitcherAnchor] = useState<null | HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  // Mock organizations for demo
  const organizations = [
    { id: '1', name: 'AutoMax Dealer Group', type: 'group' as const },
    { id: '2', name: 'Downtown Toyota', type: 'dealership' as const },
    { id: '3', name: 'Westside Honda', type: 'dealership' as const },
  ];

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleNotificationMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationMenuAnchor(event.currentTarget);
  };

  const handleNotificationMenuClose = () => {
    setNotificationMenuAnchor(null);
  };

  const handleOrgSwitcherOpen = (event: React.MouseEvent<HTMLElement>) => {
    setOrgSwitcherAnchor(event.currentTarget);
  };

  const handleOrgSwitcherClose = () => {
    setOrgSwitcherAnchor(null);
  };

  const handleThemeToggle = () => {
    dispatch(setTheme(theme === 'light' ? 'dark' : 'light'));
  };

  const handleModuleClick = (moduleId: string, path: string) => {
    dispatch(setCurrentModule(moduleId));
    navigate(path);
  };

  const handleModuleExpand = (moduleId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const handleOrgSwitch = (_orgId: string) => {
    dispatch(setSwitchingOrganization(true));
    // In real app, this would trigger API call to switch organization
    setTimeout(() => {
      // Mock organization switch
      dispatch(setSwitchingOrganization(false));
    }, 1000);
    handleOrgSwitcherClose();
  };

  const handleLogout = () => {
    // TODO: Implement logout
    navigate('/login');
  };

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  const filteredModules = activeModules.filter(module =>
    module.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    module.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Header */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: '#0f172a',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
          borderBottom: 'none',
        }}
      >
        <Toolbar sx={{ height: 64 }}>
          {/* Menu Toggle */}
          <IconButton
            color="inherit"
            aria-label="toggle drawer"
            onClick={() => dispatch(toggleSidebar())}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Typography 
            variant="h5" 
            noWrap 
            component="div" 
            sx={{ 
              fontWeight: 600,
              letterSpacing: '-0.02em',
              mr: 4,
              color: '#ffffff',
              '&:hover': {
                textDecoration: 'none',
              },
            }}
          >
            VOLTRON
          </Typography>
          {/* Organization Switcher */}
          {currentOrganization && (
            <Button
              onClick={handleOrgSwitcherOpen}
              sx={{
                color: 'white',
                textTransform: 'none',
                mr: 2,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
              startIcon={<BusinessIcon />}
              endIcon={<SwitchIcon />}
            >
              {currentOrganization.name}
            </Button>
          )}

          <Box sx={{ flexGrow: 1 }} />

          {/* Global Search */}
          <TextField
            size="small"
            placeholder="Search across platform..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              mr: 2,
              width: 300,
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#8b5cf6',
                },
              },
              '& .MuiInputBase-input::placeholder': {
                color: 'rgba(255, 255, 255, 0.7)',
              },
            }}
          />

          {/* Theme Toggle */}
          <Tooltip title="Toggle theme">
            <IconButton onClick={handleThemeToggle} sx={{ color: 'white', mr: 1 }}>
              {theme === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton onClick={handleNotificationMenuOpen} sx={{ color: 'white', mr: 1 }}>
              <Badge badgeContent={unreadNotifications.length} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* User Avatar */}
          <Tooltip title="User menu">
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
          </Tooltip>
        </Toolbar>
      </AppBar>

      {/* Side Navigation Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: sidebarCollapsed ? 64 : DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: sidebarCollapsed ? 64 : DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: '#1e293b',
            color: 'white',
            borderRight: '1px solid #334155',
            mt: '64px',
            height: 'calc(100% - 64px)',
            transition: 'width 0.3s ease',
            overflowX: 'hidden',
            boxShadow: '2px 0 4px rgba(0, 0, 0, 0.05)',
          },
        }}
      >
        <Toolbar sx={{ height: 64 }} />
        {/* Dashboard Link */}
        <List sx={{ pt: 1 }}>
          <ListItem disablePadding>
            <ListItemButton
              selected={isActive('/dashboard')}
              onClick={() => handleModuleClick('dashboard', '/dashboard')}
              sx={{
                minHeight: 48,
                justifyContent: sidebarCollapsed ? 'center' : 'initial',
                px: 2.5,
                '&.Mui-selected': {
                  backgroundColor: 'rgba(139, 92, 246, 0.2)',
                  borderRight: '3px solid #8b5cf6',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: sidebarCollapsed ? 0 : 3,
                  justifyContent: 'center',
                  color: 'inherit',
                }}
              >
                <DashboardIcon />
              </ListItemIcon>
              {!sidebarCollapsed && (
                <ListItemText primary="Dashboard" />
              )}
            </ListItemButton>
          </ListItem>
        </List>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Active Modules */}
        <List sx={{ flexGrow: 1, py: 1 }}>
          {filteredModules.map((module) => (
            <React.Fragment key={module.id}>
              <ListItem disablePadding>
                <ListItemButton
                  selected={isActive(`/${module.id}`)}
                  onClick={() => {
                    if (module.routes.length > 1) {
                      handleModuleExpand(module.id);
                    } else {
                      handleModuleClick(module.id, module.routes[0]?.path || `/${module.id}`);
                    }
                  }}
                  sx={{
                    minHeight: 48,
                    justifyContent: sidebarCollapsed ? 'center' : 'initial',
                    px: 2.5,
                    '&.Mui-selected': {
                      backgroundColor: 'rgba(139, 92, 246, 0.2)',
                      borderRight: '3px solid #8b5cf6',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: sidebarCollapsed ? 0 : 3,
                      justifyContent: 'center',
                      color: 'inherit',
                    }}
                  >
                    {moduleIcons[module.category] || <AppsIcon />}
                  </ListItemIcon>
                  {!sidebarCollapsed && (
                    <>
                      <ListItemText 
                        primary={module.name}
                        secondary={module.description}
                        secondaryTypographyProps={{
                          sx: { color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.75rem' }
                        }}
                      />
                      {module.routes.length > 1 && (
                        expandedModules[module.id] ? <ExpandLess /> : <ExpandMore />
                      )}
                    </>
                  )}
                </ListItemButton>
              </ListItem>
              
              {/* Sub-routes */}
              {!sidebarCollapsed && module.routes.length > 1 && (
                <Collapse in={expandedModules[module.id]} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {module.routes.map((route) => (
                      <ListItemButton
                        key={route.path}
                        sx={{ pl: 6 }}
                        selected={isActive(route.path)}
                        onClick={() => handleModuleClick(module.id, route.path)}
                      >
                        <ListItemText 
                          primary={route.component}
                          primaryTypographyProps={{
                            sx: { fontSize: '0.875rem' }
                          }}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          ))}
        </List>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Platform Tools */}
        <List sx={{ py: 1 }}>
          <ListItem disablePadding>
            <ListItemButton
              selected={isActive('/marketplace')}
              onClick={() => handleModuleClick('marketplace', '/marketplace')}
              sx={{
                minHeight: 48,
                justifyContent: sidebarCollapsed ? 'center' : 'initial',
                px: 2.5,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: sidebarCollapsed ? 0 : 3,
                  justifyContent: 'center',
                  color: 'inherit',
                }}
              >
                <MarketplaceIcon />
              </ListItemIcon>
              {!sidebarCollapsed && (
                <ListItemText primary="App Marketplace" />
              )}
            </ListItemButton>
          </ListItem>
          
          <ListItem disablePadding>
            <ListItemButton
              selected={isActive('/data-marketplace')}
              onClick={() => handleModuleClick('data-marketplace', '/data-marketplace')}
              sx={{
                minHeight: 48,
                justifyContent: sidebarCollapsed ? 'center' : 'initial',
                px: 2.5,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: sidebarCollapsed ? 0 : 3,
                  justifyContent: 'center',
                  color: 'inherit',
                }}
              >
                <DataIcon />
              </ListItemIcon>
              {!sidebarCollapsed && (
                <ListItemText primary="Data Marketplace" />
              )}
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: '64px',
          ml: 0,
          pl: 0,
          backgroundColor: '#f8fafc',
          minHeight: 'calc(100vh - 64px)',
          width: '100%',
          overflowX: 'hidden',
          overflowY: 'auto',
          boxSizing: 'border-box',
        }}
      >
        <Outlet />
      </Box>

      {/* User Menu */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={handleUserMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ mt: 1 }}
      >
        <MenuItem onClick={() => { handleUserMenuClose(); navigate('/profile'); }}>
          <PersonIcon sx={{ mr: 2 }} />
          Profile
        </MenuItem>
        <MenuItem onClick={() => { handleUserMenuClose(); navigate('/settings'); }}>
          <SettingsIcon sx={{ mr: 2 }} />
          Settings
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <LogoutIcon sx={{ mr: 2 }} />
          Logout
        </MenuItem>
      </Menu>

      {/* Organization Switcher Menu */}
      <Menu
        anchorEl={orgSwitcherAnchor}
        open={Boolean(orgSwitcherAnchor)}
        onClose={handleOrgSwitcherClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        sx={{ mt: 1 }}
      >
        {organizations.map((org) => (
          <MenuItem 
            key={org.id}
            onClick={() => handleOrgSwitch(org.id)}
            selected={org.id === currentOrganization?.id}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <BusinessIcon />
              <Box>
                <Typography variant="body2">{org.name}</Typography>
                <Chip 
                  label={org.type} 
                  size="small" 
                  variant="outlined"
                  sx={{ fontSize: '0.6rem', height: 16 }}
                />
              </Box>
            </Stack>
          </MenuItem>
        ))}
      </Menu>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationMenuAnchor}
        open={Boolean(notificationMenuAnchor)}
        onClose={handleNotificationMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ mt: 1 }}
        PaperProps={{
          sx: { width: 350, maxHeight: 400 }
        }}
      >
        {unreadNotifications.length === 0 ? (
          <MenuItem>
            <Typography variant="body2" color="text.secondary">
              No new notifications
            </Typography>
          </MenuItem>
        ) : (
          unreadNotifications.slice(0, 5).map((notification) => (
            <MenuItem 
              key={notification.id}
              onClick={() => {
                dispatch(markNotificationRead(notification.id));
                handleNotificationMenuClose();
              }}
            >
              <Box>
                <Typography variant="body2" fontWeight="medium">
                  {notification.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {notification.message}
                </Typography>
              </Box>
            </MenuItem>
          ))
        )}
        {unreadNotifications.length > 5 && (
          <MenuItem onClick={() => { handleNotificationMenuClose(); navigate('/notifications'); }}>
            <Typography variant="body2" color="primary">
              View all notifications
            </Typography>
          </MenuItem>
        )}
      </Menu>
    </Box>
  );
};

export default PlatformLayout;
