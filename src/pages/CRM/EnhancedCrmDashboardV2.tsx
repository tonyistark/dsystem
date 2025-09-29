import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Paper,
  Chip,
  Avatar,
  IconButton,
  Button,
  LinearProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Alert,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  CircularProgress,
  Rating,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  People,
  Star,
  Phone,
  Email,
  Event,
  AttachMoney,
  Speed,
  ThumbUp,
  PersonAdd,
  Refresh,
  FilterList,
  MoreVert,
  Assessment,
  Handshake,
  Psychology,
  AutoGraph,
  TrendingFlat,
  AccessTime,
  Loyalty,
  ShoppingCart,
  RepeatOne,
  ExitToApp,
  Insights,
  Analytics,
  NotificationsActive,
  Visibility,
  Download,
  CheckCircle,
  Warning,
  Error,
  Schedule,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  ScatterChart,
  Scatter,
  ComposedChart,
  Treemap,
} from 'recharts';

// Comprehensive mock data
const mockData = {
  kpis: {
    totalCustomers: { value: 2847, change: 12.5, target: 3000, trend: 'up' },
    activeLeads: { value: 156, change: -3.2, target: 200, trend: 'down' },
    satisfaction: { value: 4.7, change: 0.3, target: 4.5, trend: 'up' },
    avgDealValue: { value: 28450, change: 8.7, target: 30000, trend: 'up' },
    conversionRate: { value: 23.8, change: 2.1, target: 25, trend: 'up' },
    retentionRate: { value: 87.3, change: 1.5, target: 85, trend: 'up' },
    lifetimeValue: { value: 142500, change: 15.2, target: 150000, trend: 'up' },
    responseTime: { value: 2.3, change: -18.5, target: 2, trend: 'down' },
    nps: { value: 68, change: 5, target: 70, trend: 'up' },
    churnRisk: { value: 8.2, change: -2.3, target: 10, trend: 'down' },
  },
  performance: {
    daily: [
      { hour: '8AM', leads: 12, conversions: 3, revenue: 85000 },
      { hour: '10AM', leads: 25, conversions: 6, revenue: 172000 },
      { hour: '12PM', leads: 18, conversions: 5, revenue: 143000 },
      { hour: '2PM', leads: 32, conversions: 8, revenue: 228000 },
      { hour: '4PM', leads: 28, conversions: 7, revenue: 201000 },
      { hour: '6PM', leads: 15, conversions: 4, revenue: 114000 },
    ],
  },
  customerJourney: [
    { stage: 'Awareness', customers: 450, conversion: 69, avgTime: '2d', value: 0 },
    { stage: 'Interest', customers: 312, conversion: 57, avgTime: '5d', value: 0 },
    { stage: 'Consideration', customers: 178, conversion: 50, avgTime: '8d', value: 0 },
    { stage: 'Intent', customers: 89, conversion: 75, avgTime: '3d', value: 0 },
    { stage: 'Purchase', customers: 67, conversion: 100, avgTime: '1d', value: 928000 },
    { stage: 'Loyalty', customers: 198, conversion: 0, avgTime: '180d', value: 2100000 },
  ],
  heatmap: {
    data: [
      { day: 'Mon', hour: 8, value: 23 },
      { day: 'Mon', hour: 10, value: 45 },
      { day: 'Mon', hour: 12, value: 38 },
      { day: 'Mon', hour: 14, value: 52 },
      { day: 'Mon', hour: 16, value: 41 },
      { day: 'Tue', hour: 8, value: 28 },
      { day: 'Tue', hour: 10, value: 48 },
      { day: 'Tue', hour: 12, value: 42 },
      { day: 'Tue', hour: 14, value: 58 },
      { day: 'Tue', hour: 16, value: 45 },
    ],
  },
  predictiveMetrics: [
    { name: 'Revenue Forecast', current: 987000, predicted: 1145000, confidence: 87, trend: 'up' },
    { name: 'Lead Generation', current: 156, predicted: 189, confidence: 78, trend: 'up' },
    { name: 'Churn Prevention', current: 23, predicted: 18, confidence: 92, trend: 'down' },
    { name: 'Upsell Pipeline', current: 67, predicted: 82, confidence: 81, trend: 'up' },
  ],
};

