import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Alert,
  Paper,
} from '@mui/material';
import Grid2 from '@mui/material/Unstable_Grid2';
const Grid = Grid2;
import {
  CheckCircle as CheckIcon,
  DirectionsCar as CarIcon,
  TrendingUp as TrendingIcon,
  Person as PersonIcon,
  AttachMoney as MoneyIcon,
  Description as DocumentIcon,
  LocalShipping as DeliveryIcon,
  Speed as ScoreIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  selectAiDms,
  updateFormData,
  ensureLeadState,
  completeStep,
  setCurrentStep
} from '../../store/slices/aiDmsSlice';
import { selectInstalledApps } from '../../store/slices/platformSlice';

// Import section components
import CustomerIntakeSection from '../../components/DMS/CustomerIntakeSection';
import VehicleSelectionSection from '../../components/DMS/VehicleSelectionSection';
import TradeAppraisalSection from '../../components/DMS/TradeAppraisalSection';
import FinancingSection from '../../components/DMS/FinancingSection';
import FIProductsSection from '../../components/DMS/FIProductsSection';
import DealStructureSection from '../../components/DMS/DealStructureSection';
import DocumentationSection from '../../components/DMS/DocumentationSection';
import FundingDeliverySection from '../../components/DMS/FundingDeliverySection';

import { getSeedDataForLead } from '../../utils/seedData';

// Workflow stages
const workflowStages = [
  { id: 'intake', label: 'Customer', icon: PersonIcon, app: 'core' },
  { id: 'vehicle', label: 'Vehicle', icon: CarIcon, app: 'core' },
  { id: 'trade', label: 'Trade', icon: TrendingIcon, app: 'core' },
  { id: 'financing', label: 'Financing', icon: MoneyIcon, app: 'capital-one-navigator' },
  { id: 'structure', label: 'Deal', icon: CheckIcon, app: 'core' },
  { id: 'docs', label: 'Documents', icon: DocumentIcon, app: 'docusign' },
  { id: 'delivery', label: 'Delivery', icon: DeliveryIcon, app: 'delivery-tracker' },
];

