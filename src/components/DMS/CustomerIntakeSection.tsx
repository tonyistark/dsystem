import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  LinearProgress,
  Divider,
} from '@mui/material';
import { 
  Person as PersonIcon,
  CreditCard as CreditIcon,
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import { CustomerIntake } from '../../types/aiDms';

interface CustomerIntakeSectionProps {
  data: CustomerIntake;
  onChange: (updates: Partial<CustomerIntake>) => void;
  onValidationChange: (errors: string[]) => void;
}

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

const CustomerIntakeSection: React.FC<CustomerIntakeSectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [creditPullInProgress, setCreditPullInProgress] = useState(false);

  // Initialize with defaults if empty
  const customerData = useMemo(() => ({
    customerInfo: {
      ...{
        firstName: '',
        lastName: '',
        middleInitial: '',
        dateOfBirth: '',
        ssn: '',
        driversLicense: {
          number: '',
          state: '',
          expirationDate: '',
        },
      },
      ...data.customerInfo,
    },
    contactInfo: {
      ...{
        primaryPhone: '',
        secondaryPhone: '',
        email: '',
        address: {
          street1: '',
          street2: '',
          city: '',
          state: '',
          zipCode: '',
        },
      },
      ...data.contactInfo,
    },
    creditProfile: {
      ...{
        status: 'Unknown' as const,
        creditAlerts: [],
      },
      ...data.creditProfile,
    },
    dealSummary: {
      ...{
        grossProfit: 0,
        commission: {
          amount: 0,
          percentage: 25,
          salesperson: 'Unassigned',
        },
        dealType: 'Finance' as const,
        status: 'New' as const,
      },
      ...data.dealSummary,
    },
  }), [data]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    
    if (!customerData.customerInfo.firstName) errors.push('First name is required');
    if (!customerData.customerInfo.lastName) errors.push('Last name is required');
    if (!customerData.customerInfo.dateOfBirth) errors.push('Date of birth is required');
    if (!customerData.customerInfo.ssn) errors.push('SSN is required');
    if (!customerData.contactInfo.primaryPhone) errors.push('Primary phone is required');
    if (!customerData.contactInfo.email) errors.push('Email is required');
    if (!customerData.contactInfo.address.street1) errors.push('Address is required');
    if (!customerData.contactInfo.address.city) errors.push('City is required');
    if (!customerData.contactInfo.address.state) errors.push('State is required');
    if (!customerData.contactInfo.address.zipCode) errors.push('ZIP code is required');

    setValidationErrors(errors);
    onValidationChange(errors);
  }, [
    customerData.customerInfo.firstName,
    customerData.customerInfo.lastName,
    customerData.customerInfo.dateOfBirth,
    customerData.customerInfo.ssn,
    customerData.contactInfo.primaryPhone,
    customerData.contactInfo.email,
    customerData.contactInfo.address.street1,
    customerData.contactInfo.address.city,
    customerData.contactInfo.address.state,
    customerData.contactInfo.address.zipCode,
    onValidationChange
  ]);

  const handleCustomerInfoChange = (field: string, value: any) => {
    const updates = {
      ...customerData,
      customerInfo: {
        ...customerData.customerInfo,
        [field]: value,
      },
    };
    onChange(updates);
  };

  const handleContactInfoChange = (field: string, value: any) => {
    const updates = {
      ...customerData,
      contactInfo: {
        ...customerData.contactInfo,
        [field]: value,
      },
    };
    onChange(updates);
  };

  const handleAddressChange = (field: string, value: any) => {
    const updates = {
      ...customerData,
      contactInfo: {
        ...customerData.contactInfo,
        address: {
          ...customerData.contactInfo.address,
          [field]: value,
        },
      },
    };
    onChange(updates);
  };

  const handleCreditProfileChange = (field: string, value: any) => {
    const updates = {
      ...customerData,
      creditProfile: {
        ...customerData.creditProfile,
        [field]: value,
      },
    };
    onChange(updates);
  };

  const handleDealSummaryChange = (field: string, value: any) => {
    const updates = {
      ...customerData,
      dealSummary: {
        ...customerData.dealSummary,
        [field]: value,
      },
    };
    onChange(updates);
  };

  const handleCommissionChange = (field: string, value: any) => {
    const updates = {
      ...customerData,
      dealSummary: {
        ...customerData.dealSummary,
        commission: {
          ...customerData.dealSummary.commission,
          [field]: value,
        },
      },
    };
    onChange(updates);
  };

  const handleCreditPull = async () => {
    setCreditPullInProgress(true);
    
    // Simulate credit pull
    setTimeout(() => {
      const mockScore = Math.floor(Math.random() * 300) + 500; // 500-800
      let status: 'Excellent' | 'Good' | 'Fair' | 'Poor';
      
      if (mockScore >= 750) status = 'Excellent';
      else if (mockScore >= 700) status = 'Good';
      else if (mockScore >= 650) status = 'Fair';
      else status = 'Poor';

      handleCreditProfileChange('score', mockScore);
      handleCreditProfileChange('status', status);
      handleCreditProfileChange('scoreProvider', 'Experian');
      handleCreditProfileChange('pullDate', new Date().toISOString());
      handleCreditProfileChange('bureau', 'Experian');
      
      setCreditPullInProgress(false);
    }, 2000);
  };

  const getCreditStatusColor = (status: string) => {
    switch (status) {
      case 'Excellent': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'Good': return { bgcolor: '#dbeafe', color: '#1e40af' };
      case 'Fair': return { bgcolor: '#fef3c7', color: '#92400e' };
      case 'Poor': return { bgcolor: '#fee2e2', color: '#dc2626' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  const formatSSN = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 3) return digits;
    if (digits.length <= 5) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5, 9)}`;
  };

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  };

  return (
    <Box>
      {validationErrors.length > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please complete required fields: {validationErrors.join(', ')}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Customer Information */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <PersonIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Customer Information
                </Typography>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="First Name"
                    required
                    value={customerData.customerInfo.firstName}
                    onChange={(e) => handleCustomerInfoChange('firstName', e.target.value)}
                    error={!customerData.customerInfo.firstName}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Last Name"
                    required
                    value={customerData.customerInfo.lastName}
                    onChange={(e) => handleCustomerInfoChange('lastName', e.target.value)}
                    error={!customerData.customerInfo.lastName}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Middle Initial"
                    value={customerData.customerInfo.middleInitial}
                    onChange={(e) => handleCustomerInfoChange('middleInitial', e.target.value)}
                    inputProps={{ maxLength: 1 }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Date of Birth"
                    type="date"
                    required
                    value={customerData.customerInfo.dateOfBirth}
                    onChange={(e) => handleCustomerInfoChange('dateOfBirth', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    error={!customerData.customerInfo.dateOfBirth}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Social Security Number"
                    required
                    value={formatSSN(customerData.customerInfo.ssn)}
                    onChange={(e) => handleCustomerInfoChange('ssn', e.target.value.replace(/\D/g, ''))}
                    placeholder="XXX-XX-XXXX"
                    error={!customerData.customerInfo.ssn}
                    inputProps={{ maxLength: 11 }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Driver's License
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={8}>
                  <TextField
                    fullWidth
                    label="License Number"
                    value={customerData.customerInfo.driversLicense.number}
                    onChange={(e) => handleCustomerInfoChange('driversLicense', {
                      ...customerData.customerInfo.driversLicense,
                      number: e.target.value
                    })}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth>
                    <InputLabel>State</InputLabel>
                    <Select
                      value={customerData.customerInfo.driversLicense?.state || ''}
                      label="State"
                      onChange={(e) => handleCustomerInfoChange('driversLicense', {
                        ...customerData.customerInfo.driversLicense,
                        state: e.target.value
                      })}
                    >
                      {US_STATES.map(state => (
                        <MenuItem key={state} value={state}>{state}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Expiration Date"
                    type="date"
                    value={customerData.customerInfo.driversLicense.expirationDate}
                    onChange={(e) => handleCustomerInfoChange('driversLicense', {
                      ...customerData.customerInfo.driversLicense,
                      expirationDate: e.target.value
                    })}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Contact Information */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Contact Information
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Primary Phone"
                    required
                    value={formatPhone(customerData.contactInfo.primaryPhone)}
                    onChange={(e) => handleContactInfoChange('primaryPhone', e.target.value.replace(/\D/g, ''))}
                    placeholder="(555) 123-4567"
                    error={!customerData.contactInfo.primaryPhone}
                    inputProps={{ maxLength: 14 }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Secondary Phone"
                    value={formatPhone(customerData.contactInfo.secondaryPhone || '')}
                    onChange={(e) => handleContactInfoChange('secondaryPhone', e.target.value.replace(/\D/g, ''))}
                    placeholder="(555) 123-4567"
                    inputProps={{ maxLength: 14 }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    required
                    value={customerData.contactInfo.email}
                    onChange={(e) => handleContactInfoChange('email', e.target.value)}
                    error={!customerData.contactInfo.email}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Address
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Street Address"
                    required
                    value={customerData.contactInfo.address.street1}
                    onChange={(e) => handleAddressChange('street1', e.target.value)}
                    error={!customerData.contactInfo.address.street1}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Apartment, suite, etc."
                    value={customerData.contactInfo.address.street2}
                    onChange={(e) => handleAddressChange('street2', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="City"
                    required
                    value={customerData.contactInfo.address.city}
                    onChange={(e) => handleAddressChange('city', e.target.value)}
                    error={!customerData.contactInfo.address.city}
                  />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <FormControl fullWidth required error={!customerData.contactInfo.address.state}>
                    <InputLabel>State</InputLabel>
                    <Select
                      value={customerData.contactInfo.address?.state || ''}
                      label="State"
                      onChange={(e) => handleAddressChange('state', e.target.value)}
                    >
                      {US_STATES.map(state => (
                        <MenuItem key={state} value={state}>{state}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    fullWidth
                    label="ZIP Code"
                    required
                    value={customerData.contactInfo.address.zipCode}
                    onChange={(e) => handleAddressChange('zipCode', e.target.value.replace(/\D/g, ''))}
                    error={!customerData.contactInfo.address.zipCode}
                    inputProps={{ maxLength: 5 }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Credit Profile */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CreditIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Credit Profile
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleCreditPull}
                  disabled={creditPullInProgress}
                  sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                >
                  {creditPullInProgress ? 'Pulling Credit...' : 'Pull Credit Report'}
                </Button>
                <Chip
                  label={customerData.creditProfile.status}
                  sx={{
                    ...getCreditStatusColor(customerData.creditProfile.status),
                    fontWeight: 600,
                  }}
                />
              </Box>

              {creditPullInProgress && (
                <LinearProgress sx={{ mb: 2 }} />
              )}

              {customerData.creditProfile.score && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#0f172a' }}>
                    {customerData.creditProfile.score}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    {customerData.creditProfile.scoreProvider} Score • {customerData.creditProfile.bureau}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                    Pulled: {customerData.creditProfile.pullDate ? new Date(customerData.creditProfile.pullDate).toLocaleDateString() : 'N/A'}
                  </Typography>
                </Box>
              )}

              {customerData.creditProfile.creditAlerts.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    Credit Alerts
                  </Typography>
                  {customerData.creditProfile.creditAlerts.map((alert, idx) => (
                    <Alert key={idx} severity="warning" sx={{ mb: 1 }}>
                      {alert}
                    </Alert>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Deal Summary */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <MoneyIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Deal Summary
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Deal Type</InputLabel>
                    <Select
                      value={customerData.dealSummary?.dealType || ''}
                      label="Deal Type"
                      onChange={(e) => handleDealSummaryChange('dealType', e.target.value)}
                    >
                      <MenuItem value="Cash">Cash</MenuItem>
                      <MenuItem value="Finance">Finance</MenuItem>
                      <MenuItem value="Lease">Lease</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={customerData.dealSummary?.status || ''}
                      label="Status"
                      onChange={(e) => handleDealSummaryChange('status', e.target.value)}
                    >
                      <MenuItem value="New">New</MenuItem>
                      <MenuItem value="In Progress">In Progress</MenuItem>
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Approved">Approved</MenuItem>
                      <MenuItem value="Delivered">Delivered</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Gross Profit"
                    type="number"
                    value={customerData.dealSummary.grossProfit}
                    onChange={(e) => handleDealSummaryChange('grossProfit', parseFloat(e.target.value) || 0)}
                    InputProps={{
                      startAdornment: '$',
                    }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Commission Structure
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Commission %"
                    type="number"
                    value={customerData.dealSummary.commission.percentage}
                    onChange={(e) => handleCommissionChange('percentage', parseFloat(e.target.value) || 0)}
                    InputProps={{
                      endAdornment: '%',
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Commission Amount"
                    type="number"
                    value={customerData.dealSummary.commission.amount}
                    onChange={(e) => handleCommissionChange('amount', parseFloat(e.target.value) || 0)}
                    InputProps={{
                      startAdornment: '$',
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Salesperson"
                    value={customerData.dealSummary.commission.salesperson}
                    onChange={(e) => handleCommissionChange('salesperson', e.target.value)}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CustomerIntakeSection;
