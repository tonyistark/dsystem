import React from 'react';
import {
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Divider,
  Button,
  Autocomplete,
  TextField,
  Box,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Clear as ClearIcon,
  Search as SearchIcon,
} from '@mui/icons-material';

interface Filters {
  type: string;
  status: string;
  priceRange: number[];
  daysInInventory: number[];
  marketPosition: string;
}

interface InventoryFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

const makeOptions = [
  'Honda', 'Toyota', 'Ford', 'Chevrolet', 'Nissan', 'Hyundai', 'Kia',
  'Mazda', 'Subaru', 'Volkswagen', 'BMW', 'Mercedes-Benz', 'Audi',
  'Lexus', 'Acura', 'Infiniti', 'Tesla', 'Jeep', 'Ram', 'GMC',
];

const bodyStyleOptions = [
  'Sedan', 'SUV', 'Truck', 'Coupe', 'Hatchback', 'Convertible',
  'Wagon', 'Van', 'Minivan', 'Crossover',
];

const colorOptions = [
  'White', 'Black', 'Silver', 'Gray', 'Red', 'Blue', 'Green',
  'Brown', 'Beige', 'Gold', 'Orange', 'Yellow', 'Purple',
];

const fuelTypeOptions = [
  'Gas', 'Hybrid', 'Electric', 'Diesel', 'Plug-in Hybrid', 'Flex Fuel',
];

