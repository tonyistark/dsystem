import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Alert,
  Breadcrumbs,
  Link,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  ensureLeadState,
  selectAiDms,
  selectAiDmsSteps,
  setCurrentStep,
  completeStep,
  setScrollPosition,
  hydrateLeadState,
  updateFormData,
  LeadWorkflowState,
} from '../../store/slices/aiDmsSlice';
import { CustomerIntake, VehicleSelection, TradeAppraisal, Financing, FniProducts, DealStructure, Documentation, FundingDelivery, AiDmsFormData } from '../../types/aiDms';
import CustomerIntakeSection from '../../components/DMS/CustomerIntakeSection';
import VehicleSelectionSection from '../../components/DMS/VehicleSelectionSection';
import TradeAppraisalSection from '../../components/DMS/TradeAppraisalSection';
import FinancingSection from '../../components/DMS/FinancingSection';
import FIProductsSection from '../../components/DMS/FIProductsSection';
import DealStructureSection from '../../components/DMS/DealStructureSection';
import DocumentationSection from '../../components/DMS/DocumentationSection';
import FundingDeliverySection from '../../components/DMS/FundingDeliverySection';

const STORAGE_KEY = 'aiDms.byLeadId';

// Mock leads data - in a real app, this would come from an API
const mockLeads = [
  {
    id: '1',
    firstName: 'Bob',
    lastName: 'Dylan',
    phone: '(555) 234-5678',
    email: 'bob@dylan.com',
    status: 'Active',
    source: 'Walk In',
    assignedTo: 'Unassigned',
    hasTradeIn: false,
    hasVehicle: true,
  },
  {
    id: '2',
    firstName: 'Gerald',
    lastName: 'Twist',
    phone: '(555) 234-5678',
    email: 'gerald@twist.com',
    status: 'Active',
    source: 'Walk In',
    assignedTo: 'autoinator 6',
    hasTradeIn: false,
    hasVehicle: false,
  },
  {
    id: '3',
    firstName: 'Click',
    lastName: 'Ste',
    phone: '(555) 234-5678',
    email: 'click@ste.com',
    status: 'Active',
    source: 'Walk In',
    assignedTo: 'Unassigned',
    hasTradeIn: true,
    hasVehicle: false,
  },
  {
    id: '4',
    firstName: 'Sarah',
    lastName: 'Johnson',
    phone: '(555) 444-5555',
    email: 'sarah.johnson@email.com',
    status: 'Active',
    source: 'Online',
    assignedTo: 'Sales Rep 1',
    hasTradeIn: false,
    hasVehicle: true,
  },
  {
    id: '5',
    firstName: 'Michael',
    lastName: 'Chen',
    phone: '(555) 777-8888',
    email: 'michael.chen@email.com',
    status: 'Active',
    source: 'Referral',
    assignedTo: 'Sales Rep 2',
    hasTradeIn: true,
    hasVehicle: true,
  },
];

