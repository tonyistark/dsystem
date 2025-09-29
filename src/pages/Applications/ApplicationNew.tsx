import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Divider,
  Alert,
} from '@mui/material';
import {
  Save as SaveIcon,
  Send as SendIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  Person as PersonIcon,
  DirectionsCar as CarIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAppDispatch } from '../../store';
import { addNotification } from '../../store/slices/uiSlice';
import { applicationService } from '../../services/ipc';

// Validation schemas
const applicantSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  ssn: z.string().optional(),
  address: z.object({
    street: z.string().min(1, 'Street address is required'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(2, 'State is required'),
    zip: z.string().min(5, 'ZIP code is required'),
  }),
  employment: z.object({
    employerName: z.string().min(1, 'Employer name is required'),
    monthlyIncome: z.number().min(0, 'Monthly income must be positive'),
    employmentDurationMonths: z.number().min(0, 'Employment duration must be positive'),
    position: z.string().optional(),
  }),
});

const vehicleSchema = z.object({
  vin: z.string().length(17, 'VIN must be 17 characters'),
  year: z.number().min(1900).max(2025),
  make: z.string().min(1, 'Make is required'),
  model: z.string().min(1, 'Model is required'),
  mileage: z.number().min(0),
  type: z.enum(['new', 'used']),
});

const dealStructureSchema = z.object({
  vehiclePrice: z.number().min(0),
  tradeInValue: z.number().min(0),
  tradeInPayoff: z.number().min(0),
  downPayment: z.number().min(0),
  apr: z.number().min(0).max(30),
  termMonths: z.number().min(12).max(84),
});

const steps = ['Applicant Information', 'Vehicle Details', 'Deal Structure'];

