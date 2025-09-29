import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Stack,
  Tab,
  Tabs,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Avatar,
  LinearProgress,
  Alert,
  AlertTitle,
  Divider,
} from '@mui/material';
import {
  Analytics as AnalyticsIcon,
  Dashboard as DashboardIcon,
  Assessment as ReportIcon,
  Insights as InsightsIcon,
  DataUsage as DataIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Speed as SpeedIcon,
  Timeline as TimelineIcon,
  PieChart as PieChartIcon,
  BarChart as BarChartIcon,
  ShowChart as LineChartIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  Settings as SettingsIcon,
  NotificationsActive as AlertsIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectDashboards,
  selectReports,
  selectInsights,
  selectUnreadInsights,
  selectDataSources,
  selectActiveExports,
  selectPerformanceMetrics,
  setDashboards,
  setReports,
  setInsights,
  setDataSources,
  setExports,
  updatePerformanceMetrics,
} from '../../store/slices/analyticsSlice';

// Mock data for demonstration
const mockDashboards = [
  {
    id: 'dash-1',
    name: 'Executive Overview',
    description: 'High-level KPIs and business metrics for executive team',
    category: 'executive' as const,
    widgets: [],
    layout: {
      type: 'grid' as const,
      columns: 12,
      rowHeight: 100,
      margin: [10, 10] as [number, number],
      padding: [10, 10] as [number, number],
      responsive: [],
    },
    permissions: [],
    isPublic: false,
    createdBy: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    lastViewed: '2024-01-25T14:30:00Z',
    viewCount: 156,
    tags: ['executive', 'kpi', 'overview'],
  },
  {
    id: 'dash-2',
    name: 'Sales Performance',
    description: 'Comprehensive sales analytics and pipeline tracking',
    category: 'sales' as const,
    widgets: [],
    layout: {
      type: 'grid' as const,
      columns: 12,
      rowHeight: 100,
      margin: [10, 10] as [number, number],
      padding: [10, 10] as [number, number],
      responsive: [],
    },
    permissions: [],
    isPublic: true,
    createdBy: 'sales-manager',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-24T00:00:00Z',
    lastViewed: '2024-01-25T10:15:00Z',
    viewCount: 89,
    tags: ['sales', 'pipeline', 'performance'],
  },
];

const mockReports = [
  {
    id: 'report-1',
    name: 'Monthly Financial Summary',
    description: 'Comprehensive monthly financial performance report',
    type: 'scheduled' as const,
    category: 'financial' as const,
    template: {
      id: 'template-1',
      name: 'Financial Template',
      sections: [],
      styling: {
        theme: 'corporate',
        colors: ['#8b5cf6', '#10b981'],
        fonts: {
          primary: 'Arial',
          secondary: 'Arial',
          sizes: { h1: 24, h2: 20, body: 12 },
          weights: { normal: 400, bold: 700 },
        },
        spacing: {
          margins: { top: 20, bottom: 20 },
          padding: { left: 10, right: 10 },
          lineHeight: 1.5,
        },
        branding: {
          colors: {
            primary: '#8b5cf6',
            secondary: '#10b981',
            accent: '#f59e0b',
          },
        },
      },
      layout: {
        orientation: 'portrait' as const,
        pageSize: 'A4' as const,
        margins: { top: 20, right: 20, bottom: 20, left: 20 },
        header: true,
        footer: true,
      },
    },
    schedule: {
      frequency: 'monthly' as const,
      time: '09:00',
      timezone: 'UTC',
      enabled: true,
    },
    parameters: [],
    recipients: [],
    format: ['pdf' as const],
    status: 'active' as const,
    lastRun: '2024-01-01T09:00:00Z',
    nextRun: '2024-02-01T09:00:00Z',
    createdBy: 'finance-manager',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
  },
];