// Comprehensive seed data generator for testing
const getSeedDataForLead = (leadId: string, leadData: any) => {
  const seedProfiles = {
    '1': { // Bob Dylan
      customerIntake: {
        customerInfo: {
          firstName: leadData.firstName,
          lastName: leadData.lastName,
          dateOfBirth: '1985-03-15',
          ssn: '123-45-6789',
          driversLicense: 'D123456789',
          driversLicenseState: 'CA',
        },
        contactInfo: {
          primaryPhone: leadData.phone,
          secondaryPhone: '(555) 987-6543',
          email: leadData.email,
          preferredContact: 'email' as const,
          address: {
            street1: '123 Music Lane',
            street2: 'Apt 4B',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90210',
          },
        },
        creditProfile: {
          creditScore: 720,
          creditTier: 'Prime',
          monthlyIncome: 8500,
          monthlyExpenses: 3200,
          employmentStatus: 'Full-time',
          employerName: 'Columbia Records',
          timeAtJob: '5 years',
        },
      },
      vehicleSelection: {
        selectedVehicle: {
          vin: '1HGBH41JXMN109186',
          year: 2023,
          make: 'Honda',
          model: 'Accord',
          trim: 'EX-L',
          mileage: 15000,
          price: 28500,
          condition: 'Used',
          exteriorColor: 'Silver',
          interiorColor: 'Black',
          transmission: 'CVT',
          engine: '1.5L Turbo',
          fuelType: 'Gasoline',
        },
        marketPricing: {
          kbb: 28200,
          nada: 28800,
          blackBook: 28400,
          manheimMmr: 27900,
          averageMarketPrice: 28325,
          priceAnalysis: 'Fair market value',
        },
      },
      tradeAppraisal: {
        tradeVehicle: {
          vin: '2HGFC2F59HH123456',
          year: 2017,
          make: 'Honda',
          model: 'Civic',
          trim: 'LX',
          mileage: 85000,
          condition: 'Good',
          exteriorColor: 'Blue',
          interiorColor: 'Gray',
        },
        valuation: {
          kbb: 14500,
          nada: 14200,
          blackBook: 14300,
          manheimMmr: 13800,
          finalAppraisalValue: 14000,
        },
        payoffInformation: {
          hasLien: true,
          lenderName: 'Honda Financial',
          payoffAmount: 12500,
          accountNumber: 'HF123456789',
          netTradeValue: 1500,
        },
      },
      financing: {
        loanDetails: {
          loanAmount: 27000,
          downPayment: 3000,
          termMonths: 60,
          interestRate: 6.49,
          monthlyPayment: 528.45,
        },
        selectedLender: {
          name: 'Capital One',
          rate: 6.49,
          term: 60,
          monthlyPayment: 528.45,
          approvalStatus: 'Pre-approved',
        },
      },
    },
    '2': { // Gerald Twist
      customerIntake: {
        customerInfo: {
          firstName: leadData.firstName,
          lastName: leadData.lastName,
          dateOfBirth: '1978-11-22',
          ssn: '987-65-4321',
          driversLicense: 'D987654321',
          driversLicenseState: 'TX',
        },
        contactInfo: {
          primaryPhone: leadData.phone,
          secondaryPhone: '',
          email: leadData.email,
          preferredContact: 'phone' as const,
          address: {
            street1: '456 Oak Street',
            street2: '',
            city: 'Austin',
            state: 'TX',
            zipCode: '78701',
          },
        },
        creditProfile: {
          creditScore: 680,
          creditTier: 'Near Prime',
          monthlyIncome: 6200,
          monthlyExpenses: 2800,
          employmentStatus: 'Full-time',
          employerName: 'Tech Solutions Inc',
          timeAtJob: '3 years',
        },
      },
      vehicleSelection: {
        selectedVehicle: {
          vin: '1FTFW1ET5DFC12345',
          year: 2022,
          make: 'Ford',
          model: 'F-150',
          trim: 'XLT',
          mileage: 25000,
          price: 42500,
          condition: 'Used',
          exteriorColor: 'Blue',
          interiorColor: 'Gray',
          transmission: 'Automatic',
          engine: '3.5L V6',
          fuelType: 'Gasoline',
        },
        marketPricing: {
          kbb: 42200,
          nada: 43000,
          blackBook: 42600,
          manheimMmr: 41800,
          averageMarketPrice: 42400,
          priceAnalysis: 'Competitive pricing',
        },
      },
      tradeAppraisal: {
        tradeVehicle: {
          vin: '1FTFW1ET5DFC67890',
          year: 2018,
          make: 'Ford',
          model: 'F-150',
          trim: 'Regular Cab',
          mileage: 95000,
          condition: 'Fair',
          exteriorColor: 'White',
          interiorColor: 'Gray',
        },
        valuation: {
          kbb: 22000,
          nada: 21500,
          blackBook: 21800,
          manheimMmr: 21200,
          finalAppraisalValue: 21500,
        },
        payoffInformation: {
          hasLien: false,
          lenderName: '',
          payoffAmount: 0,
          accountNumber: '',
          netTradeValue: 21500,
        },
      },
      financing: {
        loanDetails: {
          loanAmount: 21000,
          downPayment: 0,
          termMonths: 72,
          interestRate: 7.99,
          monthlyPayment: 368.25,
        },
        selectedLender: {
          name: 'Ally Financial',
          rate: 7.99,
          term: 72,
          monthlyPayment: 368.25,
          approvalStatus: 'Conditional',
        },
      },
    },
    '3': { // Click Ste
      customerIntake: {
        customerInfo: {
          firstName: leadData.firstName,
          lastName: leadData.lastName,
          dateOfBirth: '1992-07-08',
          ssn: '456-78-9123',
          driversLicense: 'D456789123',
          driversLicenseState: 'FL',
        },
        contactInfo: {
          primaryPhone: leadData.phone,
          secondaryPhone: '(555) 111-2222',
          email: leadData.email,
          preferredContact: 'text' as const,
          address: {
            street1: '789 Beach Boulevard',
            street2: 'Unit 12',
            city: 'Miami',
            state: 'FL',
            zipCode: '33101',
          },
        },
        creditProfile: {
          creditScore: 750,
          creditTier: 'Super Prime',
          monthlyIncome: 9200,
          monthlyExpenses: 3800,
          employmentStatus: 'Self-employed',
          employerName: 'Digital Marketing LLC',
          timeAtJob: '2 years',
        },
      },
      vehicleSelection: {
        selectedVehicle: {
          vin: 'WBA8E9G50HNU12345',
          year: 2024,
          make: 'BMW',
          model: '330i',
          trim: 'M Sport',
          mileage: 5000,
          price: 48900,
          condition: 'Certified Pre-Owned',
          exteriorColor: 'White',
          interiorColor: 'Black',
          transmission: 'Automatic',
          engine: '2.0L Turbo',
          fuelType: 'Gasoline',
        },
        marketPricing: {
          kbb: 48500,
          nada: 49200,
          blackBook: 48800,
          manheimMmr: 48200,
          averageMarketPrice: 48675,
          priceAnalysis: 'Excellent value',
        },
      },
      tradeAppraisal: {
        tradeVehicle: {
          vin: 'WBA8E9G50HNU67890',
          year: 2020,
          make: 'BMW',
          model: '320i',
          trim: 'Base',
          mileage: 35000,
          condition: 'Excellent',
          exteriorColor: 'Black',
          interiorColor: 'Beige',
        },
        valuation: {
          kbb: 28500,
          nada: 28200,
          blackBook: 28400,
          manheimMmr: 27800,
          finalAppraisalValue: 28200,
        },
        payoffInformation: {
          hasLien: true,
          lenderName: 'BMW Financial',
          payoffAmount: 24500,
          accountNumber: 'BMW987654321',
          netTradeValue: 3700,
        },
      },
      financing: {
        loanDetails: {
          loanAmount: 45200,
          downPayment: 0,
          termMonths: 60,
          interestRate: 5.99,
          monthlyPayment: 873.45,
        },
        selectedLender: {
          name: 'BMW Financial',
          rate: 5.99,
          term: 60,
          monthlyPayment: 873.45,
          approvalStatus: 'Approved',
        },
      },
    },
    '4': { // Additional test lead
      customerIntake: {
        customerInfo: {
          firstName: 'Sarah',
          lastName: 'Johnson',
          dateOfBirth: '1988-12-03',
          ssn: '321-54-9876',
          driversLicense: 'D321549876',
          driversLicenseState: 'NY',
        },
        contactInfo: {
          primaryPhone: '(555) 444-5555',
          secondaryPhone: '',
          email: 'sarah.johnson@email.com',
          preferredContact: 'email' as const,
          address: {
            street1: '321 Park Avenue',
            street2: 'Suite 15',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
          },
        },
        creditProfile: {
          creditScore: 695,
          creditTier: 'Prime',
          monthlyIncome: 7800,
          monthlyExpenses: 3500,
          employmentStatus: 'Full-time',
          employerName: 'Financial Services Corp',
          timeAtJob: '4 years',
        },
      },
      vehicleSelection: {
        selectedVehicle: {
          vin: '5NPE34AF4HH123456',
          year: 2023,
          make: 'Hyundai',
          model: 'Elantra',
          trim: 'SEL',
          mileage: 12000,
          price: 24500,
          condition: 'Used',
          exteriorColor: 'Red',
          interiorColor: 'Black',
          transmission: 'CVT',
          engine: '2.0L',
          fuelType: 'Gasoline',
        },
        marketPricing: {
          kbb: 24200,
          nada: 24800,
          blackBook: 24400,
          manheimMmr: 23900,
          averageMarketPrice: 24325,
          priceAnalysis: 'Fair market value',
        },
      },
      tradeAppraisal: {
        tradeVehicle: null,
        valuation: null,
        payoffInformation: {
          hasLien: false,
          lenderName: '',
          payoffAmount: 0,
          accountNumber: '',
          netTradeValue: 0,
        },
      },
      financing: {
        loanDetails: {
          loanAmount: 24500,
          downPayment: 2500,
          termMonths: 60,
          interestRate: 6.99,
          monthlyPayment: 483.25,
        },
        selectedLender: {
          name: 'Chase Auto',
          rate: 6.99,
          term: 60,
          monthlyPayment: 483.25,
          approvalStatus: 'Pre-approved',
        },
      },
    },
    '5': { // Additional test lead
      customerIntake: {
        customerInfo: {
          firstName: 'Michael',
          lastName: 'Chen',
          dateOfBirth: '1975-09-18',
          ssn: '654-32-1098',
          driversLicense: 'D654321098',
          driversLicenseState: 'WA',
        },
        contactInfo: {
          primaryPhone: '(555) 777-8888',
          secondaryPhone: '(555) 888-9999',
          email: 'michael.chen@email.com',
          preferredContact: 'phone' as const,
          address: {
            street1: '987 Pine Street',
            street2: '',
            city: 'Seattle',
            state: 'WA',
            zipCode: '98101',
          },
        },
        creditProfile: {
          creditScore: 780,
          creditTier: 'Super Prime',
          monthlyIncome: 12500,
          monthlyExpenses: 4200,
          employmentStatus: 'Full-time',
          employerName: 'Microsoft Corporation',
          timeAtJob: '8 years',
        },
      },
      vehicleSelection: {
        selectedVehicle: {
          vin: 'JM1DKFB77H0123456',
          year: 2024,
          make: 'Mazda',
          model: 'CX-5',
          trim: 'Grand Touring',
          mileage: 8000,
          price: 35900,
          condition: 'Certified Pre-Owned',
          exteriorColor: 'Gray',
          interiorColor: 'Black',
          transmission: 'Automatic',
          engine: '2.5L',
          fuelType: 'Gasoline',
        },
        marketPricing: {
          kbb: 35500,
          nada: 36200,
          blackBook: 35800,
          manheimMmr: 35200,
          averageMarketPrice: 35675,
          priceAnalysis: 'Good value',
        },
      },
      tradeAppraisal: {
        tradeVehicle: {
          vin: 'JM1DKFB77H0987654',
          year: 2019,
          make: 'Mazda',
          model: 'CX-5',
          trim: 'Touring',
          mileage: 45000,
          condition: 'Good',
          exteriorColor: 'Blue',
          interiorColor: 'Tan',
        },
        valuation: {
          kbb: 19500,
          nada: 19200,
          blackBook: 19400,
          manheimMmr: 18900,
          finalAppraisalValue: 19200,
        },
        payoffInformation: {
          hasLien: true,
          lenderName: 'Mazda Capital Services',
          payoffAmount: 16500,
          accountNumber: 'MCS123456789',
          netTradeValue: 2700,
        },
      },
      financing: {
        loanDetails: {
          loanAmount: 33200,
          downPayment: 0,
          termMonths: 60,
          interestRate: 4.99,
          monthlyPayment: 625.88,
        },
        selectedLender: {
          name: 'Mazda Capital Services',
          rate: 4.99,
          term: 60,
          monthlyPayment: 625.88,
          approvalStatus: 'Approved',
        },
      },
    },
  };

  // Return seed data for the specific lead, or basic data for others
  return seedProfiles[leadId as keyof typeof seedProfiles] || {
    customerIntake: {
      customerInfo: {
        firstName: leadData.firstName || '',
        lastName: leadData.lastName || '',
        dateOfBirth: '',
        ssn: '',
        driversLicense: '',
        driversLicenseState: '',
      },
      contactInfo: {
        primaryPhone: leadData.phone || '',
        secondaryPhone: '',
        email: leadData.email || '',
        preferredContact: 'phone' as const,
        address: {
          street1: '',
          street2: '',
          city: '',
          state: '',
          zipCode: '',
        },
      },
      creditProfile: {
        creditScore: null,
        creditTier: '',
        monthlyIncome: null,
        monthlyExpenses: null,
        employmentStatus: '',
        employerName: '',
        timeAtJob: '',
      },
    },
  };
};