export const InventoryFilters: React.FC<InventoryFiltersProps> = ({
  filters,
  onFilterChange,
}) => {
  const [expandedSections, setExpandedSections] = React.useState({
    vehicle: true,
    status: true,
    pricing: true,
    performance: false,
    features: false,
  });

  const handleSectionToggle = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }));
  };

  const formatPrice = (value: number) => {
    return `$${(value / 1000).toFixed(0)}k`;
  };

  return (
    <Paper sx={{ width: 300, borderRight: '1px solid #E5E7EB', height: '100%', overflow: 'auto' }}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Filters
          </Typography>
          <Button
            size="small"
            startIcon={<ClearIcon />}
            onClick={() => onFilterChange({
              type: 'all',
              status: 'all',
              priceRange: [0, 100000],
              daysInInventory: [0, 365],
              marketPosition: 'all',
            })}
          >
            Clear All
          </Button>
        </Box>

        {/* Quick Filters */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" sx={{ color: '#6B7280', fontWeight: 600 }}>
            QUICK FILTERS
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            <Chip label="New Arrivals" size="small" onClick={() => {}} />
            <Chip label="Under $30k" size="small" onClick={() => {}} />
            <Chip label="Electric" size="small" onClick={() => {}} />
            <Chip label="Certified" size="small" onClick={() => {}} />
            <Chip label="Hot Deals" size="small" onClick={() => {}} />
            <Chip label="Aging Stock" size="small" onClick={() => {}} />
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Vehicle Attributes */}
        <Accordion 
          expanded={expandedSections.vehicle}
          onChange={() => handleSectionToggle('vehicle')}
          elevation={0}
          sx={{ '&:before': { display: 'none' } }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Vehicle Attributes
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0 }}>
            {/* Vehicle Type */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Vehicle Type</InputLabel>
              <Select
                value={filters.type}
                onChange={(e) => onFilterChange({ ...filters, type: e.target.value })}
                label="Vehicle Type"
              >
                <MenuItem value="all">All Types</MenuItem>
                <MenuItem value="new">New</MenuItem>
                <MenuItem value="used">Used</MenuItem>
                <MenuItem value="certified">Certified Pre-Owned</MenuItem>
              </Select>
            </FormControl>

            {/* Make */}
            <Autocomplete
              multiple
              options={makeOptions}
              size="small"
              renderInput={(params) => (
                <TextField {...params} label="Make" placeholder="Select makes..." />
              )}
              sx={{ mb: 2 }}
            />

            {/* Body Style */}
            <Autocomplete
              multiple
              options={bodyStyleOptions}
              size="small"
              renderInput={(params) => (
                <TextField {...params} label="Body Style" placeholder="Select styles..." />
              )}
              sx={{ mb: 2 }}
            />

            {/* Year Range */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                Year Range
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                <TextField size="small" placeholder="Min" type="number" />
                <TextField size="small" placeholder="Max" type="number" />
              </Box>
            </Box>

            {/* Mileage Range */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                Mileage Range
              </Typography>
              <Slider
                defaultValue={[0, 100000]}
                max={200000}
                step={5000}
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `${(value / 1000).toFixed(0)}k mi`}
              />
            </Box>

            {/* Fuel Type */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Fuel Type</InputLabel>
              <Select label="Fuel Type">
                <MenuItem value="all">All</MenuItem>
                {fuelTypeOptions.map(fuel => (
                  <MenuItem key={fuel} value={fuel}>{fuel}</MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Drivetrain */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Drivetrain</InputLabel>
              <Select label="Drivetrain">
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="fwd">FWD</MenuItem>
                <MenuItem value="rwd">RWD</MenuItem>
                <MenuItem value="awd">AWD</MenuItem>
                <MenuItem value="4wd">4WD</MenuItem>
              </Select>
            </FormControl>

            {/* Colors */}
            <Autocomplete
              multiple
              options={colorOptions}
              size="small"
              renderInput={(params) => (
                <TextField {...params} label="Colors" placeholder="Select colors..." />
              )}
            />
          </AccordionDetails>
        </Accordion>

        {/* Inventory Status */}
        <Accordion 
          expanded={expandedSections.status}
          onChange={() => handleSectionToggle('status')}
          elevation={0}
          sx={{ '&:before': { display: 'none' } }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Inventory Status
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0 }}>
            {/* Status */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.status}
                onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
                label="Status"
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="instock">In Stock</MenuItem>
                <MenuItem value="intransit">In Transit</MenuItem>
                <MenuItem value="sold">Sold</MenuItem>
                <MenuItem value="onhold">On Hold</MenuItem>
                <MenuItem value="inservice">In Service</MenuItem>
              </Select>
            </FormControl>

            {/* Days in Inventory */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                Days in Inventory
              </Typography>
              <Slider
                value={filters.daysInInventory}
                onChange={(e, newValue) => onFilterChange({ ...filters, daysInInventory: newValue as number[] })}
                valueLabelDisplay="auto"
                max={365}
                marks={[
                  { value: 0, label: '0' },
                  { value: 30, label: '30' },
                  { value: 60, label: '60' },
                  { value: 90, label: '90' },
                  { value: 365, label: '365+' },
                ]}
              />
            </Box>

            {/* Location */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Location</InputLabel>
              <Select label="Location">
                <MenuItem value="all">All Locations</MenuItem>
                <MenuItem value="lot">Main Lot</MenuItem>
                <MenuItem value="showroom">Showroom</MenuItem>
                <MenuItem value="service">Service Department</MenuItem>
                <MenuItem value="offsite">Off-Site Storage</MenuItem>
              </Select>
            </FormControl>

            {/* Recon Status */}
            <FormControl fullWidth size="small">
              <InputLabel>Recon Status</InputLabel>
              <Select label="Recon Status">
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="needs">Needs Recon</MenuItem>
                <MenuItem value="in">In Recon</MenuItem>
                <MenuItem value="ready">Retail Ready</MenuItem>
              </Select>
            </FormControl>
          </AccordionDetails>
        </Accordion>

        {/* Pricing & Market */}
        <Accordion 
          expanded={expandedSections.pricing}
          onChange={() => handleSectionToggle('pricing')}
          elevation={0}
          sx={{ '&:before': { display: 'none' } }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Pricing & Market
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0 }}>
            {/* Price Range */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                Price Range
              </Typography>
              <Slider
                value={filters.priceRange}
                onChange={(e, newValue) => onFilterChange({ ...filters, priceRange: newValue as number[] })}
                valueLabelDisplay="auto"
                max={100000}
                step={5000}
                valueLabelFormat={formatPrice}
              />
            </Box>

            {/* Market Position */}
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Market Position</InputLabel>
              <Select
                value={filters.marketPosition}
                onChange={(e) => onFilterChange({ ...filters, marketPosition: e.target.value })}
                label="Market Position"
              >
                <MenuItem value="all">All Positions</MenuItem>
                <MenuItem value="great">Great Deal</MenuItem>
                <MenuItem value="good">Good Deal</MenuItem>
                <MenuItem value="fair">Fair Market</MenuItem>
                <MenuItem value="high">Above Market</MenuItem>
              </Select>
            </FormControl>

            {/* Profit Margin */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                Profit Margin %
              </Typography>
              <Slider
                defaultValue={[5, 15]}
                max={30}
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `${value}%`}
              />
            </Box>

            {/* Price Changes */}
            <FormControl fullWidth size="small">
              <InputLabel>Price Changes</InputLabel>
              <Select label="Price Changes">
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="0">No Changes</MenuItem>
                <MenuItem value="1-2">1-2 Changes</MenuItem>
                <MenuItem value="3+">3+ Changes</MenuItem>
              </Select>
            </FormControl>
          </AccordionDetails>
        </Accordion>

        {/* Features */}
        <Accordion 
          expanded={expandedSections.features}
          onChange={() => handleSectionToggle('features')}
          elevation={0}
          sx={{ '&:before': { display: 'none' } }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Features & Options
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0 }}>
            <FormGroup>
              <FormControlLabel control={<Checkbox size="small" />} label="Certified" />
              <FormControlLabel control={<Checkbox size="small" />} label="One Owner" />
              <FormControlLabel control={<Checkbox size="small" />} label="No Accidents" />
              <FormControlLabel control={<Checkbox size="small" />} label="Service Records" />
              <FormControlLabel control={<Checkbox size="small" />} label="Navigation" />
              <FormControlLabel control={<Checkbox size="small" />} label="Leather Seats" />
              <FormControlLabel control={<Checkbox size="small" />} label="Sunroof" />
              <FormControlLabel control={<Checkbox size="small" />} label="Backup Camera" />
              <FormControlLabel control={<Checkbox size="small" />} label="Bluetooth" />
              <FormControlLabel control={<Checkbox size="small" />} label="Heated Seats" />
            </FormGroup>
          </AccordionDetails>
        </Accordion>

        <Box sx={{ mt: 3 }}>
          <Button 
            fullWidth 
            variant="contained" 
            startIcon={<SearchIcon />}
            sx={{ bgcolor: '#8B5CF6', mb: 1 }}
          >
            Apply Filters
          </Button>
          <Button fullWidth variant="text">
            Save Filter Set
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};