const EnhancedCrmDashboardV2: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [viewMode, setViewMode] = useState('executive');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const getHealthColor = (value: number, target: number, inverse = false) => {
    const ratio = value / target;
    if (inverse) {
      if (ratio <= 0.9) return '#10B981';
      if (ratio <= 1.1) return '#F59E0B';
      return '#EF4444';
    }
    if (ratio >= 1) return '#10B981';
    if (ratio >= 0.8) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <Box sx={{ 
      px: 1.5,
      py: 2, 
      bgcolor: '#F8FAFC', 
      minHeight: '100vh',
      width: '100%',
      overflowX: 'hidden' 
    }}>
      {/* Compact Header */}
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1F2937' }}>
            CRM Command Center
          </Typography>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newMode) => newMode && setViewMode(newMode)}
            size="small"
            sx={{ height: 32 }}
          >
            <ToggleButton value="executive">Executive</ToggleButton>
            <ToggleButton value="operational">Operational</ToggleButton>
            <ToggleButton value="predictive">Predictive</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <ToggleButtonGroup
            value={timeRange}
            exclusive
            onChange={(e, newRange) => newRange && setTimeRange(newRange)}
            size="small"
            sx={{ height: 32 }}
          >
            <ToggleButton value="1d">Today</ToggleButton>
            <ToggleButton value="7d">7D</ToggleButton>
            <ToggleButton value="30d">30D</ToggleButton>
            <ToggleButton value="90d">Quarter</ToggleButton>
          </ToggleButtonGroup>
          <Button
            size="small"
            startIcon={<FilterList />}
            sx={{ height: 32 }}
          >
            Filters
          </Button>
          <IconButton size="small" onClick={handleRefresh} disabled={refreshing}>
            <Refresh sx={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
          </IconButton>
          <IconButton size="small">
            <Download />
          </IconButton>
        </Box>
      </Box>

      {/* AI-Powered Insights Alert */}
      <Alert 
        severity="info" 
        icon={<Psychology />}
        action={
          <Button color="inherit" size="small">
            View Details
          </Button>
        }
        sx={{ mb: 2 }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          AI Insight: 15 high-value leads showing buying signals - 78% likely to convert within 48 hours
        </Typography>
      </Alert>

      {/* Ultra-Compact KPI Row - Full Width Utilization */}
      <Grid container spacing={1} sx={{ mb: 2 }}>
        {Object.entries(mockData.kpis).map(([key, data]) => (
          <Grid key={key} item xs={6} sm={3} md={2} xl={1.2}>
            <Paper sx={{ 
              p: 1.25, 
              height: 75,
              position: 'relative',
              overflow: 'hidden',
              borderLeft: `3px solid ${getHealthColor(data.value, data.target, key === 'churnRisk' || key === 'responseTime')}`,
            }}>
              <Typography variant="caption" sx={{ fontSize: 10, color: '#6B7280', fontWeight: 600 }}>
                {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
                {typeof data.value === 'number' && data.value > 1000 
                  ? `${(data.value / 1000).toFixed(0)}K`
                  : data.value}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {data.trend === 'up' ? (
                  <TrendingUp sx={{ fontSize: 12, color: '#10B981' }} />
                ) : data.trend === 'down' ? (
                  <TrendingDown sx={{ fontSize: 12, color: '#EF4444' }} />
                ) : (
                  <TrendingFlat sx={{ fontSize: 12, color: '#6B7280' }} />
                )}
                <Typography variant="caption" sx={{ fontSize: 11, fontWeight: 600 }}>
                  {data.change > 0 ? '+' : ''}{data.change}%
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={Math.min((data.value / data.target) * 100, 100)}
                  sx={{ 
                    flex: 1, 
                    height: 3,
                    bgcolor: '#E5E7EB',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: getHealthColor(data.value, data.target, key === 'churnRisk' || key === 'responseTime')
                    }
                  }}
                />
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Main Dashboard Grid - Full Width Layout */}
      <Grid container spacing={1.5}>
        {/* Customer Journey Funnel - Enhanced */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 340 }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Customer Journey Analytics
              </Typography>
              <ResponsiveContainer width="100%" height={280}>
                <ComposedChart data={mockData.customerJourney} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="stage" tick={{ fontSize: 10 }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 10 }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} />
                  <RechartsTooltip />
                  <Bar yAxisId="left" dataKey="customers" fill="#8B5CF6" />
                  <Line yAxisId="right" type="monotone" dataKey="conversion" stroke="#10B981" strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Real-Time Performance Monitoring */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 340 }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  Today's Performance
                </Typography>
                <Chip label="LIVE" size="small" sx={{ bgcolor: '#DCFCE7', color: '#166534' }} />
              </Box>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={mockData.performance.daily} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <RechartsTooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Predictive Analytics */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 340 }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  AI Predictions (30 Days)
                </Typography>
                <Psychology sx={{ color: '#8B5CF6' }} />
              </Box>
              <List dense sx={{ py: 0 }}>
                {mockData.predictiveMetrics.map((metric, index) => (
                  <ListItem key={index} sx={{ px: 0, py: 1 }}>
                    <ListItemAvatar sx={{ minWidth: 40 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: metric.trend === 'up' ? '#ECFDF5' : '#FEE2E2' }}>
                        {metric.trend === 'up' ? (
                          <TrendingUp sx={{ fontSize: 18, color: '#10B981' }} />
                        ) : (
                          <TrendingDown sx={{ fontSize: 18, color: '#EF4444' }} />
                        )}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {metric.name}
                        </Typography>
                      }
                      secondary={
                        <Box>
                          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                            <Typography variant="caption">
                              Current: {typeof metric.current === 'number' && metric.current > 1000 
                                ? `$${(metric.current / 1000).toFixed(0)}K`
                                : metric.current}
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#8B5CF6' }}>
                              Predicted: {typeof metric.predicted === 'number' && metric.predicted > 1000 
                                ? `$${(metric.predicted / 1000).toFixed(0)}K`
                                : metric.predicted}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                            <LinearProgress 
                              variant="determinate" 
                              value={metric.confidence}
                              sx={{ 
                                flex: 1, 
                                height: 4,
                                bgcolor: '#E5E7EB',
                                '& .MuiLinearProgress-bar': { bgcolor: '#8B5CF6' }
                              }}
                            />
                            <Typography variant="caption" sx={{ fontSize: 11 }}>
                              {metric.confidence}%
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Team Performance Matrix */}
        <Grid item xs={12} xl={8}>
          <Card sx={{ height: 290 }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Sales Team Performance Matrix
              </Typography>
              <TableContainer sx={{ maxHeight: 240 }}>
                <Table stickyHeader size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Rep</TableCell>
                      <TableCell align="center">Deals</TableCell>
                      <TableCell align="center">Revenue</TableCell>
                      <TableCell align="center">Conversion</TableCell>
                      <TableCell align="center">Satisfaction</TableCell>
                      <TableCell align="center">Activity Score</TableCell>
                      <TableCell align="center">Health</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[
                      { name: 'Alex Rodriguez', deals: 12, revenue: 385000, conversion: 28, satisfaction: 4.9, activity: 92, health: 'excellent' },
                      { name: 'Maria Garcia', deals: 10, revenue: 342000, conversion: 24, satisfaction: 4.8, activity: 88, health: 'excellent' },
                      { name: 'David Chen', deals: 9, revenue: 298000, conversion: 22, satisfaction: 4.7, activity: 85, health: 'good' },
                      { name: 'Jennifer Brown', deals: 8, revenue: 267000, conversion: 19, satisfaction: 4.6, activity: 78, health: 'good' },
                      { name: 'Michael Davis', deals: 7, revenue: 224000, conversion: 18, satisfaction: 4.5, activity: 72, health: 'average' },
                    ].map((rep) => (
                      <TableRow key={rep.name} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar sx={{ width: 24, height: 24, fontSize: 12 }}>
                              {rep.name.split(' ').map(n => n[0]).join('')}
                            </Avatar>
                            <Typography variant="body2">{rep.name}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Chip label={rep.deals} size="small" />
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            ${(rep.revenue / 1000).toFixed(0)}K
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                            <Typography variant="body2">{rep.conversion}%</Typography>
                            <TrendingUp sx={{ fontSize: 12, color: '#10B981' }} />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Rating value={rep.satisfaction} readOnly size="small" precision={0.1} />
                        </TableCell>
                        <TableCell align="center">
                          <CircularProgress 
                            variant="determinate" 
                            value={rep.activity} 
                            size={30}
                            thickness={4}
                            sx={{ 
                              color: rep.activity > 85 ? '#10B981' : rep.activity > 70 ? '#F59E0B' : '#EF4444'
                            }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          {rep.health === 'excellent' && <CheckCircle sx={{ fontSize: 20, color: '#10B981' }} />}
                          {rep.health === 'good' && <CheckCircle sx={{ fontSize: 20, color: '#F59E0B' }} />}
                          {rep.health === 'average' && <Warning sx={{ fontSize: 20, color: '#F59E0B' }} />}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Customer Health Score Distribution */}
        <Grid item xs={12} xl={4}>
          <Card sx={{ height: 290 }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Customer Health Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                  <Pie
                    data={[
                      { name: 'Healthy', value: 64, fill: '#10B981' },
                      { name: 'At Risk', value: 20, fill: '#F59E0B' },
                      { name: 'Critical', value: 8, fill: '#EF4444' },
                      { name: 'New', value: 8, fill: '#3B82F6' },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {[
                      { name: 'Healthy', value: 64, fill: '#10B981' },
                      { name: 'At Risk', value: 20, fill: '#F59E0B' },
                      { name: 'Critical', value: 8, fill: '#EF4444' },
                      { name: 'New', value: 8, fill: '#3B82F6' },
                    ].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                {[
                  { name: 'Healthy', value: 1823, color: '#10B981' },
                  { name: 'At Risk', value: 567, color: '#F59E0B' },
                  { name: 'Critical', value: 234, color: '#EF4444' },
                  { name: 'New', value: 223, color: '#3B82F6' },
                ].map((item) => (
                  <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Box sx={{ width: 8, height: 8, bgcolor: item.color, borderRadius: '50%' }} />
                    <Typography variant="caption">{item.name}: {item.value}</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  );
};

export default EnhancedCrmDashboardV2;
