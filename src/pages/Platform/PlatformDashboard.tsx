import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Avatar,
  Stack,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  DirectionsCar as CarIcon,
  AttachMoney as MoneyIcon,
  Notifications as NotificationsIcon,
  Task as TaskIcon,
  Schedule as ScheduleIcon,
  Settings as SettingsIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectCurrentUser,
  selectCurrentOrganization,
  selectDashboardWidgets,
  selectActiveModules,
  addDashboardWidget,
  removeDashboardWidget,
  updateDashboardWidget,
  setDashboardWidgets,
} from '../../store/slices/platformSlice';
import { DashboardWidget, WidgetSize } from '../../types/platform';

// Mock data for demonstration
const mockKPIs = {
  totalLeads: { value: 1247, change: 12.5, trend: 'up' },
  activeDeals: { value: 89, change: -3.2, trend: 'down' },
  monthlyRevenue: { value: 2847000, change: 8.7, trend: 'up' },
  customerSatisfaction: { value: 4.6, change: 0.3, trend: 'up' },
};

const mockRecentActivities = [
  { id: '1', type: 'lead', message: 'New lead from website', time: '5 minutes ago', user: 'John Smith' },
  { id: '2', type: 'deal', message: 'Deal closed - 2024 Honda Accord', time: '15 minutes ago', user: 'Sarah Johnson' },
  { id: '3', type: 'service', message: 'Service appointment scheduled', time: '1 hour ago', user: 'Mike Davis' },
  { id: '4', type: 'inventory', message: 'New vehicle added to inventory', time: '2 hours ago', user: 'System' },
];

const mockTasks = [
  { id: '1', title: 'Follow up with lead #1234', priority: 'high', dueDate: 'Today', module: 'CRM' },
  { id: '2', title: 'Complete vehicle inspection', priority: 'medium', dueDate: 'Tomorrow', module: 'Service' },
  { id: '3', title: 'Update inventory pricing', priority: 'low', dueDate: 'This week', module: 'Inventory' },
];

const mockUpcomingAppointments = [
  { id: '1', customer: 'Alice Johnson', type: 'Test Drive', time: '10:00 AM', vehicle: '2024 Toyota Camry' },
  { id: '2', customer: 'Bob Wilson', type: 'Service', time: '2:00 PM', vehicle: '2022 Honda Civic' },
  { id: '3', customer: 'Carol Davis', type: 'Delivery', time: '4:00 PM', vehicle: '2024 Ford F-150' },
];

interface WidgetProps {
  widget: DashboardWidget;
  onRemove: (id: string) => void;
  onConfigure: (id: string) => void;
  onResize: (id: string, size: WidgetSize) => void;
}

