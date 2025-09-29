import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Paper,
  Chip,
  IconButton,
  Button,
  ButtonGroup,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Rating,
  Tooltip,
  Badge,
  Alert,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
  useTheme,
  CardMedia,
  CardActions,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  DirectionsCar as CarIcon,
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Timer as TimerIcon,
  LocalOffer as PriceIcon,
  Photo as PhotoIcon,
  Edit as EditIcon,
  Share as ShareIcon,
  Upload as UploadIcon,
  Print as PrintIcon,
  Warning as WarningIcon,
  LocationOn as LocationIcon,
  Psychology as AiIcon,
  Visibility as ViewIcon,
  Groups as TeamIcon,
  Sync as SyncIcon,
  QrCode as QrCodeIcon,
  Mic as MicIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import { InventoryStats } from './components/InventoryStats';
import { InventoryGrid } from './components/InventoryGrid';
import { InventoryCards } from './components/InventoryCards';
import { InventoryFilters } from './components/InventoryFilters';
import { mockInventoryData } from './mockData';

const AdvancedInventoryManagement: React.FC = () => {
  const theme = useTheme();
  const [viewMode, setViewMode] = useState<'grid' | 'card'>('card');
  const [selectedVehicles, setSelectedVehicles] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    type: 'all',
    status: 'all',
    priceRange: [0, 100000],
    daysInInventory: [0, 365],
    marketPosition: 'all',
  });

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelectedVehicles(mockInventoryData.vehicles.map(v => v.id));
    } else {
      setSelectedVehicles([]);
    }
  };

  const handleSelectVehicle = (id: number) => {
    setSelectedVehicles(prev =>
      prev.includes(id) 
        ? prev.filter(v => v !== id)
        : [...prev, id]
    );
  };

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#F8FAFC',
      overflow: 'hidden',
    }}>
      {/* Header with KPIs */}
      <InventoryStats stats={mockInventoryData.stats} />

      {/* Toolbar */}
      <Box sx={{ 
        p: 2, 
        display: 'flex', 
        gap: 2, 
        alignItems: 'center',
        borderBottom: '1px solid #E5E7EB',
        bgcolor: 'white',
      }}>
        {/* Search Bar */}
        <TextField
          placeholder="Search by VIN, Stock #, or speak naturally..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ flex: 1, maxWidth: 400 }}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton size="small">
                  <MicIcon />
                </IconButton>
                <IconButton size="small">
                  <QrCodeIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Filter Button */}
        <Button
          variant="outlined"
          startIcon={<FilterIcon />}
          onClick={() => setFilterOpen(!filterOpen)}
          sx={{ borderColor: '#E5E7EB' }}
        >
          Filters
          {selectedVehicles.length > 0 && (
            <Chip label={selectedVehicles.length} size="small" sx={{ ml: 1, height: 20 }} />
          )}
        </Button>

        {/* View Toggle */}
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(e, newMode) => newMode && setViewMode(newMode)}
          size="small"
        >
          <ToggleButton value="grid">
            <ViewListIcon />
          </ToggleButton>
          <ToggleButton value="card">
            <ViewModuleIcon />
          </ToggleButton>
        </ToggleButtonGroup>

        {/* Bulk Actions */}
        {selectedVehicles.length > 0 && (
          <ButtonGroup variant="outlined" size="small">
            <Button startIcon={<EditIcon />}>
              Edit ({selectedVehicles.length})
            </Button>
            <Button startIcon={<PriceIcon />}>
              Price
            </Button>
            <Button startIcon={<ShareIcon />}>
              Export
            </Button>
            <Button startIcon={<PrintIcon />}>
              Print
            </Button>
          </ButtonGroup>
        )}

        <Box sx={{ flex: 1 }} />

        {/* Quick Actions */}
        <Button
          variant="contained"
          startIcon={<UploadIcon />}
          sx={{ bgcolor: '#8B5CF6' }}
        >
          Add Vehicle
        </Button>
        <IconButton>
          <SyncIcon />
        </IconButton>
        <IconButton>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Filter Sidebar */}
        {filterOpen && (
          <InventoryFilters 
            filters={filters} 
            onFilterChange={setFilters}
          />
        )}

        {/* Main Content */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* AI Insights Bar */}
          <Box sx={{ p: 2, bgcolor: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <AiIcon sx={{ color: '#666666' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#666666' }}>
                AI Insights:
              </Typography>
              {mockInventoryData.aiInsights.map((insight, index) => (
                <Chip
                  key={index}
                  icon={insight.type === 'risk' ? <WarningIcon /> : <TrendingUpIcon />}
                  label={insight.title}
                  onClick={() => {}}
                  sx={{ bgcolor: 'white' }}
                />
              ))}
            </Stack>
          </Box>

          {/* Vehicle List/Grid */}
          <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
            {viewMode === 'grid' ? (
              <InventoryGrid
                vehicles={mockInventoryData.vehicles}
                selectedVehicles={selectedVehicles}
                onSelectAll={handleSelectAll}
                onSelectVehicle={handleSelectVehicle}
              />
            ) : (
              <InventoryCards
                vehicles={mockInventoryData.vehicles}
                selectedVehicles={selectedVehicles}
                onSelectVehicle={handleSelectVehicle}
              />
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AdvancedInventoryManagement;
