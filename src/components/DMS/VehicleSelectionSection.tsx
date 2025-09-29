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
  ImageList,
  ImageListItem,
} from '@mui/material';
import {
  DirectionsCar as CarIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  PhotoLibrary as PhotoIcon,
  Assessment as ReportIcon,
  TrendingUp as PricingIcon,
  Inventory as InventoryIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { VehicleSelection } from '../../types/aiDms';

interface VehicleSelectionSectionProps {
  data: VehicleSelection;
  onChange: (updates: Partial<VehicleSelection>) => void;
  onValidationChange: (errors: string[]) => void;
}

// Mock inventory data
const mockInventory = [
  {
    stockNumber: 'A12345',
    vin: '1HGBH41JXMN109186',
    year: 2023,
    make: 'Honda',
    model: 'Accord',
    trim: 'EX-L',
    mileage: 15420,
    condition: 'Used' as const,
    color: { exterior: 'Pearl White', interior: 'Black Leather' },
    pricing: { msrp: 32000, invoicePrice: 29500, askingPrice: 31200, salePrice: 30800, holdback: 500 },
    location: { lot: 'Main', row: 'B', spot: '15' },
  },
  {
    stockNumber: 'B67890',
    vin: '2T1BURHE0JC123456',
    year: 2024,
    make: 'Toyota',
    model: 'Camry',
    trim: 'XLE',
    mileage: 8750,
    condition: 'Used' as const,
    color: { exterior: 'Midnight Black', interior: 'Beige Cloth' },
    pricing: { msrp: 34500, invoicePrice: 31800, askingPrice: 33900, salePrice: 33200, holdback: 750 },
    location: { lot: 'North', row: 'A', spot: '8' },
  },
  {
    stockNumber: 'C11111',
    vin: '3VWD07AJ8EM123789',
    year: 2024,
    make: 'Volkswagen',
    model: 'Jetta',
    trim: 'S',
    mileage: 0,
    condition: 'New' as const,
    color: { exterior: 'Pure White', interior: 'Black Cloth' },
    pricing: { msrp: 24190, invoicePrice: 22500, askingPrice: 24190, salePrice: 23500, holdback: 400 },
    location: { lot: 'New Car', row: 'C', spot: '22' },
  },
];

const VehicleSelectionSection: React.FC<VehicleSelectionSectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [searchFilters, setSearchFilters] = useState({
    make: '',
    model: '',
    yearMin: '',
    yearMax: '',
    priceMin: '',
    priceMax: '',
    condition: '',
  });
  const [filteredInventory, setFilteredInventory] = useState(mockInventory);
  const [vinLookupDialog, setVinLookupDialog] = useState(false);
  const [vinInput, setVinInput] = useState('');
  const [vinDecoding, setVinDecoding] = useState(false);
  const [marketPricing, setMarketPricing] = useState<any>(null);
  const [vehiclePhotos, setVehiclePhotos] = useState<string[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Initialize with defaults
  const vehicleData = useMemo(() => ({
    selectedVehicle: data.selectedVehicle || null,
    connectedSystems: {
      inventorySource: 'DMS Integration',
      pricingSource: 'KBB/Edmunds',
      marketplaceIntegrations: [
        { appId: 'autotrader', appName: 'AutoTrader', dataSync: true, lastSyncTime: new Date().toISOString() },
        { appId: 'cars.com', appName: 'Cars.com', dataSync: true, lastSyncTime: new Date().toISOString() },
      ],
      ...data.connectedSystems,
    },
    vehicleHistory: data.vehicleHistory || null,
  }), [data]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    if (!vehicleData.selectedVehicle) {
      errors.push('Vehicle selection is required');
    }
    setValidationErrors(errors);
    onValidationChange(errors);
  }, [vehicleData, onValidationChange]);

  // Filter inventory based on search criteria
  useEffect(() => {
    let filtered = [...mockInventory];
    
    if (searchFilters.make) {
      filtered = filtered.filter(v => v.make.toLowerCase().includes(searchFilters.make.toLowerCase()));
    }
    if (searchFilters.model) {
      filtered = filtered.filter(v => v.model.toLowerCase().includes(searchFilters.model.toLowerCase()));
    }
    if (searchFilters.yearMin) {
      filtered = filtered.filter(v => v.year >= parseInt(searchFilters.yearMin));
    }
    if (searchFilters.yearMax) {
      filtered = filtered.filter(v => v.year <= parseInt(searchFilters.yearMax));
    }
    if (searchFilters.priceMin) {
      filtered = filtered.filter(v => v.pricing.askingPrice >= parseInt(searchFilters.priceMin));
    }
    if (searchFilters.priceMax) {
      filtered = filtered.filter(v => v.pricing.askingPrice <= parseInt(searchFilters.priceMax));
    }
    if (searchFilters.condition) {
      filtered = filtered.filter(v => v.condition === searchFilters.condition);
    }
    
    setFilteredInventory(filtered);
  }, [searchFilters]);

  const handleVehicleSelect = (vehicle: any) => {
    const updates = {
      ...vehicleData,
      selectedVehicle: vehicle,
    };
    onChange(updates);
    
    // Simulate market pricing lookup
    setTimeout(() => {
      setMarketPricing({
        kbb: { trade: vehicle.pricing.salePrice * 0.85, retail: vehicle.pricing.salePrice * 1.1 },
        edmunds: { trade: vehicle.pricing.salePrice * 0.83, retail: vehicle.pricing.salePrice * 1.12 },
        nada: { trade: vehicle.pricing.salePrice * 0.87, retail: vehicle.pricing.salePrice * 1.08 },
      });
    }, 1000);

    // Simulate photo loading
    setVehiclePhotos([
      '/api/placeholder/400/300',
      '/api/placeholder/400/300',
      '/api/placeholder/400/300',
      '/api/placeholder/400/300',
    ]);
  };

  const handleVinLookup = async () => {
    if (!vinInput || vinInput.length !== 17) return;
    
    setVinDecoding(true);
    
    // Simulate VIN decode
    setTimeout(() => {
      const mockVehicle = {
        stockNumber: 'VIN-' + Date.now(),
        vin: vinInput,
        year: 2023,
        make: 'Ford',
        model: 'F-150',
        trim: 'XLT',
        mileage: 25000,
        condition: 'Used' as const,
        color: { exterior: 'Oxford White', interior: 'Black Cloth' },
        pricing: { msrp: 45000, invoicePrice: 42000, askingPrice: 44500, salePrice: 43800, holdback: 800 },
        location: { lot: 'Used', row: 'D', spot: '5' },
      };
      
      handleVehicleSelect(mockVehicle);
      setVinDecoding(false);
      setVinLookupDialog(false);
      setVinInput('');
    }, 2000);
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'New': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'Certified': return { bgcolor: '#dbeafe', color: '#1e40af' };
      case 'Used': return { bgcolor: '#fef3c7', color: '#92400e' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  return (
    <Box>
      {validationErrors.length > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please select a vehicle to continue
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Search Filters */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SearchIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Vehicle Search
                </Typography>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    label="Make"
                    value={searchFilters.make}
                    onChange={(e) => setSearchFilters(prev => ({ ...prev, make: e.target.value }))}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    label="Model"
                    value={searchFilters.model}
                    onChange={(e) => setSearchFilters(prev => ({ ...prev, model: e.target.value }))}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    label="Year Min"
                    type="number"
                    value={searchFilters.yearMin}
                    onChange={(e) => setSearchFilters(prev => ({ ...prev, yearMin: e.target.value }))}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    label="Year Max"
                    type="number"
                    value={searchFilters.yearMax}
                    onChange={(e) => setSearchFilters(prev => ({ ...prev, yearMax: e.target.value }))}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <FormControl fullWidth>
                    <InputLabel>Condition</InputLabel>
                    <Select
                      value={searchFilters.condition}
                      label="Condition"
                      onChange={(e) => setSearchFilters(prev => ({ ...prev, condition: e.target.value }))}
                    >
                      <MenuItem value="">All</MenuItem>
                      <MenuItem value="New">New</MenuItem>
                      <MenuItem value="Certified">Certified</MenuItem>
                      <MenuItem value="Used">Used</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => setVinLookupDialog(true)}
                    sx={{ height: '56px' }}
                  >
                    VIN Lookup
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Inventory Results */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <InventoryIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Available Inventory ({filteredInventory.length})
                  </Typography>
                </Box>
                <IconButton onClick={() => window.location.reload()}>
                  <RefreshIcon />
                </IconButton>
              </Box>

              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                      <TableCell sx={{ fontWeight: 600 }}>Stock #</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Vehicle</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Condition</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Mileage</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredInventory.map((vehicle) => (
                      <TableRow 
                        key={vehicle.stockNumber}
                        hover
                        sx={{ 
                          backgroundColor: vehicleData.selectedVehicle?.stockNumber === vehicle.stockNumber ? '#f3f4f6' : 'inherit',
                          cursor: 'pointer',
                        }}
                        onClick={() => handleVehicleSelect(vehicle)}
                      >
                        <TableCell>{vehicle.stockNumber}</TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {vehicle.year} {vehicle.make} {vehicle.model}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {vehicle.trim} • {vehicle.color.exterior}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={vehicle.condition}
                            size="small"
                            sx={{
                              ...getConditionColor(vehicle.condition),
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>
                        <TableCell>{vehicle.mileage.toLocaleString()}</TableCell>
                        <TableCell>${vehicle.pricing.askingPrice.toLocaleString()}</TableCell>
                        <TableCell>{vehicle.location.lot} {vehicle.location.row}-{vehicle.location.spot}</TableCell>
                        <TableCell>
                          <Button
                            size="small"
                            variant={vehicleData.selectedVehicle?.stockNumber === vehicle.stockNumber ? 'contained' : 'outlined'}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVehicleSelect(vehicle);
                            }}
                            sx={{
                              backgroundColor: vehicleData.selectedVehicle?.stockNumber === vehicle.stockNumber ? '#8b5cf6' : 'transparent',
                              '&:hover': {
                                backgroundColor: vehicleData.selectedVehicle?.stockNumber === vehicle.stockNumber ? '#7c3aed' : '#f8fafc',
                              }
                            }}
                          >
                            {vehicleData.selectedVehicle?.stockNumber === vehicle.stockNumber ? 'Selected' : 'Select'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Selected Vehicle Details */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CarIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Selected Vehicle
                </Typography>
              </Box>

              {vehicleData.selectedVehicle ? (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {vehicleData.selectedVehicle.year} {vehicleData.selectedVehicle.make} {vehicleData.selectedVehicle.model}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {vehicleData.selectedVehicle.trim} • Stock #{vehicleData.selectedVehicle.stockNumber}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">VIN</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{vehicleData.selectedVehicle.vin}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">Mileage</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{vehicleData.selectedVehicle.mileage.toLocaleString()}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">Exterior</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{vehicleData.selectedVehicle.color.exterior}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">Interior</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{vehicleData.selectedVehicle.color.interior}</Typography>
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 2 }} />

                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Pricing</Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">MSRP</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>${vehicleData.selectedVehicle.pricing.msrp.toLocaleString()}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">Sale Price</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#16a34a' }}>${vehicleData.selectedVehicle.pricing.salePrice.toLocaleString()}</Typography>
                    </Grid>
                  </Grid>

                  {marketPricing && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Market Pricing</Typography>
                      <Grid container spacing={1}>
                        <Grid item xs={4}>
                          <Typography variant="caption" color="text.secondary">KBB Trade</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>${marketPricing.kbb.trade.toLocaleString()}</Typography>
                        </Grid>
                        <Grid item xs={4}>
                          <Typography variant="caption" color="text.secondary">Edmunds</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>${marketPricing.edmunds.trade.toLocaleString()}</Typography>
                        </Grid>
                        <Grid item xs={4}>
                          <Typography variant="caption" color="text.secondary">NADA</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>${marketPricing.nada.trade.toLocaleString()}</Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  )}

                  <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                    <Button size="small" startIcon={<PhotoIcon />} disabled>
                      Photos ({vehiclePhotos.length})
                    </Button>
                    <Button size="small" startIcon={<ReportIcon />} disabled>
                      History Report
                    </Button>
                  </Box>
                </Box>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <CarIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 2 }} />
                  <Typography variant="body2" color="text.secondary">
                    No vehicle selected. Choose a vehicle from the inventory list.
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Connected Systems */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Connected Systems & Integrations
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 2, border: '1px solid #e2e8f0', borderRadius: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Inventory Source</Typography>
                    <Typography variant="body2" color="text.secondary">{vehicleData.connectedSystems.inventorySource}</Typography>
                    <Chip label="Connected" size="small" sx={{ mt: 1, bgcolor: '#dcfce7', color: '#166534' }} />
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 2, border: '1px solid #e2e8f0', borderRadius: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Pricing Source</Typography>
                    <Typography variant="body2" color="text.secondary">{vehicleData.connectedSystems.pricingSource}</Typography>
                    <Chip label="Synced" size="small" sx={{ mt: 1, bgcolor: '#dbeafe', color: '#1e40af' }} />
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 2, border: '1px solid #e2e8f0', borderRadius: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Marketplace Apps</Typography>
                    <Typography variant="body2" color="text.secondary">{vehicleData.connectedSystems.marketplaceIntegrations.length} integrations</Typography>
                    <Chip label="Active" size="small" sx={{ mt: 1, bgcolor: '#fef3c7', color: '#92400e' }} />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* VIN Lookup Dialog */}
      <Dialog open={vinLookupDialog} onClose={() => setVinLookupDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            VIN Decoder Lookup
            <IconButton onClick={() => setVinLookupDialog(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Enter 17-digit VIN"
            value={vinInput}
            onChange={(e) => setVinInput(e.target.value.toUpperCase())}
            placeholder="1HGBH41JXMN109186"
            inputProps={{ maxLength: 17 }}
            sx={{ mt: 1 }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            VIN will be decoded to retrieve vehicle specifications and history
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setVinLookupDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleVinLookup}
            variant="contained"
            disabled={vinInput.length !== 17 || vinDecoding}
            sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
          >
            {vinDecoding ? 'Decoding...' : 'Decode VIN'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default VehicleSelectionSection;
