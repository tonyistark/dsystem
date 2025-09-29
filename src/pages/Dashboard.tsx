import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  useTheme,
  Button,
  Avatar,
  Chip,
  IconButton,
  Divider,
  Stack,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts';
import {
  Description as ApplicationIcon,
  CheckCircle as ApprovedIcon,
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Add as AddIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Speed as SpeedIcon,
  Assessment as AssessmentIcon,
  Timeline as TimelineIcon,
  AccountBalance as BankIcon,
  Group as GroupIcon,
  Star as StarIcon,
  ArrowForward as ArrowForwardIcon,
  MoreVert as MoreVertIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store';
import { selectDashboardMetrics, setMetrics } from '../store/slices/dashboardSlice';
import { formatCurrency } from '../utils/formatters';

const Dashboard: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const metrics = useAppSelector(selectDashboardMetrics);

  useEffect(() => {
    // Load mock dashboard data
    const mockMetrics = {
      applicationsToday: 12,
      applicationsTrend: 15.5,
      approvalRate: 72.5,
      approvalRateTrend: -2.3,
      fundingPipeline: {
        pending: 8,
        funded: 24,
      },
      averageTimeToFund: 18.5,
      topSalespeople: [
        { id: '1', name: 'John Smith', applications: 45, approvals: 38, fundedAmount: 850000, approvalRate: 84.4 },
        { id: '2', name: 'Sarah Johnson', applications: 42, approvals: 35, fundedAmount: 780000, approvalRate: 83.3 },
        { id: '3', name: 'Mike Davis', applications: 38, approvals: 28, fundedAmount: 620000, approvalRate: 73.7 },
        { id: '4', name: 'Emily Brown', applications: 36, approvals: 30, fundedAmount: 690000, approvalRate: 83.3 },
        { id: '5', name: 'Chris Wilson', applications: 32, approvals: 24, fundedAmount: 540000, approvalRate: 75.0 },
      ],
    };
    dispatch(setMetrics(mockMetrics));
  }, [dispatch]);

  // Mock data for charts
  const weeklyApplications = [
    { day: 'Mon', applications: 8, approvals: 6 },
    { day: 'Tue', applications: 12, approvals: 9 },
    { day: 'Wed', applications: 10, approvals: 7 },
    { day: 'Thu', applications: 15, approvals: 11 },
    { day: 'Fri', applications: 18, approvals: 14 },
    { day: 'Sat', applications: 14, approvals: 10 },
    { day: 'Today', applications: 12, approvals: 9 },
  ];

  const fundingByStatus = [
    { name: 'Pending', value: metrics?.fundingPipeline.pending || 0, color: theme.palette.warning.main },
    { name: 'Funded', value: metrics?.fundingPipeline.funded || 0, color: theme.palette.success.main },
  ];

  const MetricCard: React.FC<{
    title: string;
    value: string | number;
    trend?: number;
    icon: React.ReactNode;
    color: string;
    format?: 'number' | 'percentage' | 'currency';
    gradient?: string;
  }> = ({ title, value, trend, icon, color, format = 'number', gradient }) => {
    const displayValue = format === 'percentage' 
      ? `${value}%`
      : format === 'currency'
      ? formatCurrency(Number(value))
      : value;

    const gradients = {
      blue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      green: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      orange: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      purple: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    };

    return (
      <Card sx={{ 
        border: 'none',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        borderRadius: 3,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        background: gradient || gradients.blue,
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          transform: 'translateY(-4px)',
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(255, 255, 255, 0.9)',
          zIndex: 0,
        }
      }}>
        <CardContent sx={{ position: 'relative', zIndex: 1 }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start">
            <Box flex={1}>
              <Typography sx={{ 
                color: '#475569', 
                fontSize: '0.75rem', 
                fontWeight: 600, 
                mb: 1.5,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                {title}
              </Typography>
              <Typography variant="h3" component="div" sx={{ 
                fontWeight: 700, 
                color: '#0f172a',
                fontSize: '2rem',
                lineHeight: 1,
                mb: 1,
              }}>
                {displayValue}
              </Typography>
              {trend !== undefined && (
                <Box display="flex" alignItems="center" gap={0.5}>
                  <Box sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    backgroundColor: trend > 0 ? '#dcfce7' : '#fee2e2',
                    borderRadius: 1,
                    px: 1,
                    py: 0.25,
                  }}>
                    {trend > 0 ? (
                      <TrendingUpIcon sx={{ color: '#16a34a', fontSize: 16, mr: 0.25 }} />
                    ) : (
                      <TrendingDownIcon sx={{ color: '#dc2626', fontSize: 16, mr: 0.25 }} />
                    )}
                    <Typography
                      variant="caption"
                      sx={{ 
                        color: trend > 0 ? '#16a34a' : '#dc2626',
                        fontWeight: 600,
                      }}
                    >
                      {trend > 0 ? '+' : ''}{trend}%
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>
                    vs last period
                  </Typography>
                </Box>
              )}
            </Box>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                background: 'rgba(30, 41, 59, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {React.cloneElement(icon as React.ReactElement, { 
                sx: { color: '#1e293b', fontSize: 28, opacity: 0.8 } 
              })}
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  };

  if (!metrics) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ 
      p: 3,
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
    }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 600, 
            color: '#0f172a',
            letterSpacing: '-0.02em',
            mb: 1,
          }}
        >
          Navigator Dashboard
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ color: '#64748b' }}
        >
          Real-time insights and analytics for your automotive financing operations.
        </Typography>
      </Box>
        
      {/* Quick Actions Bar */}
      <Card sx={{
          mb: 4,
          border: 'none',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          borderRadius: 3,
          overflow: 'hidden',
        }}>
          <CardContent sx={{ py: 2 }}>
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={2} 
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f172a' }}>
                Quick Actions
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip
                  icon={<PersonIcon />}
                  label="New Lead"
                  clickable
                  sx={{
                    backgroundColor: '#e0e7ff',
                    color: '#3730a3',
                    '&:hover': { backgroundColor: '#c7d2fe' }
                  }}
                />
                <Chip
                  icon={<ApplicationIcon />}
                  label="Quick App"
                  clickable
                  sx={{
                    backgroundColor: '#dcfce7',
                    color: '#166534',
                    '&:hover': { backgroundColor: '#bbf7d0' }
                  }}
                />
                <Chip
                  icon={<AssessmentIcon />}
                  label="Reports"
                  clickable
                  sx={{
                    backgroundColor: '#fef3c7',
                    color: '#92400e',
                    '&:hover': { backgroundColor: '#fde68a' }
                  }}
                />
                <Chip
                  icon={<FilterIcon />}
                  label="Pipeline"
                  clickable
                  sx={{
                    backgroundColor: '#fce7f3',
                    color: '#be185d',
                    '&:hover': { backgroundColor: '#fbcfe8' }
                  }}
                />
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      
      <Grid container spacing={3}>
        {/* Metric Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Applications Today"
            value={metrics.applicationsToday}
            trend={metrics.applicationsTrend}
            icon={<ApplicationIcon />}
            color={theme.palette.primary.main}
            format="number"
            gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Approval Rate"
            value={metrics.approvalRate}
            trend={metrics.approvalRateTrend}
            icon={<ApprovedIcon />}
            color={theme.palette.success.main}
            format="percentage"
            gradient="linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Pending Funding"
            value={metrics.fundingPipeline.pending}
            icon={<MoneyIcon />}
            color={theme.palette.warning.main}
            format="currency"
            gradient="linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Time to Fund"
            value={`${metrics.averageTimeToFund}h`}
            icon={<TrendingUpIcon />}
            color={theme.palette.info.main}
            format="number"
            gradient="linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
          />
        </Grid>

        {/* Weekly Applications Chart */}
        <Grid item xs={12} md={12}>
          <Card sx={{
            border: 'none',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            borderRadius: 3,
            overflow: 'hidden',
          }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Weekly Applications & Approvals
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyApplications}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="applications" fill={theme.palette.primary.main} name="Applications" />
                  <Bar dataKey="approvals" fill={theme.palette.success.main} name="Approvals" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Salespeople Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Top Sales Representatives
              </Typography>
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell align="right">Applications</TableCell>
                      <TableCell align="right">Approvals</TableCell>
                      <TableCell align="right">Approval Rate</TableCell>
                      <TableCell align="right">Funded Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {metrics.topSalespeople.map((person) => (
                      <TableRow key={person.id}>
                        <TableCell component="th" scope="row">
                          {person.name}
                        </TableCell>
                        <TableCell align="right">{person.applications}</TableCell>
                        <TableCell align="right">{person.approvals}</TableCell>
                        <TableCell align="right">
                          <Chip
                            label={`${person.approvalRate}%`}
                            size="small"
                            color={person.approvalRate >= 80 ? 'success' : 'default'}
                          />
                        </TableCell>
                        <TableCell align="right">
                          {formatCurrency(person.fundedAmount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
