import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Box,
  Chip,
  IconButton,
  Badge,
  Rating,
  Checkbox,
  Button,
  LinearProgress,
} from '@mui/material';
import {
  Photo as PhotoIcon,
  Edit as EditIcon,
  Share as ShareIcon,
  Visibility as ViewIcon,
  Groups as TeamIcon,
  DirectionsCar as CarIcon,
  LocationOn as LocationIcon,
  LocalOffer as PriceIcon,
  Speed as SpeedIcon,
  Star as StarIcon,
} from '@mui/icons-material';

interface Vehicle {
  id: number;
  stockNumber: string;
  vin: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  status: string;
  daysInInventory: number;
  cost: number;
  listPrice: number;
  internetPrice: number;
  marketPosition: string;
  photos: number;
  location: string;
  grossProfit: number;
  margin: number;
  priceChanges: number;
  views: number;
  leads: number;
  testDrives: number;
  conditionScore: number;
  certified: boolean;
  color: string;
  mileage: number;
  type: string;
  fuel: string;
  drivetrain: string;
  image: string;
}

interface InventoryCardsProps {
  vehicles: Vehicle[];
  selectedVehicles: number[];
  onSelectVehicle: (id: number) => void;
}

export const InventoryCards: React.FC<InventoryCardsProps> = ({
  vehicles,
  selectedVehicles,
  onSelectVehicle,
}) => {
  const getMarketPositionColor = (position: string) => {
    switch (position) {
      case 'Great': return '#10B981';
      case 'Good': return '#3B82F6';
      case 'Fair': return '#F59E0B';
      case 'High': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getAgingColor = (days: number) => {
    if (days <= 30) return '#10B981';
    if (days <= 60) return '#F59E0B';
    if (days <= 90) return '#F97316';
    return '#EF4444';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock': return { bg: '#DCFCE7', text: '#166534' };
      case 'In Transit': return { bg: '#FEF3C7', text: '#92400E' };
      case 'On Hold': return { bg: '#FEE2E2', text: '#991B1B' };
      case 'Sold': return { bg: '#E0E7FF', text: '#3730A3' };
      default: return { bg: '#F3F4F6', text: '#374151' };
    }
  };

  return (
    <Grid container spacing={2}>
      {vehicles.map((vehicle) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={vehicle.id}>
          <Card 
            sx={{ 
              height: '100%', 
              position: 'relative',
              border: selectedVehicles.includes(vehicle.id) ? '2px solid #8B5CF6' : '1px solid #E5E7EB',
              transition: 'all 0.2s',
              '&:hover': {
                boxShadow: 3,
                transform: 'translateY(-2px)',
              }
            }}
          >
            {/* Selection Checkbox */}
            <Box sx={{ position: 'absolute', top: 8, left: 8, zIndex: 1 }}>
              <Checkbox
                checked={selectedVehicles.includes(vehicle.id)}
                onChange={() => onSelectVehicle(vehicle.id)}
                sx={{ 
                  bgcolor: 'white', 
                  borderRadius: 1,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' }
                }}
              />
            </Box>

            {/* Photo Count Badge */}
            <Badge
              badgeContent={vehicle.photos}
              color="primary"
              sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}
            >
              <PhotoIcon sx={{ fontSize: 24, color: 'white' }} />
            </Badge>

            {/* Vehicle Image Container */}
            <Box sx={{ position: 'relative' }}>
              <CardMedia
                component="img"
                height="180"
                image={vehicle.image}
                alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                sx={{
                  objectFit: 'cover',
                }}
              />
              
              {/* Status Badge */}
              <Chip
                label={vehicle.status}
                size="small"
                sx={{
                  position: 'absolute',
                  bottom: 8,
                  left: 8,
                  bgcolor: getStatusColor(vehicle.status).bg,
                  color: getStatusColor(vehicle.status).text,
                  fontWeight: 600,
                }}
              />

              {/* Days Badge */}
              <Chip
                label={`${vehicle.daysInInventory} days`}
                size="small"
                sx={{
                  position: 'absolute',
                  bottom: 8,
                  right: 8,
                  bgcolor: 'white',
                  color: getAgingColor(vehicle.daysInInventory),
                  fontWeight: 600,
                  borderLeft: `3px solid ${getAgingColor(vehicle.daysInInventory)}`,
                }}
              />
            </Box>

            <CardContent sx={{ pb: 1 }}>
              {/* Vehicle Details */}
              <Box sx={{ mb: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {vehicle.trim} • {vehicle.color}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Stock: {vehicle.stockNumber} • {vehicle.mileage.toLocaleString()} mi
                </Typography>
              </Box>

              {/* Type and Certification */}
              <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                <Chip 
                  label={vehicle.type} 
                  size="small"
                  sx={{ 
                    bgcolor: vehicle.type === 'New' ? '#DBEAFE' : '#F3E8FF',
                    color: vehicle.type === 'New' ? '#1E40AF' : '#7C3AED',
                  }}
                />
                {vehicle.certified && (
                  <Chip 
                    label="Certified" 
                    size="small" 
                    icon={<StarIcon sx={{ fontSize: 14 }} />}
                    sx={{ bgcolor: '#FEF3C7', color: '#92400E' }}
                  />
                )}
                <Chip 
                  label={vehicle.fuel} 
                  size="small"
                  sx={{ bgcolor: '#E5E7EB', color: '#374151' }}
                />
              </Box>

              {/* Pricing */}
              <Box sx={{ mb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#111827' }}>
                    ${vehicle.internetPrice.toLocaleString()}
                  </Typography>
                  <Chip
                    label={vehicle.marketPosition}
                    size="small"
                    sx={{
                      bgcolor: getMarketPositionColor(vehicle.marketPosition) + '20',
                      color: getMarketPositionColor(vehicle.marketPosition),
                      fontWeight: 600,
                    }}
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" sx={{ color: '#6B7280' }}>
                    Profit: ${vehicle.grossProfit.toLocaleString()} ({vehicle.margin}%)
                  </Typography>
                  {vehicle.priceChanges > 0 && (
                    <Typography variant="caption" sx={{ color: '#F59E0B' }}>
                      {vehicle.priceChanges} price changes
                    </Typography>
                  )}
                </Box>
              </Box>

              {/* Location */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                <LocationIcon sx={{ fontSize: 14, color: '#6B7280' }} />
                <Typography variant="caption" sx={{ color: '#6B7280' }}>
                  {vehicle.location}
                </Typography>
              </Box>

              {/* Activity Metrics */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <ViewIcon sx={{ fontSize: 14, color: '#6B7280' }} />
                  <Typography variant="caption">{vehicle.views}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <TeamIcon sx={{ fontSize: 14, color: '#6B7280' }} />
                  <Typography variant="caption">{vehicle.leads}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <CarIcon sx={{ fontSize: 14, color: '#6B7280' }} />
                  <Typography variant="caption">{vehicle.testDrives}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <StarIcon sx={{ fontSize: 14, color: '#6B7280' }} />
                  <Typography variant="caption">{vehicle.conditionScore}</Typography>
                </Box>
              </Box>

              {/* Performance Bar */}
              <Box>
                <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 10 }}>
                  Lead Conversion
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={(vehicle.testDrives / vehicle.leads) * 100 || 0}
                  sx={{ 
                    height: 4, 
                    bgcolor: '#E5E7EB',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#8B5CF6',
                    }
                  }}
                />
              </Box>
            </CardContent>

            <CardActions sx={{ px: 2, pb: 2 }}>
              <Button size="small" startIcon={<EditIcon />}>
                Edit
              </Button>
              <Button size="small" startIcon={<PriceIcon />}>
                Price
              </Button>
              <Button size="small" startIcon={<ShareIcon />}>
                Share
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
