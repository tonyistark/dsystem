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
  Alert,
  AlertTitle,
} from '@mui/material';
import {
  Build as ServiceIcon,
  Schedule as ScheduleIcon,
  Person as TechnicianIcon,
  Assignment as WorkOrderIcon,
  CheckCircle as CompletedIcon,
  TrendingUp as TrendingUpIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectAppointments,
  selectAdvisors,
  selectTechnicians,
  selectServiceBays,
  selectWorkOrders,
  selectMetrics,
  selectUnreadAlerts,
  setAppointments,
  setAdvisors,
  setTechnicians,
  setServiceBays,
  setWorkOrders,
  setMetrics,
  setAlerts,
} from '../../store/slices/serviceSlice';

// Mock data
const mockAppointments = [
  {
    id: 'appt-1',
    customerId: 'cust-1',
    vehicleId: 'veh-1',
    appointmentNumber: 'SVC-2024-001',
    type: 'maintenance' as const,
    status: 'in_progress' as const,
    priority: 'normal' as const,
    scheduledDate: '2024-01-26',
    scheduledTime: '09:00',
    estimatedDuration: 120,
    serviceAdvisor: {
      id: 'advisor-1',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@dealer.com',
      phone: '555-123-4567',
      certifications: ['ASE Master'],
      specialties: ['maintenance' as const, 'diagnostic' as const],
      rating: 4.8,
      totalAppointments: 1247,
      activeAppointments: 8,
      isActive: true,
    },
    services: [],
    parts: [],
    labor: [],
    estimates: [],
    workOrders: [],
    inspections: [],
    customerNotes: 'Customer reports unusual engine noise',
    internalNotes: 'Check engine mounts and timing belt',
    photos: [],
    documents: [],
    communication: [],
    warranty: { isWarrantyWork: false },
    payment: {
      method: 'credit_card' as const,
      status: 'pending' as const,
      subtotal: 450,
      tax: 36,
      discount: 0,
      total: 486,
      paidAmount: 0,
      balanceDue: 486,
      transactions: [],
    },
    feedback: {
      rating: 0,
      categories: [],
      wouldRecommend: false,
      followUpRequired: false,
    },
    tags: ['engine-noise', 'diagnostic'],
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-01-26T09:15:00Z',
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

const ServiceDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const appointments = useAppSelector(selectAppointments);
  const advisors = useAppSelector(selectAdvisors);
  const technicians = useAppSelector(selectTechnicians);
  const serviceBays = useAppSelector(selectServiceBays);
  const workOrders = useAppSelector(selectWorkOrders);
  const metrics = useAppSelector(selectMetrics);
  const unreadAlerts = useAppSelector(selectUnreadAlerts);

  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    if (appointments.length === 0) {
      dispatch(setAppointments(mockAppointments as any));
      // Initialize other mock data...
    }
  }, [appointments.length, dispatch]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'available':
        return 'success';
      case 'in_progress':
      case 'occupied':
        return 'info';
      case 'scheduled':
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Service Department Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Complete service operations management and customer experience.
        </Typography>
      </Box>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: '#8b5cf6' }}>
                  <ScheduleIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {appointments.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Today's Appointments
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
                  <TrendingUpIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    $68,500
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Monthly Revenue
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
                  <TechnicianIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {technicians.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Technicians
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
                  <StarIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    4.6
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Customer Rating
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
          <Tab label="Today's Schedule" />
          <Tab label="Work Orders" />
          <Tab label="Service Bays" />
          <Tab label="Staff Performance" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <Card>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6">Today's Appointments</Typography>
              <Button variant="contained" startIcon={<AddIcon />}>
                New Appointment
              </Button>
            </Stack>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Time</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Service</TableCell>
                    <TableCell>Advisor</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {appointments.map((appointment) => (
                    <TableRow key={appointment.id}>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {appointment.scheduledTime}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {appointment.appointmentNumber}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={appointment.type} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {appointment.serviceAdvisor.name}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={appointment.status}
                          size="small"
                          color={getStatusColor(appointment.status) as any}
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small">
                            <ViewIcon />
                          </IconButton>
                          <IconButton size="small">
                            <EditIcon />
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

      <TabPanel value={tabValue} index={1}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Active Work Orders
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Work orders will be displayed here when available.
            </Typography>
          </CardContent>
        </Card>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Service Bays Status
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Service bay information will be displayed here.
            </Typography>
          </CardContent>
        </Card>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Staff Performance
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Technician performance metrics will be displayed here.
            </Typography>
          </CardContent>
        </Card>
      </TabPanel>
    </Box>
  );
};

export default ServiceDashboard;