const AiDmsDashboard: React.FC = () => {
  const { leadId = '' } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const steps = useAppSelector(selectAiDmsSteps);
  const state = useAppSelector(selectAiDms(leadId));
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string[]>>({});
  const [leadData, setLeadData] = useState<any>(null);
  const seedingRef = useRef<Set<string>>(new Set()); // Track which leads have been seeded

  // Persist per-lead state with debounce
  const persist = useMemo(() => {
    let t: any;
    return (s?: LeadWorkflowState) => {
      clearTimeout(t);
      t = setTimeout(() => {
        const raw = localStorage.getItem(STORAGE_KEY);
        const all = raw ? (JSON.parse(raw) as Record<string, LeadWorkflowState>) : {};
        const toSave = s || state;
        if (toSave) {
          all[leadId] = toSave;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        }
      }, 500);
    };
  }, [state, leadId]);

  // Fetch lead data and ensure lead state exists
  useEffect(() => {
    if (!leadId) return;

    // Fetch lead data from mock data (in real app, this would be an API call)
    const lead = mockLeads.find(l => l.id === leadId);
    if (lead) {
      setLeadData(lead);
    }

    // Hydrate from localStorage once
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Record<string, LeadWorkflowState>;
        if (parsed[leadId]) {
          dispatch(hydrateLeadState(parsed[leadId]));
        }
      } catch (error) {
        console.error('Failed to parse stored lead data:', error);
      }
    }

    // Ensure lead state exists
    dispatch(ensureLeadState({ leadId }));
  }, [leadId, dispatch]);

  // Pre-populate customer intake with lead data and seed comprehensive test data
  useEffect(() => {
    if (!leadData || !leadId) {
      return;
    }

    // Check if this lead should get seeded data (first 5 leads)
    const shouldSeed = ['1', '2', '3', '4', '5'].includes(leadId);
    
    // Check if we've already seeded this lead
    if (seedingRef.current.has(leadId)) {
      return;
    }

    // For non-seed leads, just do basic population
    if (!shouldSeed) {
      const basicData = {
        customerIntake: {
          customerInfo: {
            firstName: leadData.firstName || '',
            lastName: leadData.lastName || '',
            dateOfBirth: '',
            ssn: '',
            driversLicense: '',
            driversLicenseState: '',
          },
          contactInfo: {
            primaryPhone: leadData.phone || '',
            secondaryPhone: '',
            email: leadData.email || '',
            preferredContact: 'phone' as const,
            address: {
              street1: '',
              street2: '',
              city: '',
              state: '',
              zipCode: '',
            },
          },
          creditProfile: {
            creditScore: null,
            creditTier: '',
            monthlyIncome: null,
            monthlyExpenses: null,
            employmentStatus: '',
            employerName: '',
            timeAtJob: '',
          },
        },
      };
      
      dispatch(updateFormData({ 
        leadId, 
        path: 'customerIntake', 
        value: basicData.customerIntake 
      }));
      seedingRef.current.add(leadId);
      return;
    }

    console.log(`Seeding lead ${leadId} with comprehensive test data`);

    // Get seed data based on lead ID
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
  }, [leadData?.id, leadId, dispatch]);

  // Auto-save state changes with debouncing
  useEffect(() => {
    if (!state || !leadId) return;
    
    const timeoutId = setTimeout(() => {
      persist();
    }, 1000); // Debounce for 1 second

    return () => clearTimeout(timeoutId);
  }, [state?.formData, state?.currentStep, state?.completedSteps, leadId, persist]);

  // Auto-save form data changes
  const handleFormDataChange = useCallback((stepKey: string, updates: any) => {
    dispatch(updateFormData({ leadId, path: stepKey, value: updates }));
    persist();
  }, [leadId, dispatch, persist]);

  // Handle validation errors - memoized to prevent infinite re-renders
  const handleValidationChange = useCallback((stepKey: string, errors: string[]) => {
    setValidationErrors(prev => {
      const newErrors = { ...prev, [stepKey]: errors };
      // Only update if errors actually changed
      if (JSON.stringify(prev[stepKey]) !== JSON.stringify(errors)) {
        return newErrors;
      }
      return prev;
    });
  }, []);

  // Restore scroll position when state available
  useEffect(() => {
    if (!state || !containerRef.current) return;
    containerRef.current.scrollTo({ top: state.scrollPosition, behavior: 'auto' });
  }, [state]);

  if (!leadId) {
    return (
      <Box p={3}>
        <Typography>No lead selected.</Typography>
        <Button onClick={() => navigate('/navigator/leads')}>Back to Leads</Button>
      </Box>
    );
  }

  const handleStepClick = (index: number) => {
    dispatch(setCurrentStep({ leadId, stepIndex: index }));
    persist();
  };

  const handleCompleteStep = () => {
    if (!state) return;
    dispatch(completeStep({ leadId, stepIndex: state.currentStep }));
    const next = Math.min(state.currentStep + 1, steps.length - 1);
    dispatch(setCurrentStep({ leadId, stepIndex: next }));
    persist();
  };

  const onScroll = () => {
    if (!containerRef.current) return;
    dispatch(setScrollPosition({ leadId, y: containerRef.current.scrollTop }));
    persist();
  };

  return (
    <Box sx={{ p: 2, height: 'calc(100vh - 64px)' }}>
      {/* Navigation Header */}
      <Box sx={{ mb: 2 }}>
        {/* Breadcrumb Navigation */}
        <Breadcrumbs sx={{ mb: 2 }}>
          <Link
            component="button"
            variant="body2"
            onClick={() => {
              console.log('Navigating to /navigator/dashboard');
              navigate('../dashboard', { replace: true });
            }}
            sx={{ textDecoration: 'none', color: '#8b5cf6', '&:hover': { textDecoration: 'underline' } }}
          >
            Navigator Dashboard
          </Link>
          <Link
            component="button"
            variant="body2"
            onClick={() => {
              console.log('Navigating to /navigator/leads');
              navigate('../leads', { replace: true });
            }}
            sx={{ textDecoration: 'none', color: '#8b5cf6', '&:hover': { textDecoration: 'underline' } }}
          >
            Leads
          </Link>
          <Typography variant="body2" color="text.primary">
            DMS Dashboard - {leadData ? `${leadData.firstName} ${leadData.lastName} (${leadId})` : leadId}
          </Typography>
        </Breadcrumbs>

        {/* Header with Navigation */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>AI-Powered DMS Dashboard</Typography>
            <Typography variant="body2" sx={{ color: '#64748b' }}>
              {leadData ? `${leadData.firstName} ${leadData.lastName} • ${leadData.phone} • ${leadData.email}` : `Lead ID: ${leadId}`} • Complete the workflow to process this lead
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              onClick={() => {
                console.log('Button: Navigating to /navigator/leads');
                navigate('../leads', { replace: true });
              }}
              size="small"
            >
              Back to Leads
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                console.log('Button: Navigating to /navigator/applications');
                navigate('../applications', { replace: true });
              }}
              size="small"
            >
              Applications
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                console.log('Button: Navigating to /navigator/dashboard');
                try {
                  navigate('../dashboard', { replace: true });
                } catch (error) {
                  console.error('Navigate failed, trying window.location:', error);
                  window.location.href = '/navigator/dashboard';
                }
              }}
              size="small"
              sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
            >
              Dashboard
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Sticky stepper header */}
      <Paper elevation={0} sx={{ position: 'sticky', top: 0, zIndex: 1, p: 2, border: '1px solid #e2e8f0', mb: 2, backgroundColor: '#fff' }}>
        <Stepper activeStep={state?.currentStep ?? 0} alternativeLabel>
          {steps.map((label, idx) => (
            <Step key={label} onClick={() => handleStepClick(idx)}>
              <StepLabel sx={{ cursor: 'pointer' }}>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      {/* Scrollable content */}
      <Box ref={containerRef} onScroll={onScroll} sx={{ overflow: 'auto', height: 'calc(100vh - 200px)', pr: 1 }}>
        {steps.map((key, idx) => {
          const isCompleted = state?.completedSteps?.includes(idx) || false;
          const isCurrent = idx === (state?.currentStep ?? 0);
          const isExpanded = state?.expandedSections?.includes(key) || isCurrent;
          
          return (
            <Paper key={key} elevation={0} sx={{ p: 2, mb: 2, border: '1px solid #e2e8f0' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                  {key.replace(/([A-Z])/g, ' $1')}
                </Typography>
                {isCompleted ? (
                  <ChipLike text="Completed" color="#16a34a" />
                ) : isCurrent ? (
                  <ChipLike text="In Progress" color="#f59e0b" />
                ) : (
                  <ChipLike text="Pending" color="#94a3b8" />
                )}
              </Box>
              
              {validationErrors[key] && validationErrors[key].length > 0 && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                  {validationErrors[key].length} validation error(s)
                </Alert>
              )}
              
              <Divider sx={{ my: 2 }} />
              
              {isExpanded && (
                <Box>
                  {key === 'customerIntake' && (
                    <CustomerIntakeSection
                      data={state?.formData?.customerIntake || {} as CustomerIntake}
                      onChange={(updates) => handleFormDataChange('customerIntake', updates)}
                      onValidationChange={(errors) => handleValidationChange('customerIntake', errors)}
                    />
                  )}
                  
                  {key === 'vehicleSelection' && (
                    <VehicleSelectionSection
                      data={state?.formData?.vehicleSelection || {} as VehicleSelection}
                      onChange={(updates) => handleFormDataChange('vehicleSelection', updates)}
                      onValidationChange={(errors) => handleValidationChange('vehicleSelection', errors)}
                    />
                  )}
                  
                  {key === 'tradeAppraisal' && (
                    <TradeAppraisalSection
                      data={state?.formData?.tradeAppraisal || {} as TradeAppraisal}
                      onChange={(updates) => handleFormDataChange('tradeAppraisal', updates)}
                      onValidationChange={(errors) => handleValidationChange('tradeAppraisal', errors)}
                    />
                  )}
                  
                  {key === 'financing' && (
                    <FinancingSection
                      data={state?.formData?.financing || {} as Financing}
                      onChange={(updates) => handleFormDataChange('financing', updates)}
                      onValidationChange={(errors) => handleValidationChange('financing', errors)}
                    />
                  )}
                  
                  {key === 'fniProducts' && (
                    <FIProductsSection
                      data={state?.formData?.fniProducts || {} as FniProducts}
                      onChange={(updates) => handleFormDataChange('fniProducts', updates)}
                      onValidationChange={(errors) => handleValidationChange('fniProducts', errors)}
                    />
                  )}
                  
                  {key === 'dealStructure' && (
                    <DealStructureSection
                      data={state?.formData?.dealStructure || {} as DealStructure}
                      onChange={(updates) => handleFormDataChange('dealStructure', updates)}
                      onValidationChange={(errors) => handleValidationChange('dealStructure', errors)}
                    />
                  )}
                  
                  {key === 'documentation' && (
                    <DocumentationSection
                      data={state?.formData?.documentation || {} as Documentation}
                      onChange={(updates) => handleFormDataChange('documentation', updates)}
                      onValidationChange={(errors) => handleValidationChange('documentation', errors)}
                    />
                  )}
                  
                  {key === 'fundingDelivery' && (
                    <FundingDeliverySection
                      data={state?.formData?.fundingDelivery || {} as FundingDelivery}
                      onChange={(updates) => handleFormDataChange('fundingDelivery', updates)}
                      onValidationChange={(errors) => handleValidationChange('fundingDelivery', errors)}
                    />
                  )}
                  
                  {key !== 'customerIntake' && key !== 'vehicleSelection' && key !== 'tradeAppraisal' && key !== 'financing' && key !== 'fniProducts' && key !== 'dealStructure' && key !== 'documentation' && key !== 'fundingDelivery' && (
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      Section content for {key} goes here. Smart forms, integrations, and calculators will render here.
                    </Typography>
                  )}
                  
                  {isCurrent && (
                    <Box sx={{ display: 'flex', gap: 1, mt: 3, pt: 2, borderTop: '1px solid #e2e8f0' }}>
                      <Button 
                        variant="contained" 
                        onClick={handleCompleteStep}
                        disabled={validationErrors[key] && validationErrors[key].length > 0}
                        sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                      >
                        Next Step
                      </Button>
                      <Button variant="outlined" onClick={() => persist()}>
                        Save
                      </Button>
                    </Box>
                  )}
                </Box>
              )}
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
};

const ChipLike: React.FC<{ text: string; color: string }> = ({ text, color }) => (
  <Box sx={{
    fontSize: '0.75rem',
    fontWeight: 600,
    color,
    border: `1px solid ${color}33`,
    backgroundColor: `${color}14`,
    px: 1.5,
    py: 0.5,
    borderRadius: 1,
  }}>
    {text}
  </Box>
);

export default AiDmsDashboard;
