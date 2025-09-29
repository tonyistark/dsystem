import React, { useState, useEffect } from 'react';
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
  ListItemIcon,
  ListItemAvatar,
  Badge,
  Alert,
  Tooltip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  CircularProgress,
  Rating,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  Star as StarIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Event as EventIcon,
  Assignment as TaskIcon,
  AttachMoney as MoneyIcon,
  Speed as SpeedIcon,
  ThumbUp as SatisfactionIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  PersonAdd as PersonAddIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  MoreVert as MoreVertIcon,
  CalendarToday as CalendarIcon,
  Timeline as TimelineIcon,
  Assessment as AssessmentIcon,
  Group as GroupIcon,
  LocalOffer as OfferIcon,
  Handshake as HandshakeIcon,
  Psychology as AiIcon,
  AutoGraph as PredictiveIcon,
  TrendingFlat as FlatIcon,
  AccessTime as TimeIcon,
  Loyalty as LoyaltyIcon,
  ShoppingCart as CartIcon,
  RepeatOne as RetentionIcon,
  ExitToApp as ChurnIcon,
  Insights as InsightsIcon,
  Analytics as AnalyticsIcon,
  AccountTree as JourneyIcon,
  NotificationsActive as AlertIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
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
} from 'recharts';

// Mock data for the dashboard
const mockData = {
  kpis: {
    totalCustomers: { value: 2847, change: 12.5, trend: 'up' },
    activeLeads: { value: 156, change: -3.2, trend: 'down' },
    customerSatisfaction: { value: 4.7, change: 0.3, trend: 'up' },
    avgDealValue: { value: 28450, change: 8.7, trend: 'up' },
    conversionRate: { value: 23.8, change: 2.1, trend: 'up' },
    retentionRate: { value: 87.3, change: 1.5, trend: 'up' },
    lifetimeValue: { value: 142500, change: 15.2, trend: 'up' },
    responseTime: { value: 2.3, change: -18.5, trend: 'down' },
    netPromoterScore: { value: 68, change: 5, trend: 'up' },
    churnRisk: { value: 8.2, change: -2.3, trend: 'down' },
  },
  customerAcquisition: [
    { month: 'Jan', newCustomers: 45, returning: 23, referrals: 12 },
    { month: 'Feb', newCustomers: 52, returning: 28, referrals: 15 },
    { month: 'Mar', newCustomers: 48, returning: 31, referrals: 18 },
    { month: 'Apr', newCustomers: 61, returning: 35, referrals: 22 },
    { month: 'May', newCustomers: 58, returning: 38, referrals: 25 },
    { month: 'Jun', newCustomers: 67, returning: 42, referrals: 28 },
  ],
  salesPipeline: [
    { stage: 'Lead', count: 156, value: 4200000 },
    { stage: 'Qualified', count: 89, value: 2890000 },
    { stage: 'Proposal', count: 45, value: 1650000 },
    { stage: 'Negotiation', count: 23, value: 980000 },
    { stage: 'Closed Won', count: 18, value: 720000 },
  ],
  customerSatisfactionTrend: [
    { month: 'Jan', satisfaction: 4.2, surveys: 145 },
    { month: 'Feb', satisfaction: 4.3, surveys: 167 },
    { month: 'Mar', satisfaction: 4.4, surveys: 189 },
    { month: 'Apr', satisfaction: 4.5, surveys: 201 },
    { month: 'May', satisfaction: 4.6, surveys: 223 },
    { month: 'Jun', satisfaction: 4.7, surveys: 245 },
  ],
  customerSegments: [
    { name: 'VIP Customers', value: 15, color: '#8B5CF6' },
    { name: 'Repeat Buyers', value: 35, color: '#06B6D4' },
    { name: 'New Customers', value: 30, color: '#10B981' },
    { name: 'Prospects', value: 20, color: '#F59E0B' },
  ],
  recentActivities: [
    {
      id: 1,
      type: 'call',
      customer: 'John Smith',
      action: 'Follow-up call completed',
      time: '2 hours ago',
      status: 'completed',
    },
    {
      id: 2,
      type: 'email',
      customer: 'Sarah Johnson',
      action: 'Proposal sent',
      time: '4 hours ago',
      status: 'pending',
    },
    {
      id: 3,
      type: 'meeting',
      customer: 'Mike Davis',
      action: 'Test drive scheduled',
      time: '6 hours ago',
      status: 'scheduled',
    },
    {
      id: 4,
      type: 'deal',
      customer: 'Lisa Wilson',
      action: 'Deal closed - $32,500',
      time: '1 day ago',
      status: 'success',
    },
  ],
  topPerformers: [
    { name: 'Alex Rodriguez', deals: 12, revenue: 385000, satisfaction: 4.9 },
    { name: 'Maria Garcia', deals: 10, revenue: 342000, satisfaction: 4.8 },
    { name: 'David Chen', deals: 9, revenue: 298000, satisfaction: 4.7 },
    { name: 'Jennifer Brown', deals: 8, revenue: 267000, satisfaction: 4.6 },
  ],
  upcomingTasks: [
    { id: 1, task: 'Follow up with hot leads', due: 'Today', priority: 'high' },
    { id: 2, task: 'Prepare monthly sales report', due: 'Tomorrow', priority: 'medium' },
    { id: 3, task: 'Customer satisfaction survey review', due: 'This week', priority: 'medium' },
    { id: 4, task: 'Team performance review', due: 'Next week', priority: 'low' },
  ],
  customerJourney: [
    { stage: 'Awareness', customers: 450, avgDays: 2 },
    { stage: 'Interest', customers: 312, avgDays: 5 },
    { stage: 'Consideration', customers: 178, avgDays: 8 },
    { stage: 'Intent', customers: 89, avgDays: 3 },
    { stage: 'Purchase', customers: 67, avgDays: 1 },
    { stage: 'Loyalty', customers: 198, avgDays: 180 },
  ],
  communicationChannels: [
    { channel: 'Phone', volume: 892, satisfaction: 4.5, responseTime: '2 min' },
    { channel: 'Email', volume: 1234, satisfaction: 4.2, responseTime: '4 hours' },
    { channel: 'Chat', volume: 567, satisfaction: 4.7, responseTime: '30 sec' },
    { channel: 'In-Person', volume: 234, satisfaction: 4.9, responseTime: 'Immediate' },
  ],
  dealVelocity: [
    { week: 'W1', deals: 23, avgTime: 5.2, avgValue: 28500 },
    { week: 'W2', deals: 28, avgTime: 4.8, avgValue: 31200 },
    { week: 'W3', deals: 21, avgTime: 6.1, avgValue: 26800 },
    { week: 'W4', deals: 32, avgTime: 4.3, avgValue: 32900 },
  ],
  predictiveInsights: [
    { metric: 'Next Month Revenue', value: 987000, confidence: 87 },
    { metric: 'Churn Risk Customers', value: 23, confidence: 92 },
    { metric: 'Upsell Opportunities', value: 67, confidence: 78 },
    { metric: 'Service Due Reminders', value: 145, confidence: 95 },
  ],
  customerHealth: [
    { status: 'Healthy', count: 1823, percentage: 64 },
    { status: 'At Risk', count: 567, percentage: 20 },
    { status: 'Critical', count: 234, percentage: 8 },
    { status: 'New', count: 223, percentage: 8 },
  ],
};

const EnhancedCrmDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return <PhoneIcon />;
      case 'email': return <EmailIcon />;
      case 'meeting': return <EventIcon />;
      case 'deal': return <MoneyIcon />;
      default: return <TaskIcon />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10B981';
      case 'success': return '#059669';
      case 'pending': return '#F59E0B';
      case 'scheduled': return '#3B82F6';
      default: return '#6B7280';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#1F2937', mb: 1 }}>
            Enhanced CRM Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Customer relationship insights and sales performance metrics
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            sx={{ borderColor: '#E5E7EB' }}
          >
            Filter
          </Button>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={handleRefresh}
            disabled={refreshing}
            sx={{ borderColor: '#E5E7EB' }}
          >
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </Button>
          <IconButton>
            <MoreVertIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Comprehensive KPI Grid - Optimized for space */}
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2}>
          {/* Row 1: Primary Metrics */}
          <Grid item xs={12} md={2.4}>
            <Card sx={{ height: 120, position: 'relative', overflow: 'hidden' }}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="caption" sx={{ fontSize: 11, color: '#6B7280', fontWeight: 600 }}>
                      TOTAL CUSTOMERS
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
                      {mockData.kpis.totalCustomers.value.toLocaleString()}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      {mockData.kpis.totalCustomers.trend === 'up' ? (
                        <TrendingUpIcon sx={{ color: '#10B981', fontSize: 14, mr: 0.5 }} />
                      ) : (
                        <TrendingDownIcon sx={{ color: '#EF4444', fontSize: 14, mr: 0.5 }} />
                      )}
                      <Typography variant="caption" sx={{ 
                        color: mockData.kpis.totalCustomers.trend === 'up' ? '#10B981' : '#EF4444',
                        fontWeight: 600,
                        fontSize: 12 
                      }}>
                        {mockData.kpis.totalCustomers.change > 0 ? '+' : ''}{mockData.kpis.totalCustomers.change}%
                      </Typography>
                    </Box>
                  </Box>
                  <Avatar sx={{ bgcolor: '#EFF6FF', width: 32, height: 32 }}>
                    <PeopleIcon sx={{ fontSize: 18, color: '#1E40AF' }} />
                  </Avatar>
                </Box>
                {/* Mini sparkline */}
                <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 30, opacity: 0.1 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockData.customerAcquisition}>
                      <Area type="monotone" dataKey="newCustomers" stroke="#1E40AF" fill="#1E40AF" strokeWidth={0} />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#FEF3C7', color: '#92400E', mr: 2 }}>
                  <PersonAddIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Active Leads
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {mockData.kpis.activeLeads.value}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {mockData.kpis.activeLeads.trend === 'up' ? (
                  <TrendingUpIcon sx={{ color: '#10B981', fontSize: 16, mr: 0.5 }} />
                ) : (
                  <TrendingDownIcon sx={{ color: '#EF4444', fontSize: 16, mr: 0.5 }} />
                )}
                <Typography variant="caption" sx={{ 
                  color: mockData.kpis.activeLeads.trend === 'up' ? '#10B981' : '#EF4444',
                  fontWeight: 600 
                }}>
                  {mockData.kpis.activeLeads.change > 0 ? '+' : ''}{mockData.kpis.activeLeads.change}%
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#ECFDF5', color: '#059669', mr: 2 }}>
                  <SatisfactionIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Satisfaction
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {mockData.kpis.customerSatisfaction.value}/5.0
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUpIcon sx={{ color: '#10B981', fontSize: 16, mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 600 }}>
                  +{mockData.kpis.customerSatisfaction.change}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#F3E8FF', color: '#7C3AED', mr: 2 }}>
                  <MoneyIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Avg Deal Value
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    ${(mockData.kpis.avgDealValue.value / 1000).toFixed(0)}K
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUpIcon sx={{ color: '#10B981', fontSize: 16, mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 600 }}>
                  +{mockData.kpis.avgDealValue.change}%
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#DBEAFE', color: '#1D4ED8', mr: 2 }}>
                  <SpeedIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Conversion Rate
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {mockData.kpis.conversionRate.value}%
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUpIcon sx={{ color: '#10B981', fontSize: 16, mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 600 }}>
                  +{mockData.kpis.conversionRate.change}%
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#FEE2E2', color: '#DC2626', mr: 2 }}>
                  <HandshakeIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Retention Rate
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {mockData.kpis.retentionRate.value}%
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUpIcon sx={{ color: '#10B981', fontSize: 16, mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 600 }}>
                  +{mockData.kpis.retentionRate.change}%
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Customer Acquisition Trend */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Customer Acquisition Trend
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={mockData.customerAcquisition}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <RechartsTooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="newCustomers"
                    stackId="1"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    name="New Customers"
                  />
                  <Area
                    type="monotone"
                    dataKey="returning"
                    stackId="1"
                    stroke="#10B981"
                    fill="#10B981"
                    name="Returning"
                  />
                  <Area
                    type="monotone"
                    dataKey="referrals"
                    stackId="1"
                    stroke="#8B5CF6"
                    fill="#8B5CF6"
                    name="Referrals"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Customer Segments */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Customer Segments
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={mockData.customerSegments}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {mockData.customerSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ mt: 2 }}>
                {mockData.customerSegments.map((segment, index) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        bgcolor: segment.color,
                        borderRadius: '2px',
                        mr: 1,
                      }}
                    />
                    <Typography variant="body2" sx={{ flex: 1 }}>
                      {segment.name}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {segment.value}%
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Sales Pipeline */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Sales Pipeline Analysis
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockData.salesPipeline} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis type="number" stroke="#6B7280" />
                  <YAxis dataKey="stage" type="category" stroke="#6B7280" width={80} />
                  <RechartsTooltip />
                  <Bar dataKey="count" fill="#3B82F6" name="Count" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Customer Satisfaction Trend */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Customer Satisfaction Trend
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockData.customerSatisfactionTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis domain={[3.5, 5]} stroke="#6B7280" />
                  <RechartsTooltip />
                  <Line
                    type="monotone"
                    dataKey="satisfaction"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                    name="Satisfaction Score"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Row - Activities and Performance */}
      <Grid container spacing={3}>
        {/* Recent Activities */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 500 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Recent Activities
                </Typography>
                <Chip label="Live" size="small" sx={{ bgcolor: '#DCFCE7', color: '#166534' }} />
              </Box>
              <List sx={{ maxHeight: 400, overflow: 'auto' }}>
                {mockData.recentActivities.map((activity) => (
                  <ListItem key={activity.id} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ 
                        bgcolor: getStatusColor(activity.status) + '20', 
                        color: getStatusColor(activity.status),
                        width: 40,
                        height: 40,
                      }}>
                        {getActivityIcon(activity.type)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {activity.customer}
                        </Typography>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {activity.action}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {activity.time}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Performers */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 500 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Top Sales Performers
              </Typography>
              <List>
                {mockData.topPerformers.map((performer, index) => (
                  <ListItem key={index} sx={{ px: 0, mb: 2 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#8B5CF6', width: 40, height: 40 }}>
                        {performer.name.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {performer.name}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <StarIcon sx={{ color: '#F59E0B', fontSize: 16, mr: 0.5 }} />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {performer.satisfaction}
                            </Typography>
                          </Box>
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {performer.deals} deals • ${(performer.revenue / 1000).toFixed(0)}K revenue
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={(performer.deals / 15) * 100}
                            sx={{ mt: 1, height: 4, borderRadius: 2 }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Tasks & Alerts */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 500 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Priority Tasks & Alerts
              </Typography>
              
              {/* High Priority Alert */}
              <Alert severity="warning" sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  15 hot leads need follow-up today
                </Typography>
              </Alert>

              <List>
                {mockData.upcomingTasks.map((task) => (
                  <ListItem key={task.id} sx={{ px: 0, mb: 1 }}>
                    <ListItemIcon>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          bgcolor: getPriorityColor(task.priority),
                        }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {task.task}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="caption" color="text.secondary">
                            Due: {task.due}
                          </Typography>
                          <Chip
                            label={task.priority}
                            size="small"
                            sx={{
                              bgcolor: getPriorityColor(task.priority) + '20',
                              color: getPriorityColor(task.priority),
                              fontSize: '0.7rem',
                              height: 20,
                            }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />
              
              {/* Quick Actions */}
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Quick Actions
                </Typography>
                <Stack spacing={1}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<PhoneIcon />}
                    size="small"
                    sx={{ justifyContent: 'flex-start' }}
                  >
                    Call Hot Leads
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<EmailIcon />}
                    size="small"
                    sx={{ justifyContent: 'flex-start' }}
                  >
                    Send Follow-up Emails
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<AssessmentIcon />}
                    size="small"
                    sx={{ justifyContent: 'flex-start' }}
                  >
                    Generate Report
                  </Button>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EnhancedCrmDashboard;
