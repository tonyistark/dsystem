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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  IconButton,
  Badge,
  Divider,
} from '@mui/material';
import {
  People as PeopleIcon,
  TrendingUp as TrendingUpIcon,
  Assignment as TaskIcon,
  Campaign as CampaignIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Event as EventIcon,
  Star as StarIcon,
  Add as AddIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  MoreVert as MoreVertIcon,
  CheckCircle as CompletedIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectCustomers,
  selectOpportunities,
  selectMyTasks,
  selectOverdueTasks,
  selectRecentInteractions,
  selectAnalytics,
  setCustomers,
  setOpportunities,
  setTasks,
  setInteractions,
  setAnalytics,
} from '../../store/slices/crmSlice';
import { Customer, Opportunity, Task, CustomerInteraction } from '../../types/crm';

// Mock data for demonstration
const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    personalInfo: {
      firstName: 'John',
      lastName: 'Smith',
      dateOfBirth: '1985-06-15',
    },
    contactInfo: {
      primaryPhone: '555-123-4567',
      email: 'john.smith@email.com',
      address: {
        street: '123 Main St',
        city: 'Dallas',
        state: 'TX',
        zip: '75201',
        country: 'US',
        type: 'home',
        isPrimary: true,
      },
    },
    preferences: {
      communicationMethod: 'email',
      bestTimeToContact: 'morning',
      languagePreference: 'en',
      marketingOptIn: true,
      textOptIn: false,
      emailOptIn: true,
      vehiclePreferences: {
        preferredMakes: ['Toyota', 'Honda'],
        preferredModels: [],
        bodyStyles: ['sedan', 'suv'],
        fuelTypes: ['gasoline'],
        transmissionTypes: ['automatic'],
        colorPreferences: ['black', 'white'],
        budgetRange: { min: 25000, max: 40000 },
        features: [],
        avoidFeatures: [],
      },
      servicePreferences: {
        serviceReminders: true,
        warrantyNotifications: true,
        recallNotifications: true,
      },
      financingPreferences: {
        preferredLenders: [],
        maxMonthlyPayment: 500,
        preferredTermLength: 60,
        downPaymentRange: { min: 2000, max: 5000 },
        creditApplicationConsent: true,
      },
    },
    household: {
      householdId: 'hh-1',
      relationshipToHead: 'head',
      householdIncome: 75000,
      householdSize: 3,
      members: [],
    },
    vehicles: [],
    interactions: [],
    lifecycle: {
      stage: 'opportunity',
      stageEntryDate: '2024-01-20T00:00:00Z',
      milestones: [],
      score: {
        overall: 85,
        engagement: 90,
        satisfaction: 80,
        loyalty: 75,
        value: 85,
        risk: 15,
        lastCalculated: '2024-01-25T00:00:00Z',
        factors: [],
      },
      segments: ['high-value', 'engaged'],
      journey: [],
    },
    creditProfile: {
      creditScore: 720,
      creditTier: 'prime',
      bankruptcyHistory: false,
      foreclosureHistory: false,
      autoLoanHistory: [],
      creditInquiries: [],
      paymentHistory: {
        onTimePayments: 95,
        latePayments: 2,
        missedPayments: 0,
        averageDaysLate: 5,
        recentPaymentTrend: 'stable',
      },
      monthlyDebts: [],
    },
    tags: ['hot-lead', 'referral'],
    customFields: {},
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    lastContactDate: '2024-01-24T00:00:00Z',
    assignedTo: 'sales-rep-1',
    source: 'website',
    isActive: true,
  },
];

const mockOpportunities: Opportunity[] = [
  {
    id: 'opp-1',
    customerId: 'cust-1',
    type: 'vehicle_sale',
    stage: 'proposal',
    source: 'website',
    description: '2024 Toyota Camry - Customer interested in hybrid model',
    estimatedValue: 32000,
    probability: 75,
    expectedCloseDate: '2024-02-15T00:00:00Z',
    assignedTo: 'sales-rep-1',
    createdBy: 'sales-rep-1',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    activities: [],
    products: [],
    competitors: [],
    tags: ['hybrid', 'eco-friendly'],
    customFields: {},
  },
];

const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Follow up with John Smith',
    description: 'Call to discuss financing options for Toyota Camry',
    type: 'call',
    priority: 'high',
    status: 'pending',
    assignedTo: 'current-user',
    createdBy: 'sales-manager',
    dueDate: '2024-01-26T10:00:00Z',
    estimatedDuration: 30,
    relatedEntity: {
      type: 'customer',
      id: 'cust-1',
    },
    tags: ['follow-up', 'financing'],
    attachments: [],
    comments: [],
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Prepare vehicle presentation',
    description: 'Create presentation materials for Toyota Camry hybrid',
    type: 'demo',
    priority: 'medium',
    status: 'in_progress',
    assignedTo: 'current-user',
    createdBy: 'current-user',
    dueDate: '2024-01-25T16:00:00Z',
    estimatedDuration: 60,
    relatedEntity: {
      type: 'opportunity',
      id: 'opp-1',
    },
    tags: ['presentation', 'demo'],
    attachments: [],
    comments: [],
    createdAt: '2024-01-24T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
  },
];

