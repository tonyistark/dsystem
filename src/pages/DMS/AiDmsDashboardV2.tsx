import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  IconButton,
  LinearProgress,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemAvatar,
  Divider,
  TextField,
  InputAdornment,
  Alert,
  Tooltip,
  Badge,
  Stack,
  FormControl,
} from '@mui/material';
import {
  AutoAwesome as AiIcon,
  CheckCircle as CheckIcon,
  TrendingUp as TrendingIcon,
  DirectionsCar as CarIcon,
  ArrowBack,
  Save as SaveIcon,
  Lightbulb as SuggestIcon,
  AttachMoney as MoneyIcon,
  Person as PersonIcon,
  Speed as ScoreIcon,
  Description as DocumentIcon,
  LocalShipping as DeliveryIcon,
  Extension as AppIcon,
  Link as LinkIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Add as AddIcon,
  ArrowForward as ArrowIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Message as MessageIcon,
  Edit as EditIcon,
  Refresh as RefreshIcon,
  CloudSync as SyncIcon,
  Apps as AppsIcon,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { 
  selectAiDms, 
  updateFormData,
  ensureLeadState,
  completeStep,
  setCurrentStep 
} from '../../store/slices/aiDmsSlice';
import { selectInstalledApps } from '../../store/slices/platformSlice';

// Import all section components
import CustomerIntakeSection from '../../components/DMS/CustomerIntakeSection';
import VehicleSelectionSection from '../../components/DMS/VehicleSelectionSection';
import TradeAppraisalSection from '../../components/DMS/TradeAppraisalSection';
import FinancingSection from '../../components/DMS/FinancingSection';
import FIProductsSection from '../../components/DMS/FIProductsSection';
import DealStructureSection from '../../components/DMS/DealStructureSection';
import DocumentationSection from '../../components/DMS/DocumentationSection';
import FundingDeliverySection from '../../components/DMS/FundingDeliverySection';

import { CustomerIntake, VehicleSelection, TradeAppraisal, Financing, FniProducts, DealStructure, Documentation, FundingDelivery } from '../../types/aiDms';
import { getSeedDataForLead } from '../../utils/seedData';

// Workflow stages for the horizontal tracker
const workflowStages = [
  { id: 'intake', label: 'Customer', icon: PersonIcon, app: 'core' },
  { id: 'vehicle', label: 'Vehicle', icon: CarIcon, app: 'core' },
  { id: 'trade', label: 'Trade', icon: TrendingIcon, app: 'core' },
  { id: 'financing', label: 'Financing', icon: MoneyIcon, app: 'capital-one-navigator' },
  { id: 'structure', label: 'Deal', icon: CheckIcon, app: 'core' },
  { id: 'docs', label: 'Documents', icon: DocumentIcon, app: 'docusign' },
  { id: 'delivery', label: 'Delivery', icon: DeliveryIcon, app: 'delivery-tracker' },
];

// Default apps always available
const defaultApps = [
  {
    id: 'capital-one-navigator',
    name: 'Capital One Navigator',
    provides: ['financing'],
    status: 'active',
  },
  {
    id: 'fi-menu-pro',
    name: 'F&I Menu Pro',
    provides: ['fni', 'warranties', 'insurance'],
    status: 'active',
  },
  {
    id: 'docusign',
    name: 'DocuSign',
    provides: ['docs', 'e-signatures'],
    category: 'E-Signatures',
    status: 'active',
  },
  {
    id: 'delivery-tracker',
    name: 'Delivery Tracker Pro',
    icon: '🚚',
    category: 'Delivery',
    provides: ['delivery'],
    status: 'active',
  },
];

// Connected systems
const connectedSystems = [
  { name: 'DMS', status: 'connected', lastSync: '2 min ago' },
  { name: 'CRM', status: 'connected', lastSync: '5 min ago' },
  { name: 'Inventory', status: 'syncing', lastSync: 'syncing...' },
  { name: 'Credit Bureau', status: 'connected', lastSync: '10 min ago' },
];

const AiDmsDashboardV2: React.FC = () => {
  const { leadId = '' } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const state = useAppSelector(selectAiDms(leadId));
  const marketplaceInstalledApps = useAppSelector(selectInstalledApps);
  
  // Use Redux state for persistence, with fallback to defaults
  const currentStage = state?.currentStep ?? 3; // Default to Financing stage if not set
  const completedSteps = state?.completedSteps ?? [];
  
  const [aiScore, setAiScore] = useState(78);
  const [expandedSections, setExpandedSections] = useState<number[]>(() => {
    // Initialize expanded sections based on current progress
    const sections = [];
    for (let i = 0; i <= currentStage; i++) {
      sections.push(i);
    }
    return sections;
  });
  const seedingRef = useRef<Set<string>>(new Set()); // Track which leads have been seeded
  
  // Combine default apps with installed marketplace apps
  const installedApps = [
    ...defaultApps,
    ...marketplaceInstalledApps.map(app => ({
      id: app.id,
      name: app.name,
      provides: app.provides || [],
      status: 'active',
    }))
  ];

  // Get lead data based on leadId
  const getLeadData = (leadId: string) => {
    // Mock lead data mapping - in a real app, this would come from API or Redux store
    const leads: { [key: string]: any } = {
      '1': {
        firstName: 'Bob',
        lastName: 'Dylan',
        phone: '(555) 234-5678',
        email: 'bob@dylan.com',
        vehicle: { year: 2023, make: 'Honda', model: 'Accord EX-L' }
      },
      '2': {
        firstName: 'Gerald',
        lastName: 'Twist',
        phone: '(555) 234-5678',
        email: 'gerald@twist.com',
        vehicle: { year: 2024, make: 'Toyota', model: 'Camry SE' }
      },
      '3': {
        firstName: 'Click',
        lastName: 'Ste',
        phone: '(555) 234-5678',
        email: 'click@ste.com',
        vehicle: { year: 2024, make: 'Ford', model: 'F-150 Lariat' }
      },
      '4': {
        firstName: 'Sarah',
        lastName: 'Johnson',
        phone: '(555) 555-0123',
        email: 'sarah@johnson.com',
        vehicle: { year: 2023, make: 'Chevrolet', model: 'Tahoe LT' }
      },
      '5': {
        firstName: 'Mike',
        lastName: 'Davis',
        phone: '(555) 555-0124',
        email: 'mike@davis.com',
        vehicle: { year: 2024, make: 'BMW', model: 'X5 xDrive40i' }
      },
      '6': {
        firstName: 'Emma',
        lastName: 'Wilson',
        phone: '(555) 555-0125',
        email: 'emma@wilson.com',
        vehicle: { year: 2023, make: 'Mercedes-Benz', model: 'GLC 300' }
      },
      '7': {
        firstName: 'David',
        lastName: 'Hunter',
        phone: '(555) 555-0126',
        email: 'dave@hunter.com',
        vehicle: { year: 2024, make: 'Tesla', model: 'Model Y Long Range' }
      },
    };

    return leads[leadId] || leads['1']; // Default to first lead if not found
  };

  const leadData = getLeadData(leadId);
  
  // Create deal data from lead data
  const dealData = {
    customer: {
      name: `${leadData.firstName} ${leadData.lastName}`,
      phone: leadData.phone,
      email: leadData.email,
      creditScore: 720,
    },
    vehicle: {
      year: leadData.vehicle.year,
      make: leadData.vehicle.make,
      model: leadData.vehicle.model,
      price: 28500 + Math.floor(Math.random() * 20000), // Random price for demo
      vin: '1HGBH41JXMN' + Math.floor(Math.random() * 1000000),
    },
    trade: {
      value: 14000,
      payoff: 12500,
      equity: 1500,
    },
    financing: {
      downPayment: 3000,
      loanAmount: 27000,
      term: 60,
      rate: 6.49,
      payment: 528.45,
      lender: 'Capital One',
    },
    profit: {
      frontend: 1850,
      backend: 2100,
      total: 3950,
    },
  };

  const aiSuggestions = [
    { 
      type: 'success',
      icon: TrendingIcon,
      text: 'Customer qualifies for Tier 1 rates',
      action: 'View Options',
    },
    {
      type: 'warning',
      icon: WarningIcon,
      text: 'Trade payoff verification needed',
      action: 'Verify Now',
    },
    {
      type: 'info',
      icon: InfoIcon,
      text: 'Extended warranty opportunity - high probability',
      action: 'Add Product',
    },
  ];

  const quickActions = [
    { label: 'Run Credit', icon: ScoreIcon, color: '#8b5cf6' },
    { label: 'Print Forms', icon: DocumentIcon, color: '#3b82f6' },
    { label: 'Call Customer', icon: PhoneIcon, color: '#10b981' },
    { label: 'Send to F&I', icon: ArrowIcon, color: '#f59e0b' },
  ];

  // Initialize lead state on mount
  useEffect(() => {
    dispatch(ensureLeadState({ leadId }));
  }, [leadId, dispatch]);

  // Seed data for first 5 leads
  useEffect(() => {
    if (!leadId || seedingRef.current.has(leadId)) {
      return;
    }

    // Check if this lead should get seeded data (first 5 leads)
    const shouldSeed = ['1', '2', '3', '4', '5'].includes(leadId);
    if (!shouldSeed) {
      return;
    }

    console.log(`Seeding lead ${leadId} with comprehensive test data`);

    // Get seed data based on lead ID
    const leadData = {
      firstName: leadId === '1' ? 'Bob' : leadId === '2' ? 'Gerald' : leadId === '3' ? 'Click' : leadId === '4' ? 'Sarah' : 'Michael',
      lastName: leadId === '1' ? 'Dylan' : leadId === '2' ? 'Twist' : leadId === '3' ? 'Ste' : leadId === '4' ? 'Johnson' : 'Chen',
      phone: '(555) 234-5678',
      email: 'test@example.com',
    };

    const seedData = getSeedDataForLead(leadId, leadData);

    // Pre-populate all sections with comprehensive data
    Object.entries(seedData).forEach(([section, data]) => {
      dispatch(updateFormData({
        leadId,
        path: section,
        value: data
      }));
    });

    // Mark first few steps as completed for seeded leads
    dispatch(completeStep({ leadId, stepIndex: 0 })); // Customer Intake
    dispatch(completeStep({ leadId, stepIndex: 1 })); // Vehicle Selection
    dispatch(completeStep({ leadId, stepIndex: 2 })); // Trade Appraisal
    dispatch(setCurrentStep({ leadId, stepIndex: 3 })); // Set to Financing

    // Mark this lead as seeded
    seedingRef.current.add(leadId);
  }, [leadId, dispatch]);

  const handleStageClick = (index: number) => {
    // Update Redux state
    dispatch(setCurrentStep({ leadId, stepIndex: index }));
    
    // Add all sections up to and including the clicked stage to expanded sections
    const sectionsToExpand = [];
    for (let i = 0; i <= index; i++) {
      sectionsToExpand.push(i);
    }
    setExpandedSections(sectionsToExpand);
  };

  const handleCompleteCurrentStep = () => {
    // Mark current step as completed in Redux
    dispatch(completeStep({ leadId, stepIndex: currentStage }));
    
    // Move to next stage if not at the end
    if (currentStage < workflowStages.length - 1) {
      const nextStage = currentStage + 1;
      dispatch(setCurrentStep({ leadId, stepIndex: nextStage }));
      
      // Expand the next section
      if (!expandedSections.includes(nextStage)) {
        setExpandedSections([...expandedSections, nextStage]);
      }
    } else {
      // If this was the last step, mark it complete but don't advance
      // Set currentStage to length to indicate all steps are done
      dispatch(setCurrentStep({ leadId, stepIndex: workflowStages.length }));
      console.log('Deal workflow completed!');
    }
  };

  const getStageStatus = (index: number) => {
    if (completedSteps.includes(index)) return 'completed';
    if (index === currentStage && currentStage < workflowStages.length) return 'active';
    return 'pending';
  };

  const getStageApp = (stageId: string) => {
    const stage = workflowStages.find(s => s.id === stageId);
    if (!stage) return null;
    return installedApps.find(app => app.provides.includes(stageId));
  };

  return (
    <Box sx={{ 
      height: '100vh',
      bgcolor: '#F9FAFB',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Professional Enterprise Header */}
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              {/* Logo Area */}
              <Box sx={{
                background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
                borderRadius: '8px',
                p: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 4px rgba(30, 58, 138, 0.15)',
              }}>
                <CarIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              
              {/* Deal Information */}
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
                  <Typography variant="caption" sx={{ 
                    color: '#6B7280',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#4B5563', fontWeight: 500, mt: 0.5 }}>
                  {dealData.vehicle.year} {dealData.vehicle.make} {dealData.vehicle.model} • 
                  Stock #{dealData.vehicle.stockNumber} • 
                  VIN: {dealData.vehicle.vin?.slice(-8)}
                </Typography>
              </Box>
            </Box>

            {/* Right Side Actions & Metrics */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              {/* Key Metrics */}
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
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 500 }}>
                    PAYMENT
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                    $450/mo
                  </Typography>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: '#D1D5DB',
                    color: '#374151',
                    '&:hover': {
                      borderColor: '#9CA3AF',
                      bgcolor: '#F9FAFB',
                    },
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 2,
                  }}
                >
                  Print Deal
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<SaveIcon sx={{ fontSize: 18 }} />}
                  sx={{
                    background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                    boxShadow: '0 1px 2px rgba(30, 58, 138, 0.15)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 100%)',
                      boxShadow: '0 2px 4px rgba(30, 58, 138, 0.2)',
                    },
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 2,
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
                      boxShadow: '0 2px 4px rgba(5, 150, 105, 0.2)',
                    },
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 2,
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
            {/* Progress Line Background */}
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
            
            {/* Progress Line Fill */}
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

            {/* Workflow Steps */}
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
                    '&:hover': {
                      '& .step-circle': {
                        transform: 'scale(1.1)',
                      },
                    },
                  }}
                  onClick={() => handleStageClick(index)}
                >
                  <Box
                    className="step-circle"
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
                      textAlign: 'center',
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
      
      {/* Main Content Area */}
      <Box sx={{ 
        flex: 1,
        overflow: 'auto',
        px: 3,
        py: 3,
      }}>
        {/* Quick Actions Bar */}
        <Box sx={{ 
          mb: 3,
          p: 2,
          bgcolor: 'white',
          borderRadius: '8px',
          border: '1px solid #E5E7EB',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              size="small"
              startIcon={<ScoreIcon />}
              sx={{
                color: '#1E3A8A',
                bgcolor: '#EFF6FF',
                '&:hover': { bgcolor: '#DBEAFE' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Deal Score: {aiScore}%
            </Button>
            <Button
              size="small"
              startIcon={<MoneyIcon />}
              sx={{
                color: '#059669',
                bgcolor: '#ECFDF5',
                '&:hover': { bgcolor: '#D1FAE5' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Calculate Payment
            </Button>
            <Button
              size="small"
              startIcon={<DocumentIcon />}
              sx={{
                color: '#6B7280',
                '&:hover': { bgcolor: '#F9FAFB' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Generate Forms
            </Button>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="caption" sx={{ color: '#6B7280', mr: 1 }}>
              Auto-saved 2 min ago
            </Typography>
            <Chip
              label="In Progress"
              size="small"
              sx={{
                bgcolor: '#FEF3C7',
                color: '#92400E',
                fontWeight: 600,
              }}
            />
          </Box>
        </Box>

        {/* Scrollable Content Container */}
        <Box sx={{ 
          flex: 1,
          overflow: 'auto',
          p: 3,
        }}>
          {/* Main Content Grid */}
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 3 }}>
          {/* Left Column - Current Section */}
          <Box sx={{ flex: '1 1 66%', minWidth: 0 }}>
            {/* Current Active Section */}
            <Card sx={{
              mb: 3,
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
            }}>
              <CardContent sx={{ p: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      background: `conic-gradient(#8b5cf6 ${aiScore * 3.6}deg, #e2e8f0 0deg)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        width: 70,
                        height: 70,
                        borderRadius: '50%',
                        bgcolor: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {aiScore}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Deal Quality
                  </Typography>
                  <Chip label="High Probability" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
          </Box>

          <Box sx={{ flex: '1 1 33%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SuggestIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>AI Suggestions</Typography>
                <Chip label="3 actions" size="small" sx={{ ml: 'auto' }} />
              </Box>
              <List dense>
                {aiSuggestions.map((suggestion, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      bgcolor: suggestion.type === 'warning' ? '#fef2f2' : '#f8fafc',
                      borderRadius: 1,
                      mb: 1,
                      border: `1px solid ${suggestion.type === 'warning' ? '#fecaca' : '#e2e8f0'}`,
                    }}
                  >
                    <ListItemIcon>
                      <InfoIcon sx={{ 
                        color: suggestion.type === 'warning' ? '#dc2626' : '#8b5cf6',
                        fontSize: 20 
                      }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={suggestion.text}
                      secondary={suggestion.action}
                      primaryTypographyProps={{
                        sx: { fontWeight: 600, fontSize: '0.875rem' }
                      }}
                      secondaryTypographyProps={{
                        sx: { fontSize: '0.75rem' }
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
          </Box>
        </Box>

      {/* Success Banner for Completed Workflow */}
      {currentStage >= workflowStages.length && (
        <Alert 
          severity="success" 
          sx={{ mb: 3 }}
          icon={<CheckIcon />}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            🎉 Deal Workflow Complete!
          </Typography>
          <Typography variant="body2">
            All steps have been completed. The deal is ready for final review and submission.
          </Typography>
        </Alert>
      )}

            {/* Progressive Stage Content */}
            {workflowStages.map((stage, index) => {
              const isExpanded = expandedSections.includes(index);
              const isCompleted = completedSteps.includes(index);
              const isCurrent = index === currentStage && currentStage < workflowStages.length;
              const app = getStageApp(stage.id);
              
              if (!isExpanded) return null;
              
              return (
                <Card 
                  key={stage.id} 
                  sx={{ 
                    mb: 3,
                    borderRadius: '8px',
                    border: isCurrent ? '2px solid #2563EB' : '1px solid #E5E7EB',
                    boxShadow: isCurrent ? '0 4px 6px rgba(37, 99, 235, 0.1)' : '0 1px 3px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {/* Section Header */}
                  <Box sx={{ 
                    p: 2.5,
                    bgcolor: isCurrent ? '#EFF6FF' : isCompleted ? '#F0FDF4' : '#FAFBFC',
                    borderBottom: '1px solid',
                    borderColor: isCurrent ? '#DBEAFE' : isCompleted ? '#D1FAE5' : '#E5E7EB',
                  }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <stage.icon sx={{ color: '#8b5cf6' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {stage.label}
                    </Typography>
                    {app && (
                      <Chip 
                        label={app.name} 
                        size="small" 
                        sx={{ bgcolor: '#f3f0ff', color: '#8b5cf6' }}
                      />
                    )}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {isCompleted && (
                      <Chip 
                        label="Completed" 
                        size="small" 
                        sx={{ bgcolor: '#dcfce7', color: '#166534' }}
                        icon={<CheckIcon />}
                      />
                    )}
                    {isCurrent && (
                      <>
                        <Chip 
                          label="Current Step" 
                          size="small" 
                          sx={{ bgcolor: '#e9d5ff', color: '#8b5cf6' }}
                        />
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<CheckIcon />}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCompleteCurrentStep();
                          }}
                          sx={{ 
                            backgroundColor: '#16a34a', 
                            '&:hover': { backgroundColor: '#15803d' },
                            textTransform: 'none',
                            fontSize: '0.875rem',
                            px: 2,
                          }}
                        >
                          Complete Step
                        </Button>
                      </>
                    )}
                  </Box>
                </Box>

                {/* Section Content based on stage */}
                <CardContent>
                {index === 0 && (
                  <CustomerIntakeSection
                    data={state?.formData?.customerIntake || {} as CustomerIntake}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'customerIntake', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
                
                {index === 1 && (
                  <VehicleSelectionSection
                    data={state?.formData?.vehicleSelection || {} as VehicleSelection}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'vehicleSelection', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
                
                {index === 2 && (
                  <TradeAppraisalSection
                    data={state?.formData?.tradeAppraisal || {} as TradeAppraisal}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'tradeAppraisal', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
                
                {index === 3 && (
                  <FinancingSection
                    data={state?.formData?.financing || {} as Financing}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'financing', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
                
                {index === 4 && (
                  <FIProductsSection
                    data={state?.formData?.fniProducts || {} as FniProducts}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'fniProducts', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
                
                {index === 5 && (
                  <DealStructureSection
                    data={state?.formData?.dealStructure || {} as DealStructure}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'dealStructure', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
                
                {index === 6 && (
                  <DocumentationSection
                    data={state?.formData?.documentation || {} as Documentation}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'documentation', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
                
                {index === 7 && (
                  <FundingDeliverySection
                    data={state?.formData?.fundingDelivery || {} as FundingDelivery}
                    onChange={(updates) => dispatch(updateFormData({ leadId, path: 'fundingDelivery', value: updates }))}
                    onValidationChange={() => {}}
                  />
                )}
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* Summary Cards Grid */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {/* Deal Summary */}
        <Box sx={{ flex: '1 1 300px', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Deal Summary</Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" color="text.secondary">Vehicle</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {dealData.vehicle.year} {dealData.vehicle.make} {dealData.vehicle.model}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 600, color: '#8b5cf6' }}>
                  ${dealData.vehicle.price.toLocaleString()}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">Trade Value</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ${dealData.trade.value.toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Down Payment</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ${dealData.financing.downPayment.toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Loan Amount</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ${dealData.financing.loanAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Monthly Payment</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#16a34a' }}>
                    ${dealData.financing.payment}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary">Front-end Gross</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  ${dealData.profit.frontend.toLocaleString()}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary">Back-end Gross</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  ${dealData.profit.backend.toLocaleString()}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1, bgcolor: '#f3f4f6', borderRadius: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>Total Gross</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#16a34a' }}>
                  ${dealData.profit.total.toLocaleString()}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Quick Actions */}
        <Box sx={{ flex: '1 1 300px', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Quick Actions</Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    fullWidth
                    variant="outlined"
                    sx={{
                      p: 1.5,
                      flexDirection: 'column',
                      gap: 0.5,
                      borderColor: '#e5e7eb',
                      color: '#374151',
                      '&:hover': {
                        borderColor: '#8b5cf6',
                        bgcolor: '#f3f0ff',
                      }
                    }}
                  >
                    <action.icon />
                    <Typography variant="caption">{action.label}</Typography>
                  </Button>
                ))}
              </Box>
            </CardContent>
          </Card>

          {/* Customer Info */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Customer Info</Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <PersonIcon sx={{ color: '#8b5cf6' }} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={dealData.customer.name}
                    secondary={`Credit Score: ${dealData.customer.creditScore}`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <PhoneIcon sx={{ color: '#8b5cf6' }} />
                  </ListItemIcon>
                  <ListItemText primary={dealData.customer.phone} />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <EmailIcon sx={{ color: '#8b5cf6' }} />
                  </ListItemIcon>
                  <ListItemText primary={dealData.customer.email} />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>

        {/* Connected Systems & Installed Apps */}
        <Box sx={{ flex: '1 1 300px', minWidth: 300 }}>
          {/* Connected Systems */}
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Connected Systems</Typography>
                <IconButton size="small">
                  <RefreshIcon />
                </IconButton>
              </Box>
              <List dense>
                {connectedSystems.map((system, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      {system.status === 'connected' ? (
                        <CheckIcon sx={{ color: '#16a34a' }} />
                      ) : (
                        <SyncIcon sx={{ color: '#f59e0b', animation: 'spin 1s linear infinite' }} />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={system.name}
                      secondary={system.lastSync}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Installed Apps */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Installed Apps</Typography>
                <Button
                  size="small"
                  startIcon={<AddIcon />}
                  sx={{ color: '#8b5cf6' }}
                  onClick={() => navigate('/marketplace')}
                >
                  Add More
                </Button>
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                {installedApps.map((app) => (
                  <Paper
                    key={app.id}
                    sx={{
                      p: 1.5,
                      textAlign: 'center',
                      cursor: 'pointer',
                      border: '1px solid #e2e8f0',
                      transition: 'all 0.2s',
                      '&:hover': {
                        borderColor: '#8b5cf6',
                        bgcolor: '#f3f0ff',
                      }
                    }}
                  >
                    <Typography variant="h4">📱</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      {app.name}
                    </Typography>
                    <Typography variant="caption" display="block" color="text.secondary">
                      Finance
                    </Typography>
                  </Paper>
                ))}
              </Box>
            </CardContent>
          </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AiDmsDashboardV2;