const DmsDashboardPremium: React.FC = () => {
  const { leadId = '' } = useParams();
  const dispatch = useAppDispatch();
  const state = useAppSelector(selectAiDms(leadId));
  const marketplaceInstalledApps = useAppSelector(selectInstalledApps);

  // Use Redux state for persistence
  const currentStage = state?.currentStep ?? 3;
  const completedSteps = state?.completedSteps ?? [];
  
  const [aiScore] = useState(85);
  const [expandedSections, setExpandedSections] = useState<number[]>(() => {
    const sections = [];
    for (let i = 0; i <= currentStage; i++) {
      sections.push(i);
    }
    return sections;
  });

  const seedingRef = useRef<Set<string>>(new Set());

  // Mock deal data
  const dealData = {
    customer: {
      name: 'Bob Dylan',
      phone: '(555) 234-5678',
      email: 'bob@dylan.com',
      creditScore: 720,
    },
    vehicle: {
      year: 2024,
      make: 'Toyota',
      model: 'Camry',
      vin: 'JT2BF22K1Y0123456',
      stockNumber: 'T2024-001',
      price: 35000,
    },
    financing: {
      loanAmount: 28000,
      apr: 4.9,
      term: 60,
      payment: 525,
    },
  };

  // Initialize lead state
  useEffect(() => {
    if (!state && leadId && !seedingRef.current.has(leadId)) {
      dispatch(ensureLeadState({ leadId }));
      const seedData = getSeedDataForLead(leadId);
      
      // Update form data
      dispatch(updateFormData({ leadId, path: 'customerIntake', value: seedData.customerIntake }));
      dispatch(updateFormData({ leadId, path: 'vehicleSelection', value: seedData.vehicleSelection }));
      dispatch(updateFormData({ leadId, path: 'tradeAppraisal', value: seedData.tradeAppraisal }));
      dispatch(updateFormData({ leadId, path: 'financing', value: seedData.financing }));
      
      // Mark first 3 steps as complete
      dispatch(completeStep({ leadId, stepIndex: 0 }));
      dispatch(completeStep({ leadId, stepIndex: 1 }));
      dispatch(completeStep({ leadId, stepIndex: 2 }));
      dispatch(setCurrentStep({ leadId, stepIndex: 3 }));
      
      seedingRef.current.add(leadId);
    }
  }, [leadId, dispatch, state]);

  const handleStageClick = (index: number) => {
    dispatch(setCurrentStep({ leadId, stepIndex: index }));
    
    const sectionsToExpand = [];
    for (let i = 0; i <= index; i++) {
      sectionsToExpand.push(i);
    }
    setExpandedSections(sectionsToExpand);
  };

  const handleCompleteCurrentStep = () => {
    dispatch(completeStep({ leadId, stepIndex: currentStage }));
    
    if (currentStage < workflowStages.length - 1) {
      const nextStage = currentStage + 1;
      dispatch(setCurrentStep({ leadId, stepIndex: nextStage }));
      
      if (!expandedSections.includes(nextStage)) {
        setExpandedSections([...expandedSections, nextStage]);
      }
    } else {
      dispatch(setCurrentStep({ leadId, stepIndex: workflowStages.length }));
    }
  };

  const getStageStatus = (index: number) => {
    if (completedSteps.includes(index)) return 'completed';
    if (index === currentStage && currentStage < workflowStages.length) return 'active';
    return 'pending';
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      bgcolor: '#F9FAFB',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Professional Header */}
      <Box sx={{ 
        background: 'white',
        borderBottom: '1px solid #E5E7EB',
        position: 'sticky',
        top: 0,
        zIndex: 1200,
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      }}>
        {/* Main Header */}
        <Box sx={{ px: 3, py: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Deal Info */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Box sx={{
                background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
                borderRadius: '8px',
                p: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <CarIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                  <Typography variant="h5" sx={{ 
                    fontWeight: 700, 
                    color: '#111827',
                    letterSpacing: '-0.025em',
                  }}>
                    {dealData.customer.name}
                  </Typography>
                  <Chip 
                    label={`Lead #${leadId}`}
                    size="small"
                    sx={{ 
                      bgcolor: '#EFF6FF',
                      color: '#1E40AF',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      height: 22,
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: '#4B5563', fontWeight: 500, mt: 0.5 }}>
                  {dealData.vehicle.year} {dealData.vehicle.make} {dealData.vehicle.model} • 
                  VIN: {dealData.vehicle.vin?.slice(-8)}
                </Typography>
              </Box>
            </Box>

            {/* Metrics & Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Box sx={{ display: 'flex', gap: 3, pr: 3, borderRight: '1px solid #E5E7EB' }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500 }}>
                    SALE PRICE
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                    ${dealData.financing.loanAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500 }}>
                    GROSS PROFIT
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#059669' }}>
                    $3,450
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<SaveIcon sx={{ fontSize: 18 }} />}
                  sx={{
                    background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                    boxShadow: '0 1px 2px rgba(30, 58, 138, 0.15)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 100%)',
                    },
                    textTransform: 'none',
                    fontWeight: 600,
                  }}
                >
                  Save Progress
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                    boxShadow: '0 1px 2px rgba(5, 150, 105, 0.15)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
                    },
                    textTransform: 'none',
                    fontWeight: 600,
                  }}
                >
                  Submit Deal
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Workflow Progress Bar */}
        <Box sx={{ 
          bgcolor: '#FAFBFC',
          borderTop: '1px solid #E5E7EB',
          px: 3,
          py: 1.5,
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            {/* Progress Background */}
            <Box sx={{
              position: 'absolute',
              top: '50%',
              left: 20,
              right: 20,
              height: 2,
              bgcolor: '#E5E7EB',
              transform: 'translateY(-50%)',
              zIndex: 0,
            }} />
            
            {/* Progress Fill */}
            <Box sx={{
              position: 'absolute',
              top: '50%',
              left: 20,
              width: `${(completedSteps.length / workflowStages.length) * 100}%`,
              height: 2,
              background: 'linear-gradient(90deg, #059669 0%, #10B981 100%)',
              transform: 'translateY(-50%)',
              zIndex: 1,
              transition: 'width 0.3s ease',
            }} />

            {/* Steps */}
            {workflowStages.map((stage, index) => {
              const status = getStageStatus(index);
              const isActive = index === currentStage;
              const isCompleted = status === 'completed';
              
              return (
                <Box
                  key={stage.id}
                  sx={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 2,
                    cursor: 'pointer',
                  }}
                  onClick={() => handleStageClick(index)}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease',
                      bgcolor: isCompleted ? '#10B981' : isActive ? '#2563EB' : 'white',
                      border: isCompleted || isActive ? 'none' : '2px solid #D1D5DB',
                      boxShadow: isActive ? '0 0 0 4px rgba(37, 99, 235, 0.1)' : 
                                isCompleted ? '0 0 0 4px rgba(16, 185, 129, 0.1)' : 'none',
                    }}
                  >
                    {isCompleted ? (
                      <CheckIcon sx={{ color: 'white', fontSize: 18 }} />
                    ) : (
                      <Typography variant="caption" sx={{ 
                        fontWeight: 700,
                        color: isActive ? 'white' : '#6B7280',
                      }}>
                        {index + 1}
                      </Typography>
                    )}
                  </Box>
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 0.5,
                      fontWeight: isActive ? 600 : 500,
                      color: isCompleted ? '#059669' : isActive ? '#1E3A8A' : '#6B7280',
                      fontSize: '0.7rem',
                    }}
                  >
                    {stage.label}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
        <Grid container spacing={3}>
          {/* Left Column - Forms */}
          <Grid size={{ xs: 12, lg: 8 }}>
            {workflowStages.map((stage, index) => {
              const isExpanded = expandedSections.includes(index);
              const isCompleted = completedSteps.includes(index);
              const isCurrent = index === currentStage && currentStage < workflowStages.length;
              
              if (!isExpanded) return null;
              
              return (
                <Card 
                  key={stage.id} 
                  sx={{ 
                    mb: 3,
                    borderRadius: '8px',
                    border: isCurrent ? '2px solid #2563EB' : '1px solid #E5E7EB',
                    boxShadow: isCurrent ? '0 4px 6px rgba(37, 99, 235, 0.1)' : '0 1px 3px rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <Box sx={{ 
                    p: 2.5,
                    bgcolor: isCurrent ? '#EFF6FF' : isCompleted ? '#F0FDF4' : '#FAFBFC',
                    borderBottom: '1px solid',
                    borderColor: isCurrent ? '#DBEAFE' : isCompleted ? '#D1FAE5' : '#E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <stage.icon sx={{ color: isCompleted ? '#059669' : '#6B7280' }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {stage.label}
                      </Typography>
                    </Box>
                    {isCompleted && <CheckIcon sx={{ color: '#10B981' }} />}
                  </Box>
                  <CardContent>
                    {index === 0 && (
                      <CustomerIntakeSection
                        data={state?.formData?.customerIntake || {}}
                        onChange={(updates) => dispatch(updateFormData({ leadId, path: 'customerIntake', value: updates }))}
                        onValidationChange={() => {}}
                      />
                    )}
                    {index === 1 && (
                      <VehicleSelectionSection
                        data={state?.formData?.vehicleSelection || {}}
                        onChange={(updates) => dispatch(updateFormData({ leadId, path: 'vehicleSelection', value: updates }))}
                        onValidationChange={() => {}}
                      />
                    )}
                    {index === 2 && (
                      <TradeAppraisalSection
                        data={state?.formData?.tradeAppraisal || {}}
                        onChange={(updates) => dispatch(updateFormData({ leadId, path: 'tradeAppraisal', value: updates }))}
                        onValidationChange={() => {}}
                      />
                    )}
                    {index === 3 && (
                      <FinancingSection
                        data={state?.formData?.financing || {}}
                        onChange={(updates) => dispatch(updateFormData({ leadId, path: 'financing', value: updates }))}
                        onValidationChange={() => {}}
                      />
                    )}
                    {index === 4 && (
                      <DealStructureSection
                        data={state?.formData?.dealStructure || {}}
                        onChange={(updates) => dispatch(updateFormData({ leadId, path: 'dealStructure', value: updates }))}
                        onValidationChange={() => {}}
                      />
                    )}
                    {index === 5 && (
                      <DocumentationSection
                        data={state?.formData?.documentation || {}}
                        onChange={(updates) => dispatch(updateFormData({ leadId, path: 'documentation', value: updates }))}
                        onValidationChange={() => {}}
                      />
                    )}
                    {index === 6 && (
                      <FundingDeliverySection
                        data={state?.formData?.fundingDelivery || {}}
                        onChange={(updates) => dispatch(updateFormData({ leadId, path: 'fundingDelivery', value: updates }))}
                        onValidationChange={() => {}}
                      />
                    )}
                  </CardContent>
                </Card>
              );
            })}

            {/* Complete Step Button */}
            {currentStage < workflowStages.length && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleCompleteCurrentStep}
                  sx={{
                    background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
                    },
                  }}
                >
                  Complete {workflowStages[currentStage]?.label} Step
                </Button>
              </Box>
            )}
          </Grid>

          {/* Right Column - Summary */}
          <Grid size={{ xs: 12, lg: 4 }}>
            {/* Deal Score Card */}
            <Card sx={{ mb: 3, borderRadius: '8px' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <ScoreIcon sx={{ mr: 1, color: '#2563EB' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Deal Score
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: `conic-gradient(#10B981 ${aiScore * 3.6}deg, #E5E7EB 0deg)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Box sx={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        bgcolor: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                          {aiScore}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Deal Quality
                    </Typography>
                    <Chip label="High Probability" size="small" sx={{ bgcolor: '#ECFDF5', color: '#059669' }} />
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Deal Summary */}
            <Card sx={{ borderRadius: '8px' }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Deal Summary
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Vehicle</Typography>
                    <Typography variant="body2">{dealData.vehicle.year} {dealData.vehicle.make}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Customer</Typography>
                    <Typography variant="body2">{dealData.customer.name}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Credit Score</Typography>
                    <Typography variant="body2">{dealData.customer.creditScore}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Term</Typography>
                    <Typography variant="body2">{dealData.financing.term} months</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">APR</Typography>
                    <Typography variant="body2">{dealData.financing.apr}%</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1, borderTop: '1px solid #E5E7EB' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Monthly Payment</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>${dealData.financing.payment}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default DmsDashboardPremium;
