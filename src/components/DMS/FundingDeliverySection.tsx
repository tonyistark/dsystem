import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  LinearProgress,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormControlLabel,
  Switch,
} from '@mui/material';
import {
  AccountBalance as FundingIcon,
  LocalShipping as DeliveryIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Warning as WarningIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Sms as SmsIcon,
  Star as StarIcon,
  ThumbUp as ThumbUpIcon,
  Assignment as TaskIcon,
  ExpandMore as ExpandMoreIcon,
  DirectionsCar as CarIcon,
  Key as KeyIcon,
  Receipt as ReceiptIcon,
} from '@mui/icons-material';
import { FundingDelivery } from '../../types/aiDms';

interface FundingDeliverySectionProps {
  data: FundingDelivery;
  onChange: (updates: Partial<FundingDelivery>) => void;
  onValidationChange: (errors: string[]) => void;
}

const fundingSteps = [
  'Lender Approval Confirmation',
  'Document Submission',
  'Funding Request Sent',
  'Funds Received',
  'Title Processing',
  'Registration Complete',
];

const deliverySteps = [
  'Vehicle Preparation',
  'Quality Inspection',
  'Delivery Scheduling',
  'Customer Walkthrough',
  'Key Handover',
  'Follow-up Survey',
];

const FundingDeliverySection: React.FC<FundingDeliverySectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [fundingStatus, setFundingStatus] = useState({
    currentStep: 0,
    status: 'pending',
    estimatedCompletion: '',
    actualCompletion: '',
  });
  const [deliveryStatus, setDeliveryStatus] = useState({
    currentStep: 0,
    scheduledDate: '',
    scheduledTime: '',
    deliveryMethod: 'pickup',
    customerNotified: false,
  });
  const [vehiclePreparation, setVehiclePreparation] = useState({
    detailing: false,
    inspection: false,
    fueling: false,
    accessories: false,
    documentation: false,
  });
  const [customerSatisfaction, setCustomerSatisfaction] = useState({
    rating: 0,
    feedback: '',
    followUpScheduled: false,
    referralRequested: false,
  });
  const [postSaleActivities, setPostSaleActivities] = useState<any[]>([]);

  // Initialize with defaults
  const fundingData = useMemo(() => ({
    fundingStatus: {
      status: fundingStatus.status,
      currentStep: fundingStatus.currentStep,
      estimatedCompletion: fundingStatus.estimatedCompletion,
      ...data.fundingStatus,
    },
    deliveryScheduling: {
      scheduledDate: deliveryStatus.scheduledDate,
      scheduledTime: deliveryStatus.scheduledTime,
      deliveryMethod: deliveryStatus.deliveryMethod,
      ...data.deliveryScheduling,
    },
    vehiclePreparation: {
      ...vehiclePreparation,
      ...data.vehiclePreparation,
    },
    customerSatisfaction: {
      ...customerSatisfaction,
      ...data.customerSatisfaction,
    },
    postSaleActivities: data.postSaleActivities || [],
  }), [data, fundingStatus, deliveryStatus, vehiclePreparation, customerSatisfaction]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    
    if (fundingStatus.status === 'pending' && fundingStatus.currentStep === 0) {
      errors.push('Funding process not initiated');
    }
    
    if (!deliveryStatus.scheduledDate && fundingStatus.currentStep >= 4) {
      errors.push('Delivery date must be scheduled');
    }
    
    if (!deliveryStatus.scheduledTime && deliveryStatus.scheduledDate) {
      errors.push('Delivery time must be specified');
    }

    const preparationComplete = Object.values(vehiclePreparation).every(Boolean);
    if (!preparationComplete && deliveryStatus.scheduledDate) {
      errors.push('Vehicle preparation must be completed before delivery');
    }
    
    setValidationErrors(errors);
    onValidationChange(errors);
  }, [fundingStatus, deliveryStatus, vehiclePreparation, onValidationChange]);

  const handleFundingProgress = () => {
    if (fundingStatus.currentStep < fundingSteps.length - 1) {
      setFundingStatus(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
        status: prev.currentStep + 1 === fundingSteps.length - 1 ? 'completed' : 'in_progress',
      }));
    }
  };

  const handleDeliveryProgress = () => {
    if (deliveryStatus.currentStep < deliverySteps.length) {
      setDeliveryStatus(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
      }));
    }
  };

  const handleScheduleDelivery = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    setDeliveryStatus(prev => ({
      ...prev,
      scheduledDate: tomorrow.toISOString().split('T')[0],
      scheduledTime: '10:00',
      customerNotified: true,
    }));
  };

  const handleVehiclePreparationChange = (task: string, completed: boolean) => {
    setVehiclePreparation(prev => ({
      ...prev,
      [task]: completed,
    }));
  };

  const handleCustomerFeedback = (rating: number) => {
    setCustomerSatisfaction(prev => ({
      ...prev,
      rating,
    }));
  };

  const scheduleFollowUp = () => {
    const followUpDate = new Date();
    followUpDate.setDate(followUpDate.getDate() + 7);
    
    const newActivity = {
      id: Date.now().toString(),
      type: 'follow_up',
      title: '7-Day Follow-up Call',
      description: 'Check customer satisfaction and address any concerns',
      scheduledDate: followUpDate.toISOString().split('T')[0],
      status: 'scheduled',
      assignedTo: 'Customer Success Team',
    };
    
    setPostSaleActivities(prev => [...prev, newActivity]);
    setCustomerSatisfaction(prev => ({ ...prev, followUpScheduled: true }));
  };

  const getFundingStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'in_progress': return { bgcolor: '#dbeafe', color: '#1d4ed8' };
      case 'pending': return { bgcolor: '#fef3c7', color: '#92400e' };
      case 'failed': return { bgcolor: '#fee2e2', color: '#dc2626' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  const getDeliveryMethodIcon = (method: string) => {
    switch (method) {
      case 'pickup': return <CarIcon />;
      case 'delivery': return <DeliveryIcon />;
      default: return <CarIcon />;
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Funding Status */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <FundingIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Funding Status
                  </Typography>
                </Box>
                <Chip
                  label={fundingStatus.status.replace('_', ' ').toUpperCase()}
                  sx={{
                    ...getFundingStatusColor(fundingStatus.status),
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Stepper activeStep={fundingStatus.currentStep} orientation="vertical">
                {fundingSteps.map((label, index) => (
                  <Step key={label}>
                    <StepLabel
                      StepIconProps={{
                        sx: {
                          '&.Mui-completed': { color: '#16a34a' },
                          '&.Mui-active': { color: '#8b5cf6' },
                        }
                      }}
                    >
                      {label}
                    </StepLabel>
                    <StepContent>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {index === 0 && 'Confirming final approval from lender'}
                        {index === 1 && 'Submitting required documents to lender'}
                        {index === 2 && 'Requesting funds disbursement'}
                        {index === 3 && 'Waiting for funds to be received'}
                        {index === 4 && 'Processing vehicle title and registration'}
                        {index === 5 && 'Registration completed, ready for delivery'}
                      </Typography>
                      {index === fundingStatus.currentStep && fundingStatus.status !== 'completed' && (
                        <Button
                          variant="contained"
                          size="small"
                          onClick={handleFundingProgress}
                          sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                        >
                          Complete Step
                        </Button>
                      )}
                    </StepContent>
                  </Step>
                ))}
              </Stepper>

              {fundingStatus.status === 'completed' && (
                <Alert severity="success" sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Funding Complete!
                  </Typography>
                  <Typography variant="body2">
                    All funding requirements have been satisfied. Vehicle is ready for delivery.
                  </Typography>
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Delivery Scheduling */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DeliveryIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Delivery Scheduling
                </Typography>
              </Box>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Delivery Date"
                    type="date"
                    value={deliveryStatus.scheduledDate}
                    onChange={(e) => setDeliveryStatus(prev => ({ ...prev, scheduledDate: e.target.value }))}
                    InputLabelProps={{ shrink: true }}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Delivery Time"
                    type="time"
                    value={deliveryStatus.scheduledTime}
                    onChange={(e) => setDeliveryStatus(prev => ({ ...prev, scheduledTime: e.target.value }))}
                    InputLabelProps={{ shrink: true }}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Delivery Method</InputLabel>
                    <Select
                      value={deliveryStatus.deliveryMethod}
                      label="Delivery Method"
                      onChange={(e) => setDeliveryStatus(prev => ({ ...prev, deliveryMethod: e.target.value }))}
                    >
                      <MenuItem value="pickup">
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <CarIcon sx={{ mr: 1 }} />
                          Customer Pickup
                        </Box>
                      </MenuItem>
                      <MenuItem value="delivery">
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <DeliveryIcon sx={{ mr: 1 }} />
                          Home Delivery
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {!deliveryStatus.scheduledDate && fundingStatus.currentStep >= 4 && (
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<ScheduleIcon />}
                  onClick={handleScheduleDelivery}
                  sx={{ mb: 2, backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                >
                  Schedule Delivery
                </Button>
              )}

              {deliveryStatus.scheduledDate && (
                <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: 2, mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Scheduled Delivery
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    {getDeliveryMethodIcon(deliveryStatus.deliveryMethod)}
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {deliveryStatus.deliveryMethod === 'pickup' ? 'Customer Pickup' : 'Home Delivery'}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {new Date(deliveryStatus.scheduledDate).toLocaleDateString()} at {deliveryStatus.scheduledTime}
                  </Typography>
                  {deliveryStatus.customerNotified && (
                    <Chip
                      label="Customer Notified"
                      size="small"
                      sx={{ mt: 1, bgcolor: '#dcfce7', color: '#166534' }}
                    />
                  )}
                </Box>
              )}

              <Stepper activeStep={deliveryStatus.currentStep} orientation="vertical">
                {deliverySteps.map((label, index) => (
                  <Step key={label}>
                    <StepLabel
                      StepIconProps={{
                        sx: {
                          '&.Mui-completed': { color: '#16a34a' },
                          '&.Mui-active': { color: '#8b5cf6' },
                        }
                      }}
                    >
                      {label}
                    </StepLabel>
                    <StepContent>
                      {index === deliveryStatus.currentStep && (
                        <Button
                          variant="contained"
                          size="small"
                          onClick={handleDeliveryProgress}
                          sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                        >
                          Complete Step
                        </Button>
                      )}
                    </StepContent>
                  </Step>
                ))}
              </Stepper>
            </CardContent>
          </Card>
        </Grid>

        {/* Vehicle Preparation */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CarIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Vehicle Preparation
                </Typography>
              </Box>

              <List>
                {[
                  { key: 'detailing', label: 'Vehicle Detailing & Cleaning', description: 'Interior and exterior cleaning completed' },
                  { key: 'inspection', label: 'Final Quality Inspection', description: 'Multi-point inspection and quality check' },
                  { key: 'fueling', label: 'Fuel Tank Fill', description: 'Vehicle fueled to full capacity' },
                  { key: 'accessories', label: 'Accessories Installation', description: 'All purchased accessories installed' },
                  { key: 'documentation', label: 'Documentation Package', description: 'Owner\'s manual, warranty info, keys prepared' },
                ].map((task) => (
                  <ListItem key={task.key} sx={{ px: 0 }}>
                    <ListItemIcon>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={vehiclePreparation[task.key as keyof typeof vehiclePreparation]}
                            onChange={(e) => handleVehiclePreparationChange(task.key, e.target.checked)}
                            color="primary"
                          />
                        }
                        label=""
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={task.label}
                      secondary={task.description}
                      sx={{
                        textDecoration: vehiclePreparation[task.key as keyof typeof vehiclePreparation] ? 'line-through' : 'none',
                        opacity: vehiclePreparation[task.key as keyof typeof vehiclePreparation] ? 0.7 : 1,
                      }}
                    />
                  </ListItem>
                ))}
              </List>

              {Object.values(vehiclePreparation).every(Boolean) && (
                <Alert severity="success">
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Vehicle Ready for Delivery!
                  </Typography>
                  <Typography variant="body2">
                    All preparation tasks have been completed.
                  </Typography>
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Customer Satisfaction & Follow-up */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <StarIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Customer Satisfaction
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Customer Rating
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, mb: 2 }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <IconButton
                      key={star}
                      onClick={() => handleCustomerFeedback(star)}
                      sx={{ p: 0.5 }}
                    >
                      <StarIcon
                        sx={{
                          color: star <= customerSatisfaction.rating ? '#fbbf24' : '#d1d5db',
                          fontSize: 28,
                        }}
                      />
                    </IconButton>
                  ))}
                </Box>
                {customerSatisfaction.rating > 0 && (
                  <Typography variant="body2" color="text.secondary">
                    {customerSatisfaction.rating === 5 && 'Excellent! Customer is very satisfied.'}
                    {customerSatisfaction.rating === 4 && 'Good! Customer is satisfied.'}
                    {customerSatisfaction.rating === 3 && 'Average. Consider follow-up.'}
                    {customerSatisfaction.rating <= 2 && 'Poor. Immediate follow-up required.'}
                  </Typography>
                )}
              </Box>

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Customer Feedback"
                value={customerSatisfaction.feedback}
                onChange={(e) => setCustomerSatisfaction(prev => ({ ...prev, feedback: e.target.value }))}
                placeholder="Enter any customer feedback or concerns..."
                sx={{ mb: 2 }}
              />

              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<PhoneIcon />}
                  onClick={scheduleFollowUp}
                  disabled={customerSatisfaction.followUpScheduled}
                >
                  {customerSatisfaction.followUpScheduled ? 'Follow-up Scheduled' : 'Schedule Follow-up'}
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<ThumbUpIcon />}
                  onClick={() => setCustomerSatisfaction(prev => ({ ...prev, referralRequested: true }))}
                  disabled={customerSatisfaction.referralRequested}
                >
                  {customerSatisfaction.referralRequested ? 'Referral Requested' : 'Request Referral'}
                </Button>
              </Box>

              {postSaleActivities.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    Post-Sale Activities
                  </Typography>
                  {postSaleActivities.map((activity) => (
                    <Box key={activity.id} sx={{ p: 2, border: '1px solid #e2e8f0', borderRadius: 2, mb: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {activity.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.description}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                        <Typography variant="caption">
                          Assigned to: {activity.assignedTo}
                        </Typography>
                        <Chip
                          label={activity.status}
                          size="small"
                          sx={{ bgcolor: '#fef3c7', color: '#92400e' }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Grid item xs={12}>
            <Alert severity="warning">
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Funding & Delivery Issues ({validationErrors.length})
              </Typography>
              {validationErrors.map((error, idx) => (
                <Typography key={idx} variant="body2">
                  • {error}
                </Typography>
              ))}
            </Alert>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default FundingDeliverySection;
