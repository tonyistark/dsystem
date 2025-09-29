import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Chip,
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
  Stack,
  Tab,
  Tabs,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Search as SearchIcon,
  DataUsage as DataIcon,
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  Schedule as ScheduleIcon,
  Assessment as AssessmentIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Visibility as PreviewIcon,
  Star as StarIcon,
  Verified as VerifiedIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectSubscribedData,
  subscribeToDataProduct,
  unsubscribeFromDataProduct,
} from '../../store/slices/platformSlice';
import { DataProduct, DataCategory } from '../../types/platform';

// Mock data products
const mockDataProducts: DataProduct[] = [
  {
    id: 'data-1',
    name: 'Regional Vehicle Pricing Trends',
    description: 'Comprehensive pricing data across different vehicle categories and regions, updated daily.',
    category: 'pricing_data',
    provider: {
      dealerOrganizationId: 'dealer-group-1',
      name: 'AutoMax Dealer Group',
      reputation: 4.8,
      totalProducts: 12,
      totalSales: 1547,
    },
    schema: {
      fields: [
        { name: 'vehicle_id', type: 'string', description: 'Unique vehicle identifier', required: true, sensitive: false, anonymized: false },
        { name: 'make', type: 'string', description: 'Vehicle manufacturer', required: true, sensitive: false, anonymized: false },
        { name: 'model', type: 'string', description: 'Vehicle model', required: true, sensitive: false, anonymized: false },
        { name: 'year', type: 'number', description: 'Model year', required: true, sensitive: false, anonymized: false },
        { name: 'price', type: 'number', description: 'Listed price', required: true, sensitive: false, anonymized: false },
        { name: 'region', type: 'string', description: 'Geographic region', required: true, sensitive: false, anonymized: true },
        { name: 'date_listed', type: 'date', description: 'Date vehicle was listed', required: true, sensitive: false, anonymized: false },
      ],
      format: 'json',
      updateFrequency: 'daily',
      retention: 365,
    },
    pricing: {
      model: 'subscription',
      basePrice: 299,
      currency: 'USD',
    },
    quality: {
      completeness: 98.5,
      accuracy: 96.2,
      freshness: 2,
      consistency: 97.8,
      score: 97.6,
      lastAssessed: '2024-01-25T10:00:00Z',
    },
    access: {
      method: 'api',
      authentication: 'api-key',
      rateLimit: { requests: 1000, window: 3600, scope: 'user' },
      regions: ['US', 'CA'],
      encryption: true,
    },
    samples: [
      {
        id: 'sample-1',
        name: 'Sample Dataset (100 records)',
        description: 'Preview of the pricing data structure',
        recordCount: 100,
        downloadUrl: '/samples/pricing-sample.json',
        expiresAt: '2024-02-01T00:00:00Z',
      },
    ],
    usage: {
      totalQueries: 15420,
      totalRecords: 2847592,
      activeSubscribers: 47,
      revenue: 14053,
      avgRating: 4.6,
      lastUsed: '2024-01-25T14:30:00Z',
    },
    compliance: {
      gdprCompliant: true,
      ccpaCompliant: true,
      hipaaCompliant: false,
      pciCompliant: false,
      certifications: ['ISO 27001', 'SOC 2'],
      privacyLevel: 'anonymized',
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
  },
  {
    id: 'data-2',
    name: 'Customer Service Patterns',
    description: 'Anonymized customer service interaction data showing common issues and resolution patterns.',
    category: 'service_patterns',
    provider: {
      dealerOrganizationId: 'dealer-group-2',
      name: 'Metro Auto Services',
      reputation: 4.5,
      totalProducts: 8,
      totalSales: 892,
    },
    schema: {
      fields: [
        { name: 'interaction_id', type: 'string', description: 'Unique interaction identifier', required: true, sensitive: false, anonymized: true },
        { name: 'service_type', type: 'string', description: 'Type of service requested', required: true, sensitive: false, anonymized: false },
        { name: 'issue_category', type: 'string', description: 'Category of the issue', required: true, sensitive: false, anonymized: false },
        { name: 'resolution_time', type: 'number', description: 'Time to resolve in minutes', required: true, sensitive: false, anonymized: false },
        { name: 'satisfaction_score', type: 'number', description: 'Customer satisfaction rating', required: false, sensitive: false, anonymized: false },
        { name: 'vehicle_age', type: 'number', description: 'Age of vehicle in years', required: false, sensitive: false, anonymized: false },
      ],
      format: 'csv',
      updateFrequency: 'weekly',
      retention: 180,
    },
    pricing: {
      model: 'per-query',
      basePrice: 0.05,
      currency: 'USD',
    },
    quality: {
      completeness: 94.2,
      accuracy: 98.1,
      freshness: 48,
      consistency: 95.7,
      score: 96.0,
      lastAssessed: '2024-01-24T16:00:00Z',
    },
    access: {
      method: 'download',
      authentication: 'oauth',
      rateLimit: { requests: 100, window: 3600, scope: 'user' },
      regions: ['US'],
      encryption: true,
    },
    samples: [
      {
        id: 'sample-2',
        name: 'Service Pattern Sample',
        description: 'Sample service interaction data',
        recordCount: 50,
        downloadUrl: '/samples/service-sample.csv',
        expiresAt: '2024-02-01T00:00:00Z',
      },
    ],
    usage: {
      totalQueries: 3247,
      totalRecords: 156892,
      activeSubscribers: 23,
      revenue: 1623,
      avgRating: 4.3,
      lastUsed: '2024-01-25T09:15:00Z',
    },
    compliance: {
      gdprCompliant: true,
      ccpaCompliant: true,
      hipaaCompliant: false,
      pciCompliant: false,
      certifications: ['SOC 2'],
      privacyLevel: 'anonymized',
    },
    isActive: true,
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-24T00:00:00Z',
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
      id={`data-tabpanel-${index}`}
      aria-labelledby={`data-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const DataMarketplace: React.FC = () => {
  const dispatch = useAppDispatch();
  const subscribedData = useAppSelector(selectSubscribedData);
  
  const [dataProducts, setDataProducts] = useState<DataProduct[]>(mockDataProducts);
  const [filteredProducts, setFilteredProducts] = useState<DataProduct[]>(mockDataProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DataCategory | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<DataProduct | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const categories: { value: DataCategory | 'all'; label: string; count: number }[] = [
    { value: 'all', label: 'All Categories', count: dataProducts.length },
    { value: 'market_intelligence', label: 'Market Intelligence', count: dataProducts.filter(p => p.category === 'market_intelligence').length },
    { value: 'customer_insights', label: 'Customer Insights', count: dataProducts.filter(p => p.category === 'customer_insights').length },
    { value: 'inventory_trends', label: 'Inventory Trends', count: dataProducts.filter(p => p.category === 'inventory_trends').length },
    { value: 'pricing_data', label: 'Pricing Data', count: dataProducts.filter(p => p.category === 'pricing_data').length },
    { value: 'service_patterns', label: 'Service Patterns', count: dataProducts.filter(p => p.category === 'service_patterns').length },
    { value: 'marketing_performance', label: 'Marketing Performance', count: dataProducts.filter(p => p.category === 'marketing_performance').length },
  ];

  useEffect(() => {
    let filtered = dataProducts;

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.provider.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [dataProducts, searchQuery, selectedCategory]);

  const handleSubscribe = (product: DataProduct) => {
    dispatch(subscribeToDataProduct(product));
  };

  const handleUnsubscribe = (productId: string) => {
    dispatch(unsubscribeFromDataProduct(productId));
  };

  const handleViewDetails = (product: DataProduct) => {
    setSelectedProduct(product);
    setDetailDialogOpen(true);
  };

  const isSubscribed = (productId: string) => {
    return subscribedData.some(product => product.id === productId);
  };

  const getQualityColor = (score: number) => {
    if (score >= 95) return 'success';
    if (score >= 85) return 'warning';
    return 'error';
  };

  const renderDataProductCard = (product: DataProduct) => {
    const subscribed = isSubscribed(product.id);

    return (
      <Card key={product.id} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
            <DataIcon sx={{ fontSize: 32, color: '#8b5cf6' }} />
            <Chip
              label={`${product.quality.score}% Quality`}
              size="small"
              color={getQualityColor(product.quality.score) as any}
              variant="outlined"
            />
          </Stack>
          
          <Typography gutterBottom variant="h6" component="div">
            {product.name}
          </Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {product.description}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
            <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
              {product.provider.name[0]}
            </Avatar>
            <Typography variant="caption" color="text.secondary">
              {product.provider.name}
            </Typography>
            <Tooltip title="Verified Provider">
              <VerifiedIcon sx={{ fontSize: 16, color: '#10b981' }} />
            </Tooltip>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <Chip
              label={product.category.replace('_', ' ').toUpperCase()}
              size="small"
              variant="outlined"
            />
            <Chip
              label={product.schema.updateFrequency}
              size="small"
              variant="outlined"
              icon={<ScheduleIcon />}
            />
          </Stack>

          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="text.secondary">
              Data Quality
            </Typography>
            <LinearProgress
              variant="determinate"
              value={product.quality.score}
              color={getQualityColor(product.quality.score) as any}
              sx={{ height: 6, borderRadius: 3 }}
            />
          </Box>

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="caption" color="text.secondary">
                {product.usage.activeSubscribers} subscribers
              </Typography>
              <Stack direction="row" spacing={0.5} alignItems="center">
                <StarIcon sx={{ fontSize: 14, color: '#fbbf24' }} />
                <Typography variant="caption">
                  {product.usage.avgRating}
                </Typography>
              </Stack>
            </Box>
            <Typography variant="h6" color="primary">
              ${product.pricing.basePrice}
              {product.pricing.model === 'subscription' ? '/mo' : '/query'}
            </Typography>
          </Stack>
        </CardContent>
        
        <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
          <Button
            size="small"
            variant="outlined"
            onClick={() => handleViewDetails(product)}
            startIcon={<PreviewIcon />}
          >
            Preview
          </Button>
          {subscribed ? (
            <Button
              size="small"
              variant="contained"
              color="error"
              onClick={() => handleUnsubscribe(product.id)}
            >
              Unsubscribe
            </Button>
          ) : (
            <Button
              size="small"
              variant="contained"
              onClick={() => handleSubscribe(product)}
              startIcon={<DownloadIcon />}
            >
              Subscribe
            </Button>
          )}
        </CardActions>
      </Card>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Data Marketplace
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Discover and access valuable data insights from the dealer network.
        </Typography>
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <TextField
            placeholder="Search data products..."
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
              onChange={(e) => setSelectedCategory(e.target.value as DataCategory | 'all')}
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
          <Tab label="All Data" />
          <Tab label="Popular" />
          <Tab label="My Subscriptions" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              {renderDataProductCard(product)}
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          {dataProducts
            .sort((a, b) => b.usage.activeSubscribers - a.usage.activeSubscribers)
            .slice(0, 6)
            .map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                {renderDataProductCard(product)}
              </Grid>
            ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        {subscribedData.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              No data subscriptions yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Browse the marketplace to find valuable data insights for your business.
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {subscribedData.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                {renderDataProductCard(product)}
              </Grid>
            ))}
          </Grid>
        )}
      </TabPanel>

      {/* Data Product Detail Dialog */}
      <Dialog
        open={detailDialogOpen}
        onClose={() => setDetailDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        {selectedProduct && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5">{selectedProduct.name}</Typography>
                <IconButton onClick={() => setDetailDialogOpen(false)}>
                  <CloseIcon />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent>
              <Stack spacing={3}>
                <Typography variant="body1">
                  {selectedProduct.description}
                </Typography>

                <Box>
                  <Typography variant="h6" gutterBottom>Data Schema</Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Field Name</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Description</TableCell>
                          <TableCell>Required</TableCell>
                          <TableCell>Privacy</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {selectedProduct.schema.fields.map((field) => (
                          <TableRow key={field.name}>
                            <TableCell>{field.name}</TableCell>
                            <TableCell>{field.type}</TableCell>
                            <TableCell>{field.description}</TableCell>
                            <TableCell>{field.required ? 'Yes' : 'No'}</TableCell>
                            <TableCell>
                              {field.sensitive && <Chip label="Sensitive" size="small" color="warning" />}
                              {field.anonymized && <Chip label="Anonymized" size="small" color="info" />}
                              {!field.sensitive && !field.anonymized && <Chip label="Public" size="small" />}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Data Quality Metrics</Typography>
                    <Stack spacing={2}>
                      <Box>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2">Completeness</Typography>
                          <Typography variant="body2">{selectedProduct.quality.completeness}%</Typography>
                        </Stack>
                        <LinearProgress variant="determinate" value={selectedProduct.quality.completeness} />
                      </Box>
                      <Box>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2">Accuracy</Typography>
                          <Typography variant="body2">{selectedProduct.quality.accuracy}%</Typography>
                        </Stack>
                        <LinearProgress variant="determinate" value={selectedProduct.quality.accuracy} />
                      </Box>
                      <Box>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2">Consistency</Typography>
                          <Typography variant="body2">{selectedProduct.quality.consistency}%</Typography>
                        </Stack>
                        <LinearProgress variant="determinate" value={selectedProduct.quality.consistency} />
                      </Box>
                    </Stack>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Usage Statistics</Typography>
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2">Active Subscribers</Typography>
                        <Typography variant="body2">{selectedProduct.usage.activeSubscribers}</Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2">Total Queries</Typography>
                        <Typography variant="body2">{selectedProduct.usage.totalQueries.toLocaleString()}</Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2">Total Records</Typography>
                        <Typography variant="body2">{selectedProduct.usage.totalRecords.toLocaleString()}</Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2">Average Rating</Typography>
                        <Typography variant="body2">{selectedProduct.usage.avgRating}/5</Typography>
                      </Stack>
                    </Stack>
                  </Grid>
                </Grid>

                <Box>
                  <Typography variant="h6" gutterBottom>Compliance & Security</Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {selectedProduct.compliance.gdprCompliant && (
                      <Chip label="GDPR Compliant" size="small" color="success" />
                    )}
                    {selectedProduct.compliance.ccpaCompliant && (
                      <Chip label="CCPA Compliant" size="small" color="success" />
                    )}
                    {selectedProduct.compliance.certifications.map((cert) => (
                      <Chip key={cert} label={cert} size="small" variant="outlined" />
                    ))}
                    <Chip
                      label={`Privacy: ${selectedProduct.compliance.privacyLevel}`}
                      size="small"
                      icon={<SecurityIcon />}
                    />
                  </Stack>
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDetailDialogOpen(false)}>
                Close
              </Button>
              {isSubscribed(selectedProduct.id) ? (
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => {
                    handleUnsubscribe(selectedProduct.id);
                    setDetailDialogOpen(false);
                  }}
                >
                  Unsubscribe
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={() => {
                    handleSubscribe(selectedProduct);
                    setDetailDialogOpen(false);
                  }}
                  startIcon={<DownloadIcon />}
                >
                  Subscribe
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default DataMarketplace;
