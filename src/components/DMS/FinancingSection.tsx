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
  Slider,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  LinearProgress,
} from '@mui/material';
import {
  Calculate as CalculatorIcon,
  AccountBalance as BankIcon,
  TrendingUp as TrendingUpIcon,
  CompareArrows as CompareIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { Financing } from '../../types/aiDms';

interface FinancingSectionProps {
  data: Financing;
  onChange: (updates: Partial<Financing>) => void;
  onValidationChange: (errors: string[]) => void;
}

// Mock lender data
const mockLenders = [
  {
    id: 'cap1',
    name: 'Capital One Auto Finance',
    type: 'Prime',
    rates: { excellent: 4.99, good: 6.49, fair: 8.99, poor: 12.99 },
    maxTerm: 84,
    maxLTV: 110,
    status: 'Active',
    approvalTime: '2-4 hours',
  },
  {
    id: 'ally',
    name: 'Ally Financial',
    type: 'Prime',
    rates: { excellent: 5.19, good: 6.79, fair: 9.49, poor: 13.49 },
    maxTerm: 75,
    maxLTV: 105,
    status: 'Active',
    approvalTime: '1-2 hours',
  },
  {
    id: 'chase',
    name: 'Chase Auto Finance',
    type: 'Prime',
    rates: { excellent: 4.79, good: 6.29, fair: 8.79, poor: 12.49 },
    maxTerm: 72,
    maxLTV: 100,
    status: 'Active',
    approvalTime: '3-6 hours',
  },
  {
    id: 'credit_union',
    name: 'Local Credit Union',
    type: 'Credit Union',
    rates: { excellent: 4.49, good: 5.99, fair: 8.49, poor: 11.99 },
    maxTerm: 84,
    maxLTV: 115,
    status: 'Active',
    approvalTime: '4-8 hours',
  },
];

const FinancingSection: React.FC<FinancingSectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState(0);
  const [calculatorValues, setCalculatorValues] = useState({
    vehiclePrice: 25000,
    downPayment: 5000,
    tradeValue: 0,
    term: 60,
    rate: 6.99,
    taxRate: 8.25,
    fees: 1500,
  });
  const [lenderComparison, setLenderComparison] = useState<any[]>([]);
  const [prequalResults, setPrequalResults] = useState<any>(null);

  // Initialize with defaults
  const financingData = useMemo(() => ({
    paymentCalculation: {
      vehiclePrice: calculatorValues.vehiclePrice,
      downPayment: calculatorValues.downPayment,
      tradeValue: calculatorValues.tradeValue,
      netAmount: calculatorValues.vehiclePrice - calculatorValues.downPayment - calculatorValues.tradeValue,
      term: calculatorValues.term,
      rate: calculatorValues.rate,
      monthlyPayment: 0,
      totalInterest: 0,
      ...data.paymentCalculation,
    },
    lenderOptions: data.lenderOptions || [],
    prequalification: data.prequalification || null,
    leaseVsBuy: data.leaseVsBuy || null,
  }), [data, calculatorValues]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    if (financingData.paymentCalculation.vehiclePrice <= 0) {
      errors.push('Vehicle price is required');
    }
    if (financingData.paymentCalculation.term <= 0) {
      errors.push('Loan term is required');
    }
    setValidationErrors(errors);
    onValidationChange(errors);
  }, [financingData, onValidationChange]);

  // Payment calculation
  useEffect(() => {
    const { vehiclePrice, downPayment, tradeValue, term, rate, taxRate, fees } = calculatorValues;
    const netAmount = vehiclePrice - downPayment - tradeValue;
    const taxAmount = (vehiclePrice * taxRate) / 100;
    const totalAmount = netAmount + taxAmount + fees;
    
    if (totalAmount > 0 && term > 0 && rate > 0) {
      const monthlyRate = rate / 100 / 12;
      const monthlyPayment = (totalAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                            (Math.pow(1 + monthlyRate, term) - 1);
      const totalInterest = (monthlyPayment * term) - totalAmount;
      
      const updates = {
        ...financingData,
        paymentCalculation: {
          ...financingData.paymentCalculation,
          vehiclePrice,
          downPayment,
          tradeValue,
          netAmount: totalAmount,
          term,
          rate,
          monthlyPayment: Math.round(monthlyPayment * 100) / 100,
          totalInterest: Math.round(totalInterest * 100) / 100,
        },
      };
      onChange(updates);
    }
  }, [calculatorValues]);

  const handleCalculatorChange = (field: string, value: number) => {
    setCalculatorValues(prev => ({ ...prev, [field]: value }));
  };

  const handleLenderComparison = () => {
    const { vehiclePrice, downPayment, tradeValue, term } = calculatorValues;
    const netAmount = vehiclePrice - downPayment - tradeValue + (vehiclePrice * 0.0825) + 1500;
    
    const comparison = mockLenders.map(lender => {
      const rate = lender.rates.good; // Assume good credit for demo
      const monthlyRate = rate / 100 / 12;
      const monthlyPayment = (netAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                            (Math.pow(1 + monthlyRate, term) - 1);
      
      return {
        ...lender,
        rate,
        monthlyPayment: Math.round(monthlyPayment * 100) / 100,
        totalCost: Math.round(monthlyPayment * term * 100) / 100,
        eligible: netAmount <= (vehiclePrice * lender.maxLTV / 100) && term <= lender.maxTerm,
      };
    }).sort((a, b) => a.monthlyPayment - b.monthlyPayment);
    
    setLenderComparison(comparison);
  };

  const handlePrequalification = async () => {
    // Simulate prequalification process
    setTimeout(() => {
      setPrequalResults({
        approved: true,
        maxAmount: 35000,
        bestRate: 5.99,
        recommendedTerm: 60,
        conditions: ['Proof of income required', 'Insurance verification needed'],
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
    }, 2000);
  };

  const calculateLeaseVsBuy = () => {
    const { vehiclePrice, downPayment, term } = calculatorValues;
    
    // Buy calculation
    const buyMonthlyPayment = financingData.paymentCalculation.monthlyPayment;
    const buyTotalCost = buyMonthlyPayment * term;
    const residualValue = vehiclePrice * 0.6; // Assume 60% residual after term
    
    // Lease calculation (simplified)
    const leaseDownPayment = vehiclePrice * 0.1; // 10% down for lease
    const depreciation = (vehiclePrice - residualValue) / term;
    const rentCharge = (vehiclePrice + residualValue) * 0.0025; // Money factor
    const leaseMonthlyPayment = depreciation + rentCharge;
    const leaseTotalCost = leaseDownPayment + (leaseMonthlyPayment * term);
    
    const comparison = {
      buy: {
        downPayment,
        monthlyPayment: buyMonthlyPayment,
        totalCost: buyTotalCost,
        ownership: true,
        equity: residualValue,
      },
      lease: {
        downPayment: leaseDownPayment,
        monthlyPayment: Math.round(leaseMonthlyPayment * 100) / 100,
        totalCost: Math.round(leaseTotalCost * 100) / 100,
        ownership: false,
        equity: 0,
      },
    };
    
    const updates = {
      ...financingData,
      leaseVsBuy: comparison,
    };
    onChange(updates);
  };

  const getLenderStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'Inactive': return { bgcolor: '#fee2e2', color: '#dc2626' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  return (
    <Box>
      <Tabs value={activeTab} onChange={(_, newValue) => setActiveTab(newValue)} sx={{ mb: 3 }}>
        <Tab label="Payment Calculator" />
        <Tab label="Lender Options" />
        <Tab label="Prequalification" />
        <Tab label="Lease vs Buy" />
      </Tabs>

      {/* Payment Calculator Tab */}
      {activeTab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <CalculatorIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Payment Calculator
                  </Typography>
                </Box>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Vehicle Price"
                      type="number"
                      value={calculatorValues.vehiclePrice}
                      onChange={(e) => handleCalculatorChange('vehiclePrice', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Down Payment"
                      type="number"
                      value={calculatorValues.downPayment}
                      onChange={(e) => handleCalculatorChange('downPayment', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Trade Value"
                      type="number"
                      value={calculatorValues.tradeValue}
                      onChange={(e) => handleCalculatorChange('tradeValue', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Tax Rate (%)"
                      type="number"
                      value={calculatorValues.taxRate}
                      onChange={(e) => handleCalculatorChange('taxRate', parseFloat(e.target.value) || 0)}
                      InputProps={{ endAdornment: '%' }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Loan Term</InputLabel>
                      <Select
                        value={calculatorValues.term}
                        label="Loan Term"
                        onChange={(e) => handleCalculatorChange('term', e.target.value as number)}
                      >
                        <MenuItem value={36}>36 months</MenuItem>
                        <MenuItem value={48}>48 months</MenuItem>
                        <MenuItem value={60}>60 months</MenuItem>
                        <MenuItem value={72}>72 months</MenuItem>
                        <MenuItem value={84}>84 months</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Interest Rate (%)"
                      type="number"
                      value={calculatorValues.rate}
                      onChange={(e) => handleCalculatorChange('rate', parseFloat(e.target.value) || 0)}
                      InputProps={{ endAdornment: '%' }}
                      step="0.01"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Fees & Add-ons"
                      type="number"
                      value={calculatorValues.fees}
                      onChange={(e) => handleCalculatorChange('fees', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Payment Summary
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Net Amount</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ${financingData.paymentCalculation.netAmount.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Monthly Payment</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#8b5cf6' }}>
                      ${financingData.paymentCalculation.monthlyPayment.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Total Interest</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ${financingData.paymentCalculation.totalInterest.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Total Cost</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ${(financingData.paymentCalculation.netAmount + financingData.paymentCalculation.totalInterest).toLocaleString()}
                    </Typography>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleLenderComparison}
                  sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                >
                  Compare Lenders
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Lender Options Tab */}
      {activeTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <BankIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Lender Comparison
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={handleLenderComparison}
                  >
                    Refresh Rates
                  </Button>
                </Box>

                {lenderComparison.length > 0 ? (
                  <TableContainer component={Paper} elevation={0}>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                          <TableCell sx={{ fontWeight: 600 }}>Lender</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Rate</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Monthly Payment</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Total Cost</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Approval Time</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {lenderComparison.map((lender, idx) => (
                          <TableRow key={lender.id} hover>
                            <TableCell>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {lender.name}
                              </Typography>
                            </TableCell>
                            <TableCell>{lender.type}</TableCell>
                            <TableCell>{lender.rate.toFixed(2)}%</TableCell>
                            <TableCell>${lender.monthlyPayment.toLocaleString()}</TableCell>
                            <TableCell>${lender.totalCost.toLocaleString()}</TableCell>
                            <TableCell>{lender.approvalTime}</TableCell>
                            <TableCell>
                              <Chip
                                label={lender.status}
                                size="small"
                                sx={{
                                  ...getLenderStatusColor(lender.status),
                                  fontWeight: 600,
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Button
                                size="small"
                                variant={idx === 0 ? 'contained' : 'outlined'}
                                disabled={!lender.eligible}
                                sx={{
                                  backgroundColor: idx === 0 ? '#8b5cf6' : 'transparent',
                                  '&:hover': {
                                    backgroundColor: idx === 0 ? '#7c3aed' : '#f8fafc',
                                  }
                                }}
                              >
                                {idx === 0 ? 'Best Rate' : 'Select'}
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <BankIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      Click "Refresh Rates" to compare lender options
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Prequalification Tab */}
      {activeTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Customer Prequalification
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Get instant prequalification based on customer credit profile
                </Typography>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={handlePrequalification}
                  disabled={!!prequalResults}
                  sx={{ 
                    backgroundColor: '#8b5cf6', 
                    '&:hover': { backgroundColor: '#7c3aed' },
                    mb: 2
                  }}
                >
                  {prequalResults ? 'Prequalified' : 'Run Prequalification'}
                </Button>

                {prequalResults && (
                  <Alert severity="success" sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Prequalification Approved!
                    </Typography>
                    <Typography variant="body2">
                      Max Amount: ${prequalResults.maxAmount.toLocaleString()}
                    </Typography>
                    <Typography variant="body2">
                      Best Rate: {prequalResults.bestRate}%
                    </Typography>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>

          {prequalResults && (
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Prequalification Details
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">Max Amount</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#16a34a' }}>
                        ${prequalResults.maxAmount.toLocaleString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">Best Rate</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#16a34a' }}>
                        {prequalResults.bestRate}%
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Conditions:
                      </Typography>
                      {prequalResults.conditions.map((condition: string, idx: number) => (
                        <Typography key={idx} variant="body2" sx={{ mb: 0.5 }}>
                          • {condition}
                        </Typography>
                      ))}
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="caption" color="text.secondary">
                        Expires: {new Date(prequalResults.expiresAt).toLocaleDateString()}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      )}

      {/* Lease vs Buy Tab */}
      {activeTab === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CompareIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Lease vs Buy Comparison
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    onClick={calculateLeaseVsBuy}
                  >
                    Calculate Comparison
                  </Button>
                </Box>

                {financingData.leaseVsBuy ? (
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Card sx={{ border: '2px solid #8b5cf6' }}>
                        <CardContent>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#8b5cf6' }}>
                            Buy Option
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Down Payment</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                ${financingData.leaseVsBuy.buy.downPayment.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Monthly Payment</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                ${financingData.leaseVsBuy.buy.monthlyPayment.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Total Cost</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                ${financingData.leaseVsBuy.buy.totalCost.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Equity After Term</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600, color: '#16a34a' }}>
                                ${financingData.leaseVsBuy.buy.equity.toLocaleString()}
                              </Typography>
                            </Grid>
                          </Grid>
                          <Chip
                            label="You Own the Vehicle"
                            sx={{ mt: 2, bgcolor: '#dcfce7', color: '#166534' }}
                          />
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Card sx={{ border: '1px solid #e2e8f0' }}>
                        <CardContent>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                            Lease Option
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Down Payment</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                ${financingData.leaseVsBuy.lease.downPayment.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Monthly Payment</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                ${financingData.leaseVsBuy.lease.monthlyPayment.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Total Cost</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                ${financingData.leaseVsBuy.lease.totalCost.toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="caption" color="text.secondary">Equity After Term</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                $0
                              </Typography>
                            </Grid>
                          </Grid>
                          <Chip
                            label="Return Vehicle at End"
                            sx={{ mt: 2, bgcolor: '#fef3c7', color: '#92400e' }}
                          />
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <CompareIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      Click "Calculate Comparison" to see lease vs buy analysis
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default FinancingSection;
