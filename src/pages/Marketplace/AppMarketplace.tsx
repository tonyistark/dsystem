import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Grid,
  Chip,
  Rating,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Stack,
  Divider,
  Tab,
  Tabs,
  IconButton,
  Badge,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from '@mui/material';
import {
  Search as SearchIcon,
  Star as StarIcon,
  Download as DownloadIcon,
  Verified as VerifiedIcon,
  Category as CategoryIcon,
  TrendingUp as TrendingIcon,
  New as NewIcon,
  Close as CloseIcon,
  CheckCircle as InstalledIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectInstalledApps,
  installApp,
  uninstallApp,
} from '../../store/slices/platformSlice';
import { MarketplaceApp, ModuleCategory } from '../../types/platform';

// Mock marketplace apps data
const mockMarketplaceApps: MarketplaceApp[] = [
  {
    id: 'deal-maximizer-pro',
    name: 'Deal Maximizer Pro',
    description: 'Advanced deal structuring with AI-powered profit optimization, automated rebate tracking, and comprehensive deal analysis',
    vendor: {
      id: 'vendor-deal',
      name: 'DealTech Solutions',
      email: 'support@dealtech.com',
      website: 'https://dealtech.com',
      support: 'support@dealtech.com',
      isVerified: true,
    },
    category: 'financing' as ModuleCategory,
    pricing: {
      model: 'subscription',
      price: 299,
      currency: 'USD',
      billingCycle: 'monthly',
      trialDays: 14,
    },
    features: [
      'AI-powered profit optimization',
      'Automated rebate tracking',
      'Deal scoring and analysis',
      'Margin calculator with what-if scenarios',
      'Compliance checks and alerts',
      'Historical deal performance analytics',
      'Real-time gross profit tracking',
      'Multi-tier approval workflows',
    ],
    screenshots: [],
    documentation: 'https://docs.dealtech.com',
    support: {
      documentation: 'https://docs.dealtech.com',
      email: 'support@dealtech.com',
      hours: {
        monday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        tuesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        wednesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        thursday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        friday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        saturday: { isOpen: false, openTime: '09:00', closeTime: '17:00' },
        sunday: { isOpen: false, openTime: '09:00', closeTime: '17:00' },
      },
    },
    ratings: {
      average: 4.8,
      total: 245,
      distribution: { 5: 180, 4: 45, 3: 15, 2: 3, 1: 2 },
      reviews: [],
    },
    compatibility: {
      platformVersion: '1.0.0',
      modules: ['finance', 'navigator'],
      integrations: ['dms', 'crm'],
      requirements: [],
    },
    installation: {
      steps: [],
      configuration: [],
      permissions: [],
      webhooks: [],
    },
    isVerified: true,
    isFeatured: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    provides: ['structure'], // This tells the system it provides Deal functionality
  },
  {
    id: 'app-2',
    name: 'Inventory Optimizer Pro',
    description: 'Optimize your inventory with AI-driven insights and automated pricing recommendations.',
    vendor: {
      id: 'vendor-2',
      name: 'AutoInventory Inc',
      email: 'hello@autoinventory.com',
      website: 'https://autoinventory.com',
      support: 'support@autoinventory.com',
      isVerified: true,
    },
    category: 'inventory',
    pricing: {
      model: 'subscription',
      price: 149,
      currency: 'USD',
      billingCycle: 'monthly',
      trialDays: 30,
    },
    features: [
      'AI-driven pricing optimization',
      'Market analysis',
      'Automated repricing',
      'Inventory turnover analytics',
      'Demand forecasting',
    ],
    screenshots: ['/screenshots/inventory-1.png'],
    documentation: 'https://docs.autoinventory.com',
    support: {
      documentation: 'https://docs.autoinventory.com',
      email: 'support@autoinventory.com',
      hours: {
        monday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        tuesday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        wednesday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        thursday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        friday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        saturday: { isOpen: false, openTime: '08:00', closeTime: '18:00' },
        sunday: { isOpen: false, openTime: '08:00', closeTime: '18:00' },
      },
    },
    ratings: {
      average: 4.5,
      total: 89,
      distribution: { 5: 65, 4: 18, 3: 4, 2: 1, 1: 1 },
      reviews: [],
    },
    compatibility: {
      platformVersion: '1.0.0',
      modules: ['inventory'],
      integrations: ['dms', 'autotrader'],
      requirements: [],
    },
    installation: {
      steps: [],
      configuration: [],
      permissions: [],
      webhooks: [],
    },
    isVerified: true,
    isFeatured: false,
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'app-3',
    name: 'Service Scheduler Plus',
    description: 'Advanced service appointment scheduling with customer communication and technician management.',
    vendor: {
      id: 'vendor-3',
      name: 'ServiceFlow',
      email: 'info@serviceflow.com',
      website: 'https://serviceflow.com',
      support: 'help@serviceflow.com',
      isVerified: false,
    },
    category: 'service',
    pricing: {
      model: 'subscription',
      price: 79,
      currency: 'USD',
      billingCycle: 'monthly',
      trialDays: 7,
    },
    features: [
      'Advanced scheduling',
      'Customer notifications',
      'Technician management',
      'Service history tracking',
      'Mobile app for technicians',
    ],
    screenshots: ['/screenshots/service-1.png'],
    documentation: 'https://help.serviceflow.com',
    support: {
      documentation: 'https://help.serviceflow.com',
      email: 'help@serviceflow.com',
      hours: {
        monday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        tuesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        wednesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        thursday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        friday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        saturday: { isOpen: false, openTime: '09:00', closeTime: '17:00' },
        sunday: { isOpen: false, openTime: '09:00', closeTime: '17:00' },
      },
    },
    ratings: {
      average: 4.2,
      total: 43,
      distribution: { 5: 28, 4: 10, 3: 3, 2: 1, 1: 1 },
      reviews: [],
    },
    compatibility: {
      platformVersion: '1.0.0',
      modules: ['service'],
      integrations: ['calendar', 'sms'],
      requirements: [],
    },
    installation: {
      steps: [],
      configuration: [],
      permissions: [],
      webhooks: [],
    },
    isVerified: false,
    isFeatured: false,
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
  },
];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`marketplace-tabpanel-${index}`}
      aria-labelledby={`marketplace-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const AppMarketplace: React.FC = () => {
  const dispatch = useAppDispatch();
  const installedApps = useAppSelector(selectInstalledApps);
  
  const [apps, setApps] = useState<MarketplaceApp[]>(mockMarketplaceApps);
  const [filteredApps, setFilteredApps] = useState<MarketplaceApp[]>(mockMarketplaceApps);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ModuleCategory | 'all'>('all');
  const [selectedApp, setSelectedApp] = useState<MarketplaceApp | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const categories: { value: ModuleCategory | 'all'; label: string; count: number }[] = [
    { value: 'all', label: 'All Categories', count: apps.length },
    { value: 'crm', label: 'CRM & Sales', count: apps.filter(app => app.category === 'crm').length },
    { value: 'inventory', label: 'Inventory', count: apps.filter(app => app.category === 'inventory').length },
    { value: 'service', label: 'Service', count: apps.filter(app => app.category === 'service').length },
    { value: 'marketing', label: 'Marketing', count: apps.filter(app => app.category === 'marketing').length },
    { value: 'analytics', label: 'Analytics', count: apps.filter(app => app.category === 'analytics').length },
    { value: 'financing', label: 'Financing', count: apps.filter(app => app.category === 'financing').length },
  ];

  useEffect(() => {
    let filtered = apps;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(app =>
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.vendor.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(app => app.category === selectedCategory);
    }

    setFilteredApps(filtered);
  }, [apps, searchQuery, selectedCategory]);

  const handleInstallApp = (app: MarketplaceApp) => {
    dispatch(installApp(app));
  };

  const handleUninstallApp = (appId: string) => {
    dispatch(uninstallApp(appId));
  };

  const handleViewDetails = (app: MarketplaceApp) => {
    setSelectedApp(app);
    setDetailDialogOpen(true);
  };

  const isAppInstalled = (appId: string) => {
    return installedApps.some(app => app.id === appId);
  };

  const getFeaturedApps = () => {
    return apps.filter(app => app.isFeatured);
  };

  const getNewApps = () => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return apps.filter(app => new Date(app.createdAt) > thirtyDaysAgo);
  };

  const getPopularApps = () => {
    return apps.sort((a, b) => b.ratings.total - a.ratings.total).slice(0, 6);
  };

  const renderAppCard = (app: MarketplaceApp) => {
    const installed = isAppInstalled(app.id);

    return (
      <Card key={app.id} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardMedia
          component="div"
          sx={{
            height: 140,
            backgroundColor: '#f5f5f7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <CategoryIcon sx={{ fontSize: 48, color: '#8b5cf6' }} />
          {app.isVerified && (
            <VerifiedIcon
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                color: '#10b981',
                fontSize: 20,
              }}
            />
          )}
          {installed && (
            <InstalledIcon
              sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                color: '#10b981',
                fontSize: 20,
              }}
            />
          )}
        </CardMedia>
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h6" component="div">
            {app.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {app.description}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Rating value={app.ratings.average} precision={0.1} size="small" readOnly />
            <Typography variant="caption">
              ({app.ratings.total} reviews)
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
            <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
              {app.vendor.name[0]}
            </Avatar>
            <Typography variant="caption" color="text.secondary">
              {app.vendor.name}
            </Typography>
          </Stack>
          <Chip
            label={app.category.toUpperCase()}
            size="small"
            variant="outlined"
            sx={{ mb: 1 }}
          />
        </CardContent>
        <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
          <Typography variant="h6" color="primary">
            ${app.pricing.price}/{app.pricing.billingCycle?.slice(0, 2)}
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              onClick={() => handleViewDetails(app)}
            >
              Details
            </Button>
            {installed ? (
              <Button
                size="small"
                variant="contained"
                color="error"
                onClick={() => handleUninstallApp(app.id)}
                startIcon={<CloseIcon />}
              >
                Remove
              </Button>
            ) : (
              <Button
                size="small"
                variant="contained"
                onClick={() => handleInstallApp(app)}
                startIcon={<DownloadIcon />}
              >
                Install
              </Button>
            )}
          </Stack>
        </CardActions>
      </Card>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Application Marketplace
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Discover and install applications to extend your platform capabilities.
        </Typography>
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <TextField
            placeholder="Search applications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ flexGrow: 1 }}
          />
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as ModuleCategory | 'all')}
              label="Category"
            >
              {categories.map((category) => (
                <MenuItem key={category.value} value={category.value}>
                  {category.label} ({category.count})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab label="All Apps" />
          <Tab label="Featured" />
          <Tab label="New" />
          <Tab label="Popular" />
          <Tab 
            label={
              <Badge badgeContent={installedApps.length} color="primary">
                Installed
              </Badge>
            } 
          />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {filteredApps.map((app) => (
            <Grid item xs={12} sm={6} md={4} key={app.id}>
              {renderAppCard(app)}
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          {getFeaturedApps().map((app) => (
            <Grid item xs={12} sm={6} md={4} key={app.id}>
              {renderAppCard(app)}
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          {getNewApps().map((app) => (
            <Grid item xs={12} sm={6} md={4} key={app.id}>
              {renderAppCard(app)}
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          {getPopularApps().map((app) => (
            <Grid item xs={12} sm={6} md={4} key={app.id}>
              {renderAppCard(app)}
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={4}>
        {installedApps.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              No applications installed yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Browse the marketplace to find applications that enhance your platform.
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {installedApps.map((app) => (
              <Grid item xs={12} sm={6} md={4} key={app.id}>
                {renderAppCard(app)}
              </Grid>
            ))}
          </Grid>
        )}
      </TabPanel>

      {/* App Detail Dialog */}
      <Dialog
        open={detailDialogOpen}
        onClose={() => setDetailDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        {selectedApp && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5">{selectedApp.name}</Typography>
                <IconButton onClick={() => setDetailDialogOpen(false)}>
                  <CloseIcon />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent>
              <Stack spacing={3}>
                <Typography variant="body1">
                  {selectedApp.description}
                </Typography>
                
                <Box>
                  <Typography variant="h6" gutterBottom>Features</Typography>
                  <List dense>
                    {selectedApp.features.map((feature, index) => (
                      <ListItem key={index}>
                        <ListItemText primary={feature} />
                      </ListItem>
                    ))}
                  </List>
                </Box>

                <Box>
                  <Typography variant="h6" gutterBottom>Vendor Information</Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar>{selectedApp.vendor.name[0]}</Avatar>
                    <Box>
                      <Typography variant="subtitle1">{selectedApp.vendor.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {selectedApp.vendor.email}
                      </Typography>
                    </Box>
                    {selectedApp.vendor.isVerified && (
                      <VerifiedIcon color="success" />
                    )}
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="h6" gutterBottom>Pricing</Typography>
                  <Typography variant="h4" color="primary">
                    ${selectedApp.pricing.price}
                    <Typography component="span" variant="body1" color="text.secondary">
                      /{selectedApp.pricing.billingCycle}
                    </Typography>
                  </Typography>
                  {selectedApp.pricing.trialDays && (
                    <Typography variant="body2" color="text.secondary">
                      {selectedApp.pricing.trialDays}-day free trial available
                    </Typography>
                  )}
                </Box>

                <Box>
                  <Typography variant="h6" gutterBottom>Ratings & Reviews</Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Rating value={selectedApp.ratings.average} precision={0.1} readOnly />
                    <Typography variant="h6">{selectedApp.ratings.average}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      ({selectedApp.ratings.total} reviews)
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDetailDialogOpen(false)}>
                Close
              </Button>
              {isAppInstalled(selectedApp.id) ? (
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => {
                    handleUninstallApp(selectedApp.id);
                    setDetailDialogOpen(false);
                  }}
                  startIcon={<CloseIcon />}
                >
                  Uninstall
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={() => {
                    handleInstallApp(selectedApp);
                    setDetailDialogOpen(false);
                  }}
                  startIcon={<DownloadIcon />}
                >
                  Install App
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default AppMarketplace;