const mockInteractions: CustomerInteraction[] = [
  {
    id: 'int-1',
    type: 'inquiry',
    direction: 'inbound',
    channel: 'email',
    subject: 'Interest in Toyota Camry Hybrid',
    description: 'Customer inquired about pricing and availability of 2024 Toyota Camry Hybrid',
    outcome: 'Scheduled test drive appointment',
    followUpRequired: true,
    followUpDate: '2024-01-26T10:00:00Z',
    assignedTo: 'sales-rep-1',
    createdBy: 'sales-rep-1',
    createdAt: '2024-01-24T14:30:00Z',
    duration: 15,
    attachments: [],
    tags: ['inquiry', 'hybrid'],
    sentiment: 'positive',
    priority: 'medium',
    status: 'completed',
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
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`crm-tabpanel-${index}`}
      aria-labelledby={`crm-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const CRMDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const customers = useAppSelector(selectCustomers);
  const opportunities = useAppSelector(selectOpportunities);
  const myTasks = useAppSelector(selectMyTasks);
  const overdueTasks = useAppSelector(selectOverdueTasks);
  const recentInteractions = useAppSelector(selectRecentInteractions);
  const analytics = useAppSelector(selectAnalytics);

  const [tabValue, setTabValue] = useState(0);

  // Initialize mock data
  useEffect(() => {
    if (customers.length === 0) {
      dispatch(setCustomers(mockCustomers));
      dispatch(setOpportunities(mockOpportunities));
      dispatch(setTasks(mockTasks));
      dispatch(setInteractions(mockInteractions));
      
      // Mock analytics data
      dispatch(setAnalytics({
        customerMetrics: {
          totalCustomers: 1247,
          newCustomersThisMonth: 89,
          customerGrowthRate: 12.5,
          averageCustomerValue: 28500,
          customerRetentionRate: 87.3,
          churnRate: 12.7,
          averageLifecycleStage: 'opportunity',
          topCustomerSources: [
            { source: 'Website', count: 456, percentage: 36.6 },
            { source: 'Referral', count: 324, percentage: 26.0 },
            { source: 'Social Media', count: 287, percentage: 23.0 },
            { source: 'Walk-in', count: 180, percentage: 14.4 },
          ],
        },
        opportunityMetrics: {
          totalOpportunities: 342,
          totalValue: 9750000,
          averageValue: 28500,
          winRate: 23.4,
          averageSalesCycle: 18,
          conversionRateByStage: [
            { stage: 'Prospecting', rate: 85 },
            { stage: 'Qualification', rate: 72 },
            { stage: 'Proposal', rate: 45 },
            { stage: 'Negotiation', rate: 78 },
          ],
          topPerformers: [
            { name: 'Sarah Johnson', value: 485000, count: 17 },
            { name: 'Mike Davis', value: 423000, count: 15 },
            { name: 'Lisa Chen', value: 398000, count: 14 },
          ],
        },
        activityMetrics: {
          totalInteractions: 2847,
          interactionsByChannel: [
            { channel: 'Phone', count: 1245 },
            { channel: 'Email', count: 892 },
            { channel: 'In-person', count: 456 },
            { channel: 'Text', count: 254 },
          ],
          averageResponseTime: 2.3,
          customerSatisfactionScore: 4.6,
          taskCompletionRate: 89.2,
          overdueTasksCount: 23,
        },
        campaignMetrics: {
          activeCampaigns: 8,
          totalReach: 15420,
          averageEngagementRate: 12.8,
          totalROI: 285.6,
          bestPerformingChannel: 'Email',
          conversionsBySource: [
            { source: 'Email Campaign', conversions: 156, rate: 8.2 },
            { source: 'Social Media', conversions: 89, rate: 5.4 },
            { source: 'Direct Mail', conversions: 67, rate: 12.1 },
          ],
        },
      }));
    }
  }, [customers.length, dispatch]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in_progress':
        return 'info';
      case 'overdue':
        return 'error';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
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
          Enhanced CRM Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Complete customer lifecycle management beyond financing.
        </Typography>
      </Box>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: '#8b5cf6' }}>
                  <PeopleIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {analytics.customerMetrics.totalCustomers.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Customers
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <TrendingUpIcon color="success" fontSize="small" />
                    <Typography variant="caption" color="success.main">
                      +{analytics.customerMetrics.customerGrowthRate}%
                    </Typography>
                  </Stack>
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
                  <TrendingUpIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    ${(analytics.opportunityMetrics.totalValue / 1000000).toFixed(1)}M
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pipeline Value
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {analytics.opportunityMetrics.winRate}% win rate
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
                  <TaskIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {myTasks.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    My Tasks
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <WarningIcon color="warning" fontSize="small" />
                    <Typography variant="caption" color="warning.main">
                      {overdueTasks.length} overdue
                    </Typography>
                  </Stack>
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
                  <CampaignIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {analytics.campaignMetrics.activeCampaigns}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Campaigns
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {analytics.campaignMetrics.averageEngagementRate}% engagement
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab label="Recent Activity" />
          <Tab label="My Tasks" />
          <Tab label="Hot Leads" />
          <Tab label="Pipeline" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recent Customer Interactions
                </Typography>
                <List>
                  {recentInteractions.slice(0, 5).map((interaction) => (
                    <ListItem key={interaction.id} divider>
                      <ListItemAvatar>
                        <Avatar>
                          {interaction.channel === 'phone' && <PhoneIcon />}
                          {interaction.channel === 'email' && <EmailIcon />}
                          {interaction.channel === 'in-person' && <EventIcon />}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={interaction.subject}
                        secondary={
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="caption">
                              {new Date(interaction.createdAt).toLocaleDateString()}
                            </Typography>
                            <Chip
                              label={interaction.type}
                              size="small"
                              variant="outlined"
                            />
                            <Chip
                              label={interaction.sentiment}
                              size="small"
                              color={interaction.sentiment === 'positive' ? 'success' : 'default'}
                            />
                          </Stack>
                        }
                      />
                      <IconButton>
                        <ViewIcon />
                      </IconButton>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Customer Sources
                </Typography>
                <Stack spacing={2}>
                  {analytics.customerMetrics.topCustomerSources.map((source) => (
                    <Box key={source.source}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2">{source.source}</Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {source.percentage}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={source.percentage}
                        sx={{ height: 6, borderRadius: 3 }}
                      />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Card>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6">My Tasks</Typography>
              <Button variant="contained" startIcon={<AddIcon />}>
                New Task
              </Button>
            </Stack>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Task</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell>Related To</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {myTasks.slice(0, 10).map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {task.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {task.description}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={task.priority}
                          size="small"
                          color={getPriorityColor(task.priority) as any}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={task.status}
                          size="small"
                          color={getStatusColor(task.status) as any}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {task.relatedEntity?.type} - {task.relatedEntity?.id}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small">
                            <EditIcon />
                          </IconButton>
                          <IconButton size="small">
                            <CompletedIcon />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          {customers.slice(0, 6).map((customer) => (
            <Grid item xs={12} sm={6} md={4} key={customer.id}>
              <Card>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                      <Typography variant="h6">
                        {customer.personalInfo.firstName} {customer.personalInfo.lastName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {customer.contactInfo.email}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {customer.contactInfo.primaryPhone}
                      </Typography>
                    </Box>
                    <IconButton>
                      <MoreVertIcon />
                    </IconButton>
                  </Stack>
                  
                  <Stack direction="row" spacing={1} sx={{ mt: 2, mb: 2 }}>
                    <Chip
                      label={customer.lifecycle.stage}
                      size="small"
                      color="primary"
                    />
                    <Chip
                      label={customer.source}
                      size="small"
                      variant="outlined"
                    />
                  </Stack>
                  
                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2">Customer Score</Typography>
                      <Typography variant="body2" fontWeight="medium">
                        {customer.lifecycle.score.overall}/100
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={customer.lifecycle.score.overall}
                      sx={{ height: 6, borderRadius: 3 }}
                    />
                  </Box>
                  
                  <Stack direction="row" spacing={1}>
                    {customer.tags.map((tag) => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                  </Stack>
                  
                  <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                    <Button size="small" variant="outlined" startIcon={<PhoneIcon />}>
                      Call
                    </Button>
                    <Button size="small" variant="outlined" startIcon={<EmailIcon />}>
                      Email
                    </Button>
                    <Button size="small" variant="contained">
                      View
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Sales Pipeline
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Opportunity</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Stage</TableCell>
                    <TableCell>Value</TableCell>
                    <TableCell>Probability</TableCell>
                    <TableCell>Expected Close</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {opportunities.map((opportunity) => (
                    <TableRow key={opportunity.id}>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {opportunity.description}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {opportunity.type.replace('_', ' ')}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {customers.find(c => c.id === opportunity.customerId)?.personalInfo.firstName} {' '}
                          {customers.find(c => c.id === opportunity.customerId)?.personalInfo.lastName}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={opportunity.stage}
                          size="small"
                          color="primary"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          ${opportunity.estimatedValue.toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <LinearProgress
                            variant="determinate"
                            value={opportunity.probability}
                            sx={{ width: 60, height: 6, borderRadius: 3 }}
                          />
                          <Typography variant="caption">
                            {opportunity.probability}%
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(opportunity.expectedCloseDate).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small">
                            <EditIcon />
                          </IconButton>
                          <IconButton size="small">
                            <ViewIcon />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </TabPanel>
    </Box>
  );
};

export default CRMDashboard;