const ApplicationNew: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [activeStep, setActiveStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const applicantForm = useForm({
    resolver: zodResolver(applicantSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      ssn: '',
      address: {
        street: '',
        city: '',
        state: '',
        zip: '',
      },
      employment: {
        employerName: '',
        monthlyIncome: 0,
        employmentDurationMonths: 0,
        position: '',
      },
    },
  });

  const vehicleForm = useForm({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      vin: '',
      year: new Date().getFullYear(),
      make: '',
      model: '',
      mileage: 0,
      type: 'new' as const,
    },
  });

  const dealForm = useForm({
    resolver: zodResolver(dealStructureSchema),
    defaultValues: {
      vehiclePrice: 0,
      tradeInValue: 0,
      tradeInPayoff: 0,
      downPayment: 0,
      apr: 4.99,
      termMonths: 60,
    },
  });

  const handleNext = async () => {
    let isValid = false;
    
    if (activeStep === 0) {
      isValid = await applicantForm.trigger();
    } else if (activeStep === 1) {
      isValid = await vehicleForm.trigger();
    } else if (activeStep === 2) {
      isValid = await dealForm.trigger();
    }

    if (isValid) {
      setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const application = {
        dealershipId: 'dealer1',
        applicant: {
          ...applicantForm.getValues(),
          id: `app-${Date.now()}`,
        },
        vehicle: vehicleForm.getValues(),
        dealStructure: {
          ...dealForm.getValues(),
          fees: {
            documentation: 299,
            registration: 450,
            title: 75,
          },
          taxes: {
            salesTaxRate: 0.0825,
            countyTaxRate: 0.01,
          },
          financing: {
            amountFinanced: 0,
            apr: dealForm.getValues().apr,
            termMonths: dealForm.getValues().termMonths,
            monthlyPayment: 0,
          },
          products: [],
        },
        status: 'draft' as const,
        submittedBy: 'user1',
      };

      await applicationService.create(application);
      
      dispatch(addNotification({
        id: Date.now().toString(),
        type: 'success',
        message: 'Application saved as draft',
      }));
      
      navigate('/applications');
    } catch (error) {
      dispatch(addNotification({
        id: Date.now().toString(),
        type: 'error',
        message: 'Failed to save application',
      }));
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    const applicantValid = await applicantForm.trigger();
    const vehicleValid = await vehicleForm.trigger();
    const dealValid = await dealForm.trigger();

    if (!applicantValid || !vehicleValid || !dealValid) {
      dispatch(addNotification({
        id: Date.now().toString(),
        type: 'error',
        message: 'Please complete all required fields',
      }));
      return;
    }

    setSubmitting(true);
    try {
      const application = {
        dealershipId: 'dealer1',
        applicant: {
          ...applicantForm.getValues(),
          id: `app-${Date.now()}`,
        },
        vehicle: vehicleForm.getValues(),
        dealStructure: {
          ...dealForm.getValues(),
          fees: {
            documentation: 299,
            registration: 450,
            title: 75,
          },
          taxes: {
            salesTaxRate: 0.0825,
            countyTaxRate: 0.01,
          },
          financing: {
            amountFinanced: 0,
            apr: dealForm.getValues().apr,
            termMonths: dealForm.getValues().termMonths,
            monthlyPayment: 0,
          },
          products: [],
        },
        status: 'submitted' as const,
        submittedBy: 'user1',
      };

      const created = await applicationService.create(application);
      const decision = await applicationService.submit(created.id);
      
      dispatch(addNotification({
        id: Date.now().toString(),
        type: decision.decision === 'APPROVED' ? 'success' : 'warning',
        message: decision.decision === 'APPROVED' 
          ? `Application approved! Amount: $${decision.approvedAmount}`
          : 'Application declined',
      }));
      
      navigate('/applications');
    } catch (error) {
      dispatch(addNotification({
        id: Date.now().toString(),
        type: 'error',
        message: 'Failed to submit application',
      }));
    } finally {
      setSubmitting(false);
    }
  };

  const renderApplicantForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          <PersonIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
          Personal Information
        </Typography>
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="firstName"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="First Name"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="lastName"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Last Name"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="email"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Email"
              type="email"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="phone"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Phone"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="dateOfBirth"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Date of Birth"
              type="date"
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="ssn"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="SSN (Optional)"
              fullWidth
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12}>
        <Divider sx={{ my: 1 }} />
        <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
          Address
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Controller
          name="address.street"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Street Address"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={4}>
        <Controller
          name="address.city"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="City"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={4}>
        <Controller
          name="address.state"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="State"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={4}>
        <Controller
          name="address.zip"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="ZIP Code"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12}>
        <Divider sx={{ my: 1 }} />
        <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
          Employment Information
        </Typography>
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="employment.employerName"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Employer Name"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="employment.position"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Position"
              fullWidth
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="employment.monthlyIncome"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Monthly Income"
              type="number"
              fullWidth
              required
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseFloat(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="employment.employmentDurationMonths"
          control={applicantForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Employment Duration (Months)"
              type="number"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseInt(e.target.value))}
            />
          )}
        />
      </Grid>
    </Grid>
  );

  const renderVehicleForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          <CarIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
          Vehicle Information
        </Typography>
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="vin"
          control={vehicleForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="VIN"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message || 'Must be 17 characters'}
              inputProps={{ maxLength: 17 }}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="type"
          control={vehicleForm.control}
          render={({ field }) => (
            <FormControl fullWidth>
              <InputLabel>Vehicle Type</InputLabel>
              <Select {...field} label="Vehicle Type">
                <MenuItem value="new">New</MenuItem>
                <MenuItem value="used">Used</MenuItem>
              </Select>
            </FormControl>
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={3}>
        <Controller
          name="year"
          control={vehicleForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Year"
              type="number"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseInt(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={3}>
        <Controller
          name="make"
          control={vehicleForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Make"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={3}>
        <Controller
          name="model"
          control={vehicleForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Model"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={3}>
        <Controller
          name="mileage"
          control={vehicleForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Mileage"
              type="number"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseInt(e.target.value))}
            />
          )}
        />
      </Grid>
    </Grid>
  );

  const renderDealForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          <MoneyIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
          Deal Structure
        </Typography>
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="vehiclePrice"
          control={dealForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Vehicle Price"
              type="number"
              fullWidth
              required
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseFloat(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="downPayment"
          control={dealForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Down Payment"
              type="number"
              fullWidth
              required
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseFloat(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="tradeInValue"
          control={dealForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Trade-in Value"
              type="number"
              fullWidth
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseFloat(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="tradeInPayoff"
          control={dealForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Trade-in Payoff"
              type="number"
              fullWidth
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseFloat(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="apr"
          control={dealForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="APR (%)"
              type="number"
              fullWidth
              required
              InputProps={{
                endAdornment: <InputAdornment position="end">%</InputAdornment>,
              }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseFloat(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Controller
          name="termMonths"
          control={dealForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Term (Months)"
              type="number"
              fullWidth
              required
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(parseInt(e.target.value))}
            />
          )}
        />
      </Grid>
      
      <Grid item xs={12}>
        <Alert severity="info">
          Financing calculations will be performed automatically upon submission.
        </Alert>
      </Grid>
    </Grid>
  );

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return renderApplicantForm();
      case 1:
        return renderVehicleForm();
      case 2:
        return renderDealForm();
      default:
        return null;
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        New Application
      </Typography>
      
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      
      <Card>
        <CardContent>
          {getStepContent(activeStep)}
        </CardContent>
      </Card>
      
      <Box display="flex" justifyContent="space-between" mt={3}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/applications')}
        >
          Cancel
        </Button>
        
        <Box display="flex" gap={2}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            startIcon={<ArrowBackIcon />}
          >
            Back
          </Button>
          
          {activeStep === steps.length - 1 ? (
            <>
              <Button
                variant="outlined"
                onClick={handleSave}
                startIcon={<SaveIcon />}
                disabled={saving || submitting}
              >
                Save as Draft
              </Button>
              <Button
                variant="contained"
                onClick={handleSubmit}
                startIcon={<SendIcon />}
                disabled={saving || submitting}
              >
                Submit Application
              </Button>
            </>
          ) : (
            <Button
              variant="contained"
              onClick={handleNext}
              endIcon={<ArrowForwardIcon />}
            >
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ApplicationNew;