const KPIWidget: React.FC<WidgetProps> = ({ widget, onRemove, onConfigure }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title="Key Performance Indicators"
        action={
          <>
            <IconButton onClick={handleMenuOpen}>
              <MoreVertIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
              <MenuItem onClick={() => { onConfigure(widget.id); handleMenuClose(); }}>
                <SettingsIcon sx={{ mr: 1 }} /> Configure
              </MenuItem>
              <MenuItem onClick={() => { onRemove(widget.id); handleMenuClose(); }}>
                <CloseIcon sx={{ mr: 1 }} /> Remove
              </MenuItem>
            </Menu>
          </>
        }
      />
      <CardContent>
        <Grid container spacing={2}>
          {Object.entries(mockKPIs).map(([key, kpi]) => (
            <Grid item xs={6} key={key}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" color="primary">
                  {key === 'monthlyRevenue' ? `$${(kpi.value / 1000000).toFixed(1)}M` : kpi.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </Typography>
                <Stack direction="row" alignItems="center" justifyContent="center" spacing={1}>
                  {kpi.trend === 'up' ? (
                    <TrendingUpIcon color="success" fontSize="small" />
                  ) : (
                    <TrendingDownIcon color="error" fontSize="small" />
                  )}
                  <Typography 
                    variant="caption" 
                    color={kpi.trend === 'up' ? 'success.main' : 'error.main'}
                  >
                    {Math.abs(kpi.change)}%
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

const RecentActivityWidget: React.FC<WidgetProps> = ({ widget, onRemove, onConfigure }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'lead': return <PeopleIcon color="primary" />;
      case 'deal': return <MoneyIcon color="success" />;
      case 'service': return <ScheduleIcon color="info" />;
      case 'inventory': return <CarIcon color="warning" />;
      default: return <NotificationsIcon />;
    }
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title="Recent Activity"
        action={
          <>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem onClick={() => { onConfigure(widget.id); setAnchorEl(null); }}>
                <SettingsIcon sx={{ mr: 1 }} /> Configure
              </MenuItem>
              <MenuItem onClick={() => { onRemove(widget.id); setAnchorEl(null); }}>
                <CloseIcon sx={{ mr: 1 }} /> Remove
              </MenuItem>
            </Menu>
          </>
        }
      />
      <CardContent sx={{ pt: 0 }}>
        <List dense>
          {mockRecentActivities.map((activity) => (
            <ListItem key={activity.id} sx={{ px: 0 }}>
              <ListItemAvatar>
                <Avatar sx={{ width: 32, height: 32 }}>
                  {getActivityIcon(activity.type)}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={activity.message}
                secondary={`${activity.user} • ${activity.time}`}
                primaryTypographyProps={{ variant: 'body2' }}
                secondaryTypographyProps={{ variant: 'caption' }}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

const TasksWidget: React.FC<WidgetProps> = ({ widget, onRemove, onConfigure }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title="My Tasks"
        action={
          <>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem onClick={() => { onConfigure(widget.id); setAnchorEl(null); }}>
                <SettingsIcon sx={{ mr: 1 }} /> Configure
              </MenuItem>
              <MenuItem onClick={() => { onRemove(widget.id); setAnchorEl(null); }}>
                <CloseIcon sx={{ mr: 1 }} /> Remove
              </MenuItem>
            </Menu>
          </>
        }
      />
      <CardContent sx={{ pt: 0 }}>
        <List dense>
          {mockTasks.map((task) => (
            <ListItem key={task.id} sx={{ px: 0 }}>
              <ListItemAvatar>
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                  <TaskIcon fontSize="small" />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={task.title}
                secondary={`${task.priority} priority • Due ${task.dueDate}`}
                primaryTypographyProps={{ variant: 'body2' }}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

const AppointmentsWidget: React.FC<WidgetProps> = ({ widget, onRemove, onConfigure }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title="Upcoming Appointments"
        action={
          <>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem onClick={() => { onConfigure(widget.id); setAnchorEl(null); }}>
                <SettingsIcon sx={{ mr: 1 }} /> Configure
              </MenuItem>
              <MenuItem onClick={() => { onRemove(widget.id); setAnchorEl(null); }}>
                <CloseIcon sx={{ mr: 1 }} /> Remove
              </MenuItem>
            </Menu>
          </>
        }
      />
      <CardContent sx={{ pt: 0 }}>
        <List dense>
          {mockUpcomingAppointments.map((appointment) => (
            <ListItem key={appointment.id} sx={{ px: 0 }}>
              <ListItemAvatar>
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                  <ScheduleIcon fontSize="small" />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={`${appointment.customer} - ${appointment.type}`}
                secondary={`${appointment.time} • ${appointment.vehicle}`}
                primaryTypographyProps={{ variant: 'body2' }}
                secondaryTypographyProps={{ variant: 'caption' }}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

const PlatformDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const currentOrganization = useAppSelector(selectCurrentOrganization);
  const dashboardWidgets = useAppSelector(selectDashboardWidgets);
  const activeModules = useAppSelector(selectActiveModules);

  const [addWidgetDialogOpen, setAddWidgetDialogOpen] = useState(false);
  const [selectedWidgetType, setSelectedWidgetType] = useState('');

  // Available widget types
  const availableWidgets = [
    { id: 'kpi', name: 'Key Performance Indicators', description: 'Display important metrics and KPIs' },
    { id: 'activity', name: 'Recent Activity', description: 'Show recent system activities' },
    { id: 'tasks', name: 'My Tasks', description: 'Display assigned tasks and to-dos' },
    { id: 'appointments', name: 'Upcoming Appointments', description: 'Show scheduled appointments' },
    { id: 'leads', name: 'Recent Leads', description: 'Display latest leads from CRM' },
    { id: 'inventory', name: 'Inventory Summary', description: 'Show inventory statistics' },
    { id: 'finance', name: 'Finance Overview', description: 'Display financial metrics' },
  ];

  const handleAddWidget = () => {
    if (selectedWidgetType) {
      const widgetType = availableWidgets.find(w => w.id === selectedWidgetType);
      if (widgetType) {
        const newWidget: DashboardWidget = {
          id: `widget-${Date.now()}`,
          type: selectedWidgetType,
          title: widgetType.name,
          position: { x: 0, y: 0 },
          size: { width: 6, height: 4 },
          config: {},
          isVisible: true,
        };
        dispatch(addDashboardWidget(newWidget));
      }
    }
    setAddWidgetDialogOpen(false);
    setSelectedWidgetType('');
  };

  const handleRemoveWidget = (widgetId: string) => {
    dispatch(removeDashboardWidget(widgetId));
  };

  const handleConfigureWidget = (widgetId: string) => {
    // TODO: Open widget configuration dialog
    console.log('Configure widget:', widgetId);
  };

  const handleResizeWidget = (widgetId: string, size: WidgetSize) => {
    dispatch(updateDashboardWidget({ id: widgetId, updates: { size } }));
  };

  const renderWidget = (widget: DashboardWidget) => {
    const props = {
      widget,
      onRemove: handleRemoveWidget,
      onConfigure: handleConfigureWidget,
      onResize: handleResizeWidget,
    };

    switch (widget.type) {
      case 'kpi':
        return <KPIWidget {...props} />;
      case 'activity':
        return <RecentActivityWidget {...props} />;
      case 'tasks':
        return <TasksWidget {...props} />;
      case 'appointments':
        return <AppointmentsWidget {...props} />;
      default:
        return (
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography>Widget type "{widget.type}" not implemented</Typography>
            </CardContent>
          </Card>
        );
    }
  };

  // Initialize default widgets if none exist
  useEffect(() => {
    if (dashboardWidgets.length === 0) {
      const defaultWidgets: DashboardWidget[] = [
        {
          id: `default-kpi-${Date.now()}`,
          type: 'kpi',
          title: 'Key Performance Indicators',
          position: { x: 0, y: 0 },
          size: { width: 12, height: 4 },
          config: {},
          isVisible: true,
        },
        {
          id: `default-activity-${Date.now() + 1}`,
          type: 'activity',
          title: 'Recent Activity',
          position: { x: 0, y: 4 },
          size: { width: 6, height: 6 },
          config: {},
          isVisible: true,
        },
        {
          id: `default-tasks-${Date.now() + 2}`,
          type: 'tasks',
          title: 'My Tasks',
          position: { x: 6, y: 4 },
          size: { width: 6, height: 6 },
          config: {},
          isVisible: true,
        },
      ];
      
      dispatch(setDashboardWidgets(defaultWidgets));
    }
  }, [dashboardWidgets.length, dispatch]);

  return (
    <Box sx={{ p: 3 }}>
      {/* Welcome Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome back, {currentUser?.firstName}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's what's happening at {currentOrganization?.name} today.
        </Typography>
      </Box>

      {/* Quick Stats Bar */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h5" color="primary">
              {activeModules.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Active Modules
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h5" color="success.main">
              24
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Tasks Completed Today
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h5" color="warning.main">
              8
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Pending Approvals
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h5" color="info.main">
              96%
            </Typography>
            <Typography variant="body2" color="text.secondary">
              System Health
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Dashboard Widgets */}
      <Grid container spacing={3}>
        {dashboardWidgets.filter(w => w.isVisible).map((widget) => (
          <Grid item xs={12} md={widget.size.width} key={widget.id}>
            {renderWidget(widget)}
          </Grid>
        ))}
      </Grid>

      {/* Add Widget FAB */}
      <Fab
        color="primary"
        aria-label="add widget"
        sx={{ position: 'fixed', bottom: 24, right: 24 }}
        onClick={() => setAddWidgetDialogOpen(true)}
      >
        <AddIcon />
      </Fab>

      {/* Add Widget Dialog */}
      <Dialog open={addWidgetDialogOpen} onClose={() => setAddWidgetDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Dashboard Widget</DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Widget Type</InputLabel>
            <Select
              value={selectedWidgetType}
              onChange={(e) => setSelectedWidgetType(e.target.value)}
              label="Widget Type"
            >
              {availableWidgets.map((widget) => (
                <MenuItem key={widget.id} value={widget.id}>
                  <Box>
                    <Typography variant="body1">{widget.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {widget.description}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddWidgetDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleAddWidget} variant="contained" disabled={!selectedWidgetType}>
            Add Widget
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PlatformDashboard;
