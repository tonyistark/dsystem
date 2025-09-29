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
  Switch,
  FormControlLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  LinearProgress,
  Tooltip,
} from '@mui/material';
import {
  Security as InsuranceIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  AttachMoney as ProfitIcon,
  Gavel as ComplianceIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { FniProducts } from '../../types/aiDms';

interface FIProductsSectionProps {
  data: FniProducts;
  onChange: (updates: Partial<FniProducts>) => void;
  onValidationChange: (errors: string[]) => void;
}

// Mock F&I products
const availableProducts = [
  {
    id: 'extended_warranty',
    name: 'Extended Warranty',
    category: 'Protection',
    provider: 'AutoGuard Plus',
    description: 'Comprehensive coverage beyond manufacturer warranty',
    terms: ['36 months', '48 months', '60 months', '72 months'],
    coverage: ['Powertrain', 'Bumper-to-Bumper', 'Exclusionary'],
    pricing: {
      base: 1299,
      markup: 0.25,
      commission: 0.15,
    },
    compliance: {
      required: ['Disclosure Form', 'Coverage Details'],
      optional: ['Cancellation Policy'],
    },
    eligibility: {
      maxMileage: 100000,
      maxAge: 10,
      minCreditScore: 550,
    },
  },
  {
    id: 'gap_insurance',
    name: 'GAP Insurance',
    category: 'Insurance',
    provider: 'SafeGuard Financial',
    description: 'Covers difference between loan balance and vehicle value',
    terms: ['Full Term'],
    coverage: ['Total Loss', 'Theft'],
    pricing: {
      base: 695,
      markup: 0.30,
      commission: 0.20,
    },
    compliance: {
      required: ['GAP Disclosure', 'State Filing'],
      optional: [],
    },
    eligibility: {
      maxLTV: 125,
      minFinanceAmount: 10000,
    },
  },
  {
    id: 'tire_wheel',
    name: 'Tire & Wheel Protection',
    category: 'Protection',
    provider: 'RoadGuard',
    description: 'Coverage for tire and wheel damage from road hazards',
    terms: ['24 months', '36 months', '48 months'],
    coverage: ['Road Hazard', 'Cosmetic Damage'],
    pricing: {
      base: 899,
      markup: 0.35,
      commission: 0.25,
    },
    compliance: {
      required: ['Coverage Terms'],
      optional: ['Claim Process'],
    },
    eligibility: {
      wheelSize: { min: 16, max: 22 },
    },
  },
  {
    id: 'maintenance',
    name: 'Prepaid Maintenance',
    category: 'Maintenance',
    provider: 'ServiceMax',
    description: 'Prepaid scheduled maintenance services',
    terms: ['2 years/24k miles', '3 years/36k miles', '4 years/48k miles'],
    coverage: ['Oil Changes', 'Filter Replacements', 'Inspections'],
    pricing: {
      base: 1199,
      markup: 0.20,
      commission: 0.10,
    },
    compliance: {
      required: ['Service Schedule'],
      optional: ['Transfer Policy'],
    },
    eligibility: {
      maxMileage: 50000,
      newVehicleOnly: false,
    },
  },
];

const FIProductsSection: React.FC<FIProductsSectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);
  const [complianceChecks, setComplianceChecks] = useState<Record<string, boolean>>({});
  const [profitAnalysis, setProfitAnalysis] = useState<any>(null);

  // Initialize with defaults
  const fiData = useMemo(() => ({
    selectedProducts: data.selectedProducts || [],
    complianceStatus: data.complianceStatus || {},
    profitBreakdown: data.profitBreakdown || null,
    ...data,
  }), [data]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    
    // Check compliance for selected products
    selectedProducts.forEach(product => {
      const requiredCompliance = availableProducts
        .find(p => p.id === product.id)?.compliance.required || [];
      
      requiredCompliance.forEach(requirement => {
        if (!complianceChecks[`${product.id}_${requirement}`]) {
          errors.push(`${requirement} required for ${product.name}`);
        }
      });
    });
    
    setValidationErrors(errors);
    onValidationChange(errors);
  }, [selectedProducts, complianceChecks, onValidationChange]);

  const handleProductToggle = (product: any, selected: boolean) => {
    if (selected) {
      const newProduct = {
        ...product,
        selectedTerm: product.terms[0],
        selectedCoverage: product.coverage[0],
        price: calculateProductPrice(product),
      };
      setSelectedProducts(prev => [...prev, newProduct]);
    } else {
      setSelectedProducts(prev => prev.filter(p => p.id !== product.id));
      // Clear compliance checks for removed product
      const newChecks = { ...complianceChecks };
      Object.keys(newChecks).forEach(key => {
        if (key.startsWith(product.id)) {
          delete newChecks[key];
        }
      });
      setComplianceChecks(newChecks);
    }
  };

  const calculateProductPrice = (product: any) => {
    const basePrice = product.pricing.base;
    const markup = basePrice * product.pricing.markup;
    return basePrice + markup;
  };

  const handleProductUpdate = (productId: string, field: string, value: any) => {
    setSelectedProducts(prev => prev.map(product => 
      product.id === productId 
        ? { 
            ...product, 
            [field]: value,
            price: field === 'selectedTerm' || field === 'selectedCoverage' 
              ? calculateProductPrice(product) 
              : product.price
          }
        : product
    ));
  };

  const handleComplianceCheck = (key: string, checked: boolean) => {
    setComplianceChecks(prev => ({ ...prev, [key]: checked }));
  };

  const calculateProfitAnalysis = () => {
    const analysis = {
      totalRevenue: 0,
      totalCost: 0,
      totalProfit: 0,
      totalCommission: 0,
      products: selectedProducts.map(product => {
        const baseProduct = availableProducts.find(p => p.id === product.id);
        const revenue = product.price;
        const cost = baseProduct?.pricing.base || 0;
        const profit = revenue - cost;
        const commission = profit * (baseProduct?.pricing.commission || 0);
        
        return {
          name: product.name,
          revenue,
          cost,
          profit,
          commission,
          margin: profit / revenue * 100,
        };
      }),
    };
    
    analysis.totalRevenue = analysis.products.reduce((sum, p) => sum + p.revenue, 0);
    analysis.totalCost = analysis.products.reduce((sum, p) => sum + p.cost, 0);
    analysis.totalProfit = analysis.totalRevenue - analysis.totalCost;
    analysis.totalCommission = analysis.products.reduce((sum, p) => sum + p.commission, 0);
    
    setProfitAnalysis(analysis);
    
    const updates = {
      ...fiData,
      selectedProducts,
      complianceStatus: complianceChecks,
      profitBreakdown: analysis,
    };
    onChange(updates);
  };

  const getComplianceStatus = () => {
    const totalRequired = selectedProducts.reduce((count, product) => {
      const baseProduct = availableProducts.find(p => p.id === product.id);
      return count + (baseProduct?.compliance.required.length || 0);
    }, 0);
    
    const completed = Object.values(complianceChecks).filter(Boolean).length;
    
    return { completed, total: totalRequired, percentage: totalRequired > 0 ? (completed / totalRequired) * 100 : 100 };
  };

  const complianceStatus = getComplianceStatus();

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Product Selection */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <InsuranceIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  F&I Product Menu
                </Typography>
              </Box>
              
              {availableProducts.map((product) => {
                const isSelected = selectedProducts.some(p => p.id === product.id);
                const selectedProduct = selectedProducts.find(p => p.id === product.id);
                
                return (
                  <Accordion key={product.id} expanded={isSelected}>
                    <AccordionSummary
                      expandIcon={
                        <Switch
                          checked={isSelected}
                          onChange={(e) => handleProductToggle(product, e.target.checked)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      }
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            {product.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {product.description}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mr: 2 }}>
                          <Chip
                            label={product.category}
                            size="small"
                            sx={{ bgcolor: '#f3f4f6', color: '#374151' }}
                          />
                          <Typography variant="h6" sx={{ fontWeight: 600, color: '#8b5cf6' }}>
                            ${calculateProductPrice(product).toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                    </AccordionSummary>
                    
                    {isSelected && (
                      <AccordionDetails>
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <FormControl fullWidth size="small">
                              <InputLabel>Term</InputLabel>
                              <Select
                                value={selectedProduct?.selectedTerm || product.terms[0]}
                                label="Term"
                                onChange={(e) => handleProductUpdate(product.id, 'selectedTerm', e.target.value)}
                              >
                                {product.terms.map(term => (
                                  <MenuItem key={term} value={term}>{term}</MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <FormControl fullWidth size="small">
                              <InputLabel>Coverage</InputLabel>
                              <Select
                                value={selectedProduct?.selectedCoverage || product.coverage[0]}
                                label="Coverage"
                                onChange={(e) => handleProductUpdate(product.id, 'selectedCoverage', e.target.value)}
                              >
                                {product.coverage.map(coverage => (
                                  <MenuItem key={coverage} value={coverage}>{coverage}</MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography variant="body2" color="text.secondary">
                              Provider: {product.provider} | Base Cost: ${product.pricing.base.toLocaleString()}
                            </Typography>
                          </Grid>
                        </Grid>
                      </AccordionDetails>
                    )}
                  </Accordion>
                );
              })}
            </CardContent>
          </Card>
        </Grid>

        {/* Compliance & Profit Summary */}
        <Grid item xs={12} lg={4}>
          <Grid container spacing={2}>
            {/* Compliance Status */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <ComplianceIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Compliance Status
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">
                        {complianceStatus.completed} of {complianceStatus.total} completed
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {Math.round(complianceStatus.percentage)}%
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={complianceStatus.percentage} 
                      sx={{ 
                        height: 8, 
                        borderRadius: 4,
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: complianceStatus.percentage === 100 ? '#16a34a' : '#f59e0b'
                        }
                      }}
                    />
                  </Box>

                  {selectedProducts.map(product => {
                    const baseProduct = availableProducts.find(p => p.id === product.id);
                    return (
                      <Box key={product.id} sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                          {product.name}
                        </Typography>
                        {baseProduct?.compliance.required.map(requirement => {
                          const key = `${product.id}_${requirement}`;
                          const isChecked = complianceChecks[key];
                          return (
                            <FormControlLabel
                              key={key}
                              control={
                                <Switch
                                  size="small"
                                  checked={isChecked || false}
                                  onChange={(e) => handleComplianceCheck(key, e.target.checked)}
                                />
                              }
                              label={
                                <Typography variant="body2">
                                  {requirement}
                                </Typography>
                              }
                              sx={{ display: 'block', mb: 0.5 }}
                            />
                          );
                        })}
                      </Box>
                    );
                  })}

                  {selectedProducts.length === 0 && (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                      Select products to see compliance requirements
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Profit Analysis */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <ProfitIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Profit Analysis
                      </Typography>
                    </Box>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={calculateProfitAnalysis}
                      disabled={selectedProducts.length === 0}
                    >
                      Calculate
                    </Button>
                  </Box>

                  {profitAnalysis ? (
                    <Box>
                      <Grid container spacing={2} sx={{ mb: 2 }}>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">Total Revenue</Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600, color: '#16a34a' }}>
                            ${profitAnalysis.totalRevenue.toLocaleString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">Total Profit</Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600, color: '#8b5cf6' }}>
                            ${profitAnalysis.totalProfit.toLocaleString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">Total Cost</Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            ${profitAnalysis.totalCost.toLocaleString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">Commission</Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600, color: '#f59e0b' }}>
                            ${profitAnalysis.totalCommission.toLocaleString()}
                          </Typography>
                        </Grid>
                      </Grid>

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Product Breakdown
                      </Typography>
                      {profitAnalysis.products.map((product: any, idx: number) => (
                        <Box key={idx} sx={{ mb: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="body2">{product.name}</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              ${product.profit.toLocaleString()} ({product.margin.toFixed(1)}%)
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 2 }}>
                      <ProfitIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        Select products and click "Calculate" to see profit analysis
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Grid item xs={12}>
            <Alert severity="warning">
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Compliance Issues ({validationErrors.length})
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

export default FIProductsSection;
