import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  Typography,
  Box,
  Chip,
  Badge,
  IconButton,
  Tooltip,
  Stack,
} from '@mui/material';
import {
  Photo as PhotoIcon,
  Edit as EditIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
  Visibility as ViewIcon,
  Groups as TeamIcon,
  DirectionsCar as CarIcon,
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
}

interface InventoryGridProps {
  vehicles: Vehicle[];
  selectedVehicles: number[];
  onSelectAll: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectVehicle: (id: number) => void;
}

export const InventoryGrid: React.FC<InventoryGridProps> = ({
  vehicles,
  selectedVehicles,
  onSelectAll,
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

  return (
    <TableContainer component={Paper}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox">
              <Checkbox
                checked={selectedVehicles.length === vehicles.length}
                indeterminate={selectedVehicles.length > 0 && selectedVehicles.length < vehicles.length}
                onChange={onSelectAll}
              />
            </TableCell>
            <TableCell>Stock #</TableCell>
            <TableCell>Vehicle</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Days</TableCell>
            <TableCell>Cost</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Market</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Profit</TableCell>
            <TableCell>Activity</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {vehicles.map((vehicle) => (
            <TableRow
              key={vehicle.id}
              hover
              selected={selectedVehicles.includes(vehicle.id)}
            >
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selectedVehicles.includes(vehicle.id)}
                  onChange={() => onSelectVehicle(vehicle.id)}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {vehicle.stockNumber}
                </Typography>
                <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 11 }}>
                  {vehicle.vin}
                </Typography>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Badge badgeContent={vehicle.photos} color="primary">
                    <PhotoIcon sx={{ fontSize: 20, color: '#6B7280' }} />
                  </Badge>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {vehicle.year} {vehicle.make} {vehicle.model}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6B7280' }}>
                      {vehicle.trim} • {vehicle.color} • {vehicle.mileage.toLocaleString()} mi
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={vehicle.status}
                  size="small"
                  sx={{
                    bgcolor: vehicle.status === 'In Stock' ? '#DCFCE7' : 
                            vehicle.status === 'In Transit' ? '#FEF3C7' : 
                            vehicle.status === 'On Hold' ? '#FEE2E2' : '#F3F4F6',
                    color: vehicle.status === 'In Stock' ? '#166534' : 
                          vehicle.status === 'In Transit' ? '#92400E' : 
                          vehicle.status === 'On Hold' ? '#991B1B' : '#374151',
                  }}
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: getAgingColor(vehicle.daysInInventory),
                    }}
                  />
                  <Typography variant="body2">
                    {vehicle.daysInInventory}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  ${vehicle.cost.toLocaleString()}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  ${vehicle.internetPrice.toLocaleString()}
                </Typography>
                {vehicle.priceChanges > 0 && (
                  <Typography variant="caption" sx={{ color: '#6B7280' }}>
                    {vehicle.priceChanges} changes
                  </Typography>
                )}
              </TableCell>
              <TableCell>
                <Chip
                  label={vehicle.marketPosition}
                  size="small"
                  sx={{
                    bgcolor: getMarketPositionColor(vehicle.marketPosition) + '20',
                    color: getMarketPositionColor(vehicle.marketPosition),
                    fontWeight: 600,
                  }}
                />
              </TableCell>
              <TableCell>
                <Typography variant="caption">
                  {vehicle.location}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#10B981' }}>
                  ${vehicle.grossProfit.toLocaleString()}
                </Typography>
                <Typography variant="caption" sx={{ color: '#6B7280' }}>
                  {vehicle.margin}%
                </Typography>
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={0.5}>
                  <Tooltip title="Views">
                    <Chip label={vehicle.views} size="small" icon={<ViewIcon sx={{ fontSize: 14 }} />} />
                  </Tooltip>
                  <Tooltip title="Leads">
                    <Chip label={vehicle.leads} size="small" icon={<TeamIcon sx={{ fontSize: 14 }} />} />
                  </Tooltip>
                  <Tooltip title="Test Drives">
                    <Chip label={vehicle.testDrives} size="small" icon={<CarIcon sx={{ fontSize: 14 }} />} />
                  </Tooltip>
                </Stack>
              </TableCell>
              <TableCell>
                <IconButton size="small">
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small">
                  <ShareIcon fontSize="small" />
                </IconButton>
                <IconButton size="small">
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
