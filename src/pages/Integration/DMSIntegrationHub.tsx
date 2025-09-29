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
  Alert,
  AlertTitle,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Switch,
  FormControlLabel,
  Divider,
} from '@mui/material';
import {
  Search as SearchIcon,
  Hub as IntegrationIcon,
  CheckCircle as ConnectedIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  Sync as SyncIcon,
  Settings as SettingsIcon,
  Add as AddIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Visibility as ViewIcon,
  PlayArrow as StartIcon,
  Stop as StopIcon,
  Refresh as RefreshIcon,
  CloudDownload as InstallIcon,
  Delete as DeleteIcon,
  History as HistoryIcon,
  Assessment as MetricsIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectAvailableConnectors,
  selectInstalledProviders,
  selectActiveProvider,
  selectIntegrationStatus,
  selectOverallHealth,
  selectSyncLogs,
  selectUnresolvedConflicts,
  addProvider,
  updateProvider,
  setActiveProvider,
  addSyncLog,
  setIntegrationStatus,
} from '../../store/slices/dmsSlice';
import { DMSConnector, DMSProvider, DMSProviderType, DMSIntegrationStatus } from '../../types/dms';

// Mock DMS connectors data
const mockConnectors: DMSConnector[] = [
  {
    id: 'cdk-connector-v2',
    name: 'CDK Global Connector',
    provider: 'cdk',
    version: '2.1.0',
    description: 'Official connector for CDK Global DMS with full feature support including customer sync, inventory management, and deal processing.',
    author: 'CDK Global',
    supportedVersions: ['2019.1', '2020.1', '2021.1', '2022.1'],
    features: ['customer_sync', 'vehicle_sync', 'deal_sync', 'inventory_sync', 'service_sync', 'accounting_sync'],
    configSchema: {
      fields: [
        { name: 'server_url', type: 'url', label: 'CDK Server URL', description: 'CDK DMS server endpoint', required: true },
        { name: 'username', type: 'text', label: 'Username', description: 'CDK user account', required: true },
        { name: 'password', type: 'password', label: 'Password', description: 'CDK user password', required: true },
        { name: 'database', type: 'text', label: 'Database Name', description: 'CDK database identifier', required: true },
        { name: 'sync_frequency', type: 'select', label: 'Sync Frequency', description: 'How often to sync data', required: true, options: [
          { value: 'real-time', label: 'Real-time' },
          { value: 'hourly', label: 'Every Hour' },
          { value: 'daily', label: 'Daily' },
        ]},
      ],
      validation: [],
      dependencies: [],
    },
    installationGuide: 'https://docs.cdk.com/integration',
    documentation: 'https://docs.cdk.com/api',
    isOfficial: true,
    downloads: 15420,
    rating: 4.8,
    reviews: [],
    lastUpdated: '2024-01-20T00:00:00Z',
  },
  {
    id: 'reynolds-connector-v1',
    name: 'Reynolds & Reynolds Connector',
    provider: 'reynolds',
    version: '1.5.2',
    description: 'Comprehensive connector for Reynolds & Reynolds DMS with advanced inventory and customer management features.',
    author: 'Reynolds & Reynolds',
    supportedVersions: ['ERA 2020', 'ERA 2021', 'ERA 2022'],
    features: ['customer_sync', 'vehicle_sync', 'deal_sync', 'inventory_sync', 'parts_sync'],
    configSchema: {
      fields: [
        { name: 'era_url', type: 'url', label: 'ERA URL', description: 'Reynolds ERA system URL', required: true },
        { name: 'dealer_code', type: 'text', label: 'Dealer Code', description: 'Your dealer identification code', required: true },
        { name: 'api_key', type: 'password', label: 'API Key', description: 'Reynolds API access key', required: true },
      ],
      validation: [],
      dependencies: [],
    },
    installationGuide: 'https://docs.reyrey.com/integration',
    documentation: 'https://docs.reyrey.com/api',
    isOfficial: true,
    downloads: 8932,
    rating: 4.6,
    reviews: [],
    lastUpdated: '2024-01-15T00:00:00Z',
  },
  {
    id: 'dealertrack-connector-v3',
    name: 'DealerTrack Connector',
    provider: 'dealertrack',
    version: '3.0.1',
    description: 'Modern connector for DealerTrack DMS with real-time sync capabilities and comprehensive feature coverage.',
    author: 'DealerTrack',
    supportedVersions: ['DT 10.0', 'DT 11.0', 'DT 12.0'],
    features: ['customer_sync', 'vehicle_sync', 'deal_sync', 'inventory_sync', 'service_sync'],
    configSchema: {
      fields: [
        { name: 'dt_server', type: 'text', label: 'DealerTrack Server', description: 'DealerTrack server hostname', required: true },
        { name: 'username', type: 'text', label: 'Username', description: 'DealerTrack username', required: true },
        { name: 'password', type: 'password', label: 'Password', description: 'DealerTrack password', required: true },
        { name: 'store_id', type: 'text', label: 'Store ID', description: 'Your store identifier', required: true },
      ],
      validation: [],
      dependencies: [],
    },
    installationGuide: 'https://docs.dealertrack.com/integration',
    documentation: 'https://docs.dealertrack.com/api',
    isOfficial: true,
    downloads: 6745,
    rating: 4.4,
    reviews: [],
    lastUpdated: '2024-01-10T00:00:00Z',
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
      id={`dms-tabpanel-${index}`}
      aria-labelledby={`dms-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const DMSIntegrationHub: React.FC = () => {
  const dispatch = useAppDispatch();
  const availableConnectors = useAppSelector(selectAvailableConnectors);
  const installedProviders = useAppSelector(selectInstalledProviders);
  const activeProvider = useAppSelector(selectActiveProvider);
  const integrationStatus = useAppSelector(selectIntegrationStatus);
  const overallHealth = useAppSelector(selectOverallHealth);
  const syncLogs = useAppSelector(selectSyncLogs);
  const unresolvedConflicts = useAppSelector(selectUnresolvedConflicts);

  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<DMSProviderType | 'all'>('all');
  const [installDialogOpen, setInstallDialogOpen] = useState(false);
  const [selectedConnector, setSelectedConnector] = useState<DMSConnector | null>(null);
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [selectedProviderConfig, setSelectedProviderConfig] = useState<DMSProvider | null>(null);

  // Initialize mock data
  useEffect(() => {
    if (availableConnectors.length === 0) {
      // Initialize with mock connectors
      mockConnectors.forEach(connector => {
        // dispatch(addConnector(connector));
      });

      // Mock integration status
      const mockStatus: DMSIntegrationStatus[] = [
        {
          providerId: 'cdk-provider-1',
          providerName: 'CDK Global',
          status: 'healthy',
          lastSync: '2024-01-25T14:30:00Z',
          nextSync: '2024-01-25T15:30:00Z',
          activeConnections: 3,
          totalRecords: 15420,
          errorCount: 0,
          performance: {
            avgResponseTime: 245,
            successRate: 99.8,
            throughput: 150,
          },
        },
      ];

      dispatch(setIntegrationStatus(mockStatus));
    }
  }, [availableConnectors.length, dispatch]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'connected':
        return <ConnectedIcon color="success" />;
      case 'warning':
        return <WarningIcon color="warning" />;
      case 'error':
        return <ErrorIcon color="error" />;
      default:
        return <IntegrationIcon color="disabled" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'connected':
        return 'success';
      case 'warning':
        return 'warning';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const handleInstallConnector = (connector: DMSConnector) => {
    setSelectedConnector(connector);
    setInstallDialogOpen(true);
  };

  const handleConfigureProvider = (provider: DMSProvider) => {
    setSelectedProviderConfig(provider);
    setConfigDialogOpen(true);
  };

  const handleStartSync = (providerId: string) => {
    // Mock sync start
    const syncLog = {
      id: `sync-${Date.now()}`,
      providerId,
      feature: 'customer_sync' as const,
      startTime: new Date().toISOString(),
      status: 'running' as const,
      recordsProcessed: 0,
      recordsSucceeded: 0,
      recordsFailed: 0,
      errors: [],
    };
    dispatch(addSyncLog(syncLog));
  };

  const filteredConnectors = mockConnectors.filter(connector => {
    const matchesSearch = connector.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         connector.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProvider = selectedProvider === 'all' || connector.provider === selectedProvider;
    return matchesSearch && matchesProvider;
  });

  const providerTypes: { value: DMSProviderType | 'all'; label: string }[] = [
    { value: 'all', label: 'All Providers' },
    { value: 'cdk', label: 'CDK Global' },
    { value: 'reynolds', label: 'Reynolds & Reynolds' },
    { value: 'dealertrack', label: 'DealerTrack' },
    { value: 'automate', label: 'Automate' },
    { value: 'dominion', label: 'Dominion' },
    { value: 'tekion', label: 'Tekion' },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          DMS Integration Hub
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Connect and manage your Dealer Management System integrations.
        </Typography>
      </Box>

      {/* Health Overview */}
      <Box sx={{ mb: 4 }}>
        <Alert 
          severity={getStatusColor(overallHealth) as any} 
          icon={getStatusIcon(overallHealth)}
          sx={{ mb: 2 }}
        >
          <AlertTitle>Integration Health: {overallHealth.toUpperCase()}</AlertTitle>
          {integrationStatus.length === 0 ? (
            'No DMS integrations configured. Install a connector to get started.'
          ) : (
            `${integrationStatus.length} integration(s) active. ${unresolvedConflicts.length} unresolved conflicts.`
          )}
        </Alert>

        {integrationStatus.length > 0 && (
          <Grid container spacing={2}>
            {integrationStatus.map((status) => (
              <Grid item xs={12} sm={6} md={4} key={status.providerId}>
                <Card>
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Typography variant="h6">{status.providerName}</Typography>
                      {getStatusIcon(status.status)}
                    </Stack>
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">Last Sync</Typography>
                        <Typography variant="body2">
                          {new Date(status.lastSync).toLocaleTimeString()}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">Records</Typography>
                        <Typography variant="body2">{status.totalRecords.toLocaleString()}</Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">Success Rate</Typography>
                        <Typography variant="body2">{status.performance.successRate}%</Typography>
                      </Stack>
                    </Stack>
                  </CardContent>
                  <CardActions>
                    <Button size="small" startIcon={<SyncIcon />} onClick={() => handleStartSync(status.providerId)}>
                      Sync Now
                    </Button>
                    <Button size="small" startIcon={<SettingsIcon />}>
                      Configure
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            placeholder="Search connectors..."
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
            <InputLabel>Provider</InputLabel>
            <Select
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value as DMSProviderType | 'all')}
              label="Provider"
            >
              {providerTypes.map((type) => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab label="Available Connectors" />
          <Tab label="Installed Providers" />
          <Tab label="Sync Logs" />
          <Tab label="Settings" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {filteredConnectors.map((connector) => (
            <Grid item xs={12} sm={6} md={4} key={connector.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <IntegrationIcon sx={{ fontSize: 32, color: '#8b5cf6' }} />
                    <Stack direction="row" spacing={1}>
                      {connector.isOfficial && (
                        <Chip label="Official" size="small" color="primary" />
                      )}
                      <Chip label={`v${connector.version}`} size="small" variant="outlined" />
                    </Stack>
                  </Stack>
                  
                  <Typography gutterBottom variant="h6" component="div">
                    {connector.name}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {connector.description}
                  </Typography>

                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
                      {connector.author[0]}
                    </Avatar>
                    <Typography variant="caption" color="text.secondary">
                      {connector.author}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap' }}>
                    {connector.features.slice(0, 3).map((feature) => (
                      <Chip
                        key={feature}
                        label={feature.replace('_', ' ')}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                    {connector.features.length > 3 && (
                      <Chip
                        label={`+${connector.features.length - 3} more`}
                        size="small"
                        variant="outlined"
                      />
                    )}
                  </Stack>

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="caption" color="text.secondary">
                      {connector.downloads.toLocaleString()} downloads
                    </Typography>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Typography variant="caption">★ {connector.rating}</Typography>
                    </Stack>
                  </Stack>
                </CardContent>
                
                <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<ViewIcon />}
                    onClick={() => handleInstallConnector(connector)}
                  >
                    Details
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<InstallIcon />}
                    onClick={() => handleInstallConnector(connector)}
                  >
                    Install
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        {installedProviders.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              No DMS providers installed
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Install a connector from the Available Connectors tab to get started.
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {installedProviders.map((provider) => (
              <Grid item xs={12} key={provider.id}>
                <Card>
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography variant="h6">{provider.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {provider.description}
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                          <Chip
                            label={provider.syncStatus}
                            size="small"
                            color={getStatusColor(provider.syncStatus) as any}
                          />
                          <Chip label={`v${provider.version}`} size="small" variant="outlined" />
                        </Stack>
                      </Box>
                      <Stack direction="row" spacing={1}>
                        <IconButton onClick={() => handleConfigureProvider(provider)}>
                          <SettingsIcon />
                        </IconButton>
                        <IconButton onClick={() => handleStartSync(provider.id)}>
                          <SyncIcon />
                        </IconButton>
                        <IconButton color="error">
                          <DeleteIcon />
                        </IconButton>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Provider</TableCell>
                <TableCell>Feature</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Records</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Started</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {syncLogs.slice(0, 10).map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{log.providerId}</TableCell>
                  <TableCell>{log.feature.replace('_', ' ')}</TableCell>
                  <TableCell>
                    <Chip
                      label={log.status}
                      size="small"
                      color={getStatusColor(log.status) as any}
                    />
                  </TableCell>
                  <TableCell>{log.recordsProcessed.toLocaleString()}</TableCell>
                  <TableCell>
                    {log.duration ? `${log.duration}s` : 'Running...'}
                  </TableCell>
                  <TableCell>
                    {new Date(log.startTime).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <IconButton size="small">
                      <ViewIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Global Sync Settings
                </Typography>
                <Stack spacing={2}>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Enable Real-time Sync"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Auto-resolve Conflicts"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Sync Notifications"
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label="Debug Logging"
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Performance Settings
                </Typography>
                <Stack spacing={2}>
                  <TextField
                    label="Max Concurrent Syncs"
                    type="number"
                    defaultValue={3}
                    size="small"
                  />
                  <TextField
                    label="Batch Size"
                    type="number"
                    defaultValue={100}
                    size="small"
                  />
                  <TextField
                    label="Retry Attempts"
                    type="number"
                    defaultValue={3}
                    size="small"
                  />
                  <TextField
                    label="Timeout (seconds)"
                    type="number"
                    defaultValue={30}
                    size="small"
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Install Connector Dialog */}
      <Dialog
        open={installDialogOpen}
        onClose={() => setInstallDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        {selectedConnector && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5">Install {selectedConnector.name}</Typography>
                <IconButton onClick={() => setInstallDialogOpen(false)}>
                  <CloseIcon />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent>
              <Stack spacing={3}>
                <Typography variant="body1">
                  {selectedConnector.description}
                </Typography>
                
                <Box>
                  <Typography variant="h6" gutterBottom>Features</Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {selectedConnector.features.map((feature) => (
                      <Chip key={feature} label={feature.replace('_', ' ')} size="small" />
                    ))}
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="h6" gutterBottom>Supported Versions</Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {selectedConnector.supportedVersions.map((version) => (
                      <Chip key={version} label={version} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="h6" gutterBottom>Configuration Required</Typography>
                  <List dense>
                    {selectedConnector.configSchema.fields.map((field) => (
                      <ListItem key={field.name}>
                        <ListItemIcon>
                          {field.required ? <ErrorIcon color="error" /> : <ConnectedIcon color="success" />}
                        </ListItemIcon>
                        <ListItemText
                          primary={field.label}
                          secondary={field.description}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setInstallDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="contained"
                startIcon={<InstallIcon />}
                onClick={() => {
                  // Handle installation
                  setInstallDialogOpen(false);
                }}
              >
                Install Connector
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default DMSIntegrationHub;