const mockInsights = [
  {
    id: 'insight-1',
    type: 'trend' as const,
    title: 'Sales Revenue Trending Up',
    description: 'Sales revenue has increased by 15% compared to last month, driven by improved lead conversion rates.',
    severity: 'medium' as const,
    confidence: 85,
    category: 'sales',
    metrics: ['revenue', 'conversion_rate'],
    recommendations: [
      {
        id: 'rec-1',
        title: 'Expand Successful Campaigns',
        description: 'Scale up the marketing campaigns that are driving the highest quality leads.',
        priority: 'high' as const,
        effort: 'medium' as const,
        impact: 'high' as const,
        actions: [],
        estimatedValue: 50000,
        timeframe: '30 days',
      },
    ],
    data: {},
    generatedAt: '2024-01-25T08:00:00Z',
    isRead: false,
    isArchived: false,
  },
  {
    id: 'insight-2',
    type: 'anomaly' as const,
    title: 'Service Department Efficiency Drop',
    description: 'Service bay utilization has dropped by 12% this week, potentially indicating scheduling issues.',
    severity: 'high' as const,
    confidence: 92,
    category: 'service',
    metrics: ['bay_utilization', 'appointment_completion'],
    recommendations: [
      {
        id: 'rec-2',
        title: 'Review Scheduling Process',
        description: 'Analyze appointment scheduling patterns and identify bottlenecks.',
        priority: 'high' as const,
        effort: 'low' as const,
        impact: 'medium' as const,
        actions: [],
        timeframe: '7 days',
      },
    ],
    data: {},
    generatedAt: '2024-01-25T10:30:00Z',
    isRead: false,
    isArchived: false,
  },
];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const AnalyticsDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const dashboards = useAppSelector(selectDashboards);
  const reports = useAppSelector(selectReports);
  const insights = useAppSelector(selectInsights);
  const unreadInsights = useAppSelector(selectUnreadInsights);
  const dataSources = useAppSelector(selectDataSources);
  const activeExports = useAppSelector(selectActiveExports);
  const performanceMetrics = useAppSelector(selectPerformanceMetrics);

  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    if (dashboards.length === 0) {
      dispatch(setDashboards(mockDashboards as any));
      dispatch(setReports(mockReports as any));
      dispatch(setInsights(mockInsights as any));
      dispatch(setDataSources([]));
      dispatch(setExports([]));
      
      // Mock performance metrics
      dispatch(updatePerformanceMetrics({
        totalQueries: 1247,
        averageQueryTime: 245,
        cacheHitRate: 78.5,
        errorRate: 1.2,
        activeConnections: 12,
        memoryUsage: 65.4,
      }));
    }
  }, [dashboards.length, dispatch]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'executive':
        return <SpeedIcon />;
      case 'sales':
        return <TrendingUpIcon />;
      case 'service':
        return <SettingsIcon />;
      case 'financial':
        return <PieChartIcon />;
      default:
        return <AnalyticsIcon />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Advanced Analytics & Reporting
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Business intelligence and performance analytics across all platform modules.
        </Typography>
      </Box>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: '#8b5cf6' }}>
                  <DashboardIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {dashboards.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Dashboards
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: '#10b981' }}>
                  <ReportIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {reports.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Scheduled Reports
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: '#f59e0b' }}>
                  <InsightsIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {unreadInsights.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    New Insights
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: '#ec4899' }}>
                  <DataIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {performanceMetrics.totalQueries.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Queries
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Performance Overview */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            System Performance
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2">Cache Hit Rate</Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {performanceMetrics.cacheHitRate}%
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={performanceMetrics.cacheHitRate}
                  sx={{ height: 6, borderRadius: 3 }}
                />
              </Box>
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2">Memory Usage</Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {performanceMetrics.memoryUsage}%
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={performanceMetrics.memoryUsage}
                  color={performanceMetrics.memoryUsage > 80 ? 'warning' : 'primary'}
                  sx={{ height: 6, borderRadius: 3 }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Average Query Time
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {performanceMetrics.averageQueryTime}ms
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Error Rate
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {performanceMetrics.errorRate}%
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Active Connections
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {performanceMetrics.activeConnections}
                  </Typography>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab label="Dashboards" />
          <Tab label="Reports" />
          <Tab label="Insights" />
          <Tab label="Data Sources" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {dashboards.map((dashboard) => (
            <Grid item xs={12} sm={6} md={4} key={dashboard.id}>
              <Card>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                      <Typography variant="h6">{dashboard.name}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {dashboard.description}
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: '#8b5cf6' }}>
                      {getCategoryIcon(dashboard.category)}
                    </Avatar>
                  </Stack>
                  
                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip
                      label={dashboard.category}
                      size="small"
                      variant="outlined"
                    />
                    {dashboard.isPublic && (
                      <Chip
                        label="Public"
                        size="small"
                        color="success"
                      />
                    )}
                  </Stack>
                  
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      {dashboard.viewCount} views
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Updated {new Date(dashboard.updatedAt).toLocaleDateString()}
                    </Typography>
                  </Stack>
                  
                  <Stack direction="row" spacing={1}>
                    <Button size="small" variant="outlined" startIcon={<ViewIcon />}>
                      View
                    </Button>
                    <Button size="small" variant="outlined" startIcon={<EditIcon />}>
                      Edit
                    </Button>
                    <IconButton size="small">
                      <DownloadIcon />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
          
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed #e0e0e0' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <AddIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Create Dashboard
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Build custom analytics dashboards
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                  New Dashboard
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          {reports.map((report) => (
            <Grid item xs={12} key={report.id}>
              <Card>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="h6">{report.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {report.description}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Chip label={report.type} size="small" variant="outlined" />
                        <Chip label={report.category} size="small" variant="outlined" />
                        <Chip
                          label={report.status}
                          size="small"
                          color={report.status === 'active' ? 'success' : 'default'}
                        />
                      </Stack>
                    </Box>
                    <Stack direction="row" spacing={1}>
                      <IconButton>
                        <ViewIcon />
                      </IconButton>
                      <IconButton>
                        <EditIcon />
                      </IconButton>
                      <IconButton>
                        <ScheduleIcon />
                      </IconButton>
                      <IconButton>
                        <DownloadIcon />
                      </IconButton>
                    </Stack>
                  </Stack>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="text.secondary">
                        Schedule: {report.schedule.frequency} at {report.schedule.time}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="text.secondary">
                        Next Run: {new Date(report.nextRun || '').toLocaleString()}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Stack spacing={2}>
              {insights.map((insight) => (
                <Alert
                  key={insight.id}
                  severity={getSeverityColor(insight.severity) as any}
                  action={
                    <Stack direction="row" spacing={1}>
                      <IconButton size="small">
                        <ViewIcon />
                      </IconButton>
                      <IconButton size="small">
                        <AlertsIcon />
                      </IconButton>
                    </Stack>
                  }
                >
                  <AlertTitle>
                    {insight.title} ({insight.confidence}% confidence)
                  </AlertTitle>
                  {insight.description}
                  {insight.recommendations.length > 0 && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="caption" fontWeight="medium">
                        Recommendation: {insight.recommendations[0].title}
                      </Typography>
                    </Box>
                  )}
                </Alert>
              ))}
            </Stack>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Insight Categories
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemIcon>
                      <TrendingUpIcon color="success" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Trends"
                      secondary="2 active insights"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <AlertsIcon color="warning" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Anomalies"
                      secondary="1 active insight"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <TimelineIcon color="info" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Forecasts"
                      secondary="0 active insights"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <DataIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            Data Sources
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Connect and manage your data sources for analytics.
          </Typography>
          <Button variant="contained" startIcon={<AddIcon />}>
            Add Data Source
          </Button>
        </Paper>
      </TabPanel>
    </Box>
  );
};

export default AnalyticsDashboard;
