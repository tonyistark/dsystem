import React, { useState, useRef, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Tooltip,
  TextField,
  InputAdornment,
  Collapse,
  Button,
  Chip,
  Paper,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  TrendingUp as AnalyticsIcon,
  People as CrmIcon,
  Inventory as InventoryIcon,
  Build as ServiceIcon,
  AccountBalance as FinancingIcon,
  DataIcon,
  ExtensionIcon,
  ArrowDropDown as ArrowDropDownIcon,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
  Person as PersonIcon,
  ExpandLess,
  ExpandMore,
  Apps as AppsIcon,
  Store as MarketplaceIcon,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  DragIndicator as DragIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  FiberManualRecord as DotIcon,
  Circle as CircleIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ChevronRight as ChevronRightIcon,
  MoreVert as MoreVertIcon,
  Home as HomeIcon,
  Article as DocumentIcon,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../store';
import {
  selectCurrentOrganization,
  selectActiveModules,
  selectCurrentModule,
  setCurrentModule,
  selectSidebarCollapsed,
  toggleSidebar,
  selectTheme,
  setTheme,
  selectUnreadNotifications,
  setSwitchingOrganization,
} from '../store/slices/platformSlice';

const DRAWER_WIDTH = 280;
const DRAWER_COLLAPSED_WIDTH = 72;

// Module icons mapping
const moduleIcons: Record<string, React.ReactElement> = {
  dashboard: <DashboardIcon />,
  crm: <CrmIcon />,
  inventory: <InventoryIcon />,
  service: <ServiceIcon />,
  analytics: <AnalyticsIcon />,
  marketing: <AnalyticsIcon />,
  financing: <FinancingIcon />,
  sales: <PersonIcon />,
  support: <PersonIcon />,
  integration: <AppsIcon />,
};

// Badge status colors
const statusColors = {
  urgent: '#EF4444',
  warning: '#F59E0B',
  success: '#10B981',
  new: '#3B82F6',
  default: '#6B7280',
};

// Menu item type
interface EnhancedMenuItem {
  id: string;
  label: string;
  icon: React.ReactElement;
  path: string;
  badge?: {
    count: number;
    status: keyof typeof statusColors;
  };
  subitems?: EnhancedMenuItem[];
  pinned?: boolean;
  recentlyUsed?: boolean;
  customOrder?: number;
}

const PlatformLayoutEnhanced: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  
  const currentOrganization = useAppSelector(selectCurrentOrganization);
  const activeModules = useAppSelector(selectActiveModules);
  const currentModule = useAppSelector(selectCurrentModule);
  const sidebarCollapsed = useAppSelector(selectSidebarCollapsed);
  const globalTheme = useAppSelector(selectTheme);
  const unreadNotifications = useAppSelector(selectUnreadNotifications);
  
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [pinnedItems, setPinnedItems] = useState<string[]>(['dashboard', 'navigator']);
  const [customMenuOrder, setCustomMenuOrder] = useState<string[]>([]);
  const [showTooltip, setShowTooltip] = useState<string | null>(null);
  
  const menuRef = useRef<HTMLUListElement>(null);

  // Separate modules and marketplaces for sectioned display
  const regularModules = activeModules.filter(module => module.category !== 'marketplace');
  const marketplaceModules = activeModules.filter(module => module.category === 'marketplace');

  // Enhanced menu items for regular modules
  const enhancedMenuItems: EnhancedMenuItem[] = regularModules.map(module => ({
    id: module.id,
    label: module.name,
    icon: moduleIcons[module.category] || <AppsIcon />,
    path: module.routes[0]?.path || `/${module.id}`,
    badge: undefined, // Removed demo badges
    subitems: module.routes.length > 1 ? module.routes.map(route => ({
      id: `${module.id}-${route.path}`,
      label: route.component,
      icon: <CircleIcon sx={{ fontSize: 8 }} />,
      path: route.path,
    })) : undefined,
    pinned: pinnedItems.includes(module.id),
  }));

  // Enhanced menu items for marketplace modules
  const enhancedMarketplaceItems: EnhancedMenuItem[] = marketplaceModules.map(module => ({
    id: module.id,
    label: module.name,
    icon: <MarketplaceIcon />,
    path: module.routes[0]?.path || `/${module.id}`,
    badge: undefined,
    subitems: module.routes.length > 1 ? module.routes.map(route => ({
      id: `${module.id}-${route.path}`,
      label: route.component,
      icon: <CircleIcon sx={{ fontSize: 8 }} />,
      path: route.path,
    })) : undefined,
    pinned: pinnedItems.includes(module.id),
  }));

  // Sort menu items based on custom order and pinned status
  const sortedMenuItems = [...enhancedMenuItems].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    const aOrder = customMenuOrder.indexOf(a.id);
    const bOrder = customMenuOrder.indexOf(b.id);
    if (aOrder !== -1 && bOrder !== -1) return aOrder - bOrder;
    if (aOrder !== -1) return -1;
    if (bOrder !== -1) return 1;
    return 0;
  });

  const handleModuleClick = (item: EnhancedMenuItem) => {
    if (item.subitems) {
      setExpandedModules(prev => ({
        ...prev,
        [item.id]: !prev[item.id]
      }));
    } else {
      dispatch(setCurrentModule(item.id));
      navigate(item.path);
    }
  };

  const handlePinToggle = (itemId: string) => {
    setPinnedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    setDraggedItem(itemId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedItem || draggedItem === targetId) return;

    const draggedIndex = sortedMenuItems.findIndex(item => item.id === draggedItem);
    const targetIndex = sortedMenuItems.findIndex(item => item.id === targetId);
    
    const newOrder = [...sortedMenuItems.map(item => item.id)];
    newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, draggedItem);
    
    setCustomMenuOrder(newOrder);
    setDraggedItem(null);
  };

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  const MenuItemComponent: React.FC<{ item: EnhancedMenuItem; level?: number }> = ({ item, level = 0 }) => {
    const isItemActive = isActive(item.path);
    const isHovered = hoveredItem === item.id;
    const isDragging = draggedItem === item.id;
    const isExpanded = expandedModules[item.id];

    return (
      <>
        <ListItem
          disablePadding
          draggable={level === 0 && !sidebarCollapsed}
          onDragStart={(e) => handleDragStart(e, item.id)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, item.id)}
          sx={{
            opacity: isDragging ? 0.5 : 1,
            transition: 'all 0.2s ease',
            '&:hover': {
              '& .menu-drag-handle': {
                opacity: 1,
              },
            },
          }}
        >
          <ListItemButton
            selected={isItemActive}
            onClick={() => handleModuleClick(item)}
            onMouseEnter={() => {
              setHoveredItem(item.id);
              if (sidebarCollapsed) {
                setShowTooltip(item.id);
              }
            }}
            onMouseLeave={() => {
              setHoveredItem(null);
              setShowTooltip(null);
            }}
            sx={{
              minHeight: 48,
              borderRadius: '10px',
              mx: 1.5,
              mb: 0.5,
              px: level === 0 ? 2.5 : 1.5,
              pl: level === 0 ? (sidebarCollapsed ? 2.5 : 3) : 5.5,
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: isItemActive ? '#1E40AF' : 
                              isHovered ? '#F1F5F9' : 'transparent',
              color: isItemActive ? '#FFFFFF' : '#1A202C',
              border: isItemActive ? '1px solid #1E40AF' : 
                      isHovered ? '1px solid #E2E8F0' : '1px solid transparent',
              boxShadow: isItemActive ? '0 3px 12px rgba(30, 64, 175, 0.25)' : 
                         isHovered ? '0 1px 3px rgba(0, 0, 0, 0.05)' : 'none',
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 4,
                height: isItemActive ? '60%' : 0,
                backgroundColor: '#1E40AF',
                transition: 'height 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                borderRadius: '0 4px 4px 0',
              },
              '&:hover': {
                backgroundColor: isItemActive ? '#1E40AF' : '#F8FAFC',
                transform: 'translateY(-1px)',
                '&::before': {
                  height: isItemActive ? '60%' : '30%',
                  backgroundColor: isItemActive ? '#1E40AF' : '#1E40AF',
                },
              },
              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {/* Drag Handle */}
            {level === 0 && !sidebarCollapsed && (
              <Box
                className="menu-drag-handle"
                sx={{
                  position: 'absolute',
                  left: 4,
                  opacity: 0,
                  transition: 'opacity 0.2s',
                  cursor: 'move',
                  color: '#9CA3AF',
                }}
              >
                <DragIcon fontSize="small" />
              </Box>
            )}

            {/* Icon */}
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: sidebarCollapsed ? 0 : 2.5,
                ml: level === 0 && !sidebarCollapsed ? 0 : 0,
                justifyContent: 'center',
                color: 'inherit',
                '& .MuiSvgIcon-root': {
                  fontSize: level === 0 ? 22 : 18,
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                  filter: isItemActive ? 'none' : isHovered ? 'brightness(1.1)' : 'none',
                },
              }}
            >
              {React.cloneElement(item.icon, {
                sx: {
                  ...item.icon.props.sx,
                  color: isItemActive ? '#FFFFFF' : isHovered ? '#1E40AF' : '#2D3748',
                  fontWeight: isItemActive ? 600 : 500,
                }
              })}
            </ListItemIcon>

            {/* Label */}
            {!sidebarCollapsed && (
              <ListItemText
                primary={
                  <Typography
                    sx={{
                      fontSize: level === 0 ? 14.5 : 13,
                      fontWeight: isItemActive ? 700 : 600,
                      color: isItemActive ? '#FFFFFF' : '#1A202C',
                      letterSpacing: level === 0 ? '-0.01em' : '0.01em',
                      lineHeight: 1.4,
                    }}
                  >
                    {item.label}
                  </Typography>
                }
              />
            )}

            {/* Keyboard Shortcut - Removed for cleaner interface */}

            {/* Badge */}
            {item.badge && (
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
                {sidebarCollapsed ? (
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: statusColors[item.badge.status],
                      position: 'absolute',
                      top: 12,
                      right: 12,
                    }}
                  />
                ) : (
                  <Chip
                    label={item.badge.count}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: 11,
                      fontWeight: 700,
                      backgroundColor: statusColors[item.badge.status],
                      color: 'white',
                      border: `1px solid ${statusColors[item.badge.status]}`,
                      boxShadow: `0 2px 4px ${alpha(statusColors[item.badge.status], 0.3)}`,
                      '& .MuiChip-label': {
                        px: 1.5,
                      },
                    }}
                  />
                )}
              </Box>
            )}

            {/* Expand/Collapse Icon */}
            {!sidebarCollapsed && item.subitems && (
              <Box sx={{ color: '#6B7280' }}>
                {isExpanded ? <ExpandLess /> : <ExpandMore />}
              </Box>
            )}

            {/* Pin Icon */}
            {!sidebarCollapsed && level === 0 && (
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePinToggle(item.id);
                }}
                sx={{
                  opacity: isHovered || item.pinned ? 1 : 0,
                  transition: 'opacity 0.2s',
                  color: item.pinned ? '#F59E0B' : '#9CA3AF',
                  '&:hover': {
                    backgroundColor: 'transparent',
                  },
                }}
              >
                {item.pinned ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
              </IconButton>
            )}
          </ListItemButton>

          {/* Tooltip for collapsed sidebar */}
          {sidebarCollapsed && showTooltip === item.id && (
            <Paper
              sx={{
                position: 'fixed',
                left: DRAWER_COLLAPSED_WIDTH + 8,
                zIndex: 10000,
                p: 1,
                backgroundColor: '#1E293B',
                color: 'white',
                fontSize: 13,
                borderRadius: '6px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                pointerEvents: 'none',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: -6,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 0,
                  height: 0,
                  borderTop: '6px solid transparent',
                  borderBottom: '6px solid transparent',
                  borderRight: '6px solid #1E293B',
                },
              }}
            >
              {item.label}
              {item.badge && (
                <Badge
                  badgeContent={item.badge.count}
                  sx={{
                    ml: 1,
                    '& .MuiBadge-badge': {
                      backgroundColor: statusColors[item.badge.status],
                      color: 'white',
                      fontSize: 10,
                      height: 16,
                      minWidth: 16,
                    },
                  }}
                />
              )}
            </Paper>
          )}
        </ListItem>

        {/* Subitems */}
        {!sidebarCollapsed && item.subitems && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.subitems.map((subitem) => (
                <MenuItemComponent key={subitem.id} item={subitem} level={1} />
              ))}
            </List>
          </Collapse>
        )}
      </>
    );
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: '#F9FAFB' }}>
      {/* Header */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: '#000000',
          boxShadow: 'none',
          borderBottom: '1px solid #1E293B',
        }}
      >
        <Toolbar sx={{ height: 64 }}>
          <IconButton
            color="inherit"
            onClick={() => {/* dispatch(toggleSidebar()) */}}
            sx={{ 
              mr: 2,
              '&:hover': {
                backgroundColor: 'rgba(30, 58, 138, 0.1)',
              }
            }}
          >
            {sidebarCollapsed ? <ChevronRightIcon /> : <MenuIcon />}
          </IconButton>

          <Typography variant="h5" sx={{ fontWeight: 600, mr: 4 }}>
            VOLTRON
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          {/* User Avatar */}
          <IconButton onClick={(e) => setUserMenuAnchor(e.currentTarget)}>
            <Avatar sx={{ width: 36, height: 36, bgcolor: '#8B5CF6' }}>
              JD
            </Avatar>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Enhanced Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: sidebarCollapsed ? DRAWER_COLLAPSED_WIDTH : DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: sidebarCollapsed ? DRAWER_COLLAPSED_WIDTH : DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: '#FAFBFC',
            borderRight: '1px solid #E1E5E9',
            mt: '64px',
            transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            overflowX: 'hidden',
            overflowY: 'auto',
            boxShadow: 'inset -1px 0 0 #E1E5E9, 0 2px 4px rgba(0, 0, 0, 0.02)',
            '&::-webkit-scrollbar': {
              width: 6,
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#C7CDD3',
              borderRadius: 3,
              '&:hover': {
                backgroundColor: '#9CA3AF',
              },
            },
          },
        }}
      >
        {/* Section Headers */}
        {!sidebarCollapsed && (
          <Typography
            sx={{
              px: 3,
              pt: 3,
              pb: 1.5,
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#4A5568',
            }}
          >
            {pinnedItems.length > 0 ? 'Pinned' : 'Navigation'}
          </Typography>
        )}

        {/* Menu Items */}
        <List ref={menuRef} sx={{ pt: sidebarCollapsed ? 2 : 0 }}>
          {sortedMenuItems
            .filter(item => pinnedItems.includes(item.id))
            .map((item) => (
              <MenuItemComponent key={item.id} item={item} />
            ))}
        </List>

        {pinnedItems.length > 0 && !sidebarCollapsed && (
          <>
            <Divider sx={{ 
              mx: 2, 
              my: 2,
              borderColor: '#E2E8F0',
              borderWidth: 1,
            }} />
            <Typography
              sx={{
                px: 3,
                pb: 1.5,
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#4A5568',
              }}
            >
              Modules
            </Typography>
          </>
        )}

        <List sx={{ pt: 0 }}>
          {sortedMenuItems
            .filter(item => !pinnedItems.includes(item.id))
            .map((item) => (
              <MenuItemComponent key={item.id} item={item} />
            ))}
        </List>

        {/* Marketplaces Section */}
        {enhancedMarketplaceItems.length > 0 && !sidebarCollapsed && (
          <>
            <Divider sx={{ 
              mx: 2, 
              my: 2,
              borderColor: '#E2E8F0',
              borderWidth: 1,
            }} />
            <Typography
              sx={{
                px: 3,
                pb: 1.5,
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#4A5568',
              }}
            >
              Marketplaces
            </Typography>
          </>
        )}

        {enhancedMarketplaceItems.length > 0 && (
          <List sx={{ pt: 0 }}>
            {enhancedMarketplaceItems.map((item) => (
              <MenuItemComponent key={item.id} item={item} />
            ))}
          </List>
        )}

        {/* Add New Module Button */}
        {!sidebarCollapsed && (
          <Box sx={{ p: 2, mt: 'auto' }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={() => navigate('/marketplace')}
              sx={{
                borderColor: '#E5E7EB',
                color: '#6B7280',
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#2563EB',
                  backgroundColor: '#EFF6FF',
                },
              }}
            >
              Browse Marketplace
            </Button>
          </Box>
        )}
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          width: 0, // This forces flex-grow to work properly
          pt: '64px',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ 
          flexGrow: 1,
          overflow: 'auto',
          backgroundColor: '#F9FAFB',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          width: '100%',
          '& > *': {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
            width: '100%',
          },
        }}>
          <Outlet />
        </Box>
      </Box>

      {/* User Menu */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={() => setUserMenuAnchor(null)}
      >
        <MenuItem onClick={() => navigate('/settings')}>
          <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
          Settings
        </MenuItem>
        <MenuItem onClick={() => navigate('/login')}>
          <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default PlatformLayoutEnhanced;
