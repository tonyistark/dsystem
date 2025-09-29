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
} from '@mui/material';
import {
  CarRepair as AppraisalIcon,
  PhotoCamera as PhotoIcon,
  Assessment as ValuationIcon,
  AccountBalance as PayoffIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { TradeAppraisal } from '../../types/aiDms';

interface TradeAppraisalSectionProps {
  data: TradeAppraisal;
  onChange: (updates: Partial<TradeAppraisal>) => void;
  onValidationChange: (errors: string[]) => void;
}

const TradeAppraisalSection: React.FC<TradeAppraisalSectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [valuationLoading, setValuationLoading] = useState(false);
  const [photoDialog, setPhotoDialog] = useState(false);
  const [adjustmentDialog, setAdjustmentDialog] = useState(false);
  const [newAdjustment, setNewAdjustment] = useState({ reason: '', amount: 0 });

  // Initialize with defaults
  const tradeData = useMemo(() => ({
    tradeVehicle: data.tradeVehicle || null,
    appraisalTools: {
      kbbValue: 0,
      nada: 0,
      blackBook: 0,
      manheimMMR: 0,
      customAdjustments: [],
      ...data.appraisalTools,
    },
    photos: {
      exterior: [],
      interior: [],
      damage: [],
      ...data.photos,
    },
  }), [data]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    // Trade appraisal is optional, so no required validations
    setValidationErrors(errors);
    onValidationChange(errors);
  }, [tradeData, onValidationChange]);

  const handleTradeVehicleChange = (field: string, value: any) => {
    const updates = {
      ...tradeData,
      tradeVehicle: {
        ...tradeData.tradeVehicle,
        [field]: value,
      },
    };
    onChange(updates);
  };

  const handleAppraisalValueChange = (field: string, value: number) => {
    const updates = {
      ...tradeData,
      tradeVehicle: {
        ...tradeData.tradeVehicle,
        appraisalValue: {
          ...tradeData.tradeVehicle?.appraisalValue,
          [field]: value,
        },
      },
    };
    onChange(updates);
  };

  const handlePayoffChange = (field: string, value: any) => {
    const updates = {
      ...tradeData,
      tradeVehicle: {
        ...tradeData.tradeVehicle,
        payoffInfo: {
          ...tradeData.tradeVehicle?.payoffInfo,
          [field]: value,
        },
      },
    };
    onChange(updates);
  };

  const handleValuationLookup = async () => {
    if (!tradeData.tradeVehicle?.year || !tradeData.tradeVehicle?.make || !tradeData.tradeVehicle?.model) {
      return;
    }

    setValuationLoading(true);
    
    // Simulate valuation API calls
    setTimeout(() => {
      const baseValue = 15000 + (Math.random() * 10000);
      const updates = {
        ...tradeData,
        appraisalTools: {
          ...tradeData.appraisalTools,
          kbbValue: Math.round(baseValue * 1.05),
          nada: Math.round(baseValue * 0.98),
          blackBook: Math.round(baseValue * 1.02),
          manheimMMR: Math.round(baseValue * 0.95),
        },
      };
      
      // Auto-calculate appraisal values
      const avgValue = (updates.appraisalTools.kbbValue + updates.appraisalTools.nada + updates.appraisalTools.blackBook) / 3;
      updates.tradeVehicle = {
        ...tradeData.tradeVehicle,
        appraisalValue: {
          roughTrade: Math.round(avgValue * 0.85),
          averageTrade: Math.round(avgValue * 0.90),
          cleanTrade: Math.round(avgValue * 0.95),
          actualCashValue: Math.round(avgValue * 0.92),
          offeredValue: Math.round(avgValue * 0.88),
        },
      };
      
      onChange(updates);
      setValuationLoading(false);
    }, 2000);
  };

  const addCustomAdjustment = () => {
    if (!newAdjustment.reason || newAdjustment.amount === 0) return;
    
    const updates = {
      ...tradeData,
      appraisalTools: {
        ...tradeData.appraisalTools,
        customAdjustments: [
          ...tradeData.appraisalTools.customAdjustments,
          { ...newAdjustment },
        ],
      },
    };
    onChange(updates);
    setNewAdjustment({ reason: '', amount: 0 });
    setAdjustmentDialog(false);
  };

  const removeAdjustment = (index: number) => {
    const updates = {
      ...tradeData,
      appraisalTools: {
        ...tradeData.appraisalTools,
        customAdjustments: tradeData.appraisalTools.customAdjustments.filter((_, i) => i !== index),
      },
    };
    onChange(updates);
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Excellent': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'Good': return { bgcolor: '#dbeafe', color: '#1e40af' };
      case 'Fair': return { bgcolor: '#fef3c7', color: '#92400e' };
      case 'Poor': return { bgcolor: '#fee2e2', color: '#dc2626' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  const calculateAdjustedValue = () => {
    const baseValue = tradeData.tradeVehicle?.appraisalValue?.actualCashValue || 0;
    const adjustments = tradeData.appraisalTools.customAdjustments.reduce((sum, adj) => sum + adj.amount, 0);
    return baseValue + adjustments;
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Trade Vehicle Information */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AppraisalIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Trade Vehicle Information
                </Typography>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="VIN"
                    value={tradeData.tradeVehicle?.vin || ''}
                    onChange={(e) => handleTradeVehicleChange('vin', e.target.value.toUpperCase())}
                    placeholder="17-digit VIN"
                    inputProps={{ maxLength: 17 }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Year"
                    type="number"
                    value={tradeData.tradeVehicle?.year || ''}
                    onChange={(e) => handleTradeVehicleChange('year', parseInt(e.target.value) || 0)}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Make"
                    value={tradeData.tradeVehicle?.make || ''}
                    onChange={(e) => handleTradeVehicleChange('make', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Model"
                    value={tradeData.tradeVehicle?.model || ''}
                    onChange={(e) => handleTradeVehicleChange('model', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Trim"
                    value={tradeData.tradeVehicle?.trim || ''}
                    onChange={(e) => handleTradeVehicleChange('trim', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Mileage"
                    type="number"
                    value={tradeData.tradeVehicle?.mileage || ''}
                    onChange={(e) => handleTradeVehicleChange('mileage', parseInt(e.target.value) || 0)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Condition</InputLabel>
                    <Select
                      value={tradeData.tradeVehicle?.condition || ''}
                      label="Condition"
                      onChange={(e) => handleTradeVehicleChange('condition', e.target.value)}
                    >
                      <MenuItem value="Excellent">Excellent</MenuItem>
                      <MenuItem value="Good">Good</MenuItem>
                      <MenuItem value="Fair">Fair</MenuItem>
                      <MenuItem value="Poor">Poor</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleValuationLookup}
                  disabled={valuationLoading || !tradeData.tradeVehicle?.year}
                  sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                >
                  {valuationLoading ? 'Getting Values...' : 'Get Valuations'}
                </Button>
                <Button variant="outlined" onClick={() => setPhotoDialog(true)}>
                  Photos ({tradeData.photos.exterior.length + tradeData.photos.interior.length})
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Valuation Tools */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ValuationIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Market Valuations
                </Typography>
              </Box>

              {tradeData.appraisalTools.kbbValue > 0 ? (
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">KBB Value</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ${tradeData.appraisalTools.kbbValue.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">NADA Value</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ${tradeData.appraisalTools.nada.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Black Book</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ${tradeData.appraisalTools.blackBook.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Manheim MMR</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ${tradeData.appraisalTools.manheimMMR.toLocaleString()}
                    </Typography>
                  </Grid>
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <ValuationIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 2 }} />
                  <Typography variant="body2" color="text.secondary">
                    Enter vehicle details and click "Get Valuations" to see market values
                  </Typography>
                </Box>
              )}

              {tradeData.appraisalTools.customAdjustments.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Custom Adjustments
                  </Typography>
                  {tradeData.appraisalTools.customAdjustments.map((adj, idx) => (
                    <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="body2">{adj.reason}</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: adj.amount >= 0 ? '#16a34a' : '#dc2626' }}>
                          {adj.amount >= 0 ? '+' : ''}${adj.amount.toLocaleString()}
                        </Typography>
                        <IconButton size="small" onClick={() => removeAdjustment(idx)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  ))}
                </Box>
              )}

              <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={() => setAdjustmentDialog(true)}
                sx={{ mt: 2 }}
              >
                Add Adjustment
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Appraisal Values */}
        {tradeData.tradeVehicle && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Appraisal Values
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Rough Trade"
                      type="number"
                      value={tradeData.tradeVehicle.appraisalValue?.roughTrade || 0}
                      onChange={(e) => handleAppraisalValueChange('roughTrade', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Average Trade"
                      type="number"
                      value={tradeData.tradeVehicle.appraisalValue?.averageTrade || 0}
                      onChange={(e) => handleAppraisalValueChange('averageTrade', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Clean Trade"
                      type="number"
                      value={tradeData.tradeVehicle.appraisalValue?.cleanTrade || 0}
                      onChange={(e) => handleAppraisalValueChange('cleanTrade', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Actual Cash Value"
                      type="number"
                      value={tradeData.tradeVehicle.appraisalValue?.actualCashValue || 0}
                      onChange={(e) => handleAppraisalValueChange('actualCashValue', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Offered Value"
                      type="number"
                      value={tradeData.tradeVehicle.appraisalValue?.offeredValue || 0}
                      onChange={(e) => handleAppraisalValueChange('offeredValue', parseFloat(e.target.value) || 0)}
                      InputProps={{ startAdornment: '$' }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#f8fafc',
                          fontWeight: 600,
                        }
                      }}
                    />
                  </Grid>
                </Grid>

                {tradeData.appraisalTools.customAdjustments.length > 0 && (
                  <Box sx={{ mt: 2, p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Adjusted Value: ${calculateAdjustedValue().toLocaleString()}
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* Payoff Information */}
        {tradeData.tradeVehicle && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PayoffIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Payoff Information
                  </Typography>
                </Box>

                <FormControlLabel
                  control={
                    <Switch
                      checked={tradeData.tradeVehicle.payoffInfo?.hasPayoff || false}
                      onChange={(e) => handlePayoffChange('hasPayoff', e.target.checked)}
                    />
                  }
                  label="Vehicle has existing loan"
                  sx={{ mb: 2 }}
                />

                {tradeData.tradeVehicle.payoffInfo?.hasPayoff && (
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Lender"
                        value={tradeData.tradeVehicle.payoffInfo.lender || ''}
                        onChange={(e) => handlePayoffChange('lender', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Payoff Amount"
                        type="number"
                        value={tradeData.tradeVehicle.payoffInfo.payoffAmount || 0}
                        onChange={(e) => handlePayoffChange('payoffAmount', parseFloat(e.target.value) || 0)}
                        InputProps={{ startAdornment: '$' }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Per Diem"
                        type="number"
                        value={tradeData.tradeVehicle.payoffInfo.perDiem || 0}
                        onChange={(e) => handlePayoffChange('perDiem', parseFloat(e.target.value) || 0)}
                        InputProps={{ startAdornment: '$' }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Good Through Date"
                        type="date"
                        value={tradeData.tradeVehicle.payoffInfo.goodThroughDate || ''}
                        onChange={(e) => handlePayoffChange('goodThroughDate', e.target.value)}
                        InputLabelProps={{ shrink: true }}
                      />
                    </Grid>
                  </Grid>
                )}
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>

      {/* Custom Adjustment Dialog */}
      <Dialog open={adjustmentDialog} onClose={() => setAdjustmentDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Custom Adjustment</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Reason"
            value={newAdjustment.reason}
            onChange={(e) => setNewAdjustment(prev => ({ ...prev, reason: e.target.value }))}
            sx={{ mt: 1, mb: 2 }}
          />
          <TextField
            fullWidth
            label="Amount"
            type="number"
            value={newAdjustment.amount}
            onChange={(e) => setNewAdjustment(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
            InputProps={{ startAdornment: '$' }}
            helperText="Use negative values for deductions"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAdjustmentDialog(false)}>Cancel</Button>
          <Button 
            onClick={addCustomAdjustment}
            variant="contained"
            disabled={!newAdjustment.reason || newAdjustment.amount === 0}
            sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
          >
            Add Adjustment
          </Button>
        </DialogActions>
      </Dialog>

      {/* Photo Dialog */}
      <Dialog open={photoDialog} onClose={() => setPhotoDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            Vehicle Photos
            <IconButton onClick={() => setPhotoDialog(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Photo capture functionality will be integrated with camera/upload components
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <PhotoIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />
                <Typography variant="subtitle2">Exterior Photos</Typography>
                <Typography variant="caption" color="text.secondary">
                  {tradeData.photos.exterior.length} photos
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <PhotoIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />
                <Typography variant="subtitle2">Interior Photos</Typography>
                <Typography variant="caption" color="text.secondary">
                  {tradeData.photos.interior.length} photos
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <PhotoIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />
                <Typography variant="subtitle2">Damage Photos</Typography>
                <Typography variant="caption" color="text.secondary">
                  {tradeData.photos.damage.length} photos
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TradeAppraisalSection;
