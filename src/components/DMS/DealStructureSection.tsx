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
  Stepper,
  Step,
  StepLabel,
  StepContent,
  LinearProgress,
} from '@mui/material';
import {
  Calculate as CalculateIcon,
  TrendingUp as ProfitIcon,
  Gavel as ApprovalIcon,
  Assignment as ContractIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Warning as WarningIcon,
  Send as SubmitIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { DealStructure } from '../../types/aiDms';

interface DealStructureSectionProps {
  data: DealStructure;
  onChange: (updates: Partial<DealStructure>) => void;
  onValidationChange: (errors: string[]) => void;
}

const approvalSteps = [
  'Deal Structure Review',
  'Manager Approval', 
  'F&I Manager Review',
  'Final Approval',
  'Contract Generation',
];

const DealStructureSection: React.FC<DealStructureSectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [dealNumbers, setDealNumbers] = useState({
    vehiclePrice: 25000,
    tradeValue: 8000,
    downPayment: 5000,
    fiProducts: 3500,
    taxRate: 8.25,
    fees: 1200,
    rebates: 1000,
  });
  const [profitAnalysis, setProfitAnalysis] = useState<any>(null);
  const [approvalStatus, setApprovalStatus] = useState({
    currentStep: 0,
    approved: false,
    rejectionReason: '',
    approvers: [] as any[],
  });
  const [submissionDialog, setSubmissionDialog] = useState(false);

  // Initialize with defaults
  const dealData = useMemo(() => ({
    finalNumbers: {
      vehiclePrice: dealNumbers.vehiclePrice,
      tradeValue: dealNumbers.tradeValue,
      downPayment: dealNumbers.downPayment,
      netTradeValue: dealNumbers.tradeValue,
      taxAmount: 0,
      totalFees: dealNumbers.fees,
      fiProducts: dealNumbers.fiProducts,
      totalAmount: 0,
      financedAmount: 0,
      ...data.finalNumbers,
    },
    profitBreakdown: data.profitBreakdown || null,
    approvalWorkflow: {
      status: 'pending',
      currentStep: approvalStatus.currentStep,
      approvers: approvalStatus.approvers,
      ...data.approvalWorkflow,
    },
  }), [data, dealNumbers, approvalStatus]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    
    if (dealNumbers.vehiclePrice <= 0) {
      errors.push('Vehicle price is required');
    }
    if (dealNumbers.downPayment < 0) {
      errors.push('Down payment cannot be negative');
    }
    if (dealNumbers.tradeValue < 0) {
      errors.push('Trade value cannot be negative');
    }
    
    setValidationErrors(errors);
    onValidationChange(errors);
  }, [dealNumbers, onValidationChange]);

  // Calculate deal numbers
  useEffect(() => {
    const { vehiclePrice, tradeValue, downPayment, fiProducts, taxRate, fees, rebates } = dealNumbers;
    
    const netTradeValue = tradeValue;
    const taxableAmount = vehiclePrice + fiProducts;
    const taxAmount = (taxableAmount * taxRate) / 100;
    const totalAmount = vehiclePrice + fiProducts + taxAmount + fees - rebates;
    const financedAmount = totalAmount - downPayment - netTradeValue;
    
    const finalNumbers = {
      vehiclePrice,
      tradeValue,
      downPayment,
      netTradeValue,
      taxAmount: Math.round(taxAmount * 100) / 100,
      totalFees: fees,
      fiProducts,
      rebates,
      totalAmount: Math.round(totalAmount * 100) / 100,
      financedAmount: Math.round(financedAmount * 100) / 100,
    };
    
    const updates = {
      ...dealData,
      finalNumbers,
    };
    onChange(updates);
  }, [dealNumbers]);

  const handleNumberChange = (field: string, value: number) => {
    setDealNumbers(prev => ({ ...prev, [field]: value }));
  };

  const calculateProfitAnalysis = () => {
    const { vehiclePrice, tradeValue, fiProducts } = dealNumbers;
    
    // Mock profit calculations
    const vehicleCost = vehiclePrice * 0.92; // 8% gross on vehicle
    const vehicleProfit = vehiclePrice - vehicleCost;
    
    const tradeCost = tradeValue * 0.95; // 5% profit on trade
    const tradeProfit = tradeValue - tradeCost;
    
    const fiCost = fiProducts * 0.65; // 35% profit on F&I
    const fiProfit = fiProducts - fiCost;
    
    const analysis = {
      vehicle: {
        selling: vehiclePrice,
        cost: vehicleCost,
        profit: vehicleProfit,
        margin: (vehicleProfit / vehiclePrice) * 100,
      },
      trade: {
        acv: tradeValue,
        cost: tradeCost,
        profit: tradeProfit,
        margin: tradeValue > 0 ? (tradeProfit / tradeValue) * 100 : 0,
      },
      fi: {
        revenue: fiProducts,
        cost: fiCost,
        profit: fiProfit,
        margin: fiProducts > 0 ? (fiProfit / fiProducts) * 100 : 0,
      },
      total: {
        grossProfit: vehicleProfit + tradeProfit + fiProfit,
        totalRevenue: vehiclePrice + tradeValue + fiProducts,
        overallMargin: 0,
      },
    };
    
    analysis.total.overallMargin = (analysis.total.grossProfit / analysis.total.totalRevenue) * 100;
    
    setProfitAnalysis(analysis);
    
    const updates = {
      ...dealData,
      profitBreakdown: analysis,
    };
    onChange(updates);
  };

  const handleApprovalSubmission = () => {
    setSubmissionDialog(false);
    
    // Simulate approval workflow
    setApprovalStatus(prev => ({
      ...prev,
      currentStep: 1,
      approvers: [
        {
          step: 0,
          role: 'Sales Manager',
          name: 'John Smith',
          status: 'approved',
          timestamp: new Date().toISOString(),
          comments: 'Deal structure looks good',
        },
      ],
    }));
    
    // Simulate progressive approvals
    setTimeout(() => {
      setApprovalStatus(prev => ({
        ...prev,
        currentStep: 2,
        approvers: [
          ...prev.approvers,
          {
            step: 1,
            role: 'F&I Manager',
            name: 'Sarah Johnson',
            status: 'approved',
            timestamp: new Date().toISOString(),
            comments: 'F&I products approved',
          },
        ],
      }));
    }, 2000);
    
    setTimeout(() => {
      setApprovalStatus(prev => ({
        ...prev,
        currentStep: 4,
        approved: true,
        approvers: [
          ...prev.approvers,
          {
            step: 2,
            role: 'General Manager',
            name: 'Mike Wilson',
            status: 'approved',
            timestamp: new Date().toISOString(),
            comments: 'Final approval granted',
          },
        ],
      }));
    }, 4000);
  };

  const getApprovalStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'rejected': return { bgcolor: '#fee2e2', color: '#dc2626' };
      case 'pending': return { bgcolor: '#fef3c7', color: '#92400e' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Deal Numbers */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <CalculateIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Final Deal Numbers
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  startIcon={<RefreshIcon />}
                  onClick={calculateProfitAnalysis}
                >
                  Calculate Profit
                </Button>
              </Box>
              
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Vehicle Price"
                    type="number"
                    value={dealNumbers.vehiclePrice}
                    onChange={(e) => handleNumberChange('vehiclePrice', parseFloat(e.target.value) || 0)}
                    InputProps={{ startAdornment: '$' }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Trade Value"
                    type="number"
                    value={dealNumbers.tradeValue}
                    onChange={(e) => handleNumberChange('tradeValue', parseFloat(e.target.value) || 0)}
                    InputProps={{ startAdornment: '$' }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Down Payment"
                    type="number"
                    value={dealNumbers.downPayment}
                    onChange={(e) => handleNumberChange('downPayment', parseFloat(e.target.value) || 0)}
                    InputProps={{ startAdornment: '$' }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="F&I Products"
                    type="number"
                    value={dealNumbers.fiProducts}
                    onChange={(e) => handleNumberChange('fiProducts', parseFloat(e.target.value) || 0)}
                    InputProps={{ startAdornment: '$' }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Tax Rate (%)"
                    type="number"
                    value={dealNumbers.taxRate}
                    onChange={(e) => handleNumberChange('taxRate', parseFloat(e.target.value) || 0)}
                    InputProps={{ endAdornment: '%' }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Fees"
                    type="number"
                    value={dealNumbers.fees}
                    onChange={(e) => handleNumberChange('fees', parseFloat(e.target.value) || 0)}
                    InputProps={{ startAdornment: '$' }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Rebates"
                    type="number"
                    value={dealNumbers.rebates}
                    onChange={(e) => handleNumberChange('rebates', parseFloat(e.target.value) || 0)}
                    InputProps={{ startAdornment: '$' }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              {/* Deal Summary */}
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Deal Summary
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">Tax Amount</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ${dealData.finalNumbers.taxAmount.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">Total Amount</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ${dealData.finalNumbers.totalAmount.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">Amount Financed</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#8b5cf6' }}>
                    ${dealData.finalNumbers.financedAmount.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">Cash Down</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#16a34a' }}>
                    ${(dealData.finalNumbers.downPayment + dealData.finalNumbers.netTradeValue).toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Profit Analysis */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ProfitIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Profit Analysis
                </Typography>
              </Box>

              {profitAnalysis ? (
                <Box>
                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={12}>
                      <Typography variant="caption" color="text.secondary">Total Gross Profit</Typography>
                      <Typography variant="h5" sx={{ fontWeight: 600, color: '#16a34a' }}>
                        ${profitAnalysis.total.grossProfit.toLocaleString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {profitAnalysis.total.overallMargin.toFixed(1)}% margin
                      </Typography>
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Vehicle Profit</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">${profitAnalysis.vehicle.profit.toLocaleString()}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {profitAnalysis.vehicle.margin.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Trade Profit</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">${profitAnalysis.trade.profit.toLocaleString()}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {profitAnalysis.trade.margin.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>F&I Profit</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">${profitAnalysis.fi.profit.toLocaleString()}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {profitAnalysis.fi.margin.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ) : (
                <Box sx={{ textAlign: 'center', py: 3 }}>
                  <ProfitIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Click "Calculate Profit" to see analysis
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Approval Workflow */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <ApprovalIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Approval Workflow
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<SubmitIcon />}
                  onClick={() => setSubmissionDialog(true)}
                  disabled={validationErrors.length > 0 || approvalStatus.approved}
                  sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                >
                  {approvalStatus.approved ? 'Approved' : 'Submit for Approval'}
                </Button>
              </Box>

              <Stepper activeStep={approvalStatus.currentStep} orientation="horizontal">
                {approvalSteps.map((label, index) => (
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
                  </Step>
                ))}
              </Stepper>

              {approvalStatus.approvers.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Approval History
                  </Typography>
                  {approvalStatus.approvers.map((approver, idx) => (
                    <Box key={idx} sx={{ mb: 2, p: 2, border: '1px solid #e2e8f0', borderRadius: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {approver.role} - {approver.name}
                        </Typography>
                        <Chip
                          label={approver.status}
                          size="small"
                          sx={{
                            ...getApprovalStatusColor(approver.status),
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {approver.comments}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(approver.timestamp).toLocaleString()}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              {approvalStatus.approved && (
                <Alert severity="success" sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Deal Approved!
                  </Typography>
                  <Typography variant="body2">
                    Ready for contract generation and funding.
                  </Typography>
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Submission Confirmation Dialog */}
      <Dialog open={submissionDialog} onClose={() => setSubmissionDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Submit Deal for Approval</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Are you ready to submit this deal for manager approval?
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Deal Summary:
          </Typography>
          <Box sx={{ mt: 1, p: 2, bgcolor: '#f8fafc', borderRadius: 1 }}>
            <Typography variant="body2">
              Vehicle: ${dealData.finalNumbers.vehiclePrice.toLocaleString()}
            </Typography>
            <Typography variant="body2">
              Amount Financed: ${dealData.finalNumbers.financedAmount.toLocaleString()}
            </Typography>
            {profitAnalysis && (
              <Typography variant="body2">
                Gross Profit: ${profitAnalysis.total.grossProfit.toLocaleString()}
              </Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSubmissionDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleApprovalSubmission}
            variant="contained"
            sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
          >
            Submit Deal
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DealStructureSection;
